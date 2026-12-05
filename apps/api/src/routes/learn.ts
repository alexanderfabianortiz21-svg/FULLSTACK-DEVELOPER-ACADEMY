import { Router, type Request } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { db } from '../lib/db.ts';
import { env } from '../lib/env.ts';
import { body, HttpError, me, notFound, requireUser } from '../lib/http.ts';
import { curriculum, findModule, issueCertificates, log, skills, type CourseState } from '../lib/progress.ts';
import { execute, type RunResult } from '../sandbox/index.ts';

export const learn = Router();

/** Verificación pública de certificados: no exige sesión. */
learn.get('/certificates/verify/:code', async (req, res) => {
  const c = await db.certificate.findUnique({ where: { code: req.params.code }, include: { course: true, user: { include: { profile: true } } } });
  if (!c) throw notFound();
  res.json({ code: c.code, issuedAt: c.issuedAt, course: c.course.title, student: c.user.profile?.displayName ?? '' });
});

learn.use(requireUser);
const runLimit = rateLimit({ windowMs: 60_000, limit: env.NODE_ENV === 'test' ? 10_000 : 40, keyGenerator: (r: Request) => r.user!.id, message: { error: 'Vas muy rápido: espera unos segundos antes de ejecutar otra vez.' } });

interface Question { q: string; options: string[]; answer: number; why: string }
const hideAnswers = (qs: unknown) => (qs as Question[]).map(({ q, options }) => ({ q, options }));
/** La explicación se entrega solo en las respuestas acertadas: en las demás revelaría la correcta. */
const grade = (qs: Question[], answers: number[]) => {
  const items = qs.map((q, i) => (answers[i] === q.answer ? { correct: true, why: q.why } : { correct: false, why: '' }));
  return { items, score: qs.length ? Math.round((items.filter((i) => i.correct).length / qs.length) * 100) : 100 };
};

// ------------------------------------------------------------ currículo
learn.get('/curriculum', async (req, res) => { res.json(await curriculum(me(req).id)); });
learn.get('/technologies', async (_req, res) => { res.json(await db.technology.findMany({ orderBy: [{ category: 'asc' }, { name: 'asc' }] })); });

async function openLesson(req: Request) {
  const u = me(req);
  const l = await db.lesson.findUnique({ where: { slug: String(req.params.slug) }, include: { module: { include: { course: true } } } });
  if (!l || (l.status === 'DRAFT' && u.role !== 'ADMIN')) throw notFound();
  if (u.role !== 'ADMIN') {
    const st = findModule(await curriculum(u.id), l.moduleId)?.lessons.find((x) => x.slug === l.slug);
    if (!st?.unlocked) throw new HttpError(403, 'Todavía no has desbloqueado esta lección. Completa la anterior primero.');
  }
  return { u, l };
}
learn.get('/lessons/:slug', async (req, res) => {
  const { u, l } = await openLesson(req);
  const p = await db.lessonProgress.upsert({ where: { userId_lessonId: { userId: u.id, lessonId: l.id } }, update: {}, create: { userId: u.id, lessonId: l.id } });
  const ex = await db.exercise.findMany({ where: { slug: { in: l.exerciseSlugs } }, select: { slug: true, title: true, difficulty: true, solvedBy: { where: { userId: u.id, solvedAt: { not: null } }, select: { points: true } } } });
  const siblings = await db.lesson.findMany({ where: { moduleId: l.moduleId, status: 'PUBLISHED' }, orderBy: { order: 'asc' }, select: { slug: true, title: true } });
  const i = siblings.findIndex((s) => s.slug === l.slug);
  res.json({
    slug: l.slug, title: l.title, minutes: l.minutes, content: l.content, quiz: hideAnswers(l.quiz), status: p.status, quizScore: p.quizScore,
    module: { slug: l.module.slug, title: l.module.title }, course: { title: l.module.course.title, order: l.module.course.order },
    exercises: l.exerciseSlugs.flatMap((s) => ex.filter((e) => e.slug === s)).map(({ solvedBy, ...e }) => ({ ...e, solved: solvedBy.length > 0 })),
    prev: siblings[i - 1] ?? null, next: siblings[i + 1] ?? null,
  });
});
learn.post('/lessons/:slug/quiz', async (req, res) => {
  const { u, l } = await openLesson(req);
  const { answers } = body(z.object({ answers: z.array(z.number().int()).max(50) }), req);
  const g = grade(l.quiz as unknown as Question[], answers);
  const key = { userId_lessonId: { userId: u.id, lessonId: l.id } };
  const cur = await db.lessonProgress.findUnique({ where: key });
  const first = g.score === 100 && !cur?.completedAt;
  const done = first ? { status: 'COMPLETED' as const, completedAt: new Date() } : {};
  await db.lessonProgress.upsert({ where: key, create: { userId: u.id, lessonId: l.id, quizScore: g.score, ...done }, update: { quizScore: Math.max(g.score, cur?.quizScore ?? 0), ...done } });
  if (first) { await log(u.id, 'leccion', l.title); await issueCertificates(u.id); }
  res.json({ score: g.score, completed: g.score === 100, items: g.items });
});

