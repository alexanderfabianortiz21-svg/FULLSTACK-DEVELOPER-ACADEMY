import { ArrowRight, Check } from 'lucide-react';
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
  ['Construye', '32 proyectos, de una calculadora a un ordenador de a bordo.'],
  ['Diseña', 'Python, C, matemáticas, algoritmos e ingeniería de misión crítica.'],
];

/** Muestra real de lo que hace la academia: un programa del estudiante, sus pruebas y un error explicado. */
function Pizarra() {
  return (
    <figure className="elevado grid overflow-hidden rounded-2xl border bg-panel lg:grid-cols-[1.25fr_1fr]" aria-label="Ejemplo de un ejercicio resuelto en la academia">
      <div className="border-b p-5 sm:p-7 lg:border-r lg:border-b-0">
        <p className="text-sm text-mute">Ejercicio · Variables y operadores</p>
        <p className="mt-1 font-display text-xl font-bold">Saluda a quien llega</p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-bg p-4 font-mono text-[15px] leading-relaxed"><code><span className="text-mute">1 </span> <span className="text-info">const</span> nombre = <span className="text-ok">"Ana"</span>;{'\n'}<span className="text-mute">2 </span> console.log(<span className="text-ok">"Hola, "</span> + nombre);</code></pre>
      </div>
      <div className="grid content-start gap-4 p-5 sm:p-7">
        <p className="text-sm text-mute">Resultado</p>
        <p className="font-mono">Hola, Ana</p>
        <ul className="grid gap-2">{['Muestra el saludo', 'Usa la variable'].map((t) => <li key={t} className="flex items-center gap-2 text-ok"><Check className="size-5 shrink-0" aria-hidden />{t}</li>)}</ul>
        <p className="border-t pt-4 text-sm text-mute">Si escribes <code className="font-mono text-bad">nombr</code>, el error llega en español: qué pasó, en qué línea y qué revisar.</p>
      </div>
    </figure>
  );
}

export function Welcome() {
  return (
    <div className="min-h-dvh"><title>FullStack Developer Academy</title>
      <div aria-hidden className="cuadricula-viva pointer-events-none fixed inset-0 -z-10" />
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-5"><Logo /><div className="flex shrink-0 gap-1 sm:gap-2"><ThemeButton /><Link to="/entrar" className={button({ variant: 'line' })}>Entrar</Link></div></header>
      <main className="mx-auto grid max-w-6xl gap-16 px-5 pt-10 pb-20 lg:pt-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div className="grid gap-7">
            <h1 className="text-[clamp(2.6rem,6.6vw,5.4rem)] font-[720] tracking-[-0.025em] [font-stretch:94%]">De nunca haber programado a <span className="trazo whitespace-nowrap">construir software.</span></h1>
            <p className="max-w-[52ch] text-lg text-mute sm:text-xl">Una academia en español que empieza por qué es una computadora y avanza, paso a paso, hasta diseñar, verificar y operar software con disciplina de ingeniería.</p>
            <div><Link to="/registro" className={button({ className: 'min-h-14 px-7 text-lg' })}>Crear cuenta<ArrowRight className="size-5" aria-hidden /></Link></div>
          </div>
          <ol className="relative grid gap-7 pl-12">
            <span aria-hidden className="absolute top-3 bottom-3 left-[0.95rem] w-[3px] rounded-full bg-tiza" />
            {STEPS.map(([t, d], i) => <li key={t} className="relative"><span className="cifra absolute top-0 -left-12 grid size-8 place-items-center rounded-full border-3 border-tiza bg-bg text-sm text-tiza" aria-hidden>{i + 1}</span><h2 className="text-2xl sm:text-3xl">{t}</h2><p className="mt-1 text-mute">{d}</p></li>)}
          </ol>
        </section>
        <Pizarra />
      </main>
    </div>
  );
}

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return <div className="grid min-h-dvh place-items-center px-4 py-10"><title>{`${title} · FullStack Developer Academy`}</title><div aria-hidden className="cuadricula-viva pointer-events-none fixed inset-0 -z-10" /><main className="elevado grid w-full max-w-md gap-6 rounded-2xl border bg-panel p-6 sm:p-8"><Logo /><h1 className="trazo trazo-corto text-4xl">{title}</h1>{children}</main></div>;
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
