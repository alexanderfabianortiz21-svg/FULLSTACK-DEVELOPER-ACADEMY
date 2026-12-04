import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Quiz, type Grade } from '@/components/Quiz';
import { Alert, button, Load, Page } from '@/components/ui';
import { api, useApi } from '@/lib/api';

export default function Assessment() {
  const { slug } = useParams(); const q = useApi<{ title: string; passScore: number; questions: { q: string; options: string[] }[] }>(`/assessments/${slug}`); const [passed, setPassed] = useState(false);
  return <Load q={q}>{(a) => <Page title={a.title} intro={`Se aprueba con ${a.passScore} %. Si no lo logras, podrás repetir tras dos minutos de repaso.`}>
    <div className="max-w-3xl"><Quiz key={slug} questions={a.questions} label="Entregar examen" submit={async (answers) => { const r = await api<Grade>(`/assessments/${slug}`, 'POST', { answers }); if (r.passed) setPassed(true); return r; }} /></div>
    {passed && <Alert tone="ok">Aprobado. Tu ruta se ha actualizado.</Alert>}
    <div className="flex flex-wrap gap-2"><Link to="/ruta" className={button({ variant: passed ? 'solid' : 'line' })}>Ir a la ruta</Link><Link to="/evaluaciones" className={button({ variant: 'ghost' })}>Ver evaluaciones</Link></div></Page>}</Load>;
}
