import { Award } from 'lucide-react';
import { Link } from 'react-router';
import { button, Card, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';
import { date } from '@/lib/utils';

export default function Certificates() {
  const q = useApi<{ certificates: { code: string; course: string; issuedAt: string }[] }>('/dashboard');
  return <Page title="Certificados" intro="Se emiten al dominar todos los módulos de una etapa y aprobar su evaluación final. Son internos de la academia."><Load q={q}>{({ certificates: cs }) => cs.length ? <div className="grid gap-4 sm:grid-cols-2">{cs.map((c) => <Card key={c.code} className="grid gap-3"><h2 className="text-xl">{c.course}</h2><p className="text-mute">{date(c.issuedAt)}. Código <span className="font-mono">{c.code}</span></p><div><Link to={`/verificar/${c.code}`} className={button({ variant: 'line' })}>Ver e imprimir</Link></div></Card>)}</div> : <Card className="grid max-w-2xl justify-items-start gap-4 border-dashed bg-transparent p-6 sm:p-8"><Award className="size-10 text-tiza" aria-hidden /><div><h2 className="text-2xl">Todavía no tienes certificados</h2><p className="mt-1 text-mute">El primero llega al terminar una etapa: domina sus módulos y aprueba su evaluación final.</p></div><Link to="/ruta" className={button()}>Ir a la ruta</Link></Card>}</Load></Page>;
}
