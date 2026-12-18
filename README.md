# sf-decomposer site (GitHub Pages)

This branch is the site at <https://mcarvin8.github.io/sf-decomposer/>. It is not part of
sf-decomposer's source and has no history in common with `main`.

- `index.html`: the home page. The version and download count come from npm when the page loads.
- `strategies/`: unique-id and grouped-by-tag, and how to choose.
- `pipelines/`: hooks, sfdx-git-delta, sfdx-hardis, manifest-scoped runs and the GitHub Action.
- `engine/`: config-disassembler, the Rust engine underneath. Versions and downloads come from
  crates.io and npm when the page loads.
- `benchmarks/`: the latest results, read from `dev/bench/*/data.js` when the page loads, and links
  to the trend dashboards.
- `dev/bench/`: written by the Performance workflow on `main` (`.github/workflows/perf.yml`) with
  github-action-benchmark. Don't edit it by hand.
- `assets/site.css`: shared styles, the same as the aplint and sf-flow-coverage sites.
- `assets/og.png`: the link preview image, drawn from `assets/og.html` (see the comment in it).

The pages are written by hand. The full command reference, configuration grammar and metadata
support table stay in the README and `docs/` on `main`, so the site links to them instead of
copying them. Edit these pages when a feature ships.
