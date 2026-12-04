import { expect, test } from '@playwright/test';
import { lessons } from '@fda/content';
import { avanzar, ejercicio, registrar } from './ayuda.ts';

test('todas las pantallas cargan sin errores ni desborde en ambos temas', async ({ page }, info) => {
  test.setTimeout(240_000);
  const fallos: string[] = [];
  page.on('pageerror', (e) => fallos.push(`${page.url()} ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') fallos.push(`${page.url()} ${m.text()}`); });
  const ver = async (ruta: string, nombre: string) => {
    await page.goto(ruta);
    await expect(page.locator('h1').first()).toBeVisible();
    await page.waitForLoadState('networkidle');
    for (const tema of ['dark', 'light']) {
      await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, tema);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${ruta} desborda`).toBeLessThanOrEqual(0);
      const ancho = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); if (r.right <= innerWidth + 1 || r.width === 0) return false; for (let p = e.parentElement; p; p = p.parentElement) if (p !== document.body && getComputedStyle(p).overflowX !== 'visible') return false; return true; }).map((e) => e.outerHTML.slice(0, 120)));
      expect(ancho, `${ruta} tiene elementos fuera`).toEqual([]);
      if (process.env.CAPTURAS) { await page.waitForTimeout(300); await page.screenshot({ path: `${process.env.CAPTURAS}/${info.project.name}-${nombre}-${tema}.png` }); }
    }
  };
  await ver('/', 'portada'); await ver('/entrar', 'entrar');
  await registrar(page);
  await avanzar(page);
  await page.waitForLoadState('networkidle');
  const rutas: [string, string][] = [['/', 'panel'], ['/ruta', 'ruta'], [`/leccion/${lessons[0]!.slug}`, 'leccion'], ['/ejercicios', 'ejercicios'], [`/ejercicio/${ejercicio.slug}`, 'ejercicio'], ['/algoritmos', 'algoritmos'], ['/editor', 'editor'], ['/proyectos', 'proyectos'], ['/evaluaciones', 'evaluaciones'], ['/profesor', 'profesor'], ['/tecnologias', 'tecnologias'], ['/certificados', 'certificados'], ['/perfil', 'perfil']];
  for (const [r, n] of rutas) await ver(r, n);
  if (info.project.name === 'movil') {
    await page.goto('/');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Proyectos' }).click();
    await expect(page.getByRole('heading', { name: 'Proyectos', level: 1 })).toBeVisible();
  }
  expect(fallos).toEqual([]);
});
