import { defineConfig, devices } from '@playwright/test';
const DATABASE_URL = process.env.TEST_DATABASE_URL ?? 'postgresql://fda@127.0.0.1:54329/fda_test';
if (!/_test(\?|$)/.test(DATABASE_URL)) throw new Error('TEST_DATABASE_URL debe apuntar a una base terminada en _test');
// Prueba la compilación real (dist) servida por Express, con su política de seguridad. Ejecuta antes `npm run build`.
export default defineConfig({
  testDir: './e2e', timeout: 90_000, workers: 2, forbidOnly: !!process.env.CI, retries: process.env.CI ? 1 : 0,
  use: { baseURL: 'http://localhost:4100', locale: 'es-ES', trace: 'retain-on-failure' },
  projects: [{ name: 'escritorio', use: { ...devices['Desktop Chrome'] } }, { name: 'movil', use: { ...devices['Pixel 7'] }, testMatch: /visual/ }],
  webServer: {
    command: 'node test/reset-db.mjs && npx prisma migrate deploy && npx tsx src/seed.ts && npx tsx src/server.ts', cwd: '../api', url: 'http://localhost:4100/api/health', timeout: 180_000, reuseExistingServer: false,
    env: { DATABASE_URL, PORT: '4100', WEB_ORIGIN: 'http://localhost:4100', NODE_ENV: 'test', ADMIN_EMAIL: 'admin@prueba.test', ADMIN_PASSWORD: 'clave-de-prueba-1', ANTHROPIC_API_KEY: '', // Sin PROFESOR_REAL el modelo local se da por ausente, para que las pruebas no dependan de él.
    OLLAMA_URL: process.env.PROFESOR_REAL ? 'http://127.0.0.1:11434' : 'http://127.0.0.1:9' },
  },
});
