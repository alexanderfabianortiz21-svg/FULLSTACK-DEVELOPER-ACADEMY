import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { AssessmentDef, LessonDef, Question } from './types.ts';
import { slugify } from './types.ts';

/** Lecciones y exámenes en Markdown. El formato está descrito en docs/CONTENIDO.md */
const dir = join(import.meta.dirname, '..', 'lecciones');

const bullets = (s: string) => s.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());
const pair = (s: string, n: number, where: string) => { const p = s.split(' :: ').map((x) => x.trim()); if (p.length !== n) throw new Error(`${where}: se esperaban ${n} partes en «${s}»`); return p; };

function questions(src: string, where: string): Question[] {
  return src.split(/^\? /m).slice(1).map((block) => {
    const [head, ...rest] = block.trim().split('\n');
    const right = rest.filter((l) => l.startsWith('* ')).map((l) => l.slice(2).trim()), wrong = rest.filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());
    const why = rest.find((l) => l.startsWith('~ '))?.slice(2).trim();
    if (right.length !== 1 || !wrong.length || !why) throw new Error(`${where}: pregunta incompleta «${head}»`);
    // La posición de la correcta depende del texto: estable entre importaciones y repartida entre preguntas.
    const at = [...head!].reduce((n, c) => (n * 31 + c.codePointAt(0)!) % 9973, 7) % (wrong.length + 1);
    return { q: head!.trim(), options: [...wrong.slice(0, at), right[0]!, ...wrong.slice(at)], answer: at, why };
  });
}

function sections(src: string) {
  const out: Record<string, string> = {}; let arg = '';
  // Solo los nombres de sección conocidos abren sección: un decorador de Python (@dataclass) es código.
  for (const part of src.split(/^@(?=(?:objetivos|explica|sirve|porque|como|diario|codigo|guiado|solo|proyecto|errores|terminos|resumen|recursos|quiz)\b)/m).slice(1)) {
    const nl = part.indexOf('\n'), [name, a] = part.slice(0, nl).trim().split(' ');
    out[name!] = part.slice(nl + 1).trim(); if (name === 'codigo') arg = a ?? 'text';
  }
  return { out, arg };
}

export const lessons: LessonDef[] = [];
export const assessments: AssessmentDef[] = [];

for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
  const src = readFileSync(join(dir, file), 'utf8').replaceAll('\r', '');
  for (const mod of src.split(/^=== /m).slice(1)) {
    const nl = mod.indexOf('\n'), module = mod.slice(0, nl).trim();
    const [body, exam] = mod.slice(nl + 1).split(/^@examen\n/m);
    for (const raw of body!.split(/^# /m).slice(1)) {
      const at = raw.indexOf('\n'), [title, min, ex] = raw.slice(0, at).split(' | ').map((x) => x.trim());
      const where = `${file} › ${title}`;
      const { out: s, arg } = sections(raw.slice(at + 1));
      const need = (k: string) => { if (!s[k]) throw new Error(`${where}: falta @${k}`); return s[k]!; };
      const code = s.codigo?.split('\n').map((l) => { const [line, note] = l.split(' ## '); return { line: line!.trimEnd(), note: note?.trim() ?? '' }; });
      const guided = need('guiado');
      lessons.push({
        slug: slugify(title!), module, title: title!, minutes: Number(min), exercises: ex ? ex.split(',').map((e) => e.trim()) : [],
        content: {
          objectives: bullets(need('objetivos')), explanation: need('explica'), purpose: need('sirve'), why: need('porque'), how: need('como'), everyday: need('diario'),
          ...(code && { code: { lang: arg, source: code.map((c) => c.line).join('\n'), lines: code.filter((c) => c.note).map((c) => ({ line: c.line.trim(), note: c.note })) } }),
          guided: { intro: guided.split('\n- ')[0]!.trim(), steps: bullets(guided) }, solo: need('solo'), project: need('proyecto'),
          mistakes: bullets(need('errores')).map((l) => { const [error, fix] = pair(l, 2, where); return { error, fix }; }),
          terms: bullets(need('terminos')).map((l) => { const [en, es, def] = pair(l, 3, where); return { en, es, def }; }),
          summary: bullets(need('resumen')), resources: s.recursos ? bullets(s.recursos).map((l) => { const [t, url] = pair(l, 2, where); return { title: t, url }; }) : [],
        },
        quiz: questions(need('quiz'), where),
      });
    }
    if (exam) {
      // Un módulo puede ampliar su examen desde otro archivo: las preguntas se suman al examen existente.
      const qs = questions(exam, `${file} › examen ${module}`), prev = assessments.find((a) => a.module === module);
      if (prev) prev.questions.push(...qs); else assessments.push({ slug: `examen-${module}`, module, title: 'Examen del módulo', questions: qs });
    }
  }
}
