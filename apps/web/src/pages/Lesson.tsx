import { ArrowLeft, ArrowRight, Bot, Check } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { Chat } from '@/components/Chat';
import { Quiz, type GradeItem } from '@/components/Quiz';
import { Alert, Badge, Button, button, Load, Md, Modal, Page } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { cn, DIFF } from '@/lib/utils';

interface L {
  slug: string; title: string; minutes: number; status: string; quiz: { q: string; options: string[] }[]; module: { title: string }; course: { title: string; order: number };
  content: { objectives: string[]; explanation: string; purpose: string; why: string; how: string; everyday: string; code?: { lang: string; source: string; lines: { line: string; note: string }[] }; guided: { intro: string; steps: string[] }; solo: string; project: string; mistakes: { error: string; fix: string }[]; terms: { en: string; es: string; def: string }[]; summary: string[]; resources: { title: string; url: string }[] };
  exercises: { slug: string; title: string; difficulty: string; solved: boolean }[]; prev: { slug: string; title: string } | null; next: { slug: string; title: string } | null;
}
const S = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => <section id={id} className="grid scroll-mt-8 grid-cols-[minmax(0,1fr)] gap-3 border-t pt-6 [&>h3]:mt-4"><h2 className="text-2xl">{title}</h2>{children}</section>;
const INDEX = [['explicacion', 'Explicación'], ['ejemplo', 'Ejemplos'], ['guiado', 'Ejercicio guiado'], ['practica', 'Práctica'], ['errores', 'Errores y términos'], ['evaluacion', 'Evaluación']] as const;

