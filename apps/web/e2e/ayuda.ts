import { expect, type Page } from '@playwright/test';
import { assessments, courses, exercises, lessons } from '@fda/content';
export async function registrar(page: Page, nombre = 'Ana Prueba') {
  await page.goto('/registro');
  await page.getByLabel('Nombre').fill(nombre);
  await page.getByLabel('Correo').fill(`e2e-${Date.now()}-${Math.random().toString(36).slice(2)}@prueba.test`);
  await page.getByLabel('Contraseña').fill('contrasena-segura-1');
  await page.getByRole('button', { name: 'Crear cuenta' }).click();
  await expect(page.getByRole('heading', { name: `Hola, ${nombre}` })).toBeVisible();
}
export async function escribir(page: Page, codigo: string) { await page.locator('.cm-content').first().fill(codigo); }
export async function responder(page: Page, preguntas: { q: string; options: string[]; answer: number }[], boton: string) {
  for (const p of preguntas) await page.getByRole('group', { name: p.q }).getByRole('radio', { name: p.options[p.answer]!, exact: true }).check();
  await page.getByRole('button', { name: boton }).click();
}
const modulos = courses.flatMap((c) => c.modules.map((m) => m.slug));
const primero = modulos.findIndex((m) => exercises.some((e) => e.module === m));
export const ejercicio = exercises.find((e) => e.module === modulos[primero])!;
/** Domina por la API los módulos previos para abrir el primer ejercicio de la ruta. */
export async function avanzar(page: Page) {
  const post = async (url: string, data: object) => expect((await page.request.post(`/api${url}`, { data, headers: { Origin: 'http://localhost:4100' } })).ok(), url).toBe(true);
  for (const m of modulos.slice(0, primero)) {
    for (const l of lessons.filter((x) => x.module === m)) await post(`/lessons/${l.slug}/quiz`, { answers: l.quiz.map((p) => p.answer) });
    const a = assessments.find((x) => x.module === m)!;
    await post(`/assessments/${a.slug}`, { answers: a.questions.map((p) => p.answer) });
  }
}
