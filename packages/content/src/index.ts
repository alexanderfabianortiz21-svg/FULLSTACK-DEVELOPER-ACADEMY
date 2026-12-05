import { courses, technologies } from './curriculum.ts';
import { free } from './free.ts';
import { js } from './js.ts';
import { assessments as exams, lessons } from './lessons.ts';
import { logic1 } from './logic1.ts';
import { logic2 } from './logic2.ts';
import { more } from './more.ts';
import { avanzado } from './avanzado.ts';
import { ingenieria } from './ingenieria.ts';
import { matematicas } from './matematicas.ts';
import { projects } from './projects.ts';

export * from './types.ts';
// Los primeros ejercicios de cada tecnología se asignan a su módulo según la habilidad que desarrollan.
const MODULE: Record<string, string> = {
  'HTML básico': 'documentos-y-texto', 'HTML enlaces': 'documentos-y-texto', Formularios: 'tablas-y-formularios', Accesibilidad: 'html-profesional', 'HTML semántico': 'html-profesional',
  'CSS básico': 'fundamentos-de-css', 'Box Model': 'fundamentos-de-css', Flexbox: 'maquetacion', 'CSS Grid': 'maquetacion', 'Responsive Design': 'maquetacion',
  'Métodos de arrays': 'datos-y-colecciones', Destructuring: 'datos-y-colecciones', 'Spread y Rest': 'datos-y-colecciones', JSON: 'datos-y-colecciones', Closures: 'como-piensa-javascript', Clases: 'como-piensa-javascript', 'Async/Await': 'asincronia-y-modulos',
  'Tipos básicos': 'tipos-esenciales', Interfaces: 'tipos-esenciales', 'Union Types': 'tipos-esenciales', Generics: 'tipos-avanzados',
};
for (const e of free) e.module = e.engine === 'SQL' ? 'sql-con-postgresql' : MODULE[e.skill] ?? null;

const titles = new Map(courses.flatMap((c) => c.modules.map((m) => [m.slug, m.title] as const)));
export const assessments = exams.map((a) => ({ ...a, title: `Examen: ${titles.get(a.module) ?? a.module}` }));
export const exercises = [...logic1, ...logic2, ...js, ...free, ...more, ...avanzado, ...ingenieria, ...matematicas];
export { courses, lessons, projects, technologies };
