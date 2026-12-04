// Se ejecuta dentro de un worker_thread desechable: si se cuelga o agota la memoria, el padre lo destruye.
import { parentPort, workerData } from 'node:worker_threads';

const MAX_OUT = 64 * 1024;

// ---------------------------------------------------------------- JavaScript (QuickJS/WASM)
const PRELUDE = `(() => {
  const J = JSON.stringify, isA = Array.isArray, keys = Object.keys, S = String, O = Object, is = Object.is;
  const emit = globalThis.__emit; delete globalThis.__emit;
  const ser = (v, d = 0) => {
    if (v === undefined) return 'undefined'; if (v === null) return 'null';
    const t = typeof v;
    if (t === 'number') return is(v, -0) ? '0' : S(v);
    if (t === 'string') return J(v);
    if (t === 'bigint') return S(v) + 'n';
    if (t === 'function') return '[Function ' + (v.name || 'anónima') + ']';
    if (t === 'symbol') return S(v);
    if (t !== 'object') return S(v);
    if (d > 6) return '…';
    if (v instanceof Error) return v.name + ': ' + v.message;
    if (isA(v)) return '[' + v.map((x) => ser(x, d + 1)).join(', ') + ']';
    if (v instanceof Map) return 'Map(' + ser([...v], d + 1) + ')';
    if (v instanceof Set) return 'Set(' + ser([...v], d + 1) + ')';
    if (v instanceof Date) return J(v);
    return '{' + keys(v).sort().map((k) => J(k) + ': ' + ser(v[k], d + 1)).join(', ') + '}';
  };
  const show = (v) => typeof v === 'string' ? v : ser(v);
  const log = (...a) => emit(a.map(show).join(' '));
  globalThis.console = { log, info: log, warn: log, error: log, debug: log, table: log };
  let seq = 0; const timers = [];
  globalThis.setTimeout = (f, ms = 0, ...a) => { timers.push({ id: ++seq, at: (globalThis.__now ?? 0) + Math.max(0, +ms || 0), f, a }); return seq; };
  globalThis.setInterval = (f, ms = 0, ...a) => { const id = ++seq; const every = Math.max(1, +ms || 0); timers.push({ id, at: (globalThis.__now ?? 0) + every, f, a, every }); return id; };
  globalThis.clearTimeout = globalThis.clearInterval = (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); };
  globalThis.queueMicrotask = (f) => { Promise.resolve().then(f); };
  O.defineProperty(globalThis, '__now', { value: 0, writable: true });
  O.defineProperty(globalThis, '__tick', { value: () => {
    if (!timers.length) return false;
    timers.sort((a, b) => a.at - b.at || a.id - b.id); const t = timers.shift(); globalThis.__now = t.at;
    if (t.every) timers.push({ ...t, at: t.at + t.every });
    t.f(...t.a); return true;
  } });
  O.defineProperty(globalThis, '__ser', { value: ser });
  let res = null;
  O.defineProperty(globalThis, '__ok', { value: (v) => { res = ser(v); } });
  O.defineProperty(globalThis, '__bad', { value: (e) => { res = 'Error: ' + show(e); } });
  O.defineProperty(globalThis, '__get', { value: () => res });
})()`;

