import { Check, Lock } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Badge, Field, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';
import { DIFF, ENGINE } from '@/lib/utils';

interface E { slug: string; title: string; engine: string; topic: string; skill: string; difficulty: string; points: number; required: boolean; module: string; solved: boolean; unlocked: boolean }
const uniq = (xs: string[]) => [...new Set(xs)];
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function List({ all }: { all: E[] }) {
  const [p, setP] = useSearchParams();
  const get = (k: string) => p.get(k) ?? '';
  const put = (k: string, v: string) => setP((o) => { const n = new URLSearchParams(o); if (v) n.set(k, v); else n.delete(k); return n; }, { replace: true });
  const text = get('q'), mod = get('modulo'), skill = get('habilidad'), diff = get('dificultad'), eng = get('lenguaje'), state = get('estado');
  const list = useMemo(() => all.filter((e) => (!mod || e.module === mod) && (!skill || e.skill === skill) && (!diff || e.difficulty === diff) && (!eng || e.engine === eng) && (!state || (state === 'resueltos' ? e.solved : state === 'pendientes' ? !e.solved && e.unlocked : e.required && !e.solved)) && plain(`${e.title} ${e.topic} ${e.skill}`).includes(plain(text))), [all, text, mod, skill, diff, eng, state]);
  const select = (label: string, k: string, opts: [string, string][]) => <Field label={label}>{(f) => <select {...f} value={get(k)} onChange={(e) => put(k, e.target.value)}><option value="">Todos</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>}</Field>;
  const same = (xs: string[]) => uniq(xs).map((x): [string, string] => [x, x]);
  return <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Buscar">{(f) => <input {...f} type="search" value={text} onChange={(e) => put('q', e.target.value)} />}</Field>
      {select('Lenguaje', 'lenguaje', Object.entries(ENGINE))}{select('Dificultad', 'dificultad', Object.entries(DIFF))}{select('Módulo', 'modulo', same(all.map((e) => e.module)))}{select('Habilidad', 'habilidad', same(all.filter((e) => !mod || e.module === mod).map((e) => e.skill)))}{select('Estado', 'estado', [['pendientes', 'Pendientes disponibles'], ['obligatorios', 'Obligatorios por resolver'], ['resueltos', 'Resueltos']])}
    </div>
    <p aria-live="polite" className="text-mute">{list.length} ejercicios, {list.filter((e) => e.solved).length} resueltos</p>
    {list.length === 0 && <p>Ningún ejercicio coincide con esos filtros.</p>}
    <ul className="divide-y overflow-hidden rounded-xl border bg-panel">{list.map((e) => {
      const inner = <>{e.solved ? <Check className="size-5 shrink-0 text-ok" aria-label="Resuelto" /> : e.unlocked ? <span className="size-5 shrink-0 rounded-full border-2" aria-hidden /> : <Lock className="size-5 shrink-0" aria-label="Bloqueado" />}<span className="min-w-48 flex-1"><span className="font-bold">{e.title}</span><br /><span className="text-sm text-mute">{e.module}, {e.skill}</span></span><span className="flex flex-wrap gap-2">{e.required && <Badge tone="tiza">Obligatorio</Badge>}<Badge>{ENGINE[e.engine]}</Badge><Badge>{DIFF[e.difficulty]}</Badge><Badge>{e.points} pts</Badge></span></>;
      const c = 'flex min-h-14 flex-wrap items-center gap-3 px-4 py-3';
      return <li key={e.slug}>{e.unlocked ? <Link to={`/ejercicio/${e.slug}`} className={`${c} hover:bg-raise`}>{inner}</Link> : <div className={`${c} text-mute`}>{inner}</div>}</li>;
    })}</ul>
  </>;
}
export default function Exercises() {
  const q = useApi<E[]>('/exercises');
  return <Page title="Ejercicios" intro="Tu código se ejecuta y se comprueba con varias pruebas. Los ejercicios de un módulo se abren cuando llegas a él."><Load q={q}>{(d) => <List all={d} />}</Load></Page>;
}
