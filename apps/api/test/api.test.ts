import { lessons, exercises } from '@fda/content';
import request from 'supertest';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { app } from '../src/app.ts';
import { db } from '../src/lib/db.ts';

const email = `ana-${Date.now()}@prueba.test`;
const ana = request.agent(app), admin = request.agent(app);
const FIRST = 'que-es-una-computadora-y-que-es-programar', SECOND = 'el-viaje-de-una-pagina-web', MODULE = 'la-computadora-y-los-programas';
const good = async (slug: string) => ((await db.assessment.findUniqueOrThrow({ where: { slug } })).questions as { answer: number }[]).map((q) => q.answer);

beforeAll(async () => {
  expect((await ana.post('/api/auth/register').send({ email, password: 'una-clave-larga', displayName: 'Ana' })).status).toBe(201);
  expect((await admin.post('/api/auth/login').send({ email: 'admin@prueba.test', password: 'clave-de-prueba-1' })).status).toBe(200);
});
afterAll(async () => { await db.user.deleteMany({ where: { email: { startsWith: 'ana-' } } }); await db.$disconnect(); });

test('exige sesión y protege el panel', async () => {
  expect((await request(app).get('/api/curriculum')).status).toBe(401);
  expect((await ana.get('/api/admin/stats')).status).toBe(403);
  expect((await admin.get('/api/admin/stats')).status).toBe(200);
});
test('rechaza credenciales incorrectas y orígenes ajenos', async () => {
  expect((await request(app).post('/api/auth/login').send({ email, password: 'otra' })).status).toBe(401);
  expect((await ana.post('/api/auth/logout').set('Origin', 'https://malo.test')).status).toBe(403);
});
test('la sesión usa una cookie HttpOnly y SameSite', async () => {
  const r = await request(app).post('/api/auth/login').send({ email, password: 'una-clave-larga' });
  expect(String(r.headers['set-cookie'])).toMatch(/HttpOnly.*SameSite=Lax/);
});
test('el currículo publica todas las etapas y solo abre la primera', async () => {
  const cs = (await ana.get('/api/curriculum')).body;
  expect(cs).toHaveLength(21);
  const ms = cs.flatMap((c: { modules: { unlocked: boolean }[] }) => c.modules);
  expect(ms.filter((m: { unlocked: boolean }) => m.unlocked)).toHaveLength(1);
});
test('no entrega respuestas ni soluciones', async () => {
  const l = (await ana.get(`/api/lessons/${FIRST}`)).body;
  expect(l.quiz[0]).not.toHaveProperty('answer');
  expect((await ana.get(`/api/lessons/${SECOND}`)).status).toBe(403);
  expect((await ana.get('/api/exercises/log-hola-programacion')).status).toBe(403);
  const e = (await admin.get('/api/exercises/log-hola-programacion')).body;
  expect(e).not.toHaveProperty('tests'); expect(e).not.toHaveProperty('solution');
});
test('dominar un módulo exige lección y examen, y desbloquea el siguiente', async () => {
  expect((await ana.get(`/api/assessments/examen-${MODULE}`)).status).toBe(403);
  const answers = lessons.find((l) => l.slug === FIRST)!.quiz.map((q) => q.answer);
  const bad = (await ana.post(`/api/lessons/${FIRST}/quiz`).send({ answers: answers.map((a) => (a + 1) % 3) })).body;
  expect(bad).toMatchObject({ completed: false, score: 0 });
  expect((await ana.post(`/api/lessons/${FIRST}/quiz`).send({ answers })).body.completed).toBe(true);
  expect((await ana.get(`/api/lessons/${SECOND}`)).status).toBe(403); // falta el examen
  expect((await ana.post(`/api/assessments/examen-${MODULE}`).send({ answers: await good(`examen-${MODULE}`) })).body.passed).toBe(true);
  expect((await ana.get(`/api/lessons/${SECOND}`)).status).toBe(200);
});
test('la evaluación final se abre al dominar la etapa', async () => {
  expect((await ana.get('/api/assessments/final-introduccion-al-mundo-de-la-programacion')).status).toBe(403);
});
test('una etapa dominada emite un único certificado verificable', async () => {
  for (const m of ['como-funciona-internet', 'como-se-construye-una-aplicacion']) {
    const l = lessons.find((x) => x.module === m)!;
    await ana.post(`/api/lessons/${l.slug}/quiz`).send({ answers: l.quiz.map((q) => q.answer) });
    await ana.post(`/api/assessments/examen-${m}`).send({ answers: await good(`examen-${m}`) });
  }
  const final = 'final-introduccion-al-mundo-de-la-programacion';
  expect((await ana.get('/api/dashboard')).body.certificates).toHaveLength(0);
  expect((await ana.post(`/api/assessments/${final}`).send({ answers: await good(final) })).body.passed).toBe(true);
  const d = (await ana.get('/api/dashboard')).body;
  expect(d.certificates).toHaveLength(1);
  expect((await request(app).get(`/api/certificates/verify/${d.certificates[0].code}`)).body.student).toBe('Ana');
});
test('ejercicios: intento, pistas, solución protegida y puntos', async () => {
  const s = '/api/exercises/log-suma-de-dos-numeros';
  expect((await admin.post(`${s}/solution`)).status).toBe(403);
  for (let i = 0; i < 3; i++) expect((await admin.post(`${s}/submit`).send({ code: 'console.log(a - b)' })).body.passed).toBe(false);
  expect((await admin.post(`${s}/solution`)).status).toBe(403); // faltan pistas
  await admin.post(`${s}/hint`); await admin.post(`${s}/hint`);
  expect((await admin.post(`${s}/solution`)).status).toBe(200);
  const r = (await admin.post(`${s}/submit`).send({ code: exercises.find((e) => e.slug === 'log-suma-de-dos-numeros')!.solution })).body;
  expect(r).toMatchObject({ passed: true, earned: 0 });
});
test('un proyecto no se entrega incompleto', async () => {
  const r = await ana.put('/api/projects/calculadora').send({ checklist: [0], repoUrl: 'https://github.com/x/y', demoUrl: '', notes: '', submit: true });
  expect(r.status).toBe(400);
});
test('el panel rechaza ejercicios cuya solución no pasa sus pruebas', async () => {
  const base = { slug: 'prueba-panel', moduleId: null, order: 0, title: 'x', engine: 'JS', topic: 'x', skill: 'x', difficulty: 'BASIC', required: false, status: 'DRAFT', points: 5, statement: 'x', objective: 'x', prerequisites: [], sampleInput: '', sampleOutput: '', starter: '', tests: [{ call: 'f()', eq: 1 }], hints: ['x'], solutionCode: 'function f(){return 2}', solutionExplanation: 'x' };
  expect((await admin.post('/api/admin/content/exercises').send(base)).status).toBe(400);
  const ok = await admin.post('/api/admin/content/exercises').send({ ...base, solutionCode: 'function f(){return 1}' });
  expect(ok.status).toBe(201);
  expect((await admin.delete(`/api/admin/content/exercises/${ok.body.id}`)).status).toBe(204);
});
test('un estudiante no puede leer conversaciones ajenas', async () => {
  const u = await db.user.findUniqueOrThrow({ where: { email: 'admin@prueba.test' } });
  const c = await db.conversation.create({ data: { userId: u.id, title: 'privada' } });
  expect((await ana.get(`/api/tutor/conversations/${c.id}`)).status).toBe(404);
  await db.conversation.delete({ where: { id: c.id } });
});