// ------------------------------------------------------------ ejercicios
learn.get('/exercises', async (req, res) => {
  const u = me(req);
  const cs = await curriculum(u.id);
  const open = new Set(cs.flatMap((c) => c.modules).filter((m) => m.unlocked).map((m) => m.id));
  const rows = await db.exercise.findMany({ where: { status: 'PUBLISHED' }, orderBy: [{ module: { course: { order: 'asc' } } }, { module: { order: 'asc' } }, { order: 'asc' }],
    select: { slug: true, title: true, engine: true, topic: true, skill: true, difficulty: true, points: true, required: true, moduleId: true, module: { select: { title: true } }, solvedBy: { where: { userId: u.id } } } });
  res.json(rows.map(({ solvedBy, moduleId, module, ...e }) => ({ ...e, module: module?.title ?? 'Práctica libre', solved: !!solvedBy[0]?.solvedAt, unlocked: u.role === 'ADMIN' || !moduleId || open.has(moduleId) })));
});
async function openExercise(req: Request) {
  const u = me(req);
  const e = await db.exercise.findUnique({ where: { slug: String(req.params.slug) }, include: { solution: true, module: { select: { title: true, slug: true } } } });
  if (!e || (e.status === 'DRAFT' && u.role !== 'ADMIN')) throw notFound();
  if (e.moduleId && u.role !== 'ADMIN' && !findModule(await curriculum(u.id), e.moduleId)?.unlocked) throw new HttpError(403, 'Este ejercicio pertenece a un módulo que aún no has desbloqueado.');
  const key = { userId_exerciseId: { userId: u.id, exerciseId: e.id } };
  return { u, e, key, st: await db.solvedExercise.findUnique({ where: key }) };
}
learn.get('/exercises/:slug', async (req, res) => {
  const { u, e, st } = await openExercise(req);
  const [last, failedAttempts, list] = await Promise.all([
    db.attempt.findFirst({ where: { userId: u.id, exerciseId: e.id }, orderBy: { createdAt: 'desc' } }),
    db.attempt.count({ where: { userId: u.id, exerciseId: e.id, passed: false } }),
    e.moduleId ? db.exercise.findMany({ where: { moduleId: e.moduleId, status: 'PUBLISHED' }, orderBy: { order: 'asc' }, select: { slug: true } }) : [],
  ]);
  const i = list.findIndex((x) => x.slug === e.slug);
  res.json({ slug: e.slug, title: e.title, engine: e.engine, topic: e.topic, skill: e.skill, difficulty: e.difficulty, required: e.required, points: e.points, statement: e.statement, objective: e.objective, prerequisites: e.prerequisites,
    sampleInput: e.sampleInput, sampleOutput: e.sampleOutput, starter: e.starter, code: last?.code ?? e.starter, module: e.module,
    setup: (e.tests as { setup?: string }[]).find((t) => t.setup)?.setup,
    hintsTotal: e.hints.length, hints: e.hints.slice(0, st?.hintsUsed ?? 0), solved: !!st?.solvedAt, earned: st?.points ?? 0, failedAttempts, prev: list[i - 1]?.slug ?? null, next: list[i + 1]?.slug ?? null });
});
const codeBody = z.object({ code: z.string().max(50_000, 'El código es demasiado largo') });
const hideHidden = (r: RunResult) => ({ ...r, tests: r.tests.map((t) => (t.hidden ? { name: t.name, passed: t.passed, hidden: true, expected: '', actual: '' } : t)) });

