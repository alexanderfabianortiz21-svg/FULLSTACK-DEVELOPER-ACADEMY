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
    <Card className={cn('grid gap-4', !m.unlocked && 'border-dashed')}>
      <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-xl">{m.title}</h3>{m.mastered ? <Badge tone="ok"><Check className="size-4" aria-hidden />Dominado</Badge> : m.unlocked ? <Badge tone="tiza">En curso</Badge> : <Badge><Lock className="size-4" aria-hidden />{m.status === 'DRAFT' ? 'En preparación' : 'Bloqueado'}</Badge>}</div>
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
    <Load q={q}>{(cs) => <ol className="relative grid gap-10 border-l-3 pl-6 sm:pl-9">{cs.map((c) => {
      const open = c.modules.some((m) => m.unlocked && !m.mastered);
      return <li key={c.id} className="relative"><span aria-hidden className={cn('absolute top-1 -left-[2.15rem] size-5 rounded-full border-3 sm:-left-[2.9rem]', c.mastered ? 'border-tiza bg-tiza' : open ? 'border-tiza bg-bg' : 'bg-bg')} />
        <details open={open}><summary className="list-none"><span className="text-mute">Etapa {c.order}</span><h2 className="text-2xl">{c.title}</h2><p className="text-mute">{c.summary} {c.modules.length} módulos, {c.modules.filter((m) => m.mastered).length} dominados.</p></summary><div className="mt-4 grid gap-4">{c.modules.map((m) => <Module key={m.id} m={m} />)}</div></details></li>;
    })}</ol>}</Load>
  </Page>;
}