/** Índice lateral que marca la sección que se está leyendo. */
function Index() {
  const [on, setOn] = useState<string>(INDEX[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setOn(e.target.id); }, { rootMargin: '-15% 0px -75% 0px' });
    INDEX.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return <nav aria-label="En esta lección" className="sticky top-8 hidden self-start xl:block"><ul className="grid border-l">{INDEX.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={on === id ? 'location' : undefined} className={cn('-ml-px block border-l py-1.5 pl-4 transition-colors', on === id ? 'border-tiza font-bold text-tiza' : 'border-transparent text-mute hover:text-ink')}>{t}</a></li>)}</ul></nav>;
}
export default function Lesson() { const { slug } = useParams(); return <View key={slug} slug={slug!} />; }
function View({ slug }: { slug: string }) {
  const q = useApi<L>(`/lessons/${slug}`);
  const [chat, setChat] = useState(false), [done, setDone] = useState<Set<number>>(new Set()), [passed, setPassed] = useState(false);
  return <Load q={q}>{(l) => {
    const c = l.content, complete = l.status === 'COMPLETED' || passed;
    return (
      <Page title={l.title} intro={`Etapa ${l.course.order}, ${l.module.title}. Unos ${l.minutes} minutos.`} actions={<div className="flex items-center gap-3">{complete && <Badge tone="ok"><Check className="size-4" aria-hidden />Completada</Badge>}<Button variant="line" onClick={() => setChat(true)}><Bot className="size-5" aria-hidden />Preguntar</Button></div>}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,1fr)_13rem]">
          <article className="grid grid-cols-[minmax(0,1fr)] gap-8">
            <div><h2 className="mb-2 text-xl">Al terminar podrás</h2><ul className="grid gap-1">{c.objectives.map((o) => <li key={o} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-tiza" aria-hidden />{o}</li>)}</ul></div>
            <S id="explicacion" title="Explicación"><Md>{c.explanation}</Md><h3 className="text-lg">Para qué sirve</h3><Md>{c.purpose}</Md><h3 className="text-lg">Por qué existe</h3><Md>{c.why}</Md><h3 className="text-lg">Cómo funciona por dentro</h3><Md>{c.how}</Md></S>
            <S id="ejemplo" title="En la vida cotidiana"><Md>{c.everyday}</Md>{c.code && <><h3 className="text-lg">El código</h3><pre className="overflow-x-auto rounded-lg border bg-panel p-4 font-mono text-[.95rem]" tabIndex={0}><code>{c.code.source}</code></pre><h3 className="text-lg">Línea por línea</h3><dl className="grid gap-3">{c.code.lines.map((x, i) => <div key={i} className="grid grid-cols-[minmax(0,1fr)] gap-1 rounded-lg bg-raise p-3 md:grid-cols-2 md:gap-4"><dt className="overflow-x-auto font-mono text-sm"><code>{x.line}</code></dt><dd>{x.note}</dd></div>)}</dl></>}</S>
            <S id="guiado" title="Ejercicio guiado"><Md>{c.guided.intro}</Md><ul className="grid gap-1">{c.guided.steps.map((s, i) => <li key={s}><label className="flex min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-raise"><input type="checkbox" className="size-5 accent-(--tiza)" checked={done.has(i)} onChange={() => setDone((d) => { const n = new Set(d); if (!n.delete(i)) n.add(i); return n; })} /><span>{s}</span></label></li>)}</ul></S>
            <S id="practica" title="Ahora sin ayuda"><Md>{c.solo}</Md><h3 className="text-lg">Proyecto pequeño</h3><Md>{c.project}</Md>{l.exercises.length > 0 && <><h3 className="text-lg">Ejercicios con corrección automática</h3><ul className="grid gap-2">{l.exercises.map((e) => <li key={e.slug}><Link to={`/ejercicio/${e.slug}`} className="group flex min-h-12 items-center gap-3 rounded-lg border bg-panel px-4 py-2 transition-colors hover:border-tiza hover:bg-raise">{e.solved ? <Check className="size-5 shrink-0 text-ok" aria-label="Resuelto" /> : <span className="size-5 shrink-0 rounded-full border-2 border-tiza" aria-hidden />}<span className="grid min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-3"><span className="font-bold">{e.title}</span><span className="text-sm text-mute">{DIFF[e.difficulty]}</span></span><ArrowRight className="size-4 shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-tiza" aria-hidden /></Link></li>)}</ul></>}</S>
            <S id="errores" title="Errores comunes"><dl className="grid gap-3">{c.mistakes.map((m) => <div key={m.error}><dt className="font-bold text-bad">{m.error}</dt><dd>{m.fix}</dd></div>)}</dl><h3 className="text-lg">Términos en inglés</h3><dl className="grid gap-2">{c.terms.map((t) => <div key={t.en}><dt className="inline font-bold"><span lang="en">{t.en}</span> ({t.es}): </dt><dd className="inline">{t.def}</dd></div>)}</dl><h3 className="text-lg">Resumen</h3><ul className="list-disc pl-5">{c.summary.map((s) => <li key={s}>{s}</li>)}</ul>{c.resources.length > 0 && <><h3 className="text-lg">Para profundizar</h3><ul>{c.resources.map((r) => <li key={r.url}><a className="text-info underline" href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a></li>)}</ul></>}</S>
            <S id="evaluacion" title="Comprueba lo aprendido"><p className="text-mute">Acierta todas para completar la lección. Puedes repetir las veces que necesites.</p>
              <Quiz questions={l.quiz} submit={async (answers) => { const r = await api<{ score: number; completed: boolean; items: GradeItem[] }>(`/lessons/${l.slug}/quiz`, 'POST', { answers }); if (r.completed) setPassed(true); return { ...r, passed: r.completed }; }} />
              {complete && <Alert tone="ok">Lección completada. {l.next ? 'Ya puedes continuar.' : 'Resuelve los obligatorios y haz el examen del módulo en la Ruta.'}</Alert>}</S>
            <nav aria-label="Lecciones" className="flex flex-wrap justify-between gap-3 border-t pt-6">{l.prev ? <Link className={button({ variant: 'line' })} to={`/leccion/${l.prev.slug}`}><ArrowLeft className="size-4" aria-hidden />{l.prev.title}</Link> : <span />}{l.next && complete ? <Link className={button()} to={`/leccion/${l.next.slug}`}>{l.next.title}<ArrowRight className="size-4" aria-hidden /></Link> : <Link className={button({ variant: complete ? 'solid' : 'line' })} to="/ruta">Volver a la ruta</Link>}</nav>
          </article>
          <Index />
        </div>
        <Modal side="right" title="Profesor IA" open={chat} onOpenChange={setChat}><Chat context={() => ({ lesson: l.slug })} ideas={['Explícame esta lección de otra forma', 'Dame otro ejemplo cotidiano', 'Hazme una pregunta para comprobar si entendí']} /></Modal>
      </Page>);
  }}</Load>;
}
