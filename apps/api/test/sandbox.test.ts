import { expect, test } from 'vitest';
import { execute } from '../src/sandbox/index.ts';

const js = (code: string, tests: unknown[] = [], mode: 'run' | 'grade' = 'run') => execute({ engine: 'JS', code, tests, mode });

test('ejecuta JavaScript real y captura la salida', async () => {
  const r = await js('console.log([1,2].map(x => x*2), "hola", {b:1})');
  expect(r.error).toBeNull();
  expect(r.stdout).toBe('[2, 4] hola {"b": 1}');
});
test('corta los ciclos infinitos', async () => {
  const r = await js('while(true){}');
  expect(r.error?.name).toBe('TiempoAgotado');
});
test('limita la memoria', async () => {
  expect((await js('let a=[];while(true)a.push("x".repeat(100000)+a.length)')).error).not.toBeNull();
});
test('no expone el sistema anfitrión', async () => {
  const r = await js('console.log(typeof process, typeof require, typeof fetch, typeof globalThis.__emit)');
  expect(r.stdout).toBe('undefined undefined undefined undefined');
});
test('informa la línea del error', async () => {
  const r = await js('let a = 1;\n\nconsole.log(noExiste);');
  expect(r.error).toMatchObject({ name: 'ReferenceError', line: 3 });
});
test('soporta asincronía y temporizadores', async () => {
  const r = await js('', [], 'run'); expect(r.error).toBeNull();
  const g = await js('const espera = (ms) => new Promise(r => setTimeout(() => r(ms), ms)); async function f(){ return await espera(500) + 1 }', [{ call: 'f()', eq: 501 }], 'grade');
  expect(g.tests[0]).toMatchObject({ passed: true });
});
test('califica por salida, por llamada y por forma', async () => {
  const r = await js('// for\nconsole.log(n * 2)', [{ vars: { n: 4 }, out: '8' }, { vars: { n: 5 }, out: '11' }, { src: '\\bfor\\b', msg: 'Usa for' }], 'grade');
  expect(r.tests.map((t) => t.passed)).toEqual([true, false, false]);
});
test('TypeScript comprueba tipos', async () => {
  const bad = await execute({ engine: 'TS', code: 'const x: number = "a";', tests: [{ call: '1', eq: 1 }], mode: 'grade' });
  expect(bad.error?.name).toBe('TS2322');
  const good = await execute({ engine: 'TS', code: 'function f(a: number): number { return a + 1 }', tests: [{ call: 'f(1)', eq: 2 }], mode: 'grade' });
  expect(good.tests.every((t) => t.passed)).toBe(true);
});
test('TypeScript no puede leer archivos del servidor', async () => {
  const r = await execute({ engine: 'TS', code: '/// <reference path="../../package.json" />\nimport x from "../../.env"; console.log(x)', tests: [], mode: 'run' });
  expect(r.error).not.toBeNull();
});
test('HTML y CSS se validan sobre el documento', async () => {
  const r = await execute({ engine: 'HTML', code: '<style>.c{display:flex}@media (max-width:600px){.c{display:block}}</style><div class="c">Hola</div>', mode: 'grade', tests: [{ sel: 'div.c', text: 'hola' }, { sel: '.c', prop: 'display', value: '^flex$' }, { sel: '.c', prop: 'display', value: 'block', media: true }, { sel: 'h1' }] });
  expect(r.tests.map((t) => t.passed)).toEqual([true, true, true, false]);
});
test('SQL corre en PostgreSQL real', async () => {
  const r = await execute({ engine: 'SQL', code: 'SELECT nombre FROM p WHERE precio > 5', mode: 'grade', tests: [{ setup: "CREATE TABLE p(nombre text, precio int); INSERT INTO p VALUES('a',3),('b',9);" }, { rows: [['b']] }] });
  expect(r.tests).toHaveLength(1); expect(r.tests[0]!.passed).toBe(true);
});

const py = (code: string, tests: unknown[] = [], mode: 'run' | 'grade' = 'run') => execute({ engine: 'PY', code, tests, mode });
test('Python: ejecuta, informa la línea y califica por llamada', async () => {
  const r = await py('print(sum(range(4)))\nprint(nombre)');
  expect(r.stdout).toBe('6\n');
  expect(r.error).toMatchObject({ name: 'NameError', line: 2 });
  const g = await py('def doble(n):\n    return n * 2', [{ call: 'doble(2.5)', eq: 5 }, { call: 'doble("a")', eq: 'aa' }, { call: '1 / 0', throws: true }], 'grade');
  expect(g.tests.every((t) => t.passed)).toBe(true);
}, 30_000);
test('Python: no lee archivos del servidor, no llega al proceso y corta ciclos infinitos', async () => {
  const fs = await py('print(open("/etc/passwd").read())');
  expect(fs.error).not.toBeNull();
  const js = await py('import sys\ndel sys.modules["pyodide_js"]\nimport pyodide_js\nprint(pyodide_js._module.constructor.constructor("return process")())');
  expect(js.error?.message).toMatch(/Code generation from strings disallowed/);
  const env = await py('import js\nprint(js.process)');
  expect(env.stdout).toBe('');
  const loop = await py('while True:\n    pass');
  expect(loop.error?.name).toBe('TiempoAgotado');
}, 60_000);