learn.post('/exercises/:slug/run', runLimit, async (req, res) => {
  const { e } = await openExercise(req);
  res.json(await execute({ engine: e.engine, code: body(codeBody, req).code, tests: e.tests as unknown[], mode: 'run' }));
});
learn.post('/exercises/:slug/submit', runLimit, async (req, res) => {
  const { u, e, key, st } = await openExercise(req);
  const { code } = body(codeBody, req);
  const r = await execute({ engine: e.engine, code, tests: e.tests as unknown[], mode: 'grade' });
  // Un fallo del servidor no cuenta como intento del estudiante.
  if (r.error?.name === 'ServidorOcupado') throw new HttpError(503, r.error.message);
  const ok = r.tests.filter((t) => t.passed).length, passed = r.tests.length > 0 && ok === r.tests.length;
  await db.attempt.create({ data: { userId: u.id, exerciseId: e.id, code, passed, testsPassed: ok, testsTotal: r.tests.length, errorName: r.error?.name ?? null } });
  let earned = st?.points ?? 0;
  if (passed && !st?.solvedAt) {
    // Cada pista resta un 15 % (mínimo 40 %); ver la solución antes de resolver deja el ejercicio sin puntos.
    earned = st?.solutionSeen ? 0 : Math.round(e.points * Math.max(0.4, 1 - 0.15 * (st?.hintsUsed ?? 0)));
    await db.solvedExercise.upsert({ where: key, create: { userId: u.id, exerciseId: e.id, solvedAt: new Date(), points: earned }, update: { solvedAt: new Date(), points: earned } });
    await log(u.id, 'ejercicio', e.title);
    await issueCertificates(u.id);
  }
  res.json({ ...hideHidden(r), passed, earned });
});
learn.post('/exercises/:slug/hint', async (req, res) => {
  const { u, e, key, st } = await openExercise(req);
  const n = Math.min((st?.hintsUsed ?? 0) + 1, e.hints.length);
  await db.solvedExercise.upsert({ where: key, create: { userId: u.id, exerciseId: e.id, hintsUsed: n }, update: { hintsUsed: n } });
  res.json({ hints: e.hints.slice(0, n) });
});
learn.post('/exercises/:slug/solution', async (req, res) => {
  const { u, e, key, st } = await openExercise(req);
  if (!e.solution) throw notFound();
  if (!st?.solvedAt) {
    const fails = await db.attempt.count({ where: { userId: u.id, exerciseId: e.id, passed: false } });
    if (fails < 3 || (st?.hintsUsed ?? 0) < e.hints.length) throw new HttpError(403, 'La solución se abre cuando resuelves el ejercicio, o tras usar todas las pistas y hacer al menos 3 intentos.');
    await db.solvedExercise.update({ where: key, data: { solutionSeen: true } });
  }
  res.json({ code: e.solution.code, explanation: e.solution.explanation });
});
/** Editor libre: ejecuta código sin calificarlo. */
learn.post('/playground', runLimit, async (req, res) => {
  const d = body(codeBody.extend({ engine: z.enum(['JS', 'TS', 'SQL', 'PY']) }), req);
  res.json(await execute({ engine: d.engine, code: d.code, tests: [], mode: 'run' }));
});

