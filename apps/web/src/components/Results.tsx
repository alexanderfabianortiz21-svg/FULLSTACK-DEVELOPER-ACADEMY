import { Check, CircleAlert, X } from 'lucide-react';
export interface TestResult { name: string; passed: boolean; input?: string; expected: string; actual: string; hidden: boolean }
export interface RunResult { stdout: string; error: { name: string; message: string; line: number | null } | null; tests: TestResult[]; table?: { fields: string[]; rows: unknown[][] }; ms: number; passed?: boolean; earned?: number }

const HELP: Record<string, string> = {
  ReferenceError: 'Usas un nombre que no existe en este punto. Revisa si lo declaraste, si está bien escrito y si está en el mismo ámbito.', SyntaxError: 'El código no está bien formado. Revisa paréntesis, llaves, comillas y comas cerca de la línea indicada.',
  TypeError: 'Haces una operación que ese valor no admite, por ejemplo leer una propiedad de undefined o llamar a algo que no es una función.', RangeError: 'Un valor está fuera de lo permitido; en recursión suele faltar el caso base.',
  ServidorOcupado: 'No es un error de tu código: el servidor estaba ocupado. Vuelve a pulsar el botón.',
  TiempoAgotado: 'Algo no termina. Comprueba que tu ciclo cambie la variable de la que depende su condición.', NameError: 'Usas un nombre que Python no conoce en este punto. Revisa si le asignaste un valor antes y si está bien escrito.', IndentationError: 'La sangría no es coherente. En Python los bloques se marcan con 4 espacios después de los dos puntos.',
  ZeroDivisionError: 'Divides entre cero. Comprueba ese caso antes de dividir.', IndexError: 'Pides una posición que no existe. Las posiciones van de 0 a len(lista) - 1.', KeyError: 'Pides una clave que el diccionario no tiene. Usa .get() o comprueba con in antes.',
  ValueError: 'El valor tiene el tipo correcto pero no es válido, por ejemplo int("hola").', AttributeError: 'Ese valor no tiene el atributo o método que usas. Revisa su tipo con type().', RecursionError: 'La función se llama a sí misma sin parar. Revisa el caso base.',
  SQL: 'PostgreSQL rechazó la consulta. Lee la palabra que señala el mensaje y lo que hay justo antes.',
};
const text = (c: unknown) => (c === null ? 'NULL' : typeof c === 'object' ? JSON.stringify(c) : String(c));
const Block = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-md bg-bg p-2 font-mono text-sm whitespace-pre-wrap">{children || '(vacío)'}</pre>;

export function Results({ r }: { r: RunResult }) {
  return (
    <div className="entra grid gap-4" aria-live="polite">
      {r.error && <div role="alert" className="flex gap-3 rounded-lg border border-bad p-4"><CircleAlert className="mt-[.2em] size-5 shrink-0 text-bad" aria-hidden /><div className="min-w-0"><p className="font-bold text-bad">{r.error.name}{r.error.line ? ` en la línea ${r.error.line}` : ''}</p><p className="mt-1 font-mono text-sm break-words">{r.error.message}</p><p className="mt-2 text-mute">{HELP[r.error.name] ?? (r.error.name.startsWith('TS') ? 'Un valor no coincide con el tipo declarado. Compara el tipo esperado con el que entregas.' : 'Lee el mensaje completo y reduce el código hasta encontrar la línea que lo causa.')}</p></div></div>}
      {r.tests.length === 0 && <div><h3 className="mb-1 text-base">Salida <span className="font-sans text-sm font-normal text-mute">{r.ms} ms</span></h3>{!r.table && <Block>{r.stdout}</Block>}</div>}
      {r.table && <div className="overflow-x-auto"><table className="w-full border-collapse text-sm"><thead><tr>{r.table.fields.map((f, i) => <th key={i} className="border px-2 py-1 text-left">{f}</th>)}</tr></thead><tbody>{r.table.rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j} className="border px-2 py-1 font-mono">{text(c)}</td>)}</tr>)}</tbody></table>{!r.table.rows.length && <p className="py-2 text-mute">Sin filas.</p>}</div>}
      {r.tests.length > 0 && <ul className="grid gap-2">{r.tests.map((t, i) => (
        <li key={i} className="rounded-lg border p-3"><p className="flex items-center gap-2 font-bold">{t.passed ? <Check className="size-5 shrink-0 text-ok" aria-hidden /> : <X className="size-5 shrink-0 text-bad" aria-hidden />}{t.name}<span className={t.passed ? 'text-ok' : 'text-bad'}>{t.passed ? 'Correcta' : 'No pasa'}</span></p>
          {!t.passed && (t.hidden ? <p className="mt-1 text-sm text-mute">Prueba oculta: piensa en casos límite como cero, vacío o valores iguales.</p> : <div className="mt-2 grid gap-2 sm:grid-cols-2">{t.input && <div className="sm:col-span-2"><p className="text-sm text-mute">Con</p><Block>{t.input}</Block></div>}<div><p className="text-sm text-mute">Se esperaba</p><Block>{t.expected}</Block></div><div><p className="text-sm text-mute">Se obtuvo</p><Block>{t.actual}</Block></div></div>)}</li>))}</ul>}
    </div>
  );
}
