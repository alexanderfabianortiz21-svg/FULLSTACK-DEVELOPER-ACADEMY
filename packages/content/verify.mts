// Comprueba que toda solución supera sus pruebas y que el código inicial no las supera.
import { execute } from '../../apps/api/src/sandbox/index.ts';
import { testsSchema } from '../../apps/api/src/lib/schemas.ts';
// La misma lista que importa el seed: ningún ejercicio queda sin comprobar.
const { exercises: all } = await import('./src/index.ts');
let bad = 0; const seen = new Set();
const check = async (e: (typeof all)[number]) => {
  const say = (m: string) => { bad++; console.log(`${e.slug}: ${m}`); };
  if (seen.has(e.slug)) say('slug repetido'); seen.add(e.slug);
  const p = testsSchema.safeParse(e.tests); if (!p.success) say('tests no válidos ' + p.error.message.slice(0, 200));
  const r = await execute({ engine: e.engine, code: e.solution, tests: e.tests, mode: 'grade' });
  if (r.error && !e.tests.some((t) => t.throws)) say(`${r.error.name} ${r.error.message}`);
  for (const t of r.tests) if (!t.passed) say(`${t.name} [${t.input}] esperado ${t.expected} obtenido ${t.actual}`);
  if (!r.tests.length) say('sin pruebas');
  const s = await execute({ engine: e.engine, code: e.starter, tests: e.tests, mode: 'grade' });
  if (s.tests.every((t) => t.passed)) say('el código inicial ya aprueba');
};
for (let i = 0; i < all.length; i += 4) await Promise.all(all.slice(i, i + 4).map(check));
console.log(`${all.length} ejercicios, ${bad} problemas`);
process.exit(bad ? 1 : 0);
