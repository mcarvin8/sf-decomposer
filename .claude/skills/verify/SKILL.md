---
name: verify
description: Build, lint, and test sf-decomposer. Use before committing, before opening a PR, after changing src/ or test/, or when asked to run the tests, check coverage, run NUTs or performance tests, or run mutation testing.
# Maintenance skill for this repo: hidden from the skills CLI, which installs only
# the sf-decomposer-* skills in plugins/sf-decomposer/skills.
metadata:
  internal: true
---

# Verifying changes

CONTRIBUTING.md has the human-facing version of these steps. When a rule here
changes, update it there too.

Uses pnpm (not npm or yarn), Biome (not ESLint/Prettier), and Vitest (not
Mocha/nyc). Scripts run through wireit, which caches results.

- `pnpm run build`: `tsc` compile, lint, and the core package (`build:core`,
  which also runs `scripts/verify-core-package.mjs`).
- `pnpm test`: type-checks tests, runs Vitest with coverage, lints.
- `pnpm run test:only`: Vitest with coverage only.
- `pnpm run test:nuts`: NUTs through the CLI (`*.nut.ts`).
- `pnpm run test:nuts:org`: hook NUTs against a one-day scratch org
  (`test/org-nuts`). Needs `TESTKIT_AUTH_URL` (a Dev Hub's SFDX auth URL
  from `sf org auth show-sfdx-auth-url`). Uses one of the Dev Hub's daily
  scratch orgs, so don't run it in a loop.
- `pnpm run test:perf`: decompose and recompose timings (`test/perf`).
- `pnpm run lint:dependencies`: knip, for unused files, exports, and
  dependencies.
- `pnpm run lint:engine`: checks dependencies' Node.js engines against
  `package.json`.
- `pnpm run format`: Biome format on `src`, `test`, and the docs.
- `pnpm run test:mutation:incremental`: Stryker on `src` files changed in the
  current diff (see below).
- `pnpm run readme`: regenerate the README command reference.

Coverage thresholds (in `vitest.config.ts`): 95% on lines, statements,
branches, and functions. CI fails below them.

Markdown outside `plugins/**/SKILL.md` and `.claude/` is formatted by Biome,
and MegaLinter's markdownlint limits lines to 80 characters. Wrap prose in new
Markdown files.

## Mutation testing

Stryker doesn't support TypeScript 7 yet, so CI pins TypeScript 6 for the run.
Do the same locally, and restore the files afterwards so the pin is never
committed:

```bash
pnpm add --save-dev typescript@6.0.3
MUTATION_BASE_BRANCH=origin/main pnpm run test:mutation:incremental
git checkout -- package.json pnpm-lock.yaml && pnpm install --frozen-lockfile
```

- Only files git tracks are mutated: commit new source files before running
  it.
- The report is in `reports/mutation/`. The dashboard upload error locally is
  expected; it needs a CI secret.
- `src/commands` and `src/hooks` are excluded: only NUTs exercise them.
- Stryker runs tests in worker threads, where `process.chdir()` throws. Mock
  `process.cwd()` instead.
- `stryker.config.json` loads the vitest runner by path, because pnpm's layout
  hides it from Stryker's `@stryker-mutator/*` lookup. Keep that path in sync
  if the runner package moves its entry file.

## Packaging

`npm pack` runs `prepack`: `oclif manifest && oclif readme`. wireit skips it
when its inputs haven't changed since the last run, and `postpack` deletes
`oclif.manifest.json`, so a second local pack can be missing the manifest.
Delete `.wireit` first to pack the way CI does.

## Test layout

- `test/units/*.test.ts`: unit tests for core, services, metadata, helpers,
  hooks, the standalone CLI, and the Action.
- `test/commands/decomposer/`: command tests and the NUT
  (`decomposer.nut.ts`).
- `test/perf/`: performance tests and their fixture generator.
- `test/utils/`: shared test helpers (`compareDirectories.ts`).
