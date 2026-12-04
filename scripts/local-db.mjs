// Clúster de PostgreSQL exclusivo del proyecto (no toca el que tengas instalado como servicio).
import { spawnSync, spawn } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const data = join(root, '.pgdata');
const PORT = '54329';
const exe = process.platform === 'win32' ? '.exe' : '';

function findBin() {
  if (process.env.PG_BIN) return process.env.PG_BIN;
  const base = 'C:/Program Files/PostgreSQL';
  if (existsSync(base)) {
    const v = readdirSync(base).sort((a, b) => Number(b) - Number(a)).find((x) => existsSync(join(base, x, 'bin', 'initdb.exe')));
    if (v) return join(base, v, 'bin');
  }
  return '';
}
const bin = findBin();
const run = (cmd, args, opts = {}) => spawnSync(bin ? join(bin, cmd + exe) : cmd, args, { stdio: 'inherit', ...opts });
const ready = () => run('pg_isready', ['-h', '127.0.0.1', '-p', PORT], { stdio: 'ignore' }).status === 0;

if (process.argv[2] === 'stop') {
  process.exit(run('pg_ctl', ['-D', data, 'stop', '-m', 'fast']).status ?? 1);
}
if (!existsSync(data)) {
  // "trust" solo es aceptable porque el clúster escucha únicamente en 127.0.0.1 y es de desarrollo.
  const r = run('initdb', ['-D', data, '-U', 'fda', '-A', 'trust', '-E', 'UTF8', '--locale=C']);
  if (r.status !== 0) { console.error('No se pudo crear el clúster. Define PG_BIN o usa: docker compose up db'); process.exit(1); }
}
if (!ready()) {
  const p = spawn(bin ? join(bin, 'pg_ctl' + exe) : 'pg_ctl', ['-D', data, '-l', join(data, 'server.log'), '-o', `-p ${PORT} -h 127.0.0.1`, 'start'], { stdio: 'ignore', detached: true });
  p.unref();
  // Tras un apagado brusco PostgreSQL repasa su registro antes de aceptar conexiones: hasta 2 minutos.
  for (let i = 0; i < 240 && !ready(); i++) await new Promise((r) => setTimeout(r, 500));
  if (!ready()) { console.error('PostgreSQL no arrancó; revisa .pgdata/server.log'); process.exit(1); }
}
for (const db of ['fda', 'fda_test']) {
  const q = run('psql', ['-h', '127.0.0.1', '-p', PORT, '-U', 'fda', '-d', 'postgres', '-tAc', `SELECT 1 FROM pg_database WHERE datname='${db}'`], { stdio: 'pipe', encoding: 'utf8' });
  if (!q.stdout.trim()) run('createdb', ['-h', '127.0.0.1', '-p', PORT, '-U', 'fda', db]);
}
console.log(`PostgreSQL listo en 127.0.0.1:${PORT}`);
