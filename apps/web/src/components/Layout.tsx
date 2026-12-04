import { Award, BookOpen, Bot, ClipboardCheck, Code2, Compass, Dumbbell, FolderGit2, LayoutDashboard, LogOut, Menu, Moon, Settings, Sun, User, Workflow } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { api } from '@/lib/api';
import { useSession } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Button, Modal, Spinner } from './ui';

const NAV = [['/', 'Panel', LayoutDashboard], ['/ruta', 'Ruta', BookOpen], ['/ejercicios', 'Ejercicios', Dumbbell], ['/algoritmos', 'Algoritmos', Workflow], ['/editor', 'Editor libre', Code2], ['/proyectos', 'Proyectos', FolderGit2], ['/evaluaciones', 'Evaluaciones', ClipboardCheck], ['/profesor', 'Profesor IA', Bot], ['/tecnologias', 'Tecnologías', Compass], ['/certificados', 'Certificados', Award], ['/perfil', 'Perfil', User]] as const;

export const Logo = () => <Link to="/" className="flex min-w-0 items-center gap-2.5 font-display text-base leading-tight font-bold sm:gap-3 sm:text-lg"><img src="/icono.svg" alt="" width={36} height={36} className="rounded-lg border" /><span>FullStack<br /><span className="text-tiza">Developer Academy</span></span></Link>;
export function ThemeButton() {
  const { user, theme } = useSession(); const [, bump] = useState(0);
  const dark = (user?.theme ?? document.documentElement.dataset.theme) !== 'light';
  return <Button variant="ghost" size="icon" aria-label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'} onClick={() => { theme(dark ? 'light' : 'dark'); bump((n) => n + 1); }}>{dark ? <Sun className="size-5" /> : <Moon className="size-5" />}</Button>;
}
function Items({ onPick }: { onPick?: () => void }) {
  const admin = useSession((s) => s.user?.role === 'ADMIN');
  const items = admin ? [...NAV, ['/admin', 'Administración', Settings] as const] : NAV;
  return <ul className="grid gap-0.5">{items.map(([to, name, Icon]) => <li key={to}><NavLink to={to} end={to === '/'} onClick={onPick} className={({ isActive }) => cn('flex min-h-11 items-center gap-3 rounded-lg px-3 hover:bg-raise', isActive ? 'bg-raise font-bold text-tiza' : 'text-mute')}><Icon className="size-5 shrink-0" aria-hidden />{name}</NavLink></li>)}</ul>;
}
/** Cuenta tiempo de estudio solo con la pestaña visible y actividad reciente. */
function useHeartbeat() {
  useEffect(() => {
    let last = Date.now();
    const touch = () => { last = Date.now(); };
    const beat = () => { if (document.visibilityState === 'visible' && Date.now() - last < 120_000) void api('/heartbeat', 'POST').catch(() => undefined); };
    const evs = ['pointerdown', 'keydown', 'scroll'] as const;
    evs.forEach((e) => addEventListener(e, touch, { passive: true }));
    beat(); const t = setInterval(beat, 30_000);
    return () => { clearInterval(t); evs.forEach((e) => removeEventListener(e, touch)); };
  }, []);
}
export function Layout() {
  const { user, set } = useSession(); const [open, setOpen] = useState(false), [error, setError] = useState(''); const nav = useNavigate(); const { pathname } = useLocation();
  useHeartbeat();
  useEffect(() => { scrollTo(0, 0); }, [pathname]);
  const exit = async () => { try { await api('/auth/logout', 'POST'); set(null); await nav('/'); } catch (e) { setError((e as Error).message); } };
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-tiza focus:p-3 focus:text-on-tiza">Saltar al contenido</a>
      <aside className="no-imprimir sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto border-r bg-panel p-4 lg:flex"><Logo /><nav aria-label="Principal" className="flex-1"><Items /></nav>
        <div className="border-t pt-3"><p className="truncate px-3 text-sm text-mute">{user?.displayName}</p><div className="flex justify-between"><Button variant="ghost" size="sm" onClick={() => void exit()}><LogOut className="size-4" aria-hidden />Salir</Button><ThemeButton /></div></div></aside>
      <header className="no-imprimir sticky top-0 z-30 flex items-center justify-between border-b bg-panel px-4 py-2 lg:hidden"><Logo /><div className="flex"><ThemeButton /><Button variant="ghost" size="icon" aria-label="Abrir menú" onClick={() => setOpen(true)}><Menu className="size-6" /></Button></div></header>
      <Modal side="left" title="Menú" open={open} onOpenChange={setOpen}><nav aria-label="Principal" className="flex-1"><Items onPick={() => setOpen(false)} /></nav><Button variant="line" className="mt-4" onClick={() => void exit()}><LogOut className="size-4" aria-hidden />Salir</Button></Modal>
      <main id="contenido" tabIndex={-1} className="cuadricula min-w-0 px-4 py-6 outline-none sm:px-8 sm:py-10"><div className="mx-auto max-w-6xl">{error && <p role="alert" className="mb-4 text-bad">{error}</p>}<Suspense fallback={<Spinner />}><Outlet /></Suspense></div></main>
    </div>
  );
}