// ------------------------------------------------------------ evaluaciones
async function openAssessment(req: Request) {
  const u = me(req);
  const a = await db.assessment.findUnique({ where: { slug: String(req.params.slug) }, include: { module: true } });
  if (!a || a.status === 'DRAFT') throw notFound();
  if (a.moduleId && u.role !== 'ADMIN') {
    const m = findModule(await curriculum(u.id), a.moduleId);
    if (!m?.unlocked) throw new HttpError(403, 'Aún no has desbloqueado este módulo.');
    if (m.lessonsDone < m.lessonsTotal || m.requiredDone < m.requiredTotal) throw new HttpError(403, `Antes del examen completa las lecciones (${m.lessonsDone}/${m.lessonsTotal}) y los ejercicios obligatorios (${m.requiredDone}/${m.requiredTotal}).`);
  }
  if (a.kind === 'FINAL' && u.role !== 'ADMIN' && !finalReady(await curriculum(u.id), a.slug)) throw new HttpError(403, 'La evaluación final se abre cuando dominas todos los módulos de la etapa.');
  return { u, a };
}
/** Una evaluación final (slug `final-<etapa>`) se abre al dominar su etapa. Las que no siguen ese patrón exigen toda la ruta. */
const finalReady = (cs: CourseState[], slug: string) => { const c = cs.find((x) => `final-${x.slug}` === slug); return c ? c.mastered : cs.every((x) => x.mastered); };
learn.get('/assessments', async (req, res) => {
  const u = me(req);
  const cs = await curriculum(u.id);
  const rows = await db.assessment.findMany({ where: { status: 'PUBLISHED' }, include: { module: { select: { title: true, order: true, course: { select: { order: true, title: true } } } }, results: { where: { userId: u.id }, orderBy: { createdAt: 'desc' }, select: { score: true, passed: true, createdAt: true } } } });
  rows.sort((a, b) => (a.module?.course.order ?? 99) - (b.module?.course.order ?? 99) || (a.module?.order ?? 0) - (b.module?.order ?? 0));
  res.json(rows.map((a) => { const m = findModule(cs, a.moduleId); return { slug: a.slug, title: a.title, passScore: a.passScore, questions: (a.questions as unknown[]).length, module: a.module?.title ?? null, course: a.module?.course.title ?? null, results: a.results, final: a.kind === 'FINAL',
    missing: m ? { lessons: m.lessonsTotal - m.lessonsDone, exercises: m.requiredTotal - m.requiredDone } : null,
    ready: u.role === 'ADMIN' || (a.kind === 'FINAL' ? finalReady(cs, a.slug) : !m) || !!m && (m.unlocked && m.lessonsDone === m.lessonsTotal && m.requiredDone === m.requiredTotal) }; }));
});
learn.get('/assessments/:slug', async (req, res) => { const { a } = await openAssessment(req); res.json({ slug: a.slug, title: a.title, passScore: a.passScore, questions: hideAnswers(a.questions), module: a.module?.title ?? null }); });
learn.post('/assessments/:slug', async (req, res) => {
  const { u, a } = await openAssessment(req);
  const { answers } = body(z.object({ answers: z.array(z.number().int()).max(200) }), req);
  const last = await db.assessmentResult.findFirst({ where: { userId: u.id, assessmentId: a.id }, orderBy: { createdAt: 'desc' } });
  const wait = last && !last.passed ? 120_000 - (Date.now() - last.createdAt.getTime()) : 0;
  if (wait > 0 && env.NODE_ENV !== 'test') throw new HttpError(429, `Repasa el módulo antes de repetir. Podrás intentarlo en ${Math.ceil(wait / 1000)} segundos.`);
  const g = grade(a.questions as unknown as Question[], answers), passed = g.score >= a.passScore;
  await db.assessmentResult.create({ data: { userId: u.id, assessmentId: a.id, score: g.score, passed, answers } });
  await log(u.id, 'examen', `${a.title}: ${g.score} %`);
  if (passed) await issueCertificates(u.id);
  res.json({ score: g.score, passed, passScore: a.passScore, items: g.items });
});

// ------------------------------------------------------------ proyectos
learn.get('/projects', async (req, res) => {
  const rows = await db.project.findMany({ where: { status: 'PUBLISHED' }, orderBy: { order: 'asc' }, include: { submissions: { where: { userId: me(req).id } } } });
  res.json(rows.map(({ submissions, ...p }) => ({ ...p, submission: submissions[0] ?? null })));
});
learn.put('/projects/:slug', async (req, res) => {
  const u = me(req);
  const url = z.union([z.literal(''), z.url({ protocol: /^https?$/, error: 'Escribe una dirección que empiece por https://' })]);
  const d = body(z.object({ checklist: z.array(z.number().int().min(0).max(200)).max(200), repoUrl: url, demoUrl: url, notes: z.string().max(4000), submit: z.boolean().default(false) }), req);
  const p = await db.project.findUnique({ where: { slug: String(req.params.slug) } });
  if (!p || p.status === 'DRAFT') throw notFound();
  if (d.submit && !d.repoUrl) throw new HttpError(400, 'Para entregar, añade la dirección de tu repositorio.');
  const total = (p.content as { phases: { tasks: string[] }[] }).phases.reduce((n, f) => n + f.tasks.length, 0);
  if (d.submit && new Set(d.checklist).size < total) throw new HttpError(400, 'Para entregar, completa todas las tareas del proyecto.');
  const { submit, ...data } = d;
  const s = await db.projectSubmission.upsert({ where: { userId_projectId: { userId: u.id, projectId: p.id } }, create: { userId: u.id, projectId: p.id, ...data, status: submit ? 'SUBMITTED' : null }, update: { ...data, ...(submit && { status: 'SUBMITTED' as const }) } });
  if (submit) await log(u.id, 'proyecto', `Entregado: ${p.title}`);
  res.json(s);
});

