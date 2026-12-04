import { Check, Lock } from 'lucide-react';
import { Link } from 'react-router';
import { Badge, Card, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';
import { cn } from '@/lib/utils';

interface Mod { id: string; slug: string; title: string; summary: string; topics: string[]; status: string; unlocked: boolean; mastered: boolean; requiredTotal: number; requiredDone: number; exercisesTotal: number; exercisesDone: number; assessmentSlug: string | null; assessmentPassed: boolean; bestScore: number | null; lessonsTotal: number; lessonsDone: number; lessons: { slug: string; title: string; minutes: number; done: boolean; unlocked: boolean }[] }
interface Course { id: string; order: number; title: string; summary: string; mastered: boolean; modules: Mod[] }
const link = 'text-info underline';

function Module({ m }: { m: Mod }) {
  const ready = m.lessonsDone === m.lessonsTotal && m.requiredDone === m.requiredTotal;
  return (
    <Card className={cn('grid gap-4', !m.unlocked && 'border-dashed bg-transparent', m.unlocked && !m.mastered && 'elevado')}>
      <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-xl sm:text-2xl">{m.title}</h3>{m.mastered ? <Badge tone="ok"><Check className="size-4" aria-hidden />Dominado</Badge> : m.unlocked ? <Badge tone="tiza">En curso</Badge> : <Badge><Lock className="size-4" aria-hidden />{m.status === 'DRAFT' ? 'En preparación' : 'Bloqueado'}</Badge>}</div>
      <p className="text-mute">{m.summary} <span>{m.topics.join(', ')}.</span></p>
      {m.unlocked && <>
        <ul className="grid gap-1">{m.lessons.map((l) => <li key={l.slug}>{l.unlocked ? <Link to={`/leccion/${l.slug}`} className="flex min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-raise">{l.done ? <Check className="size-5 shrink-0 text-ok" aria-label="Completada" /> : <span className="size-5 shrink-0 rounded-full border-2 border-tiza" aria-hidden />}<span className="flex-1">{l.title}</span><span className="text-mute">{l.minutes} min</span></Link> : <span className="flex min-h-11 items-center gap-3 px-2 text-mute"><Lock className="size-5" aria-label="Bloqueada" />{l.title}</span>}</li>)}</ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-3">
          {m.exercisesTotal > 0 && <Link className={link} to={`/ejercicios?modulo=${encodeURIComponent(m.title)}`}>Ejercicios: {m.exercisesDone} de {m.exercisesTotal}{m.requiredTotal > 0 && ` (obligatorios ${m.requiredDone} de ${m.requiredTotal})`}</Link>}
          {m.assessmentSlug && (ready ? <Link className={link} to={`/evaluacion/${m.assessmentSlug}`}>{m.assessmentPassed ? 'Examen aprobado' : 'Hacer el examen'}{m.bestScore !== null && ` (${m.bestScore} %)`}</Link> : <span className="text-mute">Examen: completa antes lecciones y obligatorios</span>)}
        </div></>}
    </Card>
  );
}
export default function Ruta() {
  const q = useApi<Course[]>('/curriculum');
  return <Page title="Ruta de aprendizaje" intro="Un módulo se domina al completar sus lecciones, resolver los ejercicios obligatorios y aprobar el examen. Entonces se abre el siguiente.">
    <Load q={q}>{(cs) => <ol className="relative grid gap-12 pl-12 sm:pl-16"><span aria-hidden className="absolute top-4 bottom-4 left-[1.05rem] w-[3px] rounded-full bg-line" />{cs.map((c) => {
      const open = c.modules.some((m) => m.unlocked && !m.mastered), n = c.modules.filter((m) => m.mastered).length;
      return <li key={c.id} className="relative">{c.mastered && <span aria-hidden className="absolute top-4 -bottom-12 -left-[1.95rem] w-[3px] bg-tiza sm:-left-[2.95rem]" />}<span aria-hidden className={cn('cifra absolute top-0 -left-12 grid size-9 place-items-center rounded-full border-3 text-sm sm:-left-16', c.mastered ? 'border-tiza bg-tiza text-on-tiza' : open ? 'border-tiza bg-bg text-tiza shadow-[0_0_0_6px_color-mix(in_oklab,var(--tiza)_22%,transparent)]' : 'bg-bg text-mute')}>{c.order}</span>
        <details open={open} className="group"><summary className="list-none rounded-lg"><span className="text-sm text-mute">Etapa {c.order} · {n} de {c.modules.length} módulos dominados</span><h2 className={cn('mt-0.5 text-2xl', open && 'sm:text-4xl')}>{c.title}</h2><p className="mt-1 max-w-[70ch] text-mute">{c.summary}</p></summary><div className="mt-5 grid gap-4">{c.modules.map((m) => <Module key={m.id} m={m} />)}</div></details></li>;
    })}</ol>}</Load>
  </Page>;
}
