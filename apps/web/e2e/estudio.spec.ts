import { expect, test } from '@playwright/test';
import { assessments, courses, exercises, lessons } from '@fda/content';
import { avanzar, ejercicio, escribir, registrar, responder } from './ayuda.ts';

const mod = courses[0]!.modules[0]!.slug;

test('domina el primer módulo y se abre el siguiente', async ({ page }) => {
  test.setTimeout(180_000);
  await registrar(page);
  for (const l of lessons.filter((x) => x.module === mod)) {
    await page.goto(`/leccion/${l.slug}`);
    await responder(page, l.quiz, 'Comprobar');
    await expect(page.getByText(/Lección completada/)).toBeVisible();
  }
  for (const e of exercises.filter((x) => x.module === mod && x.required)) {
    await page.goto(`/ejercicio/${e.slug}`);
    await escribir(page, e.solution);
    await page.getByRole('button', { name: 'Comprobar' }).click();
    await expect(page.getByText(/Todas las pruebas pasan/)).toBeVisible({ timeout: 20_000 });
  }
  const a = assessments.find((x) => x.module === mod)!;
  await page.goto(`/evaluacion/${a.slug}`);
  await responder(page, a.questions, 'Entregar examen');
  await expect(page.getByText('Aprobado. Tu ruta se ha actualizado.')).toBeVisible();
  await page.getByRole('link', { name: 'Ir a la ruta' }).click();
  await expect(page.getByText('Dominado', { exact: true })).toBeVisible();
  await page.goto('/');
  await expect(page.getByText('100 %').first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: courses[0]!.modules[1]!.title })).toBeVisible();
});

test('errores, pistas y solución bloqueada', async ({ page }) => {
  const open = ejercicio;
  await registrar(page);
  await avanzar(page);
  await page.goto(`/ejercicio/${open.slug}`);
  await escribir(page, 'console.log(noExiste)');
  await page.getByRole('button', { name: 'Ejecutar' }).click();
  await expect(page.getByRole('alert')).toContainText('ReferenceError');
  await page.getByRole('button', { name: /Ver pista 1/ }).click();
  await expect(page.getByText(open.hints[0]!.slice(0, 15))).toBeVisible();
  await expect(page.getByText(/La solución se abre al resolverlo/)).toBeVisible();
});

test('editor libre: JavaScript, SQL y bucle infinito', async ({ page }) => {
  await registrar(page);
  await page.goto('/editor');
  await page.getByRole('button', { name: 'Ejecutar' }).click();
  await expect(page.getByText('Hola, mundo', { exact: true })).toBeVisible();
  await escribir(page, 'while (true) {}');
  await page.getByRole('button', { name: 'Ejecutar' }).click();
  await expect(page.getByRole('alert')).toContainText('TiempoAgotado', { timeout: 20_000 });
  await page.getByLabel('Lenguaje').selectOption('SQL');
  await page.getByRole('button', { name: 'Ejecutar' }).click();
  await expect(page.getByRole('cell', { name: 'Rayuela' })).toBeVisible({ timeout: 30_000 });
});

test('vista previa HTML aislada: no ejecuta scripts', async ({ page }) => {
  await registrar(page);
  await page.goto('/editor');
  await page.getByLabel('Lenguaje').selectOption('HTML');
  await escribir(page, '<h1>Antes</h1><script>document.body.innerHTML = "ROTO"</script>');
  await expect(page.frameLocator('iframe').getByRole('heading', { name: 'Antes' })).toBeVisible();
  await expect(page.frameLocator('iframe').getByText('ROTO')).toHaveCount(0);
});

test('algoritmos paso a paso', async ({ page }) => {
  await registrar(page);
  await page.goto('/algoritmos');
  await expect(page.getByRole('img', { name: /Diagrama/ })).toBeVisible();
  await page.getByRole('button', { name: 'Al final' }).click();
  await expect(page.locator('pre').filter({ hasText: /^No puede entrar$/ })).toBeVisible();
  await page.getByLabel('Pseudocódigo').fill('Algoritmo X\nSi 1 > 0 Entonces\nFinAlgoritmo');
  await expect(page.getByRole('alert')).toContainText('Línea');
});

test('el profesor sin credencial lo dice con claridad y conserva el texto', async ({ page }) => {
  test.skip(!!process.env.PROFESOR_REAL, 'el modelo real está activo');
  await registrar(page);
  await page.goto('/profesor');
  await page.getByLabel('Mensaje para el profesor').fill('¿Qué es una variable?');
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.getByRole('alert')).toBeVisible({ timeout: 30_000 });
  await expect(page.getByLabel('Mensaje para el profesor')).toHaveValue('¿Qué es una variable?');
});

// Requiere Ollama con el modelo descargado: PROFESOR_REAL=1 npm run test:e2e
test('el profesor local responde, recuerda la conversación y la guarda', async ({ page }) => {
  test.skip(!process.env.PROFESOR_REAL, 'sin PROFESOR_REAL');
  test.setTimeout(240_000);
  await registrar(page);
  await page.goto('/profesor');
  const caja = page.getByLabel('Mensaje para el profesor');
  await caja.fill('En una frase: ¿qué es una variable en programación?');
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.getByRole('button', { name: /^Borrar «/ })).toBeVisible({ timeout: 180_000 });
  await caja.fill('Dame un ejemplo en JavaScript de lo que acabas de explicar.');
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.locator('pre code').first()).toBeVisible({ timeout: 180_000 });
  // Esperar a que termine de escribir: si se recarga antes, la respuesta se corta y no se guarda.
  await expect(page.locator('[aria-busy="false"]')).toBeVisible({ timeout: 180_000 });
  await page.reload();
  await page.getByRole('button', { name: /^En una frase/ }).click();
  await expect(page.getByText('Dame un ejemplo en JavaScript')).toBeVisible();
});
