import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { Logo, ThemeButton } from '@/components/Layout';
import { Alert, Button, button, Field } from '@/components/ui';
import { api } from '@/lib/api';
import { useSession, type User } from '@/lib/store';

const STEPS = [
  ['Piensa', 'Algoritmos, pseudocódigo y diagramas antes de cualquier lenguaje.'],
  ['Escribe', 'Código que se ejecuta de verdad y te explica sus errores.'],
  ['Demuestra', 'Cada módulo se abre cuando dominas el anterior.'],
  ['Construye', '26 proyectos, de una calculadora a un sistema en la nube.'],
];

export function Welcome() {
  return (
    <div className="cuadricula min-h-dvh"><title>FullStack Developer Academy</title>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4"><Logo /><div className="flex gap-2"><ThemeButton /><Link to="/entrar" className={button({ variant: 'line' })}>Entrar</Link></div></header>
      <main className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div className="grid gap-6">
          <h1 className="text-4xl sm:text-6xl">De nunca haber programado a construir software.</h1>
          <p className="max-w-[55ch] text-lg text-mute">Una academia en español que empieza por qué es una computadora y avanza, paso a paso, hasta aplicaciones Full-Stack desplegadas.</p>
          <div><Link to="/registro" className={button({ className: 'min-h-13 px-6 text-lg' })}>Crear cuenta</Link></div>
        </div>
        <ol className="relative grid gap-8 border-l-3 border-tiza pl-8">
          {STEPS.map(([t, d]) => <li key={t} className="relative"><span className="absolute top-1.5 -left-[2.6rem] size-4 rounded-full border-3 border-tiza bg-bg" aria-hidden /><h2 className="text-2xl">{t}</h2><p className="text-mute">{d}</p></li>)}
        </ol>
      </main>
    </div>
  );
}

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return <div className="cuadricula grid min-h-dvh place-items-center px-4 py-10"><title>{`${title} · FullStack Developer Academy`}</title><main className="grid w-full max-w-md gap-6 rounded-xl border bg-panel p-6 sm:p-8"><Logo /><h1 className="text-3xl">{title}</h1>{children}</main></div>;
}
function useSubmit(path: string) {
  const [busy, setBusy] = useState(false), [error, setError] = useState(''); const set = useSession((s) => s.set); const nav = useNavigate();
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setBusy(true); setError('');
    try { const u = await api<User>(path, 'POST', Object.fromEntries(new FormData(e.currentTarget))); set(u); await nav('/'); } catch (x) { setError((x as Error).message); setBusy(false); }
  };
  return { busy, error, submit };
}
export function Login() {
  const { busy, error, submit } = useSubmit('/auth/login');
  return <Shell title="Entrar"><form className="grid gap-4" onSubmit={(e) => void submit(e)}>
    <Field label="Correo">{(p) => <input {...p} name="email" type="email" required autoComplete="email" />}</Field>
    <Field label="Contraseña">{(p) => <input {...p} name="password" type="password" required autoComplete="current-password" />}</Field>
    {error && <Alert>{error}</Alert>}<Button type="submit" busy={busy}>Entrar</Button>
  </form><p className="text-mute">¿Primera vez? <Link className="text-info underline" to="/registro">Crea tu cuenta</Link></p></Shell>;
}
export function Register() {
  const { busy, error, submit } = useSubmit('/auth/register');
  return <Shell title="Crear cuenta"><form className="grid gap-4" onSubmit={(e) => void submit(e)}>
    <Field label="Nombre" hint="Aparecerá en tus certificados.">{(p) => <input {...p} name="displayName" required minLength={2} maxLength={60} autoComplete="name" />}</Field>
    <Field label="Correo">{(p) => <input {...p} name="email" type="email" required autoComplete="email" />}</Field>
    <Field label="Contraseña" hint="Al menos 10 caracteres.">{(p) => <input {...p} name="password" type="password" required minLength={10} autoComplete="new-password" />}</Field>
    {error && <Alert>{error}</Alert>}<Button type="submit" busy={busy}>Crear cuenta</Button>
  </form><p className="text-mute">¿Ya tienes cuenta? <Link className="text-info underline" to="/entrar">Entra</Link></p></Shell>;
}
