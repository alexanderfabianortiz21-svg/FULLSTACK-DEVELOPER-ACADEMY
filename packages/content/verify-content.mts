// Coherencia del currículo: módulos con lecciones y examen, referencias existentes y contenido válido.
import { assessments, courses, exercises, lessons, projects } from './src/index.ts';
import { contentSchema, phasesSchema, questionSchema } from '../../apps/api/src/lib/schemas.ts';
const mods = courses.flatMap((c) => c.modules.map((m) => m.slug)); const bad: string[] = [];
const dup = (name: string, xs: string[]) => { const d = xs.filter((x, i) => xs.indexOf(x) !== i); if (d.length) bad.push(`${name} repetidos: ${d}`); };
dup('módulos', mods); dup('lecciones', lessons.map((l) => l.slug)); dup('ejercicios', exercises.map((e) => e.slug)); dup('proyectos', projects.map((p) => p.slug));
for (const m of mods) { if (!lessons.some((l) => l.module === m)) bad.push(`sin lecciones: ${m}`); if (!assessments.some((a) => a.module === m)) bad.push(`sin examen: ${m}`); }
const ex = new Map(exercises.map((e) => [e.slug, e]));
for (const l of lessons) {
  if (!mods.includes(l.module)) bad.push(`módulo inexistente ${l.module}`);
  for (const s of l.exercises) { const e = ex.get(s); if (!e) bad.push(`${l.slug}: no existe ${s}`); else if (e.module !== l.module) bad.push(`${l.slug}: ${s} pertenece a ${e.module}`); }
  const r = contentSchema.safeParse(l.content); if (!r.success) bad.push(`${l.slug}: ${r.error.issues[0]?.path.join('.')} ${r.error.issues[0]?.message}`);
}
for (const e of exercises) if (e.module && !mods.includes(e.module)) bad.push(`${e.slug}: módulo ${e.module}`);
for (const x of [...lessons.flatMap((l) => l.quiz), ...assessments.flatMap((a) => a.questions)]) if (!questionSchema.safeParse(x).success) bad.push(x.q);
for (const p of projects) if (!phasesSchema.safeParse(p.content).success) bad.push(p.slug);
console.log({ etapas: courses.length, modulos: mods.length, lecciones: lessons.length, examenes: assessments.length, preguntas: assessments.flatMap((a) => a.questions).length, ejercicios: exercises.length, obligatorios: exercises.filter((e) => e.required).length, js: exercises.filter((e) => e.slug.startsWith('js-')).length, logica: exercises.filter((e) => e.slug.startsWith('log-')).length, proyectos: projects.length });
console.log(bad.length ? bad.join('\n') : 'sin problemas'); process.exit(bad.length ? 1 : 0);
