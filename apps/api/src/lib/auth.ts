import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db.ts';
import { env } from './env.ts';

const DAYS = 14;
const COOKIE = env.NODE_ENV === 'production' ? '__Host-fda' : 'fda';
// N=2^16, r=8, p=1: ~64 MB por hash
const OPTS = { N: 2 ** 16, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };
const derive = (pw: string, salt: Buffer) => new Promise<Buffer>((ok, no) => scrypt(pw.normalize('NFKC'), salt, 32, OPTS, (e, k) => (e ? no(e) : ok(k))));

export async function hashPassword(pw: string) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('base64')}$${(await derive(pw, salt)).toString('base64')}`;
}
export async function verifyPassword(pw: string, stored: string) {
  const [, salt, hash] = stored.split('$');
  return timingSafeEqual(Buffer.from(hash!, 'base64'), await derive(pw, Buffer.from(salt!, 'base64')));
}
let dummy: Promise<string> | undefined;
/** Gasta el mismo tiempo cuando la cuenta no existe, para no revelar qué correos están registrados. */
export const dummyVerify = async (pw: string) => { await verifyPassword(pw, await (dummy ??= hashPassword(randomBytes(8).toString('hex')))); };

const digest = (t: string) => createHash('sha256').update(t).digest('hex');
const cookieOpts = { httpOnly: true, sameSite: 'lax', secure: env.NODE_ENV === 'production', path: '/' } as const;

export async function startSession(res: Response, userId: string) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + DAYS * 864e5);
  await db.session.deleteMany({ where: { userId, expiresAt: { lt: new Date() } } });
  await db.session.create({ data: { userId, tokenHash: digest(token), expiresAt } });
  res.cookie(COOKIE, token, { ...cookieOpts, expires: expiresAt });
}
const readToken = (req: Request) => req.headers.cookie?.split(';').map((c) => c.trim().split('=')).find(([k]) => k === COOKIE)?.[1];
export async function endSession(req: Request, res: Response) {
  const t = readToken(req);
  if (t) await db.session.deleteMany({ where: { tokenHash: digest(t) } });
  res.clearCookie(COOKIE, cookieOpts);
}
export async function loadUser(req: Request, _res: Response, next: NextFunction) {
  const t = readToken(req);
  if (t) {
    const s = await db.session.findUnique({ where: { tokenHash: digest(t) }, include: { user: true } });
    if (s && s.expiresAt > new Date() && s.user.active) req.user = s.user;
  }
  next();
}
/** Defensa CSRF: toda petición que modifica datos debe venir del mismo origen. */
export function sameOrigin(req: Request, res: Response, next: NextFunction) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const o = req.headers.origin, site = req.headers['sec-fetch-site'];
  if ((o && o !== env.WEB_ORIGIN) || (!o && site && !['same-origin', 'none'].includes(String(site)))) { res.status(403).json({ error: 'Origen no permitido.' }); return; }
  next();
}
