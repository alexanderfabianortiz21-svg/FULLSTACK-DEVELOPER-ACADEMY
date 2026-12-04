import { create } from 'zustand';
import { api } from './api';

export interface User { id: string; email: string; role: 'STUDENT' | 'ADMIN'; displayName: string; goal: string; theme: 'dark' | 'light'; createdAt: string }
interface Session { user: User | null; ready: boolean; failed: string; load: () => Promise<void>; set: (u: User | null) => void; theme: (t: 'dark' | 'light') => void }
const paint = (t: string) => { document.documentElement.dataset.theme = t; try { localStorage.setItem('tema', t); } catch { /* sin almacenamiento */ } };

export const useSession = create<Session>((set, get) => ({
  user: null, ready: false, failed: '',
  load: async () => { set({ failed: '' }); try { get().set(await api<User | null>('/auth/me')); set({ ready: true }); } catch (e) { set({ failed: (e as Error).message }); } },
  set: (user) => { if (user) paint(user.theme); set({ user }); },
  theme: (t) => { paint(t); const u = get().user; if (u) { set({ user: { ...u, theme: t } }); void api('/auth/me', 'PATCH', { theme: t }).catch(() => undefined); } },
}));
