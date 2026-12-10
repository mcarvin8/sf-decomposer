import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: false,
    environment: 'node',
    include: ['test/**/*.nut.ts'],
    // Scratch org NUTs run separately: vitest.org-nut.config.ts.
    exclude: [...configDefaults.exclude, 'test/org-nuts/**'],
    fileParallelism: false,
    maxWorkers: 1,
    testTimeout: 600_000,
    hookTimeout: 600_000,
  },
});