async function makeJs() {
  const { getQuickJS } = await import('quickjs-emscripten');
  const QJS = await getQuickJS();
  return (code, { vars = {}, call } = {}) => {
    const rt = QJS.newRuntime();
    rt.setMemoryLimit(32 * 1024 * 1024);
    rt.setMaxStackSize(512 * 1024);
    const deadline = Date.now() + 1500;
    let timedOut = false;
    rt.setInterruptHandler(() => (Date.now() > deadline ? (timedOut = true) : false));
    const ctx = rt.newContext();
    const out = []; let size = 0;
    const fn = ctx.newFunction('__emit', (h) => {
      const s = ctx.getString(h); size += s.length + 1;
      if (size <= MAX_OUT) out.push(s); else if (out.at(-1) !== '… salida recortada') out.push('… salida recortada');
    });
    ctx.setProp(ctx.global, '__emit', fn); fn.dispose();
    const lines = code.split('\n').length;
    const ev = (src, file = 'programa.js') => {
      const r = ctx.evalCode(src, file);
      if (r.error) {
        const e = ctx.dump(r.error); r.error.dispose();
        const name = e?.name ?? 'Error';
        const m = /programa\.js:(\d+)(?::(\d+))?/.exec(e?.stack ?? '');
        const line = m ? Number(m[1]) : (e?.lineNumber ?? null);
        if (timedOut) return { error: { name: 'TiempoAgotado', message: 'El programa tardó demasiado y se detuvo. Suele ser un ciclo que nunca termina.', line: null } };
        return { error: { name, message: String(e?.message ?? e), line: line && line <= lines ? line : null } };
      }
      const k = ctx.typeof(r.value); const v = k === 'string' ? ctx.getString(r.value) : k === 'boolean' ? ctx.dump(r.value) : undefined; r.value.dispose(); return { value: v };
    };
    const drain = () => {
      const p = rt.executePendingJobs();
      if (p.error) { const e = ctx.dump(p.error); p.error.dispose(); return { name: e?.name ?? 'Error', message: String(e?.message ?? e), line: null }; }
      return null;
    };
    let error = null, value;
    try {
      ev(PRELUDE, 'prelude.js');
      for (const [k, v] of Object.entries(vars)) ev(`globalThis[${JSON.stringify(k)}] = ${JSON.stringify(v)}`, 'prelude.js');
      const src = call ? `${code}\n;try{Promise.resolve(__out=(${call})).then(__ok,__bad)}catch(e){__bad(e);throw e}` : code;
      if (call) ev('var __out', 'prelude.js');
      const r = ev(src);
      error = r.error ?? drain();
      for (let i = 0; !error && i < 5000; i++) {
        const t = ev('__tick()', 'prelude.js');
        if (t.error) { error = t.error; break; }
        error = drain();
        if (!t.value) break;
      }
      if (timedOut && !error) error = { name: 'TiempoAgotado', message: 'El programa tardó demasiado y se detuvo.', line: null };
      if (call) value = ev('__get()', 'prelude.js').value;
    } finally {
      try { ctx.dispose(); rt.dispose(); } catch { /* el worker se destruye igualmente */ }
    }
    return { stdout: out.join('\n'), error, value };
  };
}

const norm = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();
const ser = (v) => v === null ? 'null' : typeof v === 'string' ? JSON.stringify(v)
  : Array.isArray(v) ? '[' + v.map(ser).join(', ') + ']'
  : typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ': ' + ser(v[k])).join(', ') + '}' : String(v);

function sourceTest(code, t) {
  // Se quitan comentarios y cadenas simples para que mencionar una palabra no cuente como usarla.
  const bare = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1').replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''");
  const hit = new RegExp(t.src, 'm').test(bare);
  const passed = t.not ? !hit : hit;
  return { name: t.name ?? 'Forma de la solución', passed, expected: t.msg, actual: passed ? t.msg : 'No se cumple todavía', hidden: false };
}

async function runJs({ code, tests, mode }) {
  const run = await makeJs();
  if (mode === 'run') return { ...run(code, { vars: tests.find((t) => t.vars)?.vars ?? {} }), tests: [] };
  let first = null;
  const results = tests.map((t, i) => {
    if (t.src) return sourceTest(code, t);
    const r = run(code, t.call ? { vars: t.vars, call: t.call } : { vars: t.vars });
    first ??= r;
    const input = t.call ?? Object.entries(t.vars ?? {}).map(([k, v]) => `${k} = ${ser(v)}`).join(', ');
    const expected = t.call ? (t.throws ? 'Que lance un error' : ser(t.eq)) : t.out;
    const actual = t.call ? (r.value ?? (r.error ? `${r.error.name}: ${r.error.message}` : 'undefined')) : r.error ? `${r.error.name}: ${r.error.message}` : r.stdout;
    const passed = t.call
      ? t.throws ? (r.error != null && r.error.name !== 'TiempoAgotado') || String(r.value).startsWith('Error:') : !r.error && r.value === expected
      : !r.error && norm(r.stdout) === norm(t.out);
    return { name: t.name ?? `Prueba ${i + 1}`, input, expected, actual, passed, hidden: !!t.hidden };
  });
  return { stdout: first?.stdout ?? '', error: first?.error ?? null, tests: results };
}

