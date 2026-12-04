import { layout, parse, PseudoError, run, show, toJs, type Chart, type Program } from '@fda/flow';
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Card, Field, Page } from '@/components/ui';
import { cn } from '@/lib/utils';

const SAMPLES: [string, string, string][] = [
  ['Mayor de edad', 'Algoritmo Edad\nLeer edad\nSi edad >= 18 Entonces\n  Escribir "Puede entrar"\nSino\n  Escribir "No puede entrar"\nFinSi\nFinAlgoritmo', '17'],
  ['Sumar hasta n', 'Algoritmo Suma\nLeer n\nsuma <- 0\nPara i <- 1 Hasta n Hacer\n  suma <- suma + i\nFinPara\nEscribir "Total: ", suma\nFinAlgoritmo', '4'],
  ['Cuenta atrás', 'Algoritmo Cuenta\nLeer n\nMientras n > 0 Hacer\n  Escribir n\n  n <- n - 1\nFinMientras\nEscribir "Despegue"\nFinAlgoritmo', '3'],
  ['Adivina el número', 'Algoritmo Adivina\nsecreto <- 7\nRepetir\n  Leer intento\n  Si intento < secreto Entonces\n    Escribir "Más alto"\n  Sino\n    Si intento > secreto Entonces\n      Escribir "Más bajo"\n    FinSi\n  FinSi\nHasta Que intento = secreto\nEscribir "Correcto"\nFinAlgoritmo', '3\n9\n7'],
];
// Caracteres que caben según la forma; el texto completo queda en <title>.
const ROOM = { cond: 16, io: 19, proc: 22, term: 22 };
const cut = (s: string, max: number) => (s.length > max ? s.slice(0, max - 1) + '…' : s);

