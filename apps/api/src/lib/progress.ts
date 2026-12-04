import { randomBytes } from 'node:crypto';
import { db } from './db.ts';

export interface ModuleState {
  id: string; slug: string; title: string; summary: string; topics: string[]; order: number; status: 'DRAFT' | 'PUBLISHED';
  unlocked: boolean; mastered: boolean; lessonsTotal: number; lessonsDone: number; requiredTotal: number; requiredDone: number;
  exercisesTotal: number; exercisesDone: number; assessmentSlug: string | null; assessmentPassed: boolean; bestScore: number | null;
  lessons: { slug: string; title: string; minutes: number; done: boolean; unlocked: boolean }[];
}
export interface CourseState { id: string; slug: string; order: number; title: string; summary: string; modules: ModuleState[]; complete: boolean; mastered: boolean }

/** Estado completo del currículo para un estudiante. Es la única fuente de las reglas de desbloqueo. */
export async function curriculum(userId: string): Promise<CourseState[]> {
  const [courses, lessons, solved, results, passedRows] = await Promise.all([
    db.course.findMany({ orderBy: { order: 'asc' }, include: { modules: { orderBy: { order: 'asc' }, include: {
      lessons: { where: { status: 'PUBLISHED' }, orderBy: { order: 'asc' }, select: { id: true, slug: true, title: true, minutes: true } },
      exercises: { where: { status: 'PUBLISHED' }, select: { id: true, required: true } },
      assessments: { where: { status: 'PUBLISHED', kind: 'MODULE' }, select: { id: true, slug: true }, take: 1 },
    } } } }),
    db.lessonProgress.findMany({ where: { userId, status: 'COMPLETED' }, select: { lessonId: true } }),
    db.solvedExercise.findMany({ where: { userId, solvedAt: { not: null } }, select: { exerciseId: true } }),
    db.assessmentResult.groupBy({ by: ['assessmentId'], where: { userId }, _max: { score: true } }),
    db.assessmentResult.findMany({ where: { userId, passed: true }, select: { assessmentId: true } }),
  ]);
  const passed = new Set(passedRows.map((r) => r.assessmentId));
  const doneL = new Set(lessons.map((l) => l.lessonId)), doneE = new Set(solved.map((s) => s.exerciseId));
  const best = new Map(results.map((r) => [r.assessmentId, r._max.score]));
  let open = true; // el primer módulo publicado siempre está abierto
  return courses.map((c) => {
    const modules = c.modules.map((m): ModuleState => {
      const req = m.exercises.filter((e) => e.required);
      const a = m.assessments[0];
      const lessonsDone = m.lessons.filter((l) => doneL.has(l.id)).length;
      const requiredDone = req.filter((e) => doneE.has(e.id)).length;
      const published = m.status === 'PUBLISHED';
      const mastered = published && m.lessons.length > 0 && lessonsDone === m.lessons.length && requiredDone === req.length && (!a || passed.has(a.id));
      const unlocked = published && open;
      // Los módulos en preparación no bloquean la ruta: no hay nada que dominar en ellos todavía.
      if (published) open = open && mastered;
      let prev = true;
      return {
        id: m.id, slug: m.slug, title: m.title, summary: m.summary, topics: m.topics, order: m.order, status: m.status, unlocked, mastered,
        lessonsTotal: m.lessons.length, lessonsDone, requiredTotal: req.length, requiredDone,
        exercisesTotal: m.exercises.length, exercisesDone: m.exercises.filter((e) => doneE.has(e.id)).length,
        assessmentSlug: a?.slug ?? null, assessmentPassed: !!a && passed.has(a.id), bestScore: a ? best.get(a.id) ?? null : null,
        lessons: m.lessons.map((l) => { const done = doneL.has(l.id); const u = unlocked && prev; prev = done; return { slug: l.slug, title: l.title, minutes: l.minutes, done, unlocked: u || done }; }),
      };
    });
    return { id: c.id, slug: c.slug, order: c.order, title: c.title, summary: c.summary, modules,
      complete: modules.length > 0 && modules.every((m) => m.status === 'PUBLISHED'), mastered: modules.length > 0 && modules.every((m) => m.mastered) };
  });
}

export const findModule = (cs: CourseState[], id: string | null) => cs.flatMap((c) => c.modules).find((m) => m.id === id);
export async function log(userId: string, type: string, detail: string) { await db.activity.create({ data: { userId, type, detail } }); }

/** Emite los certificados que correspondan. Solo en etapas completas y dominadas. */
export async function issueCertificates(userId: string) {
  for (const c of await curriculum(userId)) {
    if (!c.mastered) continue;
    // Dominar la etapa exige también aprobar su evaluación final, si existe.
    const final = await db.assessment.findUnique({ where: { slug: `final-${c.slug}` } });
    if (final?.status === 'PUBLISHED' && !(await db.assessmentResult.findFirst({ where: { userId, assessmentId: final.id, passed: true } }))) continue;
    const made = await db.certificate.createMany({ data: [{ userId, courseId: c.id, code: 'FDA-' + randomBytes(6).toString('hex').toUpperCase() }], skipDuplicates: true });
    if (made.count) await log(userId, 'certificado', `Certificado de ${c.title}`);
  }
}

export interface SkillState { skill: string; solved: number; total: number; attempts: number; failed: number; level: 'sin empezar' | 'en práctica' | 'adquirida' | 'por reforzar' }
/** Habilidades a partir de intentos reales. */
export async function skills(userId: string): Promise<SkillState[]> {
  const [ex, solved, att] = await Promise.all([
    db.exercise.findMany({ where: { status: 'PUBLISHED' }, select: { id: true, skill: true } }),
    db.solvedExercise.findMany({ where: { userId, solvedAt: { not: null } }, select: { exerciseId: true } }),
    db.attempt.findMany({ where: { userId }, select: { exerciseId: true, passed: true }, orderBy: { createdAt: 'desc' }, take: 500 }),
  ]);
  const ok = new Set(solved.map((s) => s.exerciseId)), bySkill = new Map<string, SkillState>(), of = new Map<string, string>();
  for (const e of ex) {
    of.set(e.id, e.skill);
    const s = bySkill.get(e.skill) ?? { skill: e.skill, solved: 0, total: 0, attempts: 0, failed: 0, level: 'sin empezar' as const };
    s.total++; if (ok.has(e.id)) s.solved++; bySkill.set(e.skill, s);
  }
  for (const a of att) { const s = bySkill.get(of.get(a.exerciseId) ?? ''); if (s) { s.attempts++; if (!a.passed) s.failed++; } }
  for (const s of bySkill.values()) {
    if (!s.attempts) continue;
    s.level = s.solved >= 3 && s.solved / s.total >= 0.6 ? 'adquirida' : s.attempts >= 4 && s.failed / s.attempts > 0.6 ? 'por reforzar' : 'en práctica';
  }
  return [...bySkill.values()];
}
