import { Link } from 'react-router';
import { button, Card, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';
import { date } from '@/lib/utils';

export default function Certificates() {
  const q = useApi<{ certificates: { code: string; course: string; issuedAt: string }[] }>('/dashboard');
  return <Page title="Certificados" intro="Se emiten al dominar todos los módulos de una etapa y aprobar su evaluación final. Son internos de la academia."><Load q={q}>{({ certificates: cs }) => cs.length ? <div className="grid gap-4 sm:grid-cols-2">{cs.map((c) => <Card key={c.code} className="grid gap-3"><h2 className="text-xl">{c.course}</h2><p className="text-mute">{date(c.issuedAt)}. Código <span className="font-mono">{c.code}</span></p><div><Link to={`/verificar/${c.code}`} className={button({ variant: 'line' })}>Ver e imprimir</Link></div></Card>)}</div> : <div className="grid justify-items-start gap-3"><p>Todavía no tienes certificados.</p><Link to="/ruta" className={button()}>Ir a la ruta</Link></div>}</Load></Page>;
}
