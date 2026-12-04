import { Worker } from 'node:worker_threads';

export type EngineName = 'JS' | 'TS' | 'HTML' | 'SQL';
export interface TestResult { name: string; passed: boolean; input?: string; expected: string; actual: string; hidden: boolean }
export interface RunError { name: string; message: string; line: number | null }
export interface RunResult { stdout: string; error: RunError | null; tests: TestResult[]; table?: { fields: string[]; rows: unknown[][] }; ms: number }
export interface Job { engine: EngineName; code: string; tests: unknown[]; mode: 'run' | 'grade' }

const LIMIT_MS: Record<EngineName, number> = { JS: 12_000, TS: 15_000, HTML: 5_000, SQL: 20_000 };
const MAX_PARALLEL = 4;
const MAX_QUEUE = 60;
let active = 0;
const waiting: (() => void)[] = [];

export class SandboxBusy extends Error {}

async function slot() {
  if (active < MAX_PARALLEL) { active++; return; }
  if (waiting.length >= MAX_QUEUE) throw new SandboxBusy('Hay muchas ejecuciones en curso. Inténtalo en unos segundos.');
  await new Promise<void>((r) => waiting.push(r)); // el hueco se hereda: active no cambia
}
function release() {
  const next = waiting.shift();
  if (next) next(); else active--;
}

export async function execute(job: Job): Promise<RunResult> {
  await slot();
  try {
    // Con poca memoria libre, el motor de SQL puede no conseguir memoria para WebAssembly: se reintenta una vez.
    for (let intento = 0; ; intento++) {
      const r = await once(job);
      if (r !== SIN_MEMORIA) return r;
      if (intento >= 1) return busy(job, r);
      await new Promise((ok) => setTimeout(ok, 800));
    }
  } finally { release(); }
}

const SIN_MEMORIA = Symbol('sin memoria');
function busy(job: Job, _: typeof SIN_MEMORIA): RunResult {
  const message = 'El servidor no tiene memoria libre para ejecutar tu código ahora. Inténtalo de nuevo en unos segundos.';
  return { stdout: '', ms: 0, error: { name: 'ServidorOcupado', message, line: null }, tests: job.mode === 'grade' ? [{ name: 'Ejecución', passed: false, expected: 'El programa termina', actual: message, hidden: false }] : [] };
}

function once(job: Job): Promise<RunResult | typeof SIN_MEMORIA> {
  const t0 = performance.now();
  return new Promise((resolve) => {
    const done = (r: Omit<RunResult, 'ms'> | typeof SIN_MEMORIA) => { clearTimeout(timer); void w.terminate(); resolve(r === SIN_MEMORIA ? r : { ...r, ms: Math.round(performance.now() - t0) }); };
    const fail = (name: string, message: string) => done({ stdout: '', tests: job.mode === 'grade' ? [{ name: 'Ejecución', passed: false, expected: 'El programa termina', actual: message, hidden: false }] : [], error: { name, message, line: null } });
    // env vacío: el código del estudiante no ve ninguna variable de entorno del servidor.
    const w = new Worker(new URL('./worker.mjs', import.meta.url), { workerData: job, env: {}, execArgv: [], resourceLimits: { maxOldGenerationSizeMb: 384 }, stdout: true, stderr: true });
    const timer = setTimeout(() => fail('TiempoAgotado', 'El programa tardó demasiado y se detuvo.'), LIMIT_MS[job.engine]);
    w.on('message', (m: { ok: boolean; result: RunResult; message: string }) => (m.ok ? done(m.result) : m.message === 'sandbox: sin memoria' ? done(SIN_MEMORIA) : fail('Error', m.message)));
    w.on('error', (e: Error) => fail('Error', e.message));
  });
}
