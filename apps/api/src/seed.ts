// Importa el contenido educativo. Se puede repetir: no toca lo editado desde el panel (edited = true) ni el progreso.
import { assessments, courses, exercises, lessons, projects, technologies } from '@fda/content';
import { hashPassword } from './lib/auth.ts';
import { db, Prisma } from './lib/db.ts';

const json = (v: unknown) => v as Prisma.InputJsonValue;
const count: Record<string, number> = {};
async function put(name: string, edited: { edited: boolean } | null, create: () => Promise<unknown>) {
  if (edited?.edited) return;
  await create(); count[name] = (count[name] ?? 0) + 1;
}

const moduleId = new Map<string, string>();
for (const { modules, ...c } of courses) {
  const where = { slug: c.slug };
  await put('etapas', await db.course.findUnique({ where }), () => db.course.upsert({ where, create: c, update: c }));
  const { id: courseId } = await db.course.findUniqueOrThrow({ where });
  for (const [order, m] of modules.entries()) {
    const data = { ...m, courseId, order, status: 'PUBLISHED' as const }, w = { slug: m.slug };
    await put('módulos', await db.module.findUnique({ where: w }), () => db.module.upsert({ where: w, create: data, update: data }));
    moduleId.set(m.slug, (await db.module.findUniqueOrThrow({ where: w })).id);
  }
}
for (const [order, l] of lessons.entries()) {
  const where = { slug: l.slug };
  const data = { slug: l.slug, moduleId: moduleId.get(l.module)!, order, title: l.title, minutes: l.minutes, status: 'PUBLISHED' as const, content: json(l.content), quiz: json(l.quiz), exerciseSlugs: l.exercises };
  await put('lecciones', await db.lesson.findUnique({ where }), () => db.lesson.upsert({ where, create: data, update: data }));
}
for (const [order, e] of exercises.entries()) {
  const { module, solution, explanation, tests, ...rest } = e;
  const where = { slug: e.slug }, sol = { code: solution, explanation };
  const data = { ...rest, order, moduleId: module ? moduleId.get(module)! : null, tests: json(tests) };
  await put('ejercicios', await db.exercise.findUnique({ where }), () => db.exercise.upsert({ where, create: { ...data, solution: { create: sol } }, update: { ...data, solution: { upsert: { create: sol, update: sol } } } }));
}
for (const a of assessments) {
  const where = { slug: a.slug }, data = { slug: a.slug, moduleId: moduleId.get(a.module)!, kind: 'MODULE' as const, title: a.title, questions: json(a.questions), passScore: 75 };
  await put('exámenes', await db.assessment.findUnique({ where }), () => db.assessment.upsert({ where, create: data, update: data }));
}
// Evaluación final: un examen por etapa de la ruta, con preguntas de todos sus módulos.
for (const c of courses) {
  const qs = c.modules.flatMap((m) => assessments.filter((a) => a.module === m.slug).flatMap((a) => a.questions));
  const slug = `final-${c.slug}`, where = { slug }, data = { slug, moduleId: null, kind: 'FINAL' as const, title: `Evaluación final: ${c.title}`, questions: json(qs), passScore: 80 };
  await put('evaluaciones finales', await db.assessment.findUnique({ where }), () => db.assessment.upsert({ where, create: data, update: data }));
}
for (const [order, p] of projects.entries()) {
  const where = { slug: p.slug }, data = { ...p, order, content: json(p.content) };
  await put('proyectos', await db.project.findUnique({ where }), () => db.project.upsert({ where, create: data, update: data }));
}
for (const t of technologies) {
  const where = { slug: t.slug };
  await put('tecnologías', await db.technology.findUnique({ where }), () => db.technology.upsert({ where, create: t, update: t }));
}
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  if (ADMIN_PASSWORD.length < 10) throw new Error('ADMIN_PASSWORD necesita al menos 10 caracteres');
  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (!(await db.user.findUnique({ where: { email } }))) {
    await db.user.create({ data: { email, role: 'ADMIN', passwordHash: await hashPassword(ADMIN_PASSWORD), profile: { create: { displayName: 'Administración' } } } });
    count.administrador = 1;
  }
}
console.table(count);
await db.$disconnect();
