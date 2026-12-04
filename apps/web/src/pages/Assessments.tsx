import { Lock } from 'lucide-react';
import { Link } from 'react-router';
import { Badge, button, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';
import { date } from '@/lib/utils';

interface A { slug: string; title: string; passScore: number; questions: number; course: string | null; final: boolean; ready: boolean; missing: { lessons: number; exercises: number } | null; results: { score: number; passed: boolean; createdAt: string }[] }
function Group({ title, list }: { title: string; list: A[] }) {
  return <section><h2 className="mb-3 text-2xl">{title}</h2><ul className="divide-y overflow-hidden rounded-xl border bg-panel">{list.map((a) => <li key={a.slug} className="grid gap-3 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="font-bold">{a.title}</p><p className="text-mute">{a.questions} preguntas, se aprueba con {a.passScore} %</p>{a.results.length > 0 && <ul className="mt-2 flex flex-wrap gap-2">{a.results.slice(0, 6).map((r, i) => <li key={i}><Badge tone={r.passed ? 'ok' : 'bad'}>{r.score} %, {date(r.createdAt)}</Badge></li>)}</ul>}</div>
    {a.ready ? <Link to={`/evaluacion/${a.slug}`} className={button({ variant: a.results.some((r) => r.passed) ? 'line' : 'solid' })}>{a.results.length ? 'Repetir' : 'Comenzar'}</Link> : <span className="flex items-center gap-2 text-mute"><Lock className="size-4" aria-hidden />{a.final ? 'Domina la etapa' : a.missing && a.missing.lessons + a.missing.exercises > 0 ? `Faltan ${a.missing.lessons} lecciones y ${a.missing.exercises} ejercicios` : 'Módulo bloqueado'}</span>}</li>)}</ul></section>;
}
export default function Assessments() {
  const q = useApi<A[]>('/assessments');
  return <Page title="Evaluaciones" intro="El examen de cada módulo comprueba que lo dominas. La evaluación final de una etapa emite su certificado."><Load q={q}>{(as) => <div className="grid gap-10"><Group title="Exámenes de módulo" list={as.filter((a) => !a.final)} /><Group title="Evaluaciones finales" list={as.filter((a) => a.final)} /></div>}</Load></Page>;
}
