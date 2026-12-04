// Vacía la base de pruebas. Se niega a tocar cualquier base cuyo nombre no termine en _test.
import pg from 'pg';
const url = process.env.DATABASE_URL ?? '';
if (!new URL(url).pathname.endsWith('_test')) throw new Error('reset-db solo actúa sobre bases terminadas en _test');
const c = new pg.Client(url);
await c.connect();
await c.query('DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public');
await c.end();