// ------------------------------------------------------------ tablero
learn.post('/heartbeat', async (req, res) => {
  const userId = me(req).id, now = new Date(), day = new Date(now.toISOString().slice(0, 10));
  const row = await db.studyDay.findUnique({ where: { userId_day: { userId, day } } });
  // Se suma el tiempo real transcurrido, nunca más de 60 s por latido.
  const gap = row ? (now.getTime() - row.lastPing.getTime()) / 1000 : 0;
  const add = gap > 0 && gap <= 60 ? Math.round(gap) : 0;
  await db.studyDay.upsert({ where: { userId_day: { userId, day } }, create: { userId, day, lastPing: now }, update: { seconds: { increment: add }, lastPing: now } });
  res.status(204).end();
});
const RANKS = [[0, 'Principiante absoluto'], [150, 'Principiante'], [500, 'Básico'], [1200, 'Intermedio'], [2500, 'Avanzado'], [5000, 'Profesional']] as const;
learn.get('/dashboard', async (req, res) => {
  const userId = me(req).id;
  const [cs, sk, days, activity, points, submissions, results, certs, exTotal, total] = await Promise.all([
    curriculum(userId), skills(userId),
    db.studyDay.findMany({ where: { userId, day: { gte: new Date(Date.now() - 14 * 864e5) } }, orderBy: { day: 'asc' } }),
    db.activity.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 12, select: { type: true, detail: true, createdAt: true } }),
    db.solvedExercise.aggregate({ where: { userId, solvedAt: { not: null } }, _sum: { points: true }, _count: true }),
    db.projectSubmission.findMany({ where: { userId }, select: { status: true } }),
    db.assessmentResult.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 10, select: { score: true, passed: true, createdAt: true, assessment: { select: { title: true } } } }),
    db.certificate.findMany({ where: { userId }, include: { course: { select: { title: true } } } }),
    db.exercise.count({ where: { status: 'PUBLISHED' } }),
    db.studyDay.aggregate({ where: { userId }, _sum: { seconds: true } }),
  ]);
  const pub = cs.flatMap((c) => c.modules.map((m) => ({ ...m, course: c.title, courseOrder: c.order }))).filter((m) => m.status === 'PUBLISHED');
  const cur = pub.find((m) => m.unlocked && !m.mastered) ?? null;
  const p = points._sum.points ?? 0, ri = RANKS.findLastIndex(([n]) => p >= n), next = RANKS[ri + 1];
  const sum = (f: (m: (typeof pub)[number]) => number) => pub.reduce((n, m) => n + f(m), 0);
  const units = sum((m) => m.lessonsTotal + m.requiredTotal + (m.assessmentSlug ? 1 : 0)), doneUnits = sum((m) => m.lessonsDone + m.requiredDone + (m.assessmentPassed ? 1 : 0));
  const goals: { text: string; to: string }[] = [];
  if (cur) {
    const l = cur.lessons.find((x) => !x.done);
    if (l) goals.push({ text: `Lección: ${l.title}`, to: `/leccion/${l.slug}` });
    if (cur.requiredDone < cur.requiredTotal) goals.push({ text: `Resolver ${cur.requiredTotal - cur.requiredDone} ejercicios obligatorios de «${cur.title}»`, to: `/ejercicios?modulo=${encodeURIComponent(cur.title)}` });
    if (cur.assessmentSlug && !cur.assessmentPassed) goals.push({ text: `Aprobar el examen de «${cur.title}»`, to: '/evaluaciones' });
  }
  sk.filter((s) => s.level === 'por reforzar').slice(0, 2).forEach((s) => goals.push({ text: `Reforzar: ${s.skill}`, to: `/ejercicios?habilidad=${encodeURIComponent(s.skill)}` }));
  res.json({
    progress: units ? Math.round((doneUnits / units) * 100) : 0, points: p, level: RANKS[ri]![1], nextLevel: next ? { name: next[1], at: next[0] } : null,
    current: cur, goals, lessonsDone: sum((m) => m.lessonsDone), lessonsTotal: sum((m) => m.lessonsTotal), exercisesDone: points._count, exercisesTotal: exTotal,
    projects: { started: submissions.length, approved: submissions.filter((s) => s.status === 'APPROVED').length }, studySeconds: total._sum.seconds ?? 0,
    days: days.map((d) => ({ day: d.day.toISOString().slice(0, 10), seconds: d.seconds })), results: results.map((r) => ({ title: r.assessment.title, score: r.score, passed: r.passed, createdAt: r.createdAt })),
    skills: sk.filter((s) => s.attempts > 0 || s.solved > 0), activity, certificates: certs.map((c) => ({ code: c.code, issuedAt: c.issuedAt, course: c.course.title })),
    route: cs.map((c) => ({ order: c.order, title: c.title, modules: c.modules.map((m) => ({ title: m.title, slug: m.slug, status: m.status, unlocked: m.unlocked, mastered: m.mastered, lessonsDone: m.lessonsDone, lessonsTotal: m.lessonsTotal })) })),
  });
});
