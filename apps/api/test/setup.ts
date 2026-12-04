import { execSync } from 'node:child_process';
/** Las pruebas usan siempre una base cuyo nombre termina en _test: nunca la de desarrollo. */
export default function setup() {
  const url = process.env.TEST_DATABASE_URL ?? 'postgresql://fda@127.0.0.1:54329/fda_test';
  if (!/_test(\?|$)/.test(url)) throw new Error('TEST_DATABASE_URL debe apuntar a una base terminada en _test');
  process.env.DATABASE_URL = url; process.env.NODE_ENV = 'test';
  const opts = { cwd: new URL('..', import.meta.url), env: { ...process.env }, stdio: 'pipe' as const };
  execSync('node test/reset-db.mjs', opts);
  execSync('npx prisma migrate deploy', opts);
  execSync('npx tsx src/seed.ts', { ...opts, env: { ...process.env, ADMIN_EMAIL: 'admin@prueba.test', ADMIN_PASSWORD: 'clave-de-prueba-1' } });
}
