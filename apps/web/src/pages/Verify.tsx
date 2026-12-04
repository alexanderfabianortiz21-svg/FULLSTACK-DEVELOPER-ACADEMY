import { useParams } from 'react-router';
import { Logo } from '@/components/Layout';
import { Button, Load } from '@/components/ui';
import { useApi } from '@/lib/api';
import { date } from '@/lib/utils';

export default function Verify() {
  const { code } = useParams(); const q = useApi<{ code: string; issuedAt: string; course: string; student: string }>(`/certificates/verify/${encodeURIComponent(code!)}`);
  return <main className="cuadricula grid min-h-dvh place-items-center p-4"><title>Certificado · FullStack Developer Academy</title><Load q={q}>{(c) => <article className="grid w-full max-w-3xl gap-8 rounded-xl border-3 border-tiza bg-panel p-8 sm:p-14"><Logo /><div className="grid gap-3"><p className="text-mute">Certificado interno de finalización</p><h1 className="text-4xl sm:text-5xl">{c.student}</h1><p className="text-xl">dominó la etapa <strong>{c.course}</strong>: lecciones, ejercicios obligatorios, exámenes y evaluación final.</p></div><p className="text-mute">Emitido el {date(c.issuedAt)}. Código verificado <span className="font-mono">{c.code}</span></p><div className="no-imprimir"><Button variant="line" onClick={() => print()}>Imprimir</Button></div></article>}</Load></main>;
}
