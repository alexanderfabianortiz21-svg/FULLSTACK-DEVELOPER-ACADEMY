import { Link } from 'react-router';
import { Badge, Load, Page, Progress } from '@/components/ui';
import { useApi } from '@/lib/api';
import { LEVEL, REVIEW } from '@/lib/utils';

export interface P { slug: string; title: string; level: string; summary: string; content: { goal: string; requirements: string[]; skills: string[]; phases: { name: string; tasks: string[] }[]; criteria: string[] }; submission: { checklist: number[]; repoUrl: string; demoUrl: string; notes: string; status: string | null; feedback: string } | null }
export const tone = (s: string) => (s === 'APPROVED' ? 'ok' : s === 'CHANGES_REQUESTED' ? 'bad' : 'info') as 'ok' | 'bad' | 'info';
export const tasks = (p: P) => p.content.phases.reduce((n, f) => n + f.tasks.length, 0);

export default function Projects() {
  const q = useApi<P[]>('/projects');
  return <Page title="Proyectos" intro="Constrúyelos en tu propio equipo, marca cada fase y entrega tu repositorio para que lo revisen."><Load q={q}>{(ps) => <div className="grid gap-10">{Object.entries(LEVEL).map(([k, name]) => <section key={k}><h2 className="mb-3 text-2xl">Nivel {name.toLowerCase()}</h2><ul className="divide-y overflow-hidden rounded-xl border bg-panel">{ps.filter((p) => p.level === k).map((p) => {
    const done = p.submission?.checklist.length ?? 0;
    return <li key={p.slug}><Link to={`/proyecto/${p.slug}`} className="grid gap-2 px-4 py-4 hover:bg-raise sm:grid-cols-[1fr_12rem] sm:items-center"><div><span className="text-lg font-bold">{p.title}</span><p className="text-mute">{p.summary}</p></div>{p.submission && <div className="grid gap-2">{p.submission.status && <div><Badge tone={tone(p.submission.status)}>{REVIEW[p.submission.status]}</Badge></div>}<Progress value={(done / tasks(p)) * 100} label={`Avance de ${p.title}`} /><span className="text-sm text-mute">{done} de {tasks(p)} tareas</span></div>}</Link></li>;
  })}</ul></section>)}</div>}</Load></Page>;
}
