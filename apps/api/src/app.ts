import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import express from 'express';
import helmet from 'helmet';
import { loadUser, sameOrigin } from './lib/auth.ts';
import { db } from './lib/db.ts';
import { env } from './lib/env.ts';
import { errorHandler, notFound } from './lib/http.ts';
import { admin } from './routes/admin.ts';
import { auth } from './routes/auth.ts';
import { learn } from './routes/learn.ts';
import { tutor } from './routes/tutor.ts';

export const app = express();
app.set('trust proxy', env.TRUST_PROXY);
// La vista previa HTML usa un iframe srcdoc aislado que hereda esta política: por eso no puede ejecutar scripts.
app.use(helmet({ contentSecurityPolicy: { directives: { 'img-src': ["'self'", 'data:', 'https:'], 'style-src': ["'self'", "'unsafe-inline'"], 'upgrade-insecure-requests': null } } }));
app.get('/api/health', async (_req, res) => { await db.$queryRaw`SELECT 1`; res.json({ ok: true }); });
app.use('/api', sameOrigin, express.json({ limit: '600kb' }), loadUser);
app.use('/api/auth', auth);
app.use('/api/tutor', tutor);
app.use('/api/admin', admin);
app.use('/api', learn);
app.use('/api', () => { throw notFound(); });
const dist = resolve(env.WEB_DIST ?? '../web/dist');
if (existsSync(dist)) {
  app.use(express.static(dist, { maxAge: '1h' }));
  app.get('/{*path}', (_req, res) => { res.sendFile(resolve(dist, 'index.html')); });
}
app.use(errorHandler);
