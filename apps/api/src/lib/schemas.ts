import { z } from 'zod';
// Contrato del contenido educativo: lo usan la importación inicial y el panel administrativo.
const s = z.string().trim().min(1);
export const questionSchema = z.object({ q: s, options: z.array(s).min(2).max(6), answer: z.number().int().min(0), why: s }).refine((q) => q.answer < q.options.length, 'La respuesta correcta no existe entre las opciones');
export const contentSchema = z.object({
  objectives: z.array(s).min(1),
  explanation: s, purpose: s, why: s, how: s, everyday: s,
  code: z.object({ lang: z.string(), source: s, lines: z.array(z.object({ line: s, note: s })).min(1) }).optional(),
  guided: z.object({ intro: s, steps: z.array(s).min(1) }),
  solo: s, project: s,
  mistakes: z.array(z.object({ error: s, fix: s })).min(1),
  terms: z.array(z.object({ en: s, es: s, def: s })).min(1),
  summary: z.array(s).min(1),
  resources: z.array(z.object({ title: s, url: z.url({ protocol: /^https$/ }) })),
});
export type LessonContent = z.infer<typeof contentSchema>;
const name = { name: z.string().optional(), hidden: z.boolean().optional() };
export const testsSchema = z.array(z.union([
  z.object({ ...name, src: s, msg: s, not: z.boolean().optional() }).strict(),
  z.object({ ...name, call: s, vars: z.record(z.string(), z.unknown()).optional(), eq: z.unknown().optional(), throws: z.boolean().optional() }).strict(),
  z.object({ ...name, vars: z.record(z.string(), z.unknown()).optional(), out: z.string() }).strict(),
  z.object({ ...name, setup: s }).strict(),
  z.object({ ...name, check: z.string().optional(), rows: z.array(z.array(z.unknown())), ordered: z.boolean().optional() }).strict(),
  z.object({ ...name, sel: s, count: z.number().optional(), min: z.number().optional(), text: z.string().optional(), attr: z.string().optional(), value: z.string().optional(), prop: z.string().optional(), media: z.boolean().optional(), msg: z.string().optional() }).strict(),
])).min(1);
export const phasesSchema = z.object({ goal: s, requirements: z.array(s).min(1), skills: z.array(s), phases: z.array(z.object({ name: s, tasks: z.array(s).min(1) })).min(1), criteria: z.array(s).min(1) });