// ---------------------------------------------------------------- TypeScript
async function runTs(job) {
  const { default: ts } = await import('typescript');
  const host = ts.createCompilerHost({});
  const opts = { strict: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, lib: ['lib.es2022.d.ts'], noEmit: true, types: [] };
  const name = 'programa.ts';
  const libDir = ts.getDefaultLibFilePath(opts).replace(/[^/\\]+$/, '');
  // Solo puede leer las bibliotecas de tipos del compilador; ningún otro archivo del servidor.
  const inLib = (f) => { const n = f.replaceAll('\\', '/'); return n.startsWith(libDir.replaceAll('\\', '/')) && /\/lib\.[\w.]+\.d\.ts$/.test(n); };
  const files = { [name]: job.code, 'globales.d.ts': 'declare const console: { log(...a: unknown[]): void };\ndeclare function setTimeout(f: () => void, ms?: number): number;' };
  host.getSourceFile = (f, v) => f in files ? ts.createSourceFile(f, files[f], v) : inLib(f) ? ts.createSourceFile(f, ts.sys.readFile(f) ?? '', v) : undefined;
  host.fileExists = (f) => f in files || inLib(f);
  host.readFile = (f) => files[f] ?? (inLib(f) ? ts.sys.readFile(f) : undefined);
  host.directoryExists = () => false;
  const program = ts.createProgram([name, 'globales.d.ts'], opts, host);
  const sf = program.getSourceFile(name);
  const d = [...program.getSyntacticDiagnostics(sf), ...program.getSemanticDiagnostics(sf)][0];
  if (d) {
    const line = d.start != null ? sf.getLineAndCharacterOfPosition(d.start).line + 1 : null;
    const error = { name: `TS${d.code}`, message: ts.flattenDiagnosticMessageText(d.messageText, '\n'), line };
    return { stdout: '', error, tests: job.mode === 'run' ? [] : [{ name: 'Comprobación de tipos', passed: false, expected: 'Sin errores de tipo', actual: error.message, hidden: false }] };
  }
  const srcTests = job.tests.filter((t) => t.src).map((t) => sourceTest(job.code, t));
  const js = ts.transpileModule(job.code, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, removeComments: false } }).outputText.replace(/^export (?=\w)/gm, '').replace(/^export \{\};?$/gm, '');
  const r = await runJs({ ...job, code: js, tests: job.tests.filter((t) => !t.src) });
  if (job.mode !== 'run') r.tests = [{ name: 'Comprobación de tipos', passed: true, expected: 'Sin errores de tipo', actual: 'Sin errores de tipo', hidden: false }, ...srcTests, ...r.tests];
  return r;
}

// ---------------------------------------------------------------- HTML y CSS
async function runHtml({ code, tests, mode }) {
  if (mode === 'run') return { stdout: '', error: null, tests: [] };
  const { parseHTML } = await import('linkedom');
  const css = await import('css-tree');
  const { document } = parseHTML(/<html[\s>]/i.test(code) ? code : `<!doctype html><html><head></head><body>${code}</body></html>`);
  const rules = [];
  const tree = css.parse([...document.querySelectorAll('style')].map((s) => s.textContent).join('\n'));
  const walk = (list, media) => list.forEach((n) => {
    if (n.type === 'Atrule' && n.block) walk(n.block.children, n.prelude ? css.generate(n.prelude) : n.name);
    if (n.type === 'Rule') {
      const decl = {};
      n.block.children.forEach((d) => { if (d.type === 'Declaration') decl[d.property] = css.generate(d.value); });
      n.prelude.children?.forEach((s) => rules.push({ sel: css.generate(s), decl, media }));
    }
  });
  walk(tree.children, null);
  const results = tests.map((t, i) => {
    if (t.src) { const passed = new RegExp(t.src, 'im').test(code) !== !!t.not; return { name: t.name ?? t.msg, passed, expected: t.msg, actual: passed ? 'Correcto' : 'No se encontró', hidden: false }; }
    let passed = false, actual = '', expected = '';
    const els = (() => { try { return [...document.querySelectorAll(t.sel)]; } catch { return []; } })();
    if (t.prop) {
      const el = els[0];
      const hits = rules.filter((r) => (t.media ? r.media : !r.media) && (r.sel === t.sel || (el && safe(() => el.matches(r.sel)))) && t.prop in r.decl);
      actual = hits.at(-1)?.decl[t.prop] ?? 'sin definir';
      passed = hits.length > 0 && (t.value == null || new RegExp(t.value, 'i').test(actual));
      expected = `${t.sel} define ${t.prop}`;
    } else {
      const n = els.filter((e) => (t.text ? new RegExp(t.text, 'i').test(e.textContent) : true) && (t.attr ? e.hasAttribute(t.attr) && (t.value == null || new RegExp(t.value, 'i').test(e.getAttribute(t.attr))) : true)).length;
      passed = t.count != null ? n === t.count : n >= (t.min ?? 1);
      expected = t.count != null ? `${t.count} elemento(s)` : `al menos ${t.min ?? 1} elemento(s)`;
      actual = `${n} elemento(s)`;
    }
    return { name: t.name ?? `Prueba ${i + 1}`, input: t.sel, expected: t.msg ?? expected, actual, passed, hidden: !!t.hidden };
  });
  return { stdout: '', error: null, tests: results };
}
const safe = (f) => { try { return f(); } catch { return false; } };

