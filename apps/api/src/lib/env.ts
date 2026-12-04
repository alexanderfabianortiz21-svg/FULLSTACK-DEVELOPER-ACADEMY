import { z } from 'zod';
export const env = z.object({
  DATABASE_URL: z.string().default('postgresql://fda@127.0.0.1:54329/fda'),
  PORT: z.coerce.number().default(4000),
  WEB_ORIGIN: z.string().default('http://localhost:5173'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  WEB_DIST: z.string().optional(),
  TRUST_PROXY: z.coerce.number().default(0),
}).parse(process.env);
