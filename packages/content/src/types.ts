export type Engine = 'JS' | 'TS' | 'HTML' | 'SQL' | 'PY';
export type Diff = 'ABSOLUTE_BEGINNER' | 'BEGINNER' | 'BASIC' | 'INTERMEDIATE' | 'ADVANCED' | 'PROFESSIONAL';
export interface ExerciseDef {
  slug: string; module: string | null; title: string; engine: Engine; topic: string; skill: string; difficulty: Diff; required: boolean; points: number;
  statement: string; objective: string; prerequisites: string[]; sampleInput: string; sampleOutput: string; starter: string; tests: Record<string, unknown>[]; hints: string[]; solution: string; explanation: string;
}
export interface Question { q: string; options: string[]; answer: number; why: string }
export interface LessonDef { slug: string; module: string; title: string; minutes: number; content: Record<string, unknown>; quiz: Question[]; exercises: string[] }
export interface ModuleDef { slug: string; title: string; summary: string; topics: string[] }
export interface CourseDef { slug: string; order: number; title: string; summary: string; modules: ModuleDef[] }
export interface ProjectDef { slug: string; title: string; level: 'INITIAL' | 'BASIC' | 'INTERMEDIATE' | 'ADVANCED'; summary: string; content: Record<string, unknown> }
export interface AssessmentDef { slug: string; module: string; title: string; questions: Question[] }

export const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const q = (text: string, options: string[], answer: number, why: string): Question => ({ q: text, options, answer, why });

const DIFF: Record<string, [Diff, number]> = { a: ['ABSOLUTE_BEGINNER', 10], p: ['BEGINNER', 15], b: ['BASIC', 20], i: ['INTERMEDIATE', 30], v: ['ADVANCED', 45], r: ['PROFESSIONAL', 60] };
export type Vars = Record<string, unknown>;
const show = (v: unknown) => JSON.stringify(v);

interface Group { prefix: string; module: string | null; topic: string; prerequisites: string[]; engine?: Engine }
/** Fábrica de ejercicios de un mismo grupo. `d` lleva la dificultad y, con "!", marca los obligatorios. */
export function group(g: Group) {
  const list: ExerciseDef[] = [];
  const add = (title: string, skill: string, d: string, objective: string, statement: string, x: { starter: string; tests: Record<string, unknown>[]; sampleInput: string; sampleOutput: string }, hints: string[], solution: string, explanation: string, engine: Engine) => {
    const [difficulty, points] = DIFF[d[0]!]!;
    list.push({ slug: `${g.prefix}-${slugify(title)}`, module: g.module, title, engine, topic: g.topic, skill, difficulty, points, required: d.endsWith('!'), statement, objective, prerequisites: g.prerequisites, hints, solution: solution.trim(), explanation, ...x });
  };
  const engine = g.engine ?? 'JS';
  return {
    list,
    /** Programa con datos de entrada ya creados; se califica lo que muestra por consola. */
    io(title: string, skill: string, d: string, objective: string, statement: string, cases: [Vars, string][], hints: string[], solution: string, explanation: string, extra: Record<string, unknown>[] = []) {
      const [v, out] = cases[0]!; const names = Object.keys(v); const note = engine === 'PY' ? '#' : '//';
      add(title, skill, d, objective, statement, {
        starter: names.length ? `${note} Ya existen estos datos: ${names.join(', ')}\n\n` : `${note} Escribe tu programa aquí\n\n`,
        tests: [...cases.map(([vars, o], i) => ({ vars, out: o, ...(i >= 2 ? { hidden: true } : {}) })), ...extra],
        sampleInput: names.map((n) => `${n} = ${show(v[n])}`).join('\n'), sampleOutput: out,
      }, hints, solution, explanation, engine);
    },
    /** Función que el estudiante debe completar; se califica por lo que devuelve. */
    fn(title: string, skill: string, d: string, objective: string, statement: string, starter: string, cases: [string, unknown][], hints: string[], solution: string, explanation: string, extra: Record<string, unknown>[] = []) {
      add(title, skill, d, objective, statement, {
        starter, tests: [...cases.map(([call, eq], i) => (eq === Error ? { call, throws: true } : { call, eq, ...(i >= 3 ? { hidden: true } : {}) })), ...extra],
        sampleInput: cases[0]![0], sampleOutput: cases[0]![1] === Error ? 'Lanza un error' : show(cases[0]![1]),
      }, hints, solution, explanation, engine);
    },
    raw(title: string, skill: string, d: string, objective: string, statement: string, starter: string, tests: Record<string, unknown>[], sampleOutput: string, hints: string[], solution: string, explanation: string) {
      add(title, skill, d, objective, statement, { starter, tests, sampleInput: '', sampleOutput }, hints, solution, explanation, engine);
    },
  };
}