// ---------------------------------------------------------------- SQL (PostgreSQL en WASM)
async function runSql({ code, tests, mode }) {
  const { PGlite } = await import('@electric-sql/pglite');
  const setup = tests.find((t) => t.setup)?.setup ?? '';
  const exec = async (check) => {
    const db = new PGlite();
    try {
      await db.exec(setup);
      const res = await db.exec(code, { rowMode: 'array' });
      let last = res.filter((r) => r.fields?.length).at(-1) ?? null;
      if (check) last = (await db.exec(check, { rowMode: 'array' })).at(-1);
      return { fields: last?.fields.map((f) => f.name) ?? [], rows: (last?.rows ?? []).slice(0, 200) };
    } finally { await db.close(); }
  };
  // Si WebAssembly no consigue memoria, el problema es del servidor, no de la consulta: se avisa para reintentar.
  const fail = (e) => { const m = String(e?.message ?? e); if (/could not allocate memory|out of memory/i.test(m)) throw new Error(SIN_MEMORIA); return { name: 'SQL', message: m, line: null }; };
  if (mode === 'run') {
    try { const t = await exec(); return { stdout: '', error: null, tests: [], table: t }; } catch (e) { return { stdout: '', error: fail(e), tests: [] }; }
  }
  const out = []; let error = null, table;
  for (const [i, t] of tests.entries()) {
    if (t.src) { out.push(sourceTest(code, { ...t, src: `(?:${t.src})` })); continue; }
    if (!t.rows) continue;
    try {
      const r = await exec(t.check);
      table ??= r;
      const flat = (rows) => rows.map((x) => JSON.stringify(x.map((c) => c === null ? null : c instanceof Date ? c.toISOString().slice(0, 10) : /^-?\d+(\.\d+)?$/.test(String(c)) ? Number(c) : c)));
      const a = flat(r.rows), b = flat(t.rows);
      if (!t.ordered) { a.sort(); b.sort(); }
      out.push({ name: t.name ?? `Prueba ${i + 1}`, passed: a.join() === b.join(), input: t.check ?? 'Resultado de tu consulta', expected: b.join('\n'), actual: a.join('\n') || '(sin filas)', hidden: !!t.hidden });
    } catch (e) { error = fail(e); out.push({ name: t.name ?? `Prueba ${i + 1}`, passed: false, expected: 'Consulta sin errores', actual: error.message, hidden: false }); }
  }
  return { stdout: '', error, tests: out, table };
}

const SIN_MEMORIA = 'sandbox: sin memoria';
const ENGINES = { JS: runJs, TS: runTs, HTML: runHtml, SQL: runSql };
try {
  parentPort.postMessage({ ok: true, result: await ENGINES[workerData.engine](workerData) });
} catch (e) {
  parentPort.postMessage({ ok: false, message: String(e?.message ?? e) });
}
