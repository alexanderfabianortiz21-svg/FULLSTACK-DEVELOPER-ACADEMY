import type { NextFunction, Request, Response } from 'express';
import { z, ZodError } from 'zod';
import { SandboxBusy } from '../sandbox/index.ts';
import { Prisma, type User } from './db.ts';

declare global { namespace Express { interface Request { user?: User } } }

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) { super(message); this.status = status; }
}
export const notFound = () => new HttpError(404, 'No se encontró lo que buscas.');

/** Valida el cuerpo y lo devuelve tipado. */
export const body = <T extends z.ZodType>(schema: T, req: Request): z.infer<T> => schema.parse(req.body ?? {});
export const me = (req: Request): User => { if (!req.user) throw new HttpError(401, 'Inicia sesión para continuar.'); return req.user; };
export const requireUser = (req: Request, _r: Response, next: NextFunction) => { me(req); next(); };
export const requireAdmin = (req: Request, _r: Response, next: NextFunction) => {
  if (me(req).role !== 'ADMIN') throw new HttpError(403, 'Esta sección es solo para administradores.');
  next();
};

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (res.headersSent) { res.end(); return; }
  if (err instanceof HttpError) { res.status(err.status).json({ error: err.message }); return; }
  if (err instanceof ZodError) { const i = err.issues[0]; res.status(400).json({ error: `Dato no válido${i?.path.length ? ` en ${i.path.join('.')}` : ''}: ${i?.message}` }); return; }
  if (err instanceof SandboxBusy) { res.status(503).json({ error: err.message }); return; }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') { res.status(409).json({ error: 'Ya existe un registro con ese identificador.' }); return; }
    if (err.code === 'P2025') { res.status(404).json({ error: 'No se encontró lo que buscas.' }); return; }
    if (['P2003', 'P2023', 'P2007'].includes(err.code)) { res.status(400).json({ error: 'El identificador no es válido.' }); return; }
  }
  const status = (err as { status?: number }).status;
  if (status && status >= 400 && status < 500) { res.status(status).json({ error: status === 413 ? 'El contenido enviado es demasiado grande.' : 'La solicitud no es válida.' }); return; }
  console.error(err);
  res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
}
