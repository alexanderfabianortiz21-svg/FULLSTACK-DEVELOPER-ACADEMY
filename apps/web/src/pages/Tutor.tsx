import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Chat } from '@/components/Chat';
import { Alert, Button, Card, Page } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { cn, date } from '@/lib/utils';

export default function Tutor() {
  const q = useApi<{ id: string; title: string; updatedAt: string }[]>('/tutor/conversations');
  // `view` identifica el panel abierto; `cur` la conversación. Así, al crearse una conversación no se reinicia el panel.
  const [view, setView] = useState<{ key: number; id?: string }>({ key: 0 }), [cur, setCur] = useState<string>(), [error, setError] = useState('');
  const open = (id?: string) => { setView((v) => ({ key: v.key + 1, id })); setCur(id); };
  const del = async (id: string) => { setError(''); try { await api(`/tutor/conversations/${id}`, 'DELETE'); if (cur === id) open(); await q.reload(); } catch (e) { setError((e as Error).message); } };
  return (
    <Page title="Profesor IA" intro="Conoce tu progreso y te guía con pistas. Puedes retomar cualquier conversación.">
      {error && <Alert>{error}</Alert>}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="grid content-start gap-2"><Button variant="line" onClick={() => open()}><Plus className="size-4" aria-hidden />Nueva conversación</Button>
          {q.error && <Alert>{q.error.message}</Alert>}
          <ul className="max-h-48 overflow-y-auto lg:max-h-[60vh]">{q.data?.map((c) => <li key={c.id} className={cn('flex items-center rounded-lg', cur === c.id && 'bg-raise')}><button type="button" onClick={() => open(c.id)} aria-current={cur === c.id} className="min-w-0 flex-1 rounded-lg px-3 py-2 text-left hover:bg-raise"><span className="block truncate">{c.title}</span><span className="text-sm text-mute">{date(c.updatedAt)}</span></button><Button variant="ghost" size="icon" aria-label={`Borrar «${c.title}»`} onClick={() => void del(c.id)}><Trash2 className="size-4" /></Button></li>)}</ul></div>
        <Card className="flex h-[70dvh] flex-col"><Chat key={view.key} id={view.id} onId={(id) => { setCur(id); void q.reload(); }} /></Card>
      </div>
    </Page>
  );
}
