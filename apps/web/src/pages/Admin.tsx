import * as Tabs from '@radix-ui/react-tabs';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import CodeEditor from '@/components/CodeEditor';
import { Alert, Badge, Button, Card, Field, inputClass, Load, Modal, Page } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { useSession } from '@/lib/store';
import { date, DIFF, ENGINE, LEVEL, REVIEW } from '@/lib/utils';

// ------------------------------------------------------------ contenido
type Kind = 'text' | 'long' | 'num' | 'bool' | 'list' | 'json' | 'code' | 'module' | 'course' | Record<string, string>;
interface F { k: string; label: string; t: Kind; def?: unknown; hint?: string }
const PUB = { DRAFT: 'Borrador', PUBLISHED: 'Publicado' }, f = (k: string, label: string, t: Kind = 'text', def: unknown = '', hint?: string): F => ({ k, label, t, def, hint });
const slug = f('slug', 'Identificador', 'text', '', 'Minúsculas, números y guiones.'), order = f('order', 'Orden', 'num', 0), title = f('title', 'Título'), status = f('status', 'Estado', PUB, 'DRAFT');
const LESSON = { objectives: ['…'], explanation: '…', purpose: '…', why: '…', how: '…', everyday: '…', code: { lang: 'js', source: 'console.log("Hola");', lines: [{ line: 'console.log("Hola");', note: '…' }] }, guided: { intro: '…', steps: ['…'] }, solo: '…', project: '…', mistakes: [{ error: '…', fix: '…' }], terms: [{ en: '…', es: '…', def: '…' }], summary: ['…'], resources: [] };
const QUIZ = [{ q: '…', options: ['…', '…'], answer: 0, why: '…' }];
const RES: Record<string, { name: string; fields: F[] }> = {
  courses: { name: 'Etapas', fields: [title, slug, order, f('summary', 'Resumen', 'long')] },
  modules: { name: 'Módulos', fields: [title, slug, f('courseId', 'Etapa', 'course'), order, status, f('summary', 'Resumen', 'long'), f('topics', 'Temas (uno por línea)', 'list', [])] },
  lessons: { name: 'Lecciones', fields: [title, slug, f('moduleId', 'Módulo', 'module'), order, f('minutes', 'Minutos', 'num', 30), status, f('exerciseSlugs', 'Ejercicios (identificadores, uno por línea)', 'list', []), f('content', 'Contenido (JSON)', 'json', LESSON), f('quiz', 'Preguntas (JSON)', 'json', QUIZ)] },
  exercises: { name: 'Ejercicios', fields: [title, slug, f('moduleId', 'Módulo', 'module', null), order, f('engine', 'Lenguaje', ENGINE, 'JS'), f('difficulty', 'Dificultad', DIFF, 'BEGINNER'), f('topic', 'Tema'), f('skill', 'Habilidad'), f('points', 'Puntos', 'num', 15), f('required', 'Obligatorio', 'bool', false), status, f('statement', 'Enunciado (Markdown)', 'long'), f('objective', 'Objetivo'), f('prerequisites', 'Conocimientos (uno por línea)', 'list', []), f('sampleInput', 'Ejemplo de entrada', 'long'), f('sampleOutput', 'Resultado esperado', 'long'), f('starter', 'Código inicial', 'code'), f('tests', 'Pruebas (JSON)', 'json', [{ call: 'f(1)', eq: 1 }]), f('hints', 'Pistas (una por línea)', 'list', []), f('solutionCode', 'Solución', 'code', '', 'Al guardar se ejecuta contra las pruebas.'), f('solutionExplanation', 'Explicación de la solución', 'long')] },
  assessments: { name: 'Evaluaciones', fields: [title, slug, f('moduleId', 'Módulo', 'module', null), f('kind', 'Tipo', { MODULE: 'De módulo', FINAL: 'Final' }, 'MODULE'), f('passScore', 'Nota para aprobar', 'num', 75), status, f('questions', 'Preguntas (JSON)', 'json', QUIZ)] },
  projects: { name: 'Proyectos', fields: [title, slug, order, f('level', 'Nivel', LEVEL, 'INITIAL'), status, f('summary', 'Resumen', 'long'), f('content', 'Contenido (JSON)', 'json', { goal: '…', requirements: ['…'], skills: [], phases: [{ name: '…', tasks: ['…'] }], criteria: ['…'] })] },
  technologies: { name: 'Tecnologías', fields: [f('name', 'Nombre'), slug, f('category', 'Categoría'), f('tier', 'Tipo', { FUNDAMENTAL: 'Fundamental', COMPLEMENTARY: 'Complementaria', SPECIALIZATION: 'Especialización' }, 'COMPLEMENTARY'), f('description', 'Descripción', 'long')] },
};
type Row = Record<string, unknown> & { id: string };
const label = (r: Row) => String(r.title ?? r.name);

