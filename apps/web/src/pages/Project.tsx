import { useState } from 'react';
import { useParams } from 'react-router';
import { Alert, Badge, Button, Card, Field, Load, Page, Progress } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { LEVEL, REVIEW } from '@/lib/utils';
import { tasks, tone, type P } from './Projects';

function View({ p }: { p: P }) {
  const s = p.submission;
  const [check, setCheck] = useState(new Set(s?.checklist ?? [])), [f, setF] = useState({ repoUrl: s?.repoUrl ?? '', demoUrl: s?.demoUrl ?? '', notes: s?.notes ?? '' });
  const [status, setStatus] = useState(s?.status ?? null), [msg, setMsg] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState('');
  const total = tasks(p);
  const save = async (submit: boolean, list = check) => {
    setBusy(submit ? 'submit' : 'save'); setError(''); setMsg('');
    try { const r = await api<{ status: string | null }>(`/projects/${p.slug}`, 'PUT', { checklist: [...list], ...f, submit }); setStatus(r.status); setMsg(submit ? 'Proyecto entregado para revisión.' : 'Avance guardado.'); } catch (e) { setError((e as Error).message); } finally { setBusy(''); }
  };
  let n = 0;
  return (
    <Page title={p.title} intro={p.content.goal} actions={<div className="flex gap-2"><Badge>{LEVEL[p.level]}</Badge>{status && <Badge tone={tone(status)}>{REVIEW[status]}</Badge>}</div>}>
      {s?.feedback && <Alert tone="info"><strong>Comentarios de la revisión: </strong>{s.feedback}</Alert>}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid content-start gap-6"><div className="grid gap-2"><Progress value={(check.size / total) * 100} label="Avance" /><p className="text-mute">{check.size} de {total} tareas</p></div>
          {p.content.phases.map((ph) => <section key={ph.name}><h2 className="mb-1 text-xl">{ph.name}</h2><ul>{ph.tasks.map((t) => { const i = n++; return <li key={i}><label className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1 hover:bg-raise"><input type="checkbox" className="size-5 shrink-0 accent-(--tiza)" checked={check.has(i)} onChange={() => { const x = new Set(check); if (!x.delete(i)) x.add(i); setCheck(x); }} /><span>{t}</span></label></li>; })}</ul></section>)}</div>
        <div className="grid content-start gap-4"><Card className="grid gap-4"><div><h2 className="mb-2 text-xl">Requisitos</h2><ul className="list-disc pl-5">{p.content.requirements.map((r) => <li key={r}>{r}</li>)}</ul></div><div><h2 className="mb-2 text-xl">Cómo se evalúa</h2><ul className="list-disc pl-5">{p.content.criteria.map((r) => <li key={r}>{r}</li>)}</ul></div><p className="text-mute">Habilidades: {p.content.skills.join(', ')}</p></Card>
          <Card className="grid gap-4"><h2 className="text-xl">Entrega</h2>
            <Field label="Repositorio">{(x) => <input {...x} type="url" placeholder="https://github.com/…" value={f.repoUrl} onChange={(e) => setF({ ...f, repoUrl: e.target.value })} />}</Field>
            <Field label="Demo (opcional)">{(x) => <input {...x} type="url" value={f.demoUrl} onChange={(e) => setF({ ...f, demoUrl: e.target.value })} />}</Field>
            <Field label="Notas">{(x) => <textarea {...x} rows={4} maxLength={4000} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />}</Field>
            {error && <Alert>{error}</Alert>}{msg && <Alert tone="ok">{msg}</Alert>}
            <div className="flex flex-wrap gap-2"><Button variant="line" busy={busy === 'save'} disabled={!!busy} onClick={() => void save(false)}>Guardar avance</Button><Button busy={busy === 'submit'} disabled={!!busy || check.size < total || !f.repoUrl} onClick={() => void save(true)}>Entregar</Button></div>{(check.size < total || !f.repoUrl) && <p className="text-sm text-mute">Para entregar, completa todas las tareas y añade el repositorio.</p>}</Card></div>
      </div>
    </Page>
  );
}
export default function Project() {
  const { slug } = useParams(); const q = useApi<P[]>('/projects');
  return <Load q={q}>{(ps) => { const p = ps.find((x) => x.slug === slug); return p ? <View key={p.slug} p={p} /> : <Alert>No se encontró el proyecto.</Alert>; }}</Load>;
}
