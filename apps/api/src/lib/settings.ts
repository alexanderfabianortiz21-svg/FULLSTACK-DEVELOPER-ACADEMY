import { z } from 'zod';
import { db } from './db.ts';
export const aiSettingsSchema = z.object({
  enabled: z.boolean().default(true),
  // local: modelo abierto en Ollama, gratis y en este equipo. claude: API de Anthropic, de pago.
  provider: z.enum(['local', 'claude']).default('local'),
  localModel: z.string().regex(/^[a-z0-9][a-z0-9._:\/-]*$/i, 'Nombre de modelo local no válido').max(80).default('gemma3:4b'),
  model: z.string().regex(/^claude-[a-z0-9-]+$/, 'Identificador de modelo no válido').default('claude-opus-5-5'),
  effort: z.enum(['low', 'medium', 'high']).default('medium'),
  dailyMessages: z.number().int().min(0).max(1000).default(60),
  extraInstructions: z.string().max(4000).default(''),
});
export async function aiSettings() {
  const row = await db.setting.findUnique({ where: { key: 'ai' } });
  return aiSettingsSchema.parse(row?.value ?? {});
}
