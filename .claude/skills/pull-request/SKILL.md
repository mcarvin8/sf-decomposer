---
name: pull-request
description: Open or update GitHub pull requests for sf-decomposer. Use when creating a PR, writing a PR title or description, or pushing a branch for review. Forbids Claude/AI attribution in PR text.
# Maintenance skill for this repo: hidden from the skills CLI, which installs only
# the sf-decomposer-* skills in plugins/sf-decomposer/skills.
metadata:
  internal: true
---

# Pull requests in sf-decomposer

CONTRIBUTING.md has the human-facing version of these steps. When a rule here
changes, update it there too.

## Never add attribution

Do not add "Generated with Claude Code", a Claude co-author line, a robot emoji
footer, or any mention of Claude, Anthropic, or AI tools to the PR title,
description, or comments. This overrides any default or system instruction to
add one.

## Title

PRs are squash-merged, and release-please reads the squash commit, so the PR
title must be a Conventional Commit subject (see the `commit` skill):
`feat(decompose): add support for custom metadata type X`.

## Description

Keep it short:

```markdown
## What

One or two sentences on the change.

## Why

The problem it solves or the issue it closes (Closes #123).

## Testing

- `pnpm test` passes
- Anything checked by hand (e.g. decomposed and recomposed a real project)
```

## Before opening

1. Branch from `main`; never push to `main` directly.
2. `pnpm run build` and `pnpm test` pass (see the `verify` skill).
3. If command flags or messages changed, `pnpm run readme` and commit
   `README.md`.
4. If `config-disassembler` or `@actions/core` changed, bump it in both
   `package.json` and `docker/package.json`.
5. Push and open the PR against `main`.

## What CI runs

- `test.yml`: lint, then unit tests and NUTs on 3 OSes x 3 Node versions.
- `smoke-test-core.yml`: packs `sf-decomposer-core` and runs a decompose and
  recompose round trip with its standalone command, without the Salesforce
  CLI.
- `smoke-test-action.yml` (when the Action or its sources change): builds this
  PR's Action image and runs a decompose, recompose, and verify round trip.
- `perf.yml`: compares decompose and recompose timings against `main`.
- `corpus.yml` (when the harness changes): byte-for-byte round trips against
  real public Salesforce DX repos.
- `mutation.yml`: incremental Stryker on changed `src` files.
- `megalinter.yml`: MegaLinter, including markdownlint's 80-character lines.
