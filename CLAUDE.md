# sf-decomposer

Salesforce CLI plugin (`sf decomposer decompose|recompose|verify`) that splits
large Salesforce metadata XML files into smaller XML, JSON, YAML, or JSON5
files for version control, and recomposes them for deployment.

- One source tree, three deliverables: the CLI plugin (`src/commands`,
  `src/hooks`), the `sf-decomposer-core` package with a standalone
  `sf-decomposer` command (`src/index.ts`, `src/cli`, built to
  `packages/core`), and the container GitHub Action (`src/action`,
  `action.yml`, `Dockerfile`).
- Commands only parse flags and call `src/core`, which fans work out to
  `src/service`. Metadata types come from the vendored registry in
  `src/metadata/registry`. The XML work itself happens in
  `config-disassembler`. CONTRIBUTING.md has the full layout.
- `config-disassembler` and `@actions/core` are pinned in both `package.json`
  and `docker/package.json`: bump them in both.
- `plugins/sf-decomposer/skills` are agent skills for users of the plugin, not
  for working on this repo.
- Tooling: pnpm, Biome, Vitest, Stryker, knip, wireit, husky + commitlint,
  release-please. No ESLint, Prettier, Mocha, nyc, npm installs, or yarn.

Commits and pull requests:

- Commit as the maintainer, not as Claude. Before the first commit in a
  session, run `git config user.name "Matt Carvin"` and
  `git config user.email "90224411+mcarvin8@users.noreply.github.com"` in the
  repo, and check `git log -1 --format='%an <%ae>'` after committing.
- Never add Claude/AI attribution (Co-Authored-By trailers, "Generated with
  Claude Code") to commits or PRs.
- Commit messages and PR titles are Conventional Commits (commitlint), because
  release-please reads them. Wrap body lines at 100 characters.
- Run `pnpm install` before committing so the husky hooks run. Never pass
  `--no-verify`.

Internal skills in `.claude/skills` (`metadata.internal: true`, so the skills
CLI doesn't install them with the public ones):

- `commit`: Conventional Commits, git identity, hooks, no attribution.
- `pull-request`: PR title/description, no attribution, what CI runs.
- `verify`: build, lint, test, mutation testing, packaging.
