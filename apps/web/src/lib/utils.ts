import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export const cn = (...c: ClassValue[]) => twMerge(clsx(c));
export const DIFF: Record<string, string> = { ABSOLUTE_BEGINNER: 'Principiante absoluto', BEGINNER: 'Principiante', BASIC: 'Básico', INTERMEDIATE: 'Intermedio', ADVANCED: 'Avanzado', PROFESSIONAL: 'Profesional' };
export const ENGINE: Record<string, string> = { JS: 'JavaScript', TS: 'TypeScript', HTML: 'HTML y CSS', SQL: 'SQL', PY: 'Python' };
export const LEVEL: Record<string, string> = { INITIAL: 'Inicial', BASIC: 'Básico', INTERMEDIATE: 'Intermedio', ADVANCED: 'Avanzado' };
export const REVIEW: Record<string, string> = { SUBMITTED: 'En revisión', CHANGES_REQUESTED: 'Con correcciones', APPROVED: 'Aprobado' };
export const date = (s: string) => new Date(s).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
export const duration = (s: number) => (s < 3600 ? `${Math.floor(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`);
