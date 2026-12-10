import { defineConfig } from 'vitest/config';

// NUTs that need a Dev Hub: they create a scratch org, so they run in their own CI job
// (.github/workflows/org-nuts.yml) instead of with the other NUTs.
export default defineConfig({
  test: {
    globals: false,
    environment: 'node',
    include: ['test/org-nuts/**/*.nut.ts'],
    fileParallelism: false,
    maxWorkers: 1,
    testTimeout: 600_000,
    hookTimeout: 1_800_000,
  },
});
