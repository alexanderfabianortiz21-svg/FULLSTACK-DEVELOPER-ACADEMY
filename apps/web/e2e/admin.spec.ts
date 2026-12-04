import { expect, test } from '@playwright/test';
import { registrar } from './ayuda.ts';

test('entrega de proyecto, revisión y edición de contenido', async ({ page, browser }) => {
  await registrar(page, `Proyectista ${Date.now()}`);
  await page.goto('/proyectos');
  await page.getByRole('main').locator('a[href^="/proyecto/"]').first().click();
  await expect(page.getByRole('button', { name: 'Entregar' })).toBeDisabled();
  for (const c of await page.getByRole('checkbox').all()) await c.check();
  await page.getByRole('textbox', { name: 'Repositorio' }).fill('https://github.com/ejemplo/proyecto');
  await page.getByRole('button', { name: 'Entregar' }).click();
  await expect(page.getByText('Proyecto entregado')).toBeVisible();

  const adm = await (await browser.newContext()).newPage();
  await adm.goto('/entrar');
  await adm.getByLabel('Correo').fill('admin@prueba.test');
  await adm.getByLabel('Contraseña').fill('clave-de-prueba-1');
  await adm.getByRole('button', { name: 'Entrar' }).click();
  await adm.getByRole('link', { name: 'Administración' }).click();
  await adm.getByRole('tab', { name: 'Entregas' }).click();
  const card = adm.locator('section').filter({ hasText: 'Proyectista' }).filter({ hasText: 'En revisión' }).first();
  await card.getByLabel('Retroalimentación').fill('Buen trabajo, revisado.');
  await card.getByRole('button', { name: 'Aprobar' }).click();
  await expect(adm.getByText('Aprobado').first()).toBeVisible();

  await adm.getByRole('tab', { name: 'Contenido' }).click();
  await adm.getByLabel('Tipo de contenido').selectOption('technologies');
  const id = `tec-${Date.now()}`;
  await adm.getByRole('button', { name: 'Crear' }).click();
  const dlg = adm.getByRole('dialog');
  await dlg.getByLabel('Nombre').fill(id); await dlg.getByLabel('Identificador').fill(id); await dlg.getByLabel('Categoría').fill('Prueba'); await dlg.getByLabel('Descripción').fill('Descripción de prueba');
  await dlg.getByRole('button', { name: 'Guardar' }).click();
  await adm.getByRole('button', { name: `Borrar ${id}` }).click();
  await adm.getByRole('dialog').getByRole('button', { name: 'Borrar', exact: true }).click();
  await expect(adm.getByText(id)).toHaveCount(0);
  // Todos los tipos se pueden abrir y guardar sin cambios.
  for (const r of ['courses', 'modules', 'lessons', 'exercises', 'assessments', 'projects', 'technologies']) {
    await adm.getByLabel('Tipo de contenido').selectOption(r);
    await adm.getByRole('button', { name: /^Editar/ }).first().click();
    await expect(dlg.locator('option, input').first()).toBeAttached();
    await dlg.getByRole('button', { name: 'Guardar' }).click();
    await expect(dlg, r).toBeHidden({ timeout: 20_000 });
  }
});

test('un estudiante no entra a administración', async ({ page }) => {
  await registrar(page);
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: /^Hola/ })).toBeVisible();
  expect((await page.request.get('/api/admin/stats')).status()).toBe(403);
});
