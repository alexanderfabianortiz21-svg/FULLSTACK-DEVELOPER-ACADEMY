import { Badge, Load, Page } from '@/components/ui';
import { useApi } from '@/lib/api';

interface T { id: string; name: string; category: string; tier: 'FUNDAMENTAL' | 'COMPLEMENTARY' | 'SPECIALIZATION'; description: string }
const TIERS = [['FUNDAMENTAL', 'Fundamentales', 'Imprescindibles para ser Full-Stack. Son el corazón de la ruta.'], ['COMPLEMENTARY', 'Complementarias', 'Amplían lo que ya sabes. Apréndelas cuando un proyecto las necesite.'], ['SPECIALIZATION', 'Especializaciones', 'Caminos para profundizar según tus intereses.']] as const;
export default function Technologies() {
  const q = useApi<T[]>('/technologies');
  return <Page title="Tecnologías" intro="Un mapa para decidir qué aprender y cuándo."><Load q={q}>{(ts) => <div className="grid gap-10">{TIERS.map(([k, t, d]) => <section key={k}><h2 className="text-2xl">{t}</h2><p className="mb-4 text-mute">{d}</p><dl className="grid gap-x-8 sm:grid-cols-2">{ts.filter((x) => x.tier === k).map((x) => <div key={x.id} className="flex flex-wrap items-baseline gap-x-3 border-b py-3"><dt className="font-bold">{x.name}</dt><dd className="flex-1 text-mute">{x.description}</dd><Badge>{x.category}</Badge></div>)}</dl></section>)}</div>}</Load></Page>;
}
