import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { globalSetup: ['apps/api/test/setup.ts'], include: ['apps/api/test/**/*.test.ts', 'packages/*/test/**/*.test.ts'], testTimeout: 60_000, hookTimeout: 120_000, fileParallelism: false } });
