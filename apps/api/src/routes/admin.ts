import { Router } from 'express';
import { z } from 'zod';
import { db } from '../lib/db.ts';
import { body, HttpError, me, notFound, requireAdmin } from '../lib/http.ts';
import { curriculum, log, skills } from '../lib/progress.ts';
import { contentSchema, phasesSchema, questionSchema, testsSchema } from '../lib/schemas.ts';
import { aiSettings, aiSettingsSchema } from '../lib/settings.ts';
import { execute } from '../sandbox/index.ts';

export const admin = Router();
admin.use(requireAdmin);

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Usa minúsculas, números y guiones').max(120);
const text = z.string().trim().min(1).max(40_000);
const status = z.enum(['DRAFT', 'PUBLISHED']);
const list = z.array(z.string().max(2000)).max(100);
const order = z.number().int().min(0).max(100_000);

const exerciseFields = z.object({
  slug, moduleId: z.uuid().nullable(), order, title: text, engine: z.enum(['JS', 'TS', 'HTML', 'SQL', 'PY']), topic: text, skill: text,
  difficulty: z.enum(['ABSOLUTE_BEGINNER', 'BEGINNER', 'BASIC', 'INTERMEDIATE', 'ADVANCED', 'PROFESSIONAL']), required: z.boolean(), status, points: z.number().int().min(1).max(500),
  statement: text, objective: text, prerequisites: list, sampleInput: z.string().max(4000), sampleOutput: z.string().max(4000), starter: z.string().max(20_000), tests: testsSchema, hints: list.min(1), solutionCode: text, solutionExplanation: text,
});
interface Resource { schema: z.ZodObject; model: string; orderBy: object; list: object; include?: object }
const R: Record<string, Resource> = {
  courses: { model: 'course', schema: z.object({ slug, order, title: text, summary: text }), orderBy: { order: 'asc' }, list: { id: true, slug: true, order: true, title: true } },
  modules: { model: 'module', schema: z.object({ slug, courseId: z.uuid(), order, title: text, summary: text, topics: list, status }), orderBy: [{ course: { order: 'asc' } }, { order: 'asc' }], list: { id: true, slug: true, title: true, order: true, status: true, course: { select: { title: true } } } },
  lessons: { model: 'lesson', schema: z.object({ slug, moduleId: z.uuid(), order, title: text, minutes: z.number().int().min(1).max(600), status, content: contentSchema, quiz: z.array(questionSchema).min(1), exerciseSlugs: list }), orderBy: [{ module: { course: { order: 'asc' } } }, { module: { order: 'asc' } }, { order: 'asc' }], list: { id: true, slug: true, title: true, order: true, status: true, module: { select: { title: true } } } },
  exercises: { model: 'exercise', schema: exerciseFields, orderBy: [{ module: { course: { order: 'asc' } } }, { order: 'asc' }], list: { id: true, slug: true, title: true, engine: true, difficulty: true, status: true, module: { select: { title: true } } }, include: { solution: true } },
  assessments: { model: 'assessment', schema: z.object({ slug, moduleId: z.uuid().nullable(), kind: z.enum(['MODULE', 'FINAL']), title: text, passScore: z.number().int().min(1).max(100), status, questions: z.array(questionSchema).min(1) }), orderBy: { title: 'asc' }, list: { id: true, slug: true, title: true, passScore: true, status: true, module: { select: { title: true } } } },
  projects: { model: 'project', schema: z.object({ slug, order, title: text, level: z.enum(['INITIAL', 'BASIC', 'INTERMEDIATE', 'ADVANCED']), summary: text, content: phasesSchema, status }), orderBy: { order: 'asc' }, list: { id: true, slug: true, title: true, order: true, level: true, status: true } },
  technologies: { model: 'technology', schema: z.object({ slug, name: text, category: text, tier: z.enum(['FUNDAMENTAL', 'COMPLEMENTARY', 'SPECIALIZATION']), description: text }), orderBy: { name: 'asc' }, list: { id: true, slug: true, name: true, category: true, tier: true } },
};
interface Delegate { findMany(a: object): Promise<object[]>; findUnique(a: object): Promise<Record<string, unknown> | null>; create(a: object): Promise<{ id: string }>; update(a: object): Promise<{ id: string }>; delete(a: object): Promise<unknown> }
const pick = (name: string) => { const r = Object.hasOwn(R, name) ? R[name] : undefined; if (!r) throw notFound(); return { ...r, db: (db as unknown as Record<string, Delegate>)[r.model]! }; };

/** Un ejercicio solo se guarda si su solución de referencia supera sus propias pruebas. */
async function toData(name: string, d: Record<string, unknown>) {
  if (name !== 'exercises') return { data: d, solution: null };
  const { solutionCode, solutionExplanation, ...data } = d as z.infer<typeof exerciseFields>;
  const r = await execute({ engine: data.engine, code: solutionCode, tests: data.tests, mode: 'grade' });
  const bad = r.tests.find((t) => !t.passed);
  if (bad || !r.tests.length) throw new HttpError(400, `La solución de referencia no supera las pruebas${bad ? `. ${bad.name}: esperado ${bad.expected}, obtenido ${bad.actual}` : ': no hay ninguna prueba ejecutable'}`);
  return { data, solution: { code: solutionCode, explanation: solutionExplanation } };
}

