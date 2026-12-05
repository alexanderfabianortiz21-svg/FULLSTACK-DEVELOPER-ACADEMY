import { Play } from 'lucide-react';
import { useState } from 'react';
import CodeEditor from '@/components/CodeEditor';
import { Results, type RunResult } from '@/components/Results';
import { Alert, Button, Field, Page } from '@/components/ui';
import { api } from '@/lib/api';
import { ENGINE } from '@/lib/utils';

const START: Record<string, string> = {
  JS: 'const nombre = "mundo";\nconsole.log(`Hola, ${nombre}`);\n', TS: 'function doble(n: number): number {\n  return n * 2;\n}\nconsole.log(doble(21));\n',
  SQL: "CREATE TABLE libros (id int PRIMARY KEY, titulo text, paginas int);\nINSERT INTO libros VALUES (1, 'Rayuela', 600), (2, 'Ficciones', 200);\n\nSELECT titulo FROM libros WHERE paginas > 300;\n", PY: 'def doble(n):\n    return n * 2\n\nfor x in range(1, 4):\n    print(x, doble(x))\n', HTML: '<style>\n  h1 { color: teal; }\n</style>\n\n<h1>Hola</h1>\n',
};
export default function Playground() {
  const [lang, setLang] = useState('JS'), [codes, setCodes] = useState(START), [r, setR] = useState<RunResult | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const code = codes[lang]!;
  const run = async () => { if (busy || lang === 'HTML') return; setBusy(true); setError(''); try { setR(await api<RunResult>('/playground', 'POST', { engine: lang, code })); } catch (e) { setError((e as Error).message); } finally { setBusy(false); } };
  return (
    <Page title="Editor libre" intro="Experimenta sin calificación. Cada ejecución empieza desde cero en un entorno aislado.">
      <div className="flex flex-wrap items-end gap-3"><Field label="Lenguaje" className="w-56">{(p) => <select {...p} value={lang} onChange={(e) => { setLang(e.target.value); setR(null); setError(''); }}>{Object.entries(ENGINE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}</Field>{lang !== 'HTML' && <Button busy={busy} onClick={() => void run()}><Play className="size-4" aria-hidden />Ejecutar</Button>}</div>
      <CodeEditor key={lang} value={code} onChange={(v) => setCodes({ ...codes, [lang]: v })} lang={lang} label={`Editor de ${ENGINE[lang]}`} onRun={() => void run()} height="45vh" />
      {lang === 'HTML' && <iframe title="Vista previa" sandbox="" srcDoc={code} className="h-72 w-full rounded-lg border bg-white" />}
      {error && <Alert>{error}</Alert>}{r && <Results r={r} />}
    </Page>
  );
}
