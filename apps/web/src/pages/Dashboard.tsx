import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Badge, button, Card, Load, Page, Progress } from '@/components/ui';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/store';
import { cn, date, duration } from '@/lib/utils';

interface Mod { title: string; slug: string; status: string; unlocked: boolean; mastered: boolean; lessonsDone: number; lessonsTotal: number }
interface D {
  progress: number; points: number; level: string; nextLevel: { name: string; at: number } | null; current: (Mod & { course: string; courseOrder: number; summary: string; requiredDone: number; requiredTotal: number }) | null; goals: { text: string; to: string }[];
  lessonsDone: number; lessonsTotal: number; exercisesDone: number; exercisesTotal: number; projects: { started: number; approved: number }; studySeconds: number; days: { day: string; seconds: number }[]; results: { title: string; score: number; passed: boolean; createdAt: string }[];
  skills: { skill: string; level: string; solved: number; total: number }[]; activity: { type: string; detail: string; createdAt: string }[]; certificates: { code: string; course: string }[]; route: { order: number; title: string; modules: Mod[] }[];
}
const TYPE: Record<string, string> = { leccion: 'Lección completada', ejercicio: 'Ejercicio resuelto', examen: 'Examen', proyecto: 'Proyecto', certificado: 'Certificado' };
const TONE = { adquirida: 'ok', 'en práctica': 'info', 'por reforzar': 'bad', 'sin empezar': 'mute' } as const;

function Week({ days }: { days: D['days'] }) {
  const list = Array.from({ length: 14 }, (_, i) => { const day = new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10); return { day, s: days.find((d) => d.day === day)?.seconds ?? 0 }; });
  const max = Math.max(1800, ...list.map((d) => d.s));
  return <ul className="flex h-32 items-end gap-1" aria-label="Tiempo de estudio de los últimos 14 días">{list.map((d) => <li key={d.day} className="flex h-full flex-1 flex-col justify-end" title={`${d.day}: ${duration(d.s)}`}><span className="sr-only">{d.day}: {duration(d.s)}</span><span aria-hidden className={cn('rounded-t', d.s ? 'bg-tiza' : 'bg-raise')} style={{ height: `${Math.max(3, (d.s / max) * 100)}%` }} /></li>)}</ul>;
}
export default function Dashboard() {
  const q = useApi<D>('/dashboard'), name = useSession((s) => s.user?.displayName);
  return <Load q={q}>{(d) => (
    <Page title={`Hola, ${name}`} intro={d.current ? `Etapa ${d.current.courseOrder}: ${d.current.course}` : 'Has dominado todos los módulos publicados.'}>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card className="grid content-between gap-6 p-6 sm:p-8">
          {d.current ? <><div><p className="text-mute">Módulo actual</p><h2 className="mt-1 text-3xl">{d.current.title}</h2><p className="mt-2 text-mute">{d.current.summary}</p></div>
            <div className="grid gap-3"><p>Lecciones {d.current.lessonsDone} de {d.current.lessonsTotal} y ejercicios obligatorios {d.current.requiredDone} de {d.current.requiredTotal}</p>{d.goals[0] && <div><Link to={d.goals[0].to} className={button({ className: 'h-auto py-2' })}>Continuar: {d.goals[0].text}<ArrowRight className="size-5 shrink-0" aria-hidden /></Link></div>}</div></>
            : <div className="grid gap-3"><h2 className="text-3xl">Ruta dominada</h2><p>Sigue con proyectos y evaluaciones finales.</p><div><Link to="/proyectos" className={button()}>Ver proyectos</Link></div></div>}
        </Card>
        <Card className="grid gap-4"><div><p className="text-mute">Progreso general</p><p className="font-display text-5xl font-bold">{d.progress} %</p></div><Progress value={d.progress} label="Progreso general" />
          <div><p><strong>{d.level}</strong>, {d.points} puntos</p>{d.nextLevel && <p className="text-mute">Faltan {d.nextLevel.at - d.points} para {d.nextLevel.name}</p>}</div></Card>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-line lg:grid-cols-4">{([['Lecciones', `${d.lessonsDone} de ${d.lessonsTotal}`], ['Ejercicios', `${d.exercisesDone} de ${d.exercisesTotal}`], ['Proyectos', `${d.projects.started} iniciados, ${d.projects.approved} aprobados`], ['Estudio', duration(d.studySeconds)]] as const).map(([k, v]) => <div key={k} className="bg-panel p-4"><dt className="text-mute">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>
      <Card><h2 className="mb-4 text-xl">Tu ruta hasta Full-Stack</h2>
        <ol className="flex gap-0 overflow-x-auto pb-2">{d.route.map((c) => { const done = c.modules.every((m) => m.mastered), on = c.modules.some((m) => m.unlocked && !m.mastered); return <li key={c.order} className="relative min-w-28 flex-1 pt-7 pr-3"><span aria-hidden className={cn('absolute top-2.5 left-0 h-0.5 w-full', done ? 'bg-tiza' : 'bg-line')} /><span aria-hidden className={cn('absolute top-0.5 left-0 size-5 rounded-full border-3', done ? 'border-tiza bg-tiza' : on ? 'border-tiza bg-bg' : 'border-line bg-panel')} /><span className="text-sm text-mute">Etapa {c.order}</span><p className={cn('text-sm leading-snug', on ? 'font-bold' : !done && 'text-mute')}>{c.title}</p><span className="sr-only">{done ? 'dominada' : on ? 'en curso' : 'bloqueada'}</span></li>; })}</ol>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><h2 className="mb-3 text-xl">Próximos objetivos</h2>{d.goals.length ? <ul className="grid gap-1">{d.goals.map((g) => <li key={g.text}><Link to={g.to} className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-2 hover:bg-raise">{g.text}<ArrowRight className="size-4 shrink-0" aria-hidden /></Link></li>)}</ul> : <p className="text-mute">Sin objetivos pendientes.</p>}</Card>
        <Card><h2 className="mb-3 text-xl">Últimos 14 días</h2><Week days={d.days} /></Card>
        <Card><h2 className="mb-3 text-xl">Habilidades</h2>{d.skills.length ? <ul className="grid gap-2">{d.skills.map((s) => <li key={s.skill} className="flex flex-wrap justify-between gap-2"><span>{s.skill} <span className="text-mute">{s.solved} de {s.total}</span></span><Badge tone={TONE[s.level as keyof typeof TONE]}>{s.level}</Badge></li>)}</ul> : <p className="text-mute">Aparecerán cuando hagas tus primeros ejercicios.</p>}</Card>
        <Card><h2 className="mb-3 text-xl">Calificaciones</h2>{d.results.length ? <ul className="grid gap-2">{d.results.map((r, i) => <li key={i} className="flex justify-between gap-3"><span>{r.title}</span><Badge tone={r.passed ? 'ok' : 'bad'}>{r.score} %</Badge></li>)}</ul> : <p className="text-mute">Todavía no has hecho exámenes.</p>}</Card>
        <Card className="lg:col-span-2"><h2 className="mb-3 text-xl">Actividad</h2>{d.activity.length ? <ul className="grid gap-2">{d.activity.map((a, i) => <li key={i} className="flex flex-wrap justify-between gap-x-4"><span><span className="text-mute">{TYPE[a.type] ?? a.type}:</span> {a.detail}</span><time className="text-mute">{date(a.createdAt)}</time></li>)}</ul> : <p className="text-mute">Tu historial comenzará con la primera lección.</p>}</Card>
      </div>
    </Page>)}</Load>;
}
