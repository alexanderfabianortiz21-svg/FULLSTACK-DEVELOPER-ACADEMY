import { group, type Engine } from './types.ts';
type Case = [string, unknown];
/** Cabecera de la función o clase de la solución, con el cuerpo vacío: es el código inicial por defecto. */
const head = (solution: string) => {
  const py = /^(?:def \w+\(.*?\)(?: -> [^:]+)?:|class \w+(?:\(.*?\))?:)/.exec(solution);
  if (py) return `${py[0]}\n    # Escribe tu código aquí\n    pass`;
  const m = /^(?:(?:async )?function\*? ?\w+(?:<[^>]*>)?\(.*?\)(?:: [\w[\]| ]+)? \{|class \w+ \{)/.exec(solution);
  if (!m) throw new Error(`Indica un código inicial para: ${solution.slice(0, 60)}`);
  return `${m[0]}\n  \n}`;
};
/** Forma breve de declarar ejercicios de funciones. El código inicial se deduce de la solución. */
export function exercises(prefix: string, module: string, topic: string, prerequisites: string[], engine: Engine = 'JS') {
  const g = group({ prefix, module, topic, prerequisites, engine });
  const x = (title: string, skill: string, d: string, objective: string, statement: string, solution: string, cases: Case[], hints: string[], why: string, starter?: string, extra: Record<string, unknown>[] = []) =>
    g.fn(title, skill, d, objective, statement, starter ?? head(solution), cases, hints, solution, why, extra);
  return { x, list: g.list };
}
