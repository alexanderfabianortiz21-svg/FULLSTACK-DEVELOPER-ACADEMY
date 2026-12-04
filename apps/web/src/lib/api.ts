import { useCallback, useEffect, useState } from 'react';

export class ApiError extends Error { status: number; constructor(m: string, status: number) { super(m); this.status = status; } }
async function readError(res: Response) { try { return ((await res.json()) as { error?: string }).error; } catch { return undefined; } }

export async function api<T = unknown>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let res: Response;
  try { res = await fetch('/api' + path, { method, ...(body !== undefined && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) }); }
  catch { throw new ApiError('No hay conexión con el servidor. Comprueba tu red e inténtalo de nuevo.', 0); }
  if (!res.ok) throw new ApiError((await readError(res)) ?? 'El servidor no pudo responder.', res.status);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export function useApi<T>(path: string | null) {
  const [s, set] = useState<{ path: string | null; data?: T; error?: ApiError }>({ path });
  const load = useCallback(async (alive: () => boolean = () => true) => {
    if (!path) return;
    try { const data = await api<T>(path); if (alive()) set({ path, data }); }
    catch (e) { if (alive()) set({ path, error: e as ApiError }); }
  }, [path]);
  useEffect(() => { let on = true; void load(() => on); return () => { on = false; }; }, [load]);
  // Al cambiar de ruta no se muestran los datos de la anterior.
  return s.path === path ? { data: s.data, error: s.error, reload: () => load() } : { data: undefined, error: undefined, reload: () => load() };
}

export interface TutorRequest { conversationId?: string; text: string; code?: string; output?: string; exercise?: string; lesson?: string }
/** Envía un mensaje al profesor y entrega la respuesta a medida que llega. */
export async function askTutor(r: TutorRequest, onText: (t: string) => void): Promise<string> {
  const res = await fetch('/api/tutor/message', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r) }).catch(() => { throw new ApiError('No hay conexión con el servidor.', 0); });
  if (!res.ok || !res.body) throw new ApiError((await readError(res)) ?? 'El profesor no pudo responder.', res.status);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '', id = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    const parts = buf.split('\n\n'); buf = parts.pop()!;
    for (const p of parts) {
      const m = JSON.parse(p.slice(6)) as { t?: string; error?: string; conversationId?: string };
      if (m.error) throw new ApiError(m.error, 500);
      if (m.t) onText(m.t);
      if (m.conversationId) id = m.conversationId;
    }
  }
  if (!id) throw new ApiError('La respuesta se cortó antes de terminar.', 0);
  return id;
}