admin.get('/stats', async (_req, res) => {
  const since = new Date(Date.now() - 7 * 864e5);
  const [users, active, attempts, passed, lessons, exercises, published, hard, pending, chats] = await Promise.all([
    db.user.count(), db.studyDay.findMany({ where: { day: { gte: since } }, distinct: ['userId'], select: { userId: true } }), db.attempt.count(), db.attempt.count({ where: { passed: true } }),
    db.lessonProgress.count({ where: { status: 'COMPLETED' } }), db.exercise.count(), db.lesson.count({ where: { status: 'PUBLISHED' } }),
    db.attempt.groupBy({ by: ['exerciseId'], where: { passed: false }, _count: { exerciseId: true }, orderBy: { _count: { exerciseId: 'desc' } }, take: 5 }), db.projectSubmission.count({ where: { status: 'SUBMITTED' } }), db.chatMessage.count({ where: { role: 'USER' } }),
  ]);
  const names = new Map((await db.exercise.findMany({ where: { id: { in: hard.map((h) => h.exerciseId) } }, select: { id: true, title: true } })).map((e) => [e.id, e.title]));
  res.json({ users, activeWeek: active.length, attempts, passRate: attempts ? Math.round((passed / attempts) * 100) : null, lessonsCompleted: lessons, exercises, publishedLessons: published, pendingReviews: pending, tutorMessages: chats, hardest: hard.map((h) => ({ title: names.get(h.exerciseId), failed: h._count.exerciseId })) });
});

admin.get('/users', async (_req, res) => {
  res.json(await db.user.findMany({ orderBy: { createdAt: 'desc' }, take: 500, select: { id: true, email: true, role: true, active: true, createdAt: true, profile: { select: { displayName: true } }, _count: { select: { solved: { where: { solvedAt: { not: null } } }, lessons: { where: { status: 'COMPLETED' } } } } } }));
});
admin.get('/users/:id', async (req, res) => {
  const u = await db.user.findUnique({ where: { id: req.params.id }, select: { id: true, email: true, profile: true } });
  if (!u) throw notFound();
  const mods = (await curriculum(u.id)).flatMap((c) => c.modules).filter((m) => m.status === 'PUBLISHED');
  res.json({ ...u, modules: mods.map(({ title, unlocked, mastered, lessonsDone, lessonsTotal, exercisesDone, exercisesTotal, bestScore }) => ({ title, unlocked, mastered, lessonsDone, lessonsTotal, exercisesDone, exercisesTotal, bestScore })), skills: (await skills(u.id)).filter((s) => s.attempts) });
});
admin.patch('/users/:id', async (req, res) => {
  const d = body(z.object({ role: z.enum(['STUDENT', 'ADMIN']), active: z.boolean() }).partial(), req);
  if (req.params.id === me(req).id) throw new HttpError(400, 'No puedes cambiar tu propio rol ni desactivar tu cuenta.');
  await db.user.update({ where: { id: req.params.id }, data: d });
  if (d.active === false) await db.session.deleteMany({ where: { userId: req.params.id } });
  res.status(204).end();
});

admin.get('/submissions', async (_req, res) => {
  res.json(await db.projectSubmission.findMany({ where: { status: { not: null } }, orderBy: { updatedAt: 'desc' }, take: 200, include: { project: { select: { title: true } }, user: { select: { email: true, profile: { select: { displayName: true } } } } } }));
});
admin.patch('/submissions/:id', async (req, res) => {
  const d = body(z.object({ status: z.enum(['CHANGES_REQUESTED', 'APPROVED']), feedback: z.string().trim().min(5, 'Escribe una retroalimentación para el estudiante').max(4000) }), req);
  const s = await db.projectSubmission.update({ where: { id: req.params.id }, data: d, include: { project: true } });
  await log(s.userId, 'proyecto', `${d.status === 'APPROVED' ? 'Aprobado' : 'Con correcciones'}: ${s.project.title}`);
  res.status(204).end();
});

admin.get('/ai', async (_req, res) => { res.json(await aiSettings()); });
admin.put('/ai', async (req, res) => {
  const value = body(aiSettingsSchema, req);
  await db.setting.upsert({ where: { key: 'ai' }, create: { key: 'ai', value }, update: { value } });
  res.json(value);
});

admin.get('/content/:resource', async (req, res) => { const r = pick(req.params.resource); res.json(await r.db.findMany({ orderBy: r.orderBy, select: r.list })); });
admin.get('/content/:resource/:id', async (req, res) => {
  const r = pick(req.params.resource);
  const row = await r.db.findUnique({ where: { id: req.params.id }, ...(r.include && { include: r.include }) });
  if (!row) throw notFound();
  const s = row.solution as { code: string; explanation: string } | null | undefined;
  res.json({ ...row, ...(r.model === 'exercise' && { solutionCode: s?.code ?? '', solutionExplanation: s?.explanation ?? '' }) });
});
admin.post('/content/:resource', async (req, res) => {
  const r = pick(req.params.resource);
  const { data, solution } = await toData(req.params.resource, r.schema.parse(req.body));
  res.status(201).json({ id: (await r.db.create({ data: { ...data, edited: true, ...(solution && { solution: { create: solution } }) } })).id });
});
admin.put('/content/:resource/:id', async (req, res) => {
  const r = pick(req.params.resource);
  const { data, solution } = await toData(req.params.resource, r.schema.parse(req.body));
  await r.db.update({ where: { id: req.params.id }, data: { ...data, edited: true, ...(solution && { solution: { upsert: { create: solution, update: solution } } }) } });
  res.json({ id: req.params.id });
});
admin.delete('/content/:resource/:id', async (req, res) => {
  const r = pick(req.params.resource);
  if (r.model === 'course' && (await db.module.count({ where: { courseId: req.params.id } }))) throw new HttpError(400, 'La etapa tiene módulos. Muévelos o bórralos primero.');
  if (r.model === 'module' && (await db.lesson.count({ where: { moduleId: req.params.id } }))) throw new HttpError(400, 'El módulo tiene lecciones. Muévelas o bórralas primero.');
  await r.db.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
