import { ArrowLeft, ArrowRight, Bot, Check, Lightbulb, Play, RotateCcw, Send } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Chat } from '@/components/Chat';
import CodeEditor from '@/components/CodeEditor';
import { Results, type RunResult } from '@/components/Results';
import { Alert, Badge, Button, button, Card, Load, Md, Modal, Page } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { DIFF, ENGINE } from '@/lib/utils';

interface E { slug: string; title: string; engine: string; topic: string; skill: string; difficulty: string; required: boolean; points: number; statement: string; objective: string; prerequisites: string[]; sampleInput: string; sampleOutput: string; starter: string; code: string; module: { title: string } | null; setup?: string; hintsTotal: number; hints: string[]; solved: boolean; earned: number; failedAttempts: number; prev: string | null; next: string | null }
const draft = (slug: string) => `borrador:${slug}`;
const readDraft = (slug: string) => { try { return localStorage.getItem(draft(slug)); } catch { return null; } };

function Work({ e }: { e: E }) {
  const [code, setCode] = useState(() => readDraft(e.slug) ?? e.code);
  const [r, setR] = useState<RunResult | null>(null), [busy, setBusy] = useState(''), [error, setError] = useState('');
  const [hints, setHints] = useState(e.hints), [solved, setSolved] = useState(e.solved), [earned, setEarned] = useState(e.earned), [fails, setFails] = useState(e.failedAttempts);
  const [sol, setSol] = useState<{ code: string; explanation: string } | null>(null), [chat, setChat] = useState(false);
  const canSee = solved || (fails >= 3 && hints.length >= e.hintsTotal);
  const change = (v: string) => { setCode(v); try { localStorage.setItem(draft(e.slug), v); } catch { /* sin almacenamiento */ } };
  const act = async (name: string, f: () => Promise<void>) => { if (busy) return; setBusy(name); setError(''); try { await f(); } catch (x) { setError((x as Error).message); } finally { setBusy(''); } };
  const run = () => act('run', async () => { setR(await api<RunResult>(`/exercises/${e.slug}/run`, 'POST', { code })); });
  const submit = () => act('submit', async () => { const x = await api<RunResult>(`/exercises/${e.slug}/submit`, 'POST', { code }); setR(x); if (x.passed) { setSolved(true); setEarned(x.earned ?? 0); } else setFails((n) => n + 1); });
  const hint = () => act('hint', async () => { setHints((await api<{ hints: string[] }>(`/exercises/${e.slug}/hint`, 'POST')).hints); });
  const solution = () => act('sol', async () => { setSol(await api(`/exercises/${e.slug}/solution`, 'POST')); });
  const output = () => r ? (r.error ? `${r.error.name}: ${r.error.message}` : [r.stdout, ...r.tests.filter((t) => !t.passed && !t.hidden).map((t) => `${t.name}: esperado ${t.expected}, obtenido ${t.actual}`)].filter(Boolean).join('\n')).slice(0, 3900) : undefined;
  return (
    <Page title={e.title} intro={`${e.module?.title ?? 'Práctica libre'}. ${e.objective}.`} actions={<div className="flex flex-wrap gap-2">{solved && <Badge tone="ok"><Check className="size-4" aria-hidden />Resuelto, {earned} pts</Badge>}{e.required && <Badge tone="tiza">Obligatorio</Badge>}<Badge>{ENGINE[e.engine]}</Badge><Badge>{DIFF[e.difficulty]}</Badge><Badge>{e.points} pts</Badge></div>}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-5">
          <Card className="grid grid-cols-[minmax(0,1fr)] gap-4"><Md className="text-lg">{e.statement}</Md>
            {e.setup && <details><summary className="text-info">Ver datos de las tablas</summary><pre className="mt-2 overflow-x-auto rounded-md bg-bg p-3 font-mono text-sm">{e.setup}</pre></details>}
            <dl className="grid gap-3">{e.sampleInput && <div><dt className="text-mute">Ejemplo de entrada</dt><dd><pre className="overflow-x-auto rounded-md bg-bg p-2 font-mono text-sm">{e.sampleInput}</pre></dd></div>}<div><dt className="text-mute">Resultado esperado</dt><dd><pre className="overflow-x-auto rounded-md bg-bg p-2 font-mono text-sm whitespace-pre-wrap">{e.sampleOutput}</pre></dd></div><div><dt className="text-mute">Necesitas saber</dt><dd>{e.prerequisites.join(', ')}</dd></div></dl></Card>
          <Card className="grid gap-3"><h2 className="flex items-center gap-2 text-xl"><Lightbulb className="size-5 text-tiza" aria-hidden />Pistas</h2>
            {hints.length > 0 && <ol className="list-decimal pl-5" aria-live="polite">{hints.map((h) => <li key={h}><Md>{h}</Md></li>)}</ol>}
            {hints.length < e.hintsTotal && <div className="grid gap-1"><div><Button variant="line" busy={busy === 'hint'} onClick={() => void hint()}>Ver pista {hints.length + 1} de {e.hintsTotal}</Button></div>{!solved && <p className="text-sm text-mute">Cada pista reduce un 15 % los puntos.</p>}</div>}
            <div className="border-t pt-3">{canSee ? <Button variant="line" busy={busy === 'sol'} onClick={() => void solution()}>{solved ? 'Comparar con la solución' : 'Ver la solución (sin puntos)'}</Button> : <p className="text-sm text-mute">La solución se abre al resolverlo, o tras todas las pistas y 3 intentos. Llevas {fails}.</p>}</div></Card>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
          <CodeEditor value={code} onChange={change} lang={e.engine} label={`Editor de ${ENGINE[e.engine]}`} onRun={() => void (e.engine === 'HTML' ? submit() : run())} height="min(50vh, 420px)" />
          <p className="text-sm text-mute">Ctrl + Enter {e.engine === 'HTML' ? 'comprueba' : 'ejecuta'}. Para salir del editor con teclado: Escape y luego Tab.</p>
          <div className="flex flex-wrap gap-2">
            {e.engine !== 'HTML' && <Button variant="line" busy={busy === 'run'} disabled={!!busy} onClick={() => void run()}><Play className="size-4" aria-hidden />Ejecutar</Button>}
            <Button busy={busy === 'submit'} disabled={!!busy} onClick={() => void submit()}><Send className="size-4" aria-hidden />Comprobar</Button>
            <Button variant="ghost" onClick={() => setChat(true)}><Bot className="size-5" aria-hidden />Preguntar</Button>
            <Button variant="ghost" onClick={() => change(e.starter)}><RotateCcw className="size-4" aria-hidden />Reiniciar</Button>
          </div>
          {/* sandbox vacío: la vista previa no puede ejecutar scripts ni acceder a la página */}
          {e.engine === 'HTML' && <div><h2 className="mb-2 text-lg">Vista previa</h2><iframe title="Vista previa" sandbox="" srcDoc={code} className="h-64 w-full rounded-lg border bg-white" /></div>}
          {error && <Alert>{error}</Alert>}
          {r?.passed && <Alert tone="ok">Todas las pruebas pasan. Conseguiste {earned} puntos.</Alert>}
          {r && <Results r={r} />}
          {sol && <Card className="grid grid-cols-[minmax(0,1fr)] gap-3"><h2 className="text-xl">Solución explicada</h2><div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-2"><div className="min-w-0"><h3 className="mb-1 text-base">Tu código</h3><pre className="overflow-x-auto rounded-md bg-bg p-3 font-mono text-sm">{code}</pre></div><div className="min-w-0"><h3 className="mb-1 text-base">Referencia</h3><pre className="overflow-x-auto rounded-md bg-bg p-3 font-mono text-sm">{sol.code}</pre></div></div><Md>{sol.explanation}</Md></Card>}
        </div>
      </div>
      <nav aria-label="Ejercicios" className="flex justify-between gap-3">{e.prev ? <Link className={button({ variant: 'line' })} to={`/ejercicio/${e.prev}`}><ArrowLeft className="size-4" aria-hidden />Anterior</Link> : <span />}{e.next ? <Link className={button({ variant: solved ? 'solid' : 'line' })} to={`/ejercicio/${e.next}`}>Siguiente<ArrowRight className="size-4" aria-hidden /></Link> : <Link className={button({ variant: 'line' })} to="/ruta">Volver a la ruta</Link>}</nav>
      <Modal side="right" title="Profesor IA" open={chat} onOpenChange={setChat}><Chat context={() => ({ exercise: e.slug, code: code.slice(0, 19_000), output: output() })} ideas={['Dame una pista pequeña', 'Explícame el error', 'Revisa mi código', 'Explica el enunciado con otras palabras']} /></Modal>
    </Page>
  );
}
export default function Exercise() {
  const { slug } = useParams(); const q = useApi<E>(`/exercises/${slug}`);
  return <Load q={q}>{(e) => <Work key={e.slug} e={e} />}</Load>;
}
