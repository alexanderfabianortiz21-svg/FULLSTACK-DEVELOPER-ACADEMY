import { useId, useState, type FormEvent } from 'react';
import { Alert, Button } from './ui';

export interface GradeItem { correct: boolean; why: string }
export interface Grade { score: number; passed: boolean; items: GradeItem[] }
export function Quiz({ questions, submit, label = 'Comprobar' }: { questions: { q: string; options: string[] }[]; submit: (a: number[]) => Promise<Grade>; label?: string }) {
  const id = useId();
  const [a, setA] = useState<Record<number, number>>({}), [g, setG] = useState<Grade | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const missing = questions.length - Object.keys(a).length;
  const send = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setError('');
    try { setG(await submit(questions.map((_, i) => a[i] ?? -1))); } catch (x) { setError((x as Error).message); } finally { setBusy(false); }
  };
  return (
    <form className="grid gap-6" onSubmit={(e) => void send(e)}>
      {questions.map((q, i) => (
        <fieldset key={i} className="grid gap-1" disabled={busy}><legend className="mb-2 text-lg font-bold">{i + 1}. {q.q}</legend>
          {q.options.map((o, j) => <label key={j} className="flex min-h-11 items-center gap-3 rounded-lg border bg-panel px-4 py-2 transition-colors hover:bg-raise has-checked:border-tiza has-checked:bg-raise has-checked:font-bold"><input type="radio" className="size-5 shrink-0 accent-(--tiza)" name={`${id}${i}`} checked={a[i] === j} onChange={() => { setA({ ...a, [i]: j }); setG(null); }} /><span>{o}</span></label>)}
          {g?.items[i] && <p className={g.items[i].correct ? 'text-ok' : 'text-bad'}>{g.items[i].correct ? `Correcto. ${g.items[i].why}` : 'No es correcta. Vuelve a la explicación y prueba otra vez.'}</p>}
        </fieldset>))}
      {error && <Alert>{error}</Alert>}
      {g && <Alert tone={g.passed ? 'ok' : 'bad'}>{g.score} % de aciertos.</Alert>}
      <div className="flex flex-wrap items-center gap-4"><Button type="submit" busy={busy} disabled={missing > 0}>{label}</Button>{missing > 0 && <span className="text-mute">Faltan {missing} por responder</span>}</div>
    </form>
  );
}