function Diagram({ c, active }: { c: Chart; active: number }) {
  return (
    <svg viewBox={`0 0 ${c.width} ${c.height}`} width={c.width} height={c.height} role="img" aria-label="Diagrama de flujo del algoritmo" className="mx-auto h-auto max-w-full min-w-72">
      <defs><marker id="punta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--mute)" /></marker></defs>
      {c.edges.map((e, i) => <g key={i}><polyline points={e.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--mute)" strokeWidth={1.6} markerEnd="url(#punta)" />{e.label && e.at && <text x={e.at[0]} y={e.at[1]} fontSize={13} textAnchor="middle" fill="var(--ink)">{e.label}</text>}</g>)}
      {c.nodes.map((n) => {
        const on = n.id === active, p = { fill: on ? 'var(--tiza)' : 'var(--raise)', stroke: on ? 'var(--tiza)' : 'var(--line)', strokeWidth: 2 };
        const { x, y, w, h } = n, k = 16;
        return <g key={n.id}><title>{n.text}</title>{n.shape === 'cond' ? <polygon points={`${x + w / 2},${y} ${x + w},${y + h / 2} ${x + w / 2},${y + h} ${x},${y + h / 2}`} {...p} /> : n.shape === 'io' ? <polygon points={`${x + k},${y} ${x + w},${y} ${x + w - k},${y + h} ${x},${y + h}`} {...p} /> : <rect x={x} y={y} width={w} height={h} rx={n.shape === 'term' ? h / 2 : 4} {...p} />}<text x={x + w / 2} y={y + h / 2 + 5} fontSize={13} textAnchor="middle" fill={on ? 'var(--on-tiza)' : 'var(--ink)'} fontFamily="var(--font-mono)">{cut(n.text, ROOM[n.shape])}</text></g>;
      })}
    </svg>
  );
}
export default function Algorithms() {
  const [src, setSrc] = useState(SAMPLES[0]![1]), [input, setInput] = useState(SAMPLES[0]![2]), [i, setI] = useState(-1), [play, setPlay] = useState(false);
  const parsed = useMemo((): { prog?: Program; err?: PseudoError } => { try { return { prog: parse(src) }; } catch (e) { if (e instanceof PseudoError) return { err: e }; throw e; } }, [src]);
  const out = useMemo(() => parsed.prog && run(parsed.prog, input.split('\n').filter((l) => l !== '')), [parsed, input]);
  const steps = out?.steps ?? [], at = Math.min(i, steps.length - 1), st = at >= 0 ? steps[at] : undefined, last = at === steps.length - 1;
  useEffect(() => { if (!play) return; if (last) { setPlay(false); return; } const t = setTimeout(() => setI(at + 1), 900); return () => clearTimeout(t); }, [play, at, last]);
  const reset = (s: string, inp: string) => { setSrc(s); setInput(inp); setI(-1); setPlay(false); };
  return (
    <Page title="Algoritmos" intro="Escribe pseudocódigo, míralo como diagrama de flujo y ejecútalo paso a paso.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
          <Field label="Ejemplos">{(p) => <select {...p} defaultValue="0" onChange={(e) => { const s = SAMPLES[Number(e.target.value)]!; reset(s[1], s[2]); }}>{SAMPLES.map((s, k) => <option key={s[0]} value={k}>{s[0]}</option>)}</select>}</Field>
          <Field label="Pseudocódigo" hint="Leer, Escribir, Si…Entonces…Sino…FinSi, Mientras…Hacer, Para…Hasta…Hacer, Repetir…Hasta Que. Asigna con <-">{(p) => <textarea {...p} className={cn(p.className, 'font-mono')} rows={14} spellCheck={false} value={src} onChange={(e) => reset(e.target.value, input)} />}</Field>
          <Field label="Datos de entrada" hint="Uno por línea, en el orden en que se leen.">{(p) => <textarea {...p} className={cn(p.className, 'font-mono')} rows={3} value={input} onChange={(e) => reset(src, e.target.value)} />}</Field>
          {parsed.err && <Alert>Línea {parsed.err.line}: {parsed.err.message}</Alert>}
          {parsed.prog && <Card className="grid grid-cols-[minmax(0,1fr)] gap-2"><h2 className="text-xl">En JavaScript</h2><pre className="overflow-x-auto rounded-md bg-bg p-3 font-mono text-sm">{toJs(parsed.prog)}</pre><p className="text-sm text-mute"><code>leer()</code> representa el siguiente dato de entrada.</p></Card>}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
          <Card className="grid grid-cols-[minmax(0,1fr)] gap-4"><h2 className="text-xl">Ejecución</h2>
            <div className="flex flex-wrap gap-1"><Button variant="line" size="icon" aria-label="Al inicio" disabled={at < 0} onClick={() => setI(-1)}><ChevronFirst /></Button><Button variant="line" size="icon" aria-label="Paso anterior" disabled={at < 0} onClick={() => setI(at - 1)}><ChevronLeft /></Button><Button size="icon" aria-label={play ? 'Pausar' : 'Reproducir'} disabled={!steps.length} onClick={() => { if (!play && last) setI(-1); setPlay(!play); }}>{play ? <Pause /> : <Play />}</Button><Button variant="line" size="icon" aria-label="Paso siguiente" disabled={!steps.length || last} onClick={() => setI(at + 1)}><ChevronRight /></Button><Button variant="line" size="icon" aria-label="Al final" disabled={!steps.length || last} onClick={() => setI(steps.length - 1)}><ChevronLast /></Button></div>
            <p aria-live="polite">{st ? `Paso ${at + 1} de ${steps.length}, línea ${st.line}: ${st.note}` : 'Pulsa reproducir o avanza paso a paso.'}</p>
            <div className="grid gap-4 sm:grid-cols-2"><div><h3 className="mb-1 text-base">Variables</h3>{st && Object.keys(st.vars).length ? <table className="w-full"><tbody>{Object.entries(st.vars).map(([k, v]) => <tr key={k} className="border-b"><th scope="row" className="py-1 text-left font-mono">{k}</th><td className="py-1 font-mono">{show(v)}</td></tr>)}</tbody></table> : <p className="text-mute">Ninguna todavía</p>}</div><div><h3 className="mb-1 text-base">Pantalla</h3><pre className="min-h-16 rounded-md bg-bg p-2 font-mono text-sm whitespace-pre-wrap">{st?.out.join('\n')}</pre></div></div>
            {out?.error && (last || !steps.length) && <Alert>Línea {out.error.line}: {out.error.message}</Alert>}
          </Card>
          {parsed.prog && <Card className="overflow-x-auto"><Diagram c={layout(parsed.prog)} active={st?.id ?? (steps.length ? -1 : 0)} /></Card>}
        </div>
      </div>
    </Page>
  );
}