function Editor({ res, row, onDone }: { res: string; row: Row | null; onDone: () => void }) {
  const { fields } = RES[res]!;
  const [v, setV] = useState<Record<string, unknown>>(() => Object.fromEntries(fields.map((x) => { const val = row ? row[x.k] : x.def; return [x.k, x.t === 'list' ? (val as string[]).join('\n') : x.t === 'json' ? JSON.stringify(val, null, 2) : x.t === 'num' ? String(val) : val]; })));
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const modules = useApi<Row[]>(fields.some((x) => x.t === 'module') ? '/admin/content/modules' : null), courses = useApi<Row[]>(fields.some((x) => x.t === 'course') ? '/admin/content/courses' : null);
  const save = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const out: Record<string, unknown> = {};
      for (const x of fields) {
        const val = v[x.k];
        if (x.t === 'json') { try { out[x.k] = JSON.parse(val as string); } catch (err) { throw new Error(`${x.label}: el JSON no es válido. ${(err as Error).message}`); } }
        else out[x.k] = x.t === 'list' ? (val as string).split('\n').map((s) => s.trim()).filter(Boolean) : x.t === 'num' ? Number(val) : (x.t === 'module' || x.t === 'course') && !val ? null : val;
      }
      await api(`/admin/content/${res}${row ? `/${row.id}` : ''}`, row ? 'PUT' : 'POST', out); onDone();
    } catch (x) { setError((x as Error).message); } finally { setBusy(false); }
  };
  const put = (k: string, val: unknown) => setV((o) => ({ ...o, [k]: val }));
  return <form className="grid grid-cols-[minmax(0,1fr)] gap-4" onSubmit={(e) => void save(e)}>
    {fields.map((x) => {
      const val = v[x.k];
      if (x.t === 'bool') return <label key={x.k} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-(--tiza)" checked={val as boolean} onChange={(e) => put(x.k, e.target.checked)} />{x.label}</label>;
      if (x.t === 'json' || x.t === 'code') return <div key={x.k} className="grid grid-cols-[minmax(0,1fr)] gap-1.5"><span className="font-bold">{x.label}</span><CodeEditor label={x.label} lang={x.t === 'json' ? 'JSON' : String(v.engine ?? 'JS')} value={val as string} onChange={(s) => put(x.k, s)} height="220px" />{x.hint && <p className="text-sm text-mute">{x.hint}</p>}</div>;
      const opts: [string, string][] | null = x.t === 'module' || x.t === 'course' ? ((x.t === 'module' ? modules : courses).data ?? []).map((r) => [r.id, label(r)]) : typeof x.t === 'object' ? Object.entries(x.t) : null;
      return <Field key={x.k} label={x.label} hint={x.hint}>{(p) => opts ? <select {...p} value={(val as string | null) ?? ''} onChange={(e) => put(x.k, e.target.value)}>{(x.t === 'module' || x.t === 'course') && <option value="">Ninguno</option>}{opts.map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select> : x.t === 'long' || x.t === 'list' ? <textarea {...p} rows={4} value={val as string} onChange={(e) => put(x.k, e.target.value)} /> : <input {...p} type={x.t === 'num' ? 'number' : 'text'} value={val as string} onChange={(e) => put(x.k, e.target.value)} />}</Field>;
    })}
    {error && <Alert>{error}</Alert>}<div className="flex gap-2"><Button type="submit" busy={busy}>Guardar</Button><Button variant="ghost" onClick={onDone}>Cancelar</Button></div>
  </form>;
}
function Content() {
  const [res, setRes] = useState('lessons'), [text, setText] = useState(''), [edit, setEdit] = useState<{ row: Row | null } | null>(null), [del, setDel] = useState<Row | null>(null), [error, setError] = useState(''), [busy, setBusy] = useState('');
  const q = useApi<Row[]>(`/admin/content/${res}`);
  const open = async (id: string) => { setBusy(id); setError(''); try { setEdit({ row: await api<Row>(`/admin/content/${res}/${id}`) }); } catch (e) { setError((e as Error).message); } finally { setBusy(''); } };
  const remove = async () => { setBusy('del'); setError(''); try { await api(`/admin/content/${res}/${del!.id}`, 'DELETE'); setDel(null); await q.reload(); } catch (e) { setError((e as Error).message); setDel(null); } finally { setBusy(''); } };
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
    <div className="flex flex-wrap items-end gap-3"><Field label="Tipo de contenido">{(p) => <select {...p} value={res} onChange={(e) => setRes(e.target.value)}>{Object.entries(RES).map(([k, r]) => <option key={k} value={k}>{r.name}</option>)}</select>}</Field><Field label="Filtrar">{(p) => <input {...p} type="search" value={text} onChange={(e) => setText(e.target.value)} />}</Field><Button onClick={() => setEdit({ row: null })}><Plus className="size-4" aria-hidden />Crear</Button></div>
    {error && <Alert>{error}</Alert>}
    <Load q={q}>{(rows) => <ul className="divide-y overflow-hidden rounded-xl border bg-panel">{rows.filter((r) => label(r).toLowerCase().includes(text.toLowerCase())).map((r) => <li key={r.id} className="flex items-center gap-3 px-4 py-2"><span className="min-w-0 flex-1"><span className="block truncate font-bold">{label(r)}</span><span className="text-sm text-mute">{((r.module ?? r.course) as { title: string } | null)?.title ?? String(r.slug)}</span></span>{typeof r.status === 'string' && <Badge tone={r.status === 'PUBLISHED' ? 'ok' : 'mute'}>{PUB[r.status as keyof typeof PUB]}</Badge>}<Button variant="ghost" size="icon" aria-label={`Editar ${label(r)}`} busy={busy === r.id} onClick={() => void open(r.id)}>{busy !== r.id && <Pencil className="size-4" />}</Button><Button variant="ghost" size="icon" aria-label={`Borrar ${label(r)}`} onClick={() => setDel(r)}><Trash2 className="size-4" /></Button></li>)}</ul>}</Load>
    <Modal open={!!edit} onOpenChange={(o) => { if (!o) setEdit(null); }} title={edit?.row ? `Editar: ${label(edit.row)}` : `Crear en ${RES[res]!.name.toLowerCase()}`}>{edit && <Editor res={res} row={edit.row} onDone={() => { setEdit(null); void q.reload(); }} />}</Modal>
    <Modal open={!!del} onOpenChange={(o) => { if (!o) setDel(null); }} title="Borrar contenido"><p className="mb-4">Se borrará «{del && label(del)}» junto con el progreso asociado. No se puede deshacer.</p><div className="flex gap-2"><Button variant="bad" busy={busy === 'del'} onClick={() => void remove()}>Borrar</Button><Button variant="ghost" onClick={() => setDel(null)}>Cancelar</Button></div></Modal>
  </div>;
}

