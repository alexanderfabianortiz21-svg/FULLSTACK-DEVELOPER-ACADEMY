import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { dummyVerify, endSession, hashPassword, startSession, verifyPassword } from '../lib/auth.ts';
import { db } from '../lib/db.ts';
import { env } from '../lib/env.ts';
import { body, HttpError, me } from '../lib/http.ts';

export const auth = Router();
const limiter = rateLimit({ windowMs: 10 * 60_000, limit: env.NODE_ENV === 'production' ? 20 : 500, standardHeaders: true, legacyHeaders: false, message: { error: 'Demasiados intentos. Espera unos minutos.' } });
const email = z.string().trim().toLowerCase().max(200).pipe(z.email('Escribe un correo válido'));
const password = z.string().min(10, 'La contraseña necesita al menos 10 caracteres').max(200);

const publicUser = async (id: string) => {
  const u = await db.user.findUniqueOrThrow({ where: { id }, include: { profile: true } });
  return { id: u.id, email: u.email, role: u.role, displayName: u.profile?.displayName ?? '', goal: u.profile?.goal ?? '', theme: u.profile?.theme ?? 'dark', createdAt: u.createdAt };
};

auth.post('/register', limiter, async (req, res) => {
  const d = body(z.object({ email, password, displayName: z.string().trim().min(2, 'Escribe tu nombre').max(60) }), req);
  if (await db.user.findUnique({ where: { email: d.email } })) throw new HttpError(409, 'Ya existe una cuenta con ese correo. Inicia sesión.');
  const u = await db.user.create({ data: { email: d.email, passwordHash: await hashPassword(d.password), profile: { create: { displayName: d.displayName } } } });
  await startSession(res, u.id);
  res.status(201).json(await publicUser(u.id));
});
auth.post('/login', limiter, async (req, res) => {
  const d = body(z.object({ email, password: z.string().max(200) }), req);
  const u = await db.user.findUnique({ where: { email: d.email } });
  const ok = u ? await verifyPassword(d.password, u.passwordHash) : (await dummyVerify(d.password), false);
  if (!u || !ok || !u.active) throw new HttpError(401, 'El correo o la contraseña no coinciden.');
  await startSession(res, u.id);
  res.json(await publicUser(u.id));
});
auth.post('/logout', async (req, res) => { await endSession(req, res); res.status(204).end(); });
auth.get('/me', async (req, res) => { res.json(req.user ? await publicUser(req.user.id) : null); });
auth.patch('/me', async (req, res) => {
  const u = me(req);
  const d = body(z.object({ displayName: z.string().trim().min(2).max(60), goal: z.string().max(300), theme: z.enum(['dark', 'light']) }).partial(), req);
  await db.profile.update({ where: { userId: u.id }, data: d });
  res.json(await publicUser(u.id));
});
auth.post('/password', limiter, async (req, res) => {
  const u = me(req);
  const d = body(z.object({ current: z.string().max(200), next: password }), req);
  if (!(await verifyPassword(d.current, u.passwordHash))) throw new HttpError(400, 'La contraseña actual no es correcta.');
  await db.user.update({ where: { id: u.id }, data: { passwordHash: await hashPassword(d.next) } });
  await db.session.deleteMany({ where: { userId: u.id } });
  await startSession(res, u.id);
  res.status(204).end();
});
