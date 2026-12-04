import { Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { api, askTutor, type TutorRequest } from '@/lib/api';
import { Alert, Button, inputClass, Md } from './ui';

interface Msg { role: 'USER' | 'ASSISTANT'; content: string }
const IDEAS = ['Explícame el tema actual con un ejemplo cotidiano', '¿Qué debería estudiar después?', 'Hazme un plan de refuerzo según mis errores', 'Proponme un ejercicio para practicar'];

/** Conversación con el profesor. `context` se consulta al enviar, para incluir el código del momento. */
export function Chat({ id, onId, context, ideas = IDEAS }: { id?: string; onId?: (id: string) => void; context?: () => Partial<TutorRequest>; ideas?: string[] }) {
  const [conv, setConv] = useState(id), [msgs, setMsgs] = useState<Msg[]>([]), [text, setText] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!id) return;
    let on = true;
    api<{ messages: Msg[] }>(`/tutor/conversations/${id}`).then((c) => { if (on) setMsgs(c.messages); }, (e: Error) => { if (on) setError(e.message); });
    return () => { on = false; };
  }, [id]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [msgs]);

  async function send(t: string) {
    if (!t.trim() || busy) return;
    const before = msgs;
    setBusy(true); setError(''); setText('');
    setMsgs([...before, { role: 'USER', content: t }, { role: 'ASSISTANT', content: '' }]);
    try {
      const nid = await askTutor({ ...context?.(), text: t, conversationId: conv }, (d) => setMsgs((m) => [...m.slice(0, -1), { role: 'ASSISTANT', content: m.at(-1)!.content + d }]));
      if (!conv) { setConv(nid); onId?.(nid); }
    } catch (e) { setError((e as Error).message); setMsgs(before); setText(t); } finally { setBusy(false); }
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1" aria-live="polite" aria-busy={busy}>
        {!msgs.length && !error && <div className="grid gap-3"><p className="text-mute">Pregunta lo que no entiendas. Te guiaré con pistas para que llegues tú a la solución.</p>{ideas.map((i) => <button key={i} type="button" onClick={() => void send(i)} className="rounded-lg border px-4 py-3 text-left hover:bg-raise">{i}</button>)}</div>}
        {msgs.map((m, i) => m.role === 'USER' ? <div key={i} className="ml-8 rounded-xl bg-raise px-4 py-3"><span className="sr-only">Tú: </span><Md>{m.content}</Md></div> : <div key={i}><span className="sr-only">Profesor: </span>{m.content ? <Md>{m.content}</Md> : <p className="text-mute">Pensando…</p>}</div>)}
        <div ref={end} />
      </div>
      {error && <Alert>{error}</Alert>}
      <form className="flex items-end gap-2" onSubmit={(e: FormEvent) => { e.preventDefault(); void send(text); }}>
        <textarea aria-label="Mensaje para el profesor" className={inputClass} rows={2} maxLength={6000} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(text); } }} placeholder="Escribe tu duda" />
        <Button type="submit" size="icon" busy={busy} disabled={!text.trim()} aria-label="Enviar">{!busy && <Send className="size-5" />}</Button>
      </form>
    </div>
  );
}