// ------------------------------------------------------------ resumen, personas, entregas e IA
interface St { users: number; activeWeek: number; attempts: number; passRate: number | null; lessonsCompleted: number; exercises: number; publishedLessons: number; pendingReviews: number; tutorMessages: number; hardest: { title: string; failed: number }[] }
function Stats() {
  const q = useApi<St>('/admin/stats');
  return <Load q={q}>{(s) => <div className="grid gap-4"><dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-line lg:grid-cols-3 [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1">{([['Personas', s.users], ['Activas esta semana', s.activeWeek], ['Intentos', s.attempts], ['Intentos correctos', s.passRate === null ? 'Sin datos' : `${s.passRate} %`], ['Lecciones completadas', s.lessonsCompleted], ['Lecciones publicadas', s.publishedLessons], ['Ejercicios', s.exercises], ['Entregas por revisar', s.pendingReviews], ['Mensajes al profesor', s.tutorMessages]] as const).map(([k, v]) => <div key={k} className="bg-panel p-4"><dt className="text-mute">{k}</dt><dd className="text-2xl font-bold">{v}</dd></div>)}</dl><Card><h2 className="mb-2 text-xl">Ejercicios con más fallos</h2>{s.hardest.length ? <ol className="list-decimal pl-5">{s.hardest.map((h) => <li key={h.title}>{h.title}: {h.failed}</li>)}</ol> : <p className="text-mute">Sin intentos fallidos.</p>}</Card></div>}</Load>;
}
interface U { id: string; email: string; role: 'STUDENT' | 'ADMIN'; active: boolean; createdAt: string; profile: { displayName: string } | null; _count: { solved: number; lessons: number } }
function Users() {
  const q = useApi<U[]>('/admin/users'), me = useSession((s) => s.user!.id); const [error, setError] = useState(''), [sel, setSel] = useState<U | null>(null);
  const patch = async (id: string, d: object) => { setError(''); try { await api(`/admin/users/${id}`, 'PATCH', d); await q.reload(); } catch (e) { setError((e as Error).message); } };
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-4">{error && <Alert>{error}</Alert>}<Load q={q}>{(us) => <ul className="divide-y overflow-hidden rounded-xl border bg-panel">{us.map((u) => <li key={u.id} className="flex flex-wrap items-center gap-3 px-4 py-3"><span className="min-w-56 flex-1"><span className="font-bold">{u.profile?.displayName}</span> {!u.active && <Badge tone="bad">Desactivada</Badge>}<br /><span className="text-sm text-mute">{u.email}, desde {date(u.createdAt)}. {u._count.lessons} lecciones, {u._count.solved} ejercicios</span></span><Button variant="line" size="sm" onClick={() => setSel(u)}>Progreso</Button>{u.id !== me && <><select aria-label={`Rol de ${u.email}`} className={`${inputClass} w-auto`} value={u.role} onChange={(e) => void patch(u.id, { role: e.target.value })}><option value="STUDENT">Estudiante</option><option value="ADMIN">Administración</option></select><Button variant={u.active ? 'bad' : 'line'} size="sm" onClick={() => void patch(u.id, { active: !u.active })}>{u.active ? 'Desactivar' : 'Activar'}</Button></>}</li>)}</ul>}</Load><Modal open={!!sel} onOpenChange={(o) => { if (!o) setSel(null); }} title={`Progreso de ${sel?.profile?.displayName ?? ''}`}>{sel && <Detail id={sel.id} />}</Modal></div>;
}
function Detail({ id }: { id: string }) {
  const q = useApi<{ modules: { title: string; unlocked: boolean; mastered: boolean; lessonsDone: number; lessonsTotal: number; exercisesDone: number; exercisesTotal: number; bestScore: number | null }[]; skills: { skill: string; level: string }[] }>(`/admin/users/${id}`);
  return <Load q={q}>{(d) => <div className="grid gap-4"><ul className="divide-y">{d.modules.filter((m) => m.unlocked || m.exercisesDone > 0).map((m) => <li key={m.title} className="flex flex-wrap justify-between gap-2 py-2"><span>{m.title} {m.mastered && <Badge tone="ok">Dominado</Badge>}</span><span className="text-mute">{m.lessonsDone}/{m.lessonsTotal} lecciones, {m.exercisesDone}/{m.exercisesTotal} ejercicios{m.bestScore !== null && `, examen ${m.bestScore} %`}</span></li>)}</ul>{d.skills.length > 0 && <p>Habilidades: {d.skills.map((s) => `${s.skill} (${s.level})`).join(', ')}</p>}</div>}</Load>;
}
interface Sub { id: string; status: string; repoUrl: string; demoUrl: string; notes: string; feedback: string; updatedAt: string; project: { title: string }; user: { email: string; profile: { displayName: string } | null } }
function Submissions() {
  const q = useApi<Sub[]>('/admin/submissions');
  return <Load q={q}>{(ss) => ss.length ? <div className="grid gap-4">{ss.map((s) => <Review key={s.id + s.updatedAt} s={s} done={q.reload} />)}</div> : <p className="text-mute">No hay entregas.</p>}</Load>;
}
function Review({ s, done }: { s: Sub; done: () => Promise<void> }) {
  const [fb, setFb] = useState(s.feedback), [error, setError] = useState(''), [busy, setBusy] = useState('');
  const send = async (st: string) => { setBusy(st); setError(''); try { await api(`/admin/submissions/${s.id}`, 'PATCH', { status: st, feedback: fb }); await done(); } catch (e) { setError((e as Error).message); } finally { setBusy(''); } };
  const a = (u: string) => <a className="text-info underline break-all" href={u} target="_blank" rel="noopener noreferrer">{u}</a>;
  return <Card className="grid gap-3"><div className="flex flex-wrap justify-between gap-2"><h2 className="text-xl">{s.project.title}</h2><Badge>{REVIEW[s.status]}</Badge></div><p className="text-mute">{s.user.profile?.displayName}, {s.user.email}, {date(s.updatedAt)}</p><p>{a(s.repoUrl)}</p>{s.demoUrl && <p>{a(s.demoUrl)}</p>}{s.notes && <p>{s.notes}</p>}<Field label="Retroalimentación">{(p) => <textarea {...p} rows={3} value={fb} onChange={(e) => setFb(e.target.value)} />}</Field>{error && <Alert>{error}</Alert>}<div className="flex flex-wrap gap-2"><Button busy={busy === 'APPROVED'} onClick={() => void send('APPROVED')}>Aprobar</Button><Button variant="line" busy={busy === 'CHANGES_REQUESTED'} onClick={() => void send('CHANGES_REQUESTED')}>Pedir correcciones</Button></div></Card>;
}
interface AI { enabled: boolean; provider: 'local' | 'claude'; localModel: string; model: string; effort: string; dailyMessages: number; extraInstructions: string }
function AiForm({ init }: { init: AI }) {
  const [v, setV] = useState(init), [note, setNote] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null), [busy, setBusy] = useState(false);
  const save = async (e: FormEvent) => { e.preventDefault(); setBusy(true); setNote(null); try { setV(await api<AI>('/admin/ai', 'PUT', v)); setNote({ tone: 'ok', text: 'Configuración guardada.' }); } catch (x) { setNote({ tone: 'bad', text: (x as Error).message }); } finally { setBusy(false); } };
  return <Card className="max-w-2xl"><form className="grid gap-4" onSubmit={(e) => void save(e)}><label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-(--tiza)" checked={v.enabled} onChange={(e) => setV({ ...v, enabled: e.target.checked })} />Profesor activado</label><Field label="Motor">{(p) => <select {...p} value={v.provider} onChange={(e) => setV({ ...v, provider: e.target.value as AI['provider'] })}><option value="local">Modelo local con Ollama (gratis)</option><option value="claude">Claude de Anthropic (de pago, mejor calidad)</option></select>}</Field>
    {v.provider === 'local' ? <Field label="Modelo local" hint="Debe estar descargado en el servidor con «ollama pull». Recomendado: gemma3:4b.">{(p) => <input {...p} value={v.localModel} onChange={(e) => setV({ ...v, localModel: e.target.value })} />}</Field>
      : <><Field label="Modelo" hint="Identificador de Claude, por ejemplo claude-opus-5-5. Necesita ANTHROPIC_API_KEY con saldo.">{(p) => <input {...p} value={v.model} onChange={(e) => setV({ ...v, model: e.target.value })} />}</Field><Field label="Esfuerzo">{(p) => <select {...p} value={v.effort} onChange={(e) => setV({ ...v, effort: e.target.value })}><option value="low">Bajo</option><option value="medium">Medio</option><option value="high">Alto</option></select>}</Field></>}<Field label="Mensajes diarios por persona">{(p) => <input {...p} type="number" min={0} max={1000} value={v.dailyMessages} onChange={(e) => setV({ ...v, dailyMessages: Number(e.target.value) })} />}</Field><Field label="Instrucciones adicionales">{(p) => <textarea {...p} rows={4} maxLength={4000} value={v.extraInstructions} onChange={(e) => setV({ ...v, extraInstructions: e.target.value })} />}</Field><p className="text-sm text-mute">Las credenciales se configuran en el servidor y nunca se muestran aquí.</p>{note && <Alert tone={note.tone}>{note.text}</Alert>}<div><Button type="submit" busy={busy}>Guardar</Button></div></form></Card>;
}
function Ai() { const q = useApi<AI>('/admin/ai'); return <Load q={q}>{(d) => <AiForm init={d} />}</Load>; }

const TABS = [['resumen', 'Resumen', Stats], ['contenido', 'Contenido', Content], ['personas', 'Personas', Users], ['entregas', 'Entregas', Submissions], ['ia', 'Profesor IA', Ai]] as const;
export default function Admin() {
  return <Page title="Administración"><Tabs.Root defaultValue="resumen" className="grid grid-cols-[minmax(0,1fr)] gap-6"><Tabs.List aria-label="Secciones" className="flex gap-1 overflow-x-auto border-b">{TABS.map(([k, t]) => <Tabs.Trigger key={k} value={k} className="min-h-11 border-b-3 border-transparent px-4 whitespace-nowrap text-mute data-[state=active]:border-tiza data-[state=active]:font-bold data-[state=active]:text-ink">{t}</Tabs.Trigger>)}</Tabs.List>{TABS.map(([k, , C]) => <Tabs.Content key={k} value={k} className="outline-none"><C /></Tabs.Content>)}</Tabs.Root></Page>;
}
