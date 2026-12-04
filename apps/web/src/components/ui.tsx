import * as D from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { CircleAlert, CircleCheck, Info, Loader2, X } from 'lucide-react';
import { useId, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ApiError } from '@/lib/api';
import { cn } from '@/lib/utils';

export const button = cva('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 font-bold transition-[transform,background-color,box-shadow,filter] duration-150 active:scale-[.98] disabled:opacity-55 disabled:shadow-none disabled:brightness-100 disabled:active:scale-100', {
  variants: { variant: { solid: 'bg-tiza text-on-tiza shadow-[0_1px_0_rgb(255_255_255/.25)_inset,0_8px_20px_-10px_var(--tiza)] hover:brightness-110 hover:shadow-[0_1px_0_rgb(255_255_255/.25)_inset,0_12px_26px_-10px_var(--tiza)]', line: 'border bg-panel hover:bg-raise', ghost: 'hover:bg-raise', bad: 'border border-bad text-bad hover:bg-raise' }, size: { md: '', sm: 'min-h-9 px-3 text-sm', icon: 'w-11 px-0' } },
  defaultVariants: { variant: 'solid', size: 'md' },
});
export function Button({ variant, size, busy, className, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof button> & { busy?: boolean }) {
  return <button type="button" {...p} disabled={p.disabled || busy} className={cn(button({ variant, size }), className)}>{busy && <Loader2 className="size-4 animate-spin" aria-hidden />}{children}</button>;
}
export const Card = ({ className, ...p }: ComponentProps<'section'>) => <section {...p} className={cn('rounded-xl border bg-panel p-5', className)} />;
export const Badge = ({ tone = 'mute', children }: { tone?: 'mute' | 'ok' | 'bad' | 'tiza' | 'info'; children: ReactNode }) => {
  const c = { mute: 'text-mute', ok: 'text-ok', bad: 'text-bad', tiza: 'text-tiza', info: 'text-info' }[tone];
  return <span className={cn('inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-sm whitespace-nowrap', c)}>{children}</span>;
};
export const inputClass = 'w-full min-h-11 rounded-lg border bg-bg px-3 py-2 placeholder:text-mute';
export function Field({ label, hint, error, children, className }: { label: string; hint?: string; error?: string; className?: string; children: (p: { id: string; className: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }) => ReactNode }) {
  const id = useId(), note = error ?? hint;
  return <div className={cn('grid gap-1.5', className)}><label htmlFor={id} className="font-bold">{label}</label>{children({ id, className: inputClass, 'aria-describedby': note ? id + 'n' : undefined, 'aria-invalid': error ? true : undefined })}{note && <p id={id + 'n'} className={cn('text-sm', error ? 'text-bad' : 'text-mute')}>{note}</p>}</div>;
}
export function Progress({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, value));
  return <div role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-raise"><div className="h-full origin-left rounded-full bg-tiza transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `scaleX(${v / 100})` }} /></div>;
}
const ALERT = { bad: ['border-bad text-bad', CircleAlert], ok: ['border-ok text-ok', CircleCheck], info: ['border-info', Info] } as const;
export const Alert = ({ tone = 'bad', children }: { tone?: 'bad' | 'ok' | 'info'; children: ReactNode }) => { const [c, Icon] = ALERT[tone]; return <div role={tone === 'bad' ? 'alert' : 'status'} className={cn('flex gap-3 rounded-lg border px-4 py-3', c)}><Icon className="mt-[.2em] size-5 shrink-0" aria-hidden /><div className="min-w-0">{children}</div></div>; };
export const Spinner = () => <div role="status" className="flex items-center gap-3 p-8 text-mute"><Loader2 className="size-5 animate-spin" aria-hidden />Cargando…</div>;
/** Muestra carga o error mientras no hay datos. */
export function Load<T>({ q, children }: { q: { data?: T; error?: ApiError; reload: () => void }; children: (d: T) => ReactNode }) {
  if (q.data !== undefined) return <>{children(q.data)}</>;
  if (q.error) return <div className="grid max-w-xl gap-3"><Alert>{q.error.message}</Alert>{(q.error.status === 0 || q.error.status >= 500) && <div><Button variant="line" onClick={q.reload}>Reintentar</Button></div>}</div>;
  return <Spinner />;
}
export const Page = ({ title, intro, actions, children }: { title: string; intro?: ReactNode; actions?: ReactNode; children: ReactNode }) => (
  <div className="entra grid grid-cols-[minmax(0,1fr)] gap-6"><title>{`${title} · FullStack Developer Academy`}</title><header className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="trazo trazo-corto text-4xl sm:text-5xl">{title}</h1>{intro && <p className="mt-3 max-w-[65ch] text-mute sm:text-lg">{intro}</p>}</div>{actions}</header>{children}</div>
);
export const Md = ({ children, className }: { children: string; className?: string }) => <div className={cn('prosa', className)}><Markdown remarkPlugins={[remarkGfm]} components={{ a: ({ href, children: c }) => <a href={href} target="_blank" rel="noopener noreferrer">{c}</a>, img: ({ alt }) => <span>{alt}</span> }}>{children}</Markdown></div>;
export function Modal({ open, onOpenChange, title, children, side }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; children: ReactNode; side?: 'left' | 'right' }) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}><D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/60" />
      <D.Content aria-describedby={undefined} className={cn('entra fixed z-50 flex flex-col border bg-panel p-5 overscroll-contain', side === 'left' ? 'inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto' : side === 'right' ? 'inset-y-0 right-0 w-full max-w-lg' : 'inset-x-4 top-1/2 mx-auto max-h-[90dvh] max-w-3xl -translate-y-1/2 overflow-y-auto rounded-xl')}>
        <div className="mb-4 flex items-center justify-between gap-4"><D.Title className="text-xl">{title}</D.Title><D.Close className={button({ variant: 'ghost', size: 'icon' })} aria-label="Cerrar"><X className="size-5" /></D.Close></div>
        {children}
      </D.Content>
    </D.Portal></D.Root>
  );
}
