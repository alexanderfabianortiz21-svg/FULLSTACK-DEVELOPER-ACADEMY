import { useState, type FormEvent } from 'react';
import { Alert, Button, Card, Field, Page } from '@/components/ui';
import { api } from '@/lib/api';
import { useSession, type User } from '@/lib/store';
import { date } from '@/lib/utils';

type Note = { tone: 'ok' | 'bad'; text: string } | null;
export default function Profile() {
  const { user, set } = useSession(); const [a, setA] = useState<Note>(null), [b, setB] = useState<Note>(null), [busy, setBusy] = useState('');
  const send = async (e: FormEvent<HTMLFormElement>, name: string, note: (n: Note) => void, f: (d: Record<string, FormDataEntryValue>) => Promise<void>, ok: string) => {
    e.preventDefault(); const form = e.currentTarget; setBusy(name); note(null);
    try { await f(Object.fromEntries(new FormData(form))); note({ tone: 'ok', text: ok }); if (name === 'b') form.reset(); } catch (x) { note({ tone: 'bad', text: (x as Error).message }); } finally { setBusy(''); }
  };
  return <Page title="Perfil" intro={`${user!.email}, desde ${date(user!.createdAt)}`}><div className="grid items-start gap-4 lg:grid-cols-2">
    <Card><form className="grid gap-4" onSubmit={(e) => void send(e, 'a', setA, async (d) => set(await api<User>('/auth/me', 'PATCH', d)), 'Perfil guardado.')}><h2 className="text-xl">Datos</h2><Field label="Nombre">{(p) => <input {...p} name="displayName" required minLength={2} maxLength={60} defaultValue={user!.displayName} autoComplete="name" />}</Field><Field label="Tu objetivo" hint="El profesor IA lo usa para orientarte.">{(p) => <textarea {...p} name="goal" rows={3} maxLength={300} defaultValue={user!.goal} />}</Field>{a && <Alert tone={a.tone}>{a.text}</Alert>}<div><Button type="submit" busy={busy === 'a'}>Guardar</Button></div></form></Card>
    <Card><form className="grid gap-4" onSubmit={(e) => void send(e, 'b', setB, async (d) => { await api('/auth/password', 'POST', d); }, 'Contraseña cambiada. Se cerraron tus otras sesiones.')}><h2 className="text-xl">Contraseña</h2><Field label="Actual">{(p) => <input {...p} name="current" type="password" required autoComplete="current-password" />}</Field><Field label="Nueva" hint="Al menos 10 caracteres.">{(p) => <input {...p} name="next" type="password" required minLength={10} autoComplete="new-password" />}</Field>{b && <Alert tone={b.tone}>{b.text}</Alert>}<div><Button type="submit" busy={busy === 'b'}>Cambiar contraseña</Button></div></form></Card>
  </div></Page>;
}
