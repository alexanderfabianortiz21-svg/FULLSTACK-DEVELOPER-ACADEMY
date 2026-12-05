// Ejecuta Python (Pyodide/WASM) en un proceso aparte, lanzado con el modelo de permisos de Node:
// solo puede leer los archivos de Pyodide, no puede escribir, ni crear procesos, ni generar código desde texto.
// Recibe el trabajo por la entrada estándar y escribe el resultado como JSON en la última línea de su salida.
import { constants } from 'node:fs';

const write = process.stdout.write.bind(process.stdout);
const send = (msg) => write(`\n${JSON.stringify(msg)}\n`);

// Pyodide solo consulta las constantes de fs; con permisos activos process.binding está prohibido.
process.binding = (name) => { if (name === 'constants') return { fs: constants }; throw new Error('No disponible'); };

let input = '';
for await (const chunk of process.stdin) input += chunk;
const job = JSON.parse(input);

const { loadPyodide } = await import('pyodide');
// jsglobals vacío: el módulo «js» de Python no da acceso al proceso ni a la red.
const py = await loadPyodide({ jsglobals: Object.freeze(Object.create(null)), stdout: () => {}, stderr: () => {} });
// Se retiran del entorno de JavaScript todas las vías de salida que quedan.
for (const k of ['fetch', 'WebSocket', 'EventSource', 'XMLHttpRequest', 'Request', 'navigator', 'process', 'require', 'Deno', 'Bun']) {
  try { Object.defineProperty(globalThis, k, { value: undefined, configurable: false, writable: false }); } catch { /* ya no existe */ }
}
py.loadPackage = py.loadPackagesFromImports = py.mountNodeFS = async () => { throw new Error('No disponible'); };

const PRELUDE = String.raw`
import sys, json, builtins, traceback
for _m in ('js', 'pyodide_js', 'pyodide', 'pyodide.code', 'pyodide.ffi', 'pyodide.http', 'micropip', '_pyodide', '_pyodide_core'):
    sys.modules[_m] = None

MAX_OUT = 64 * 1024

class _Salida:
    def __init__(self): self.partes, self.n, self.corte = [], 0, False
    def write(self, s):
        self.n += len(s)
        if self.n <= MAX_OUT: self.partes.append(s)
        elif not self.corte: self.partes.append('\n… salida recortada'); self.corte = True
        return len(s)
    def flush(self): pass
    def texto(self): return ''.join(self.partes)

def _input(*_):
    raise RuntimeError('En la academia los datos ya vienen preparados en variables: usa esas variables en lugar de input().')
builtins.input = _input

def _plano(v, d=0):
    if d > 20: return '…'
    if v is None or isinstance(v, (bool, int, float, str)): return v
    if isinstance(v, (list, tuple)): return [_plano(x, d + 1) for x in v]
    if isinstance(v, (set, frozenset)):
        xs = [_plano(x, d + 1) for x in v]
        try: return sorted(xs)
        except TypeError: return xs
    if isinstance(v, dict): return {str(k): _plano(x, d + 1) for k, x in v.items()}
    return {'__repr__': repr(v)}

def _error(e):
    linea = None
    for f in traceback.extract_tb(e.__traceback__):
        if f.filename == 'programa.py': linea = f.lineno
    if isinstance(e, SyntaxError) and e.filename == 'programa.py': linea = e.lineno
    msg = e.msg if isinstance(e, SyntaxError) else str(e)
    if isinstance(e, KeyError): msg = 'no existe la clave ' + msg
    return {'name': type(e).__name__, 'message': msg or type(e).__name__, 'line': linea}

def _ejecutar(codigo, datos, llamada):
    ns = {'__name__': '__main__', '__builtins__': builtins}
    ns.update(json.loads(datos))
    salida = _Salida()
    viejo = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = salida
    r = {'error': None}
    try:
        exec(compile(codigo, 'programa.py', 'exec'), ns)
        if llamada:
            v = eval(compile(llamada, 'prueba', 'eval'), ns)
            r['json'] = json.dumps(_plano(v), ensure_ascii=False)
            r['repr'] = repr(v)
    except RecursionError:
        r['error'] = {'name': 'RecursionError', 'message': 'La función se llamó a sí misma demasiadas veces. Revisa el caso base.', 'line': None}
    except BaseException as e:
        r['error'] = _error(e)
    finally:
        sys.stdout, sys.stderr = viejo
    r['stdout'] = salida.texto()
    return json.dumps(r, ensure_ascii=False)
`;
py.runPython(PRELUDE);
const ejecutar = py.globals.get('_ejecutar');
const run = (code, vars = {}, call = null) => JSON.parse(ejecutar(code, JSON.stringify(vars), call));

const norm = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();
/** Representación al estilo de Python de un valor esperado (que viene en JSON). */
const repr = (v) => v === null ? 'None' : v === true ? 'True' : v === false ? 'False'
  : typeof v === 'string' ? `'${v.replaceAll('\\', '\\\\').replaceAll("'", "\\'").replaceAll('\n', '\\n')}'`
  : Array.isArray(v) ? `[${v.map(repr).join(', ')}]`
  : typeof v === 'object' ? `{${Object.entries(v).map(([k, x]) => `${repr(k)}: ${repr(x)}`).join(', ')}}` : String(v);
const same = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9;
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i]));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every((k) => k in b && same(a[k], b[k])); }
  return a === b;
};
function sourceTest(code, t) {
  // Se quitan comentarios y cadenas para que mencionar una palabra no cuente como usarla.
  const bare = code.replace(/("""|''')[\s\S]*?\1/g, "''").replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''").replace(/#.*$/gm, '');
  const passed = new RegExp(t.src, 'm').test(bare) !== !!t.not;
  return { name: t.name ?? 'Forma de la solución', passed, expected: t.msg, actual: passed ? t.msg : 'No se cumple todavía', hidden: false };
}
const show = (e) => `${e.name}: ${e.message}`;

if (job.mode === 'run') {
  const r = run(job.code, job.tests.find((t) => t.vars)?.vars ?? {});
  send({ stdout: r.stdout, error: r.error, tests: [] });
} else {
  let first = null;
  const tests = job.tests.map((t, i) => {
    if (t.src) return sourceTest(job.code, t);
    const r = run(job.code, t.vars ?? {}, t.call ?? null);
    first ??= r;
    const input = t.call ?? Object.entries(t.vars ?? {}).map(([k, v]) => `${k} = ${repr(v)}`).join(', ');
    if (!t.call) return { name: t.name ?? `Prueba ${i + 1}`, input, expected: t.out, actual: r.error ? show(r.error) : r.stdout, passed: !r.error && norm(r.stdout) === norm(t.out), hidden: !!t.hidden };
    if (t.throws) return { name: t.name ?? `Prueba ${i + 1}`, input, expected: 'Que lance un error', actual: r.error ? show(r.error) : r.repr, passed: !!r.error, hidden: !!t.hidden };
    const passed = !r.error && same(JSON.parse(r.json), t.eq);
    return { name: t.name ?? `Prueba ${i + 1}`, input, expected: repr(t.eq), actual: r.error ? show(r.error) : r.repr, passed, hidden: !!t.hidden };
  });
  send({ stdout: first?.stdout ?? '', error: first?.error ?? null, tests });
}
