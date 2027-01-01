window.BENCHMARK_DATA = {
  "lastUpdate": 1798821645066,
  "repoUrl": "https://github.com/mcarvin8/sf-decomposer",
  "entries": {
    "Decompose Runtime (large)": [
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "728fc131b3fd1368faa2eb0cc1a7f9f342b841f1",
          "message": "chore(perf): give each profile its own benchmark-action series/comment\n\nBoth matrix profiles published under the same benchmark-action `name`\n(\"Decompose Runtime\"/\"Decompose Memory\"). Each publish call appends a\nfresh entry to that shared series rather than merging into an existing\nentry for the same commit, so large/manyfiles publishes interleaved as\nalternating single-profile entries -- whichever profile wasn't the\nmost recent entry showed a blank \"Previous\" column in PR comments\n(confirmed on PR #528). Worse, both matrix jobs' PR comments shared\nthe same sticky-comment title, so whichever job finished last silently\noverwrote the other profile's comment.\n\nSuffixes `name:` with matrix.profile so each profile gets its own\nseries and its own sticky comment, with no shared state to collide\nover. This starts fresh series on gh-pages for both profiles (no\nexisting history under the old shared name is lost, it's just no\nlonger what new publishes append to).\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T20:58:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/728fc131b3fd1368faa2eb0cc1a7f9f342b841f1"
        },
        "date": 1783544693459,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5085.13,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16551.74,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4039.23,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2610.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4141.38,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2684.37,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4551.39,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3258.26,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8e31e3bedd2720f77cc70e85f5c892e203b3ff2",
          "message": "chore(main): release 6.38.4 (#532)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-11T15:25:45-04:00",
          "tree_id": "983b6471c795a6e6609dfd0b9e4703b49927c6c0",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8e31e3bedd2720f77cc70e85f5c892e203b3ff2"
        },
        "date": 1783798766322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 7525.9,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16231.35,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3910.92,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2442.27,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3992.82,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2638.43,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4363.62,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3033.72,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b8e31e3bedd2720f77cc70e85f5c892e203b3ff2",
          "message": "chore(main): release 6.38.4 (#532)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-11T19:25:45Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8e31e3bedd2720f77cc70e85f5c892e203b3ff2"
        },
        "date": 1783931205664,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6532.11,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17849.01,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5809.51,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3556.69,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5791.04,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3572.13,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6302.45,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4090.06,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a8564089ffa3e3aa732ffe3bf4f484131a4b8b34",
          "message": "chore(perf): diff PR benchmarks against same-runner base ref (#534)\n\n* chore(perf): diff PR benchmarks against same-runner base ref\n\nComparing PR perf against gh-pages history mixes in cross-runner/cross-time\nnoise (20-30% swings), forcing loose alert thresholds. Now the PR job\nbenchmarks the base ref and head ref back-to-back on the same runner and\ndiffs those directly (scripts/compare-perf-baseline.mjs), so the PR comment\ncan use a tighter regression threshold with fewer false alarms. gh-pages\npublishing (schedule/release) is unchanged.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\n\n* chore(perf): fetch PR base sha explicitly before checkout\n\nfetch-depth: ${{ cond && 0 || 1 }} always evaluated to 1 -- Actions\nexpressions treat 0 as falsy, so `0 || 1` collapses to 1 regardless of\ncond. The PR checkout stayed shallow, so the base sha was never fetched\nand `git checkout` on it failed with \"unable to read tree\". Fetch the\nbase commit explicitly instead of relying on an unshallow clone.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-13T13:45:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a8564089ffa3e3aa732ffe3bf4f484131a4b8b34"
        },
        "date": 1783950715712,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6112.71,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17674.86,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5311.41,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3218.77,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5339.73,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3423.93,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5769.71,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3856.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc0c994c476fdc4a0b218d71990ba65f9b5acf80",
          "message": "chore(main): release 6.38.5 (#537)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-13T10:40:27-04:00",
          "tree_id": "91df8733ca9ca932ec660c566a21f8a0ab84a178",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/cc0c994c476fdc4a0b218d71990ba65f9b5acf80"
        },
        "date": 1783954537281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6233.26,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17442.42,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5348.07,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3237.96,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5378.83,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3375.52,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5909.05,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3882.98,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45a75a4db2f0335f5378bb305c3087cf0fc99aaf",
          "message": "chore(main): release 6.39.0 (#543)",
          "timestamp": "2026-07-14T08:47:53-04:00",
          "tree_id": "5a7fbd50bde503ffe76f2496af9024dcfd73c998",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/45a75a4db2f0335f5378bb305c3087cf0fc99aaf"
        },
        "date": 1784034095227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5753.87,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 12658.96,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3350.23,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2229.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3459.04,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2209.6,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3732.9,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2567.71,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74025626610c4b45d0bd7ae81a389d911b795b9d",
          "message": "chore(main): release 6.39.1 (#545)",
          "timestamp": "2026-07-16T13:33:06-04:00",
          "tree_id": "674c9eb5af44c15802774a8e634f7f991f90ac63",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/74025626610c4b45d0bd7ae81a389d911b795b9d"
        },
        "date": 1784224417319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6473.25,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17792.24,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5688.01,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3467.18,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5714.88,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3524.96,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6233.36,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4064.56,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "74025626610c4b45d0bd7ae81a389d911b795b9d",
          "message": "chore(main): release 6.39.1 (#545)",
          "timestamp": "2026-07-16T17:33:06Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/74025626610c4b45d0bd7ae81a389d911b795b9d"
        },
        "date": 1784535294429,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6026.84,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 13542.33,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3959.68,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2405.57,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3911.2,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2490.92,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4345.84,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2895.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3edbe6dc9c4cffb06bae1c8dc06b4eed1213ecba",
          "message": "chore(main): release 6.39.2 (#548)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-20T14:00:16-04:00",
          "tree_id": "e21d82a52ea57c69ebd21d070b4754fa15b9b097",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3edbe6dc9c4cffb06bae1c8dc06b4eed1213ecba"
        },
        "date": 1784571441673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6047.94,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17252.35,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5256.34,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3173.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5317.28,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3317.75,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5838.5,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3852.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "95a32c13dc43bdbd20465d26c8456954a0d6dd75",
          "message": "chore(audit): require existing entry to cover all required fields, not just one\n\nThe prior alreadyCovered fix suppressed a candidate if any existing pool\nentry shared a single field with the child, which wrongly suppressed\nProfile's loginIpRanges: the pool's bare `startAddress` (added for some\nother Profile child) \"covered\" ProfileLoginIpRange even though that child\nneeds both startAddress and endAddress to avoid collisions. Now an existing\nentry only counts as coverage if it includes every one of the child's\nrequired string fields (or all string fields, if none are required) — so a\nsingle shared field no longer masks a real compound-key gap.",
          "timestamp": "2026-07-22T16:16:08Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/95a32c13dc43bdbd20465d26c8456954a0d6dd75"
        },
        "date": 1785141728436,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6231.09,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17341.3,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5521.75,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3263.66,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5497.26,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3367.67,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5999.18,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3952.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26e6b8994a120072dd6c462d2b4e26f986303c92",
          "message": "chore(main): release 6.39.3 (#553)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T09:19:39-04:00",
          "tree_id": "f9500dcf14532cfefabe64b1d273008fd8c2f544",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e6b8994a120072dd6c462d2b4e26f986303c92"
        },
        "date": 1785159299630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6321.49,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17836.52,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5760.05,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3491.51,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5788.66,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3646.51,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6339.51,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4153.37,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "26e6b8994a120072dd6c462d2b4e26f986303c92",
          "message": "chore(main): release 6.39.3 (#553)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T13:19:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e6b8994a120072dd6c462d2b4e26f986303c92"
        },
        "date": 1785746381359,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6138.25,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17472.09,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5212.19,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3113.85,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5208.54,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3245.06,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5718.11,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3854.03,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50a8a9c7f26f3c60d85c588e392233ab7ab732ea",
          "message": "chore(main): release 7.0.0 (#556)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T09:28:05-04:00",
          "tree_id": "1bfae309b865e06e5f6541487c557fd46406c18f",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/50a8a9c7f26f3c60d85c588e392233ab7ab732ea"
        },
        "date": 1785937364263,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6309.33,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17750.13,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5492.2,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3374.46,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5535.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3404.73,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5959.93,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3946.37,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1313dfbb21caf2db8a93bb94522e119bd0eaed8b",
          "message": "chore: create github funding button",
          "timestamp": "2026-08-05T15:12:25Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1313dfbb21caf2db8a93bb94522e119bd0eaed8b"
        },
        "date": 1786342730042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4661.03,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 15663.87,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3713.68,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2438.06,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3774.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2530.29,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4197.06,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3031.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0b7e13af5becb9e20d3bef0779010177e5d52ab",
          "message": "chore(main): release 7.0.1 (#560)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-12T10:31:33-04:00",
          "tree_id": "a515a162b648e1ac334f0cdbca813fd89de98dcd",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d0b7e13af5becb9e20d3bef0779010177e5d52ab"
        },
        "date": 1786546086457,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6290.54,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17612.61,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5559.61,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3321.79,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5485.74,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3448.23,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5997.17,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3991.26,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ec9ec7e9a033ba422849874d0ea4f33dc881c4f",
          "message": "chore(main): release 7.1.0 (#565)",
          "timestamp": "2026-08-15T20:24:05-04:00",
          "tree_id": "ceb1972050a88e7ef8d8da96ecf4775b28a93981",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1ec9ec7e9a033ba422849874d0ea4f33dc881c4f"
        },
        "date": 1786840630275,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5553.92,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16526.73,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4698.16,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2932.54,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4791.37,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2947.15,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5151.49,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3517.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1ec9ec7e9a033ba422849874d0ea4f33dc881c4f",
          "message": "chore(main): release 7.1.0 (#565)",
          "timestamp": "2026-08-16T00:24:05Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1ec9ec7e9a033ba422849874d0ea4f33dc881c4f"
        },
        "date": 1786945419874,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4599.89,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 15243.76,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3686.31,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2401.05,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3633.02,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2461.73,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4104.53,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2939.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d31d097134285b72630c7262c2ee8d9775034d6",
          "message": "chore(main): release 7.1.1 (#567)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-18T14:07:31-04:00",
          "tree_id": "61b6ebb92dc24dd27e74016e5958b0df62e64bb6",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7d31d097134285b72630c7262c2ee8d9775034d6"
        },
        "date": 1787077338966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5722.44,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16919.3,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4895.67,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3070.76,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4920.84,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3027.51,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5329.28,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3520.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3e3ac915356b2a14ee3ab812f6171d08597a51ad",
          "message": "chore: add readme script to wireit",
          "timestamp": "2026-08-20T19:22:31Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3e3ac915356b2a14ee3ab812f6171d08597a51ad"
        },
        "date": 1787550323433,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 3676.68,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 9277.47,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3077.64,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2029.16,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3070.87,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2038.44,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3264.26,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2331.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e311426a7a5d5b9ef63ef4e0b661ae94783cd31e",
          "message": "chore(main): release 7.2.0 (#569)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-24T16:14:10-04:00",
          "tree_id": "0718272b116f1043b7bf4501edd47158b39c5073",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e311426a7a5d5b9ef63ef4e0b661ae94783cd31e"
        },
        "date": 1787603205853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4808.78,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 13180.21,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3844.72,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2342.53,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3855.35,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2436.44,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4208.88,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2922.11,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e9deb0bdfdf1a239bc109d16ff963bc0743d307",
          "message": "chore(main): release 7.3.0 (#573)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-24T16:56:14-04:00",
          "tree_id": "3afab6a1eba363b95b2b8312fe22d9f62b4d500e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/0e9deb0bdfdf1a239bc109d16ff963bc0743d307"
        },
        "date": 1787605821014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6188.21,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17578.91,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5471.44,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3320.35,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5469.19,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3388.94,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5958.18,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3945.78,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b35bde1c129db5985c1f03a50e4bae75a915b341",
          "message": "chore(main): release 7.3.2 (#577)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-25T07:42:49-04:00",
          "tree_id": "4f5f86d55384019cc43205d4da0c36a8f286421d",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b35bde1c129db5985c1f03a50e4bae75a915b341"
        },
        "date": 1787659004938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6164.56,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17605.91,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5428.57,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3274.95,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5458.43,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3467.58,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6016.07,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3933.97,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "21e773aa0fbefa08613e362003cc0cf54b6a25ed",
          "message": "docs(metadata): support AiAgentDefinition, AiAgentDefinitionVersion\n\nRefreshes METADATA_SUPPORT.md against the vendored SDR registry snapshot.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-25T18:55:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/21e773aa0fbefa08613e362003cc0cf54b6a25ed"
        },
        "date": 1788175994394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5109.4,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 12594.77,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3327.08,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2098.26,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3352.37,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2157.25,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3744.89,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2560.04,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1244212d59f897dc44e3d3483126a22e5d81dd4",
          "message": "chore(main): release 7.3.3 (#590)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-02T16:36:43-04:00",
          "tree_id": "ac0bf64bac869f49be7be35454dcff5d72d99bb5",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e1244212d59f897dc44e3d3483126a22e5d81dd4"
        },
        "date": 1788382313461,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6130.56,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17320.14,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5405.97,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3242.33,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5411.82,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3365.19,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5911.69,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3920.93,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48b16dfdc324c8595a63e71ba7b1e01341a39dd0",
          "message": "chore(main): release 7.3.4 (#592)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-03T12:05:37-04:00",
          "tree_id": "a0024253d5638004ee6a3eb5fd020c393c448098",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/48b16dfdc324c8595a63e71ba7b1e01341a39dd0"
        },
        "date": 1788452743922,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5587.36,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16313.82,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4662.96,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2822.66,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4835.17,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2984.65,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5252.32,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3508.07,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a4d07d8e412a5ccd310c5b184b073d7e0a93738",
          "message": "chore(main): release 7.4.0 (#596)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T12:57:05-04:00",
          "tree_id": "6fd26eac4db86ab5776d0329a02be55cc56cf0f8",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/9a4d07d8e412a5ccd310c5b184b073d7e0a93738"
        },
        "date": 1788541876760,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5684.27,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16370.61,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3991.36,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2519.96,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3857.05,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2498.33,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4271.27,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2971.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "1432d1d14dfdef57a9189959e5cbd755826db824",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-04T16:58:10Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1432d1d14dfdef57a9189959e5cbd755826db824"
        },
        "date": 1788775703662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6366.66,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17641.58,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5527.57,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3351.1,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5549.48,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3404.98,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6061.01,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3979.36,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f8d8633ed04c36f24423dee1af12427e7cab8b1",
          "message": "chore(main): release 7.4.1 (#598)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T09:47:37-04:00",
          "tree_id": "d9db1908bbc3c7c52cc0c151cfe0d22124f758e3",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/5f8d8633ed04c36f24423dee1af12427e7cab8b1"
        },
        "date": 1788875996823,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4481.11,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 13686.61,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3495.27,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2243.98,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3547.18,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2278.25,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3964.39,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2785.82,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3cc06a1ba59074c6ccce442cd32bac1632ec7475",
          "message": "chore(main): release 7.4.2 (#600)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T10:56:45-04:00",
          "tree_id": "79e7d34ab2c37b739ef6878da42469439bd0e806",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3cc06a1ba59074c6ccce442cd32bac1632ec7475"
        },
        "date": 1788880297346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5757.41,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16903.65,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4835.46,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2973.89,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4798.29,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3010.85,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5214.38,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3513.01,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "602412fdfcbd401d0548870ca768e605489cc0d0",
          "message": "chore(main): release 7.4.3 (#603)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-09T15:42:53-04:00",
          "tree_id": "38e5f5c17e887c8ecc8802a907fe67b0f75a04df",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/602412fdfcbd401d0548870ca768e605489cc0d0"
        },
        "date": 1788983952887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 9224.69,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 15031.96,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3449.1,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2273.6,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3421.09,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2293.48,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3727.69,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2572.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "8f15fbb5748443baa5d872af1d4a83e74d94c268",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-09T19:43:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8f15fbb5748443baa5d872af1d4a83e74d94c268"
        },
        "date": 1789382054836,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6226.61,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17518,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5377.68,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3284.15,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5384.08,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3340.15,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5876.33,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3869.57,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "8f15fbb5748443baa5d872af1d4a83e74d94c268",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-09T19:43:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8f15fbb5748443baa5d872af1d4a83e74d94c268"
        },
        "date": 1789987183857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6412.88,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17877.21,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5537.7,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3387.43,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5593.84,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3471.18,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6048.98,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4098.77,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f023202ee6a43bf707dac47d0b560649ae7eee56",
          "message": "chore(main): release 7.5.0 (#605)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-21T09:06:35-04:00",
          "tree_id": "f173c1491ae88ff9cd4d089335b0279665746486",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f023202ee6a43bf707dac47d0b560649ae7eee56"
        },
        "date": 1789996978645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6405.61,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17677.15,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5560.66,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3334.08,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5558.51,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3447.57,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6041.15,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3997.17,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "249439c67fe626eb158c893764fa2a8bb8a45495",
          "message": "ci(release): poll npm registry before triggering smoke test\n\nnpm publish can return before the registry finishes propagating, causing\nsf plugins install in smoke-test.yml to 404 on the just-published version.\nAdd a wait-for-npm job that polls npm view until the version resolves\n(15s interval, 10min cap) before smoke-test runs.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T13:18:29Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/249439c67fe626eb158c893764fa2a8bb8a45495"
        },
        "date": 1790595576434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 7935.35,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 15300.22,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3451.61,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2247.81,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3550.21,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2256.2,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3759.79,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2606.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3eb83c0acc4cbd918f251a209c37adb1c66b789a",
          "message": "fix(deps): bump the dependencies group across 1 directory with 3 updates (#608)",
          "timestamp": "2026-10-05T00:42:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3eb83c0acc4cbd918f251a209c37adb1c66b789a"
        },
        "date": 1791202364486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4017.33,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 10081.49,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3162.34,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2140.51,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3181.24,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2128.26,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3351.44,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2458.77,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3eb83c0acc4cbd918f251a209c37adb1c66b789a",
          "message": "fix(deps): bump the dependencies group across 1 directory with 3 updates (#608)",
          "timestamp": "2026-10-05T00:42:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3eb83c0acc4cbd918f251a209c37adb1c66b789a"
        },
        "date": 1791809967860,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4646.28,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 12868.85,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3691.8,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2332.19,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3718.56,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2344.43,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4051.38,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2754.25,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cba238539e4ec7ec4718371a188e8cd3fbf539fe",
          "message": "chore(main): release 7.5.1 (#609)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-13T10:18:45-04:00",
          "tree_id": "99722c1ede7d6f6e088e7dd9831cfaa9b2d8c6ee",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/cba238539e4ec7ec4718371a188e8cd3fbf539fe"
        },
        "date": 1791902267846,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5564.47,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16365.94,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4654.44,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2870.31,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4656.89,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2898.66,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5075.75,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3385.79,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "37fa00c637b6fa6231e4303d3319ab3a7a3241bd",
          "message": "docs: add troubleshooting for removing stale metadata references\n\nExplain how to delete decomposed files for deleted or uninstalled\ncomponents (e.g. managed package namespaces) and recompose, so\npermission sets and profiles deploy without stale references.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-14T12:41:06Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/37fa00c637b6fa6231e4303d3319ab3a7a3241bd"
        },
        "date": 1792406478585,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4513.81,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 13389.24,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3452.32,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2161.41,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3482.34,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2224.84,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3860.68,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2661.94,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8143b042d86301b97542d9978ab884c528fa382",
          "message": "chore(main): release 7.6.0 (#612)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-19T09:16:51-04:00",
          "tree_id": "c9760da29cf1414253ecdb231b3d403930ec6391",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8143b042d86301b97542d9978ab884c528fa382"
        },
        "date": 1792417029328,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6335.33,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17610.5,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5438.16,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3251,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5483.8,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3329.77,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5964.35,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3876.19,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "27787c9f56e99964e927ca115b5cb357ff627e87",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-10-19T13:18:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/27787c9f56e99964e927ca115b5cb357ff627e87"
        },
        "date": 1793012293076,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5268.65,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 15595.15,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3852.81,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2454.79,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3831.76,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2460.87,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4289.91,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3003.99,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a29e6f54a3eccf8b25662dfa848f7ffb5472927d",
          "message": "chore(main): release 7.7.0 (#614)",
          "timestamp": "2026-10-26T10:11:18-04:00",
          "tree_id": "8aaf5baa6831fc1bafce5e61e514e775630a536e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a29e6f54a3eccf8b25662dfa848f7ffb5472927d"
        },
        "date": 1793024867205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6479.83,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 18016.87,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5549.86,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3323.78,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5548.92,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3370.13,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 6087.62,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4020.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15e6a1a94e35b0a71e74d25811df0b452a3e1906",
          "message": "chore(main): release 7.8.0 (#617)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-31T13:58:00-04:00",
          "tree_id": "63a674d0aa5fe72422127e38a4eb6974a562458b",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/15e6a1a94e35b0a71e74d25811df0b452a3e1906"
        },
        "date": 1793470608256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6304.07,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 18147.3,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5206.59,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3134.58,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5182.51,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3203.51,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5363.35,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4838.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e99955923cd5f1836f16336816119806e0c1bc9",
          "message": "docs: remove v66 refs",
          "timestamp": "2026-10-31T20:51:05Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8e99955923cd5f1836f16336816119806e0c1bc9"
        },
        "date": 1793625752382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5529.42,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16814.81,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4492.28,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2740.12,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 4540.69,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2834.24,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 4786.45,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4132.94,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26e9f5661de672a15ccc17e67e290f159e1e435f",
          "message": "chore(main): release 7.9.0 (#621)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T13:15:19-05:00",
          "tree_id": "69ee026a459d1ff727d99da047355d0338a8650f",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e9f5661de672a15ccc17e67e290f159e1e435f"
        },
        "date": 1793644332498,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6015.87,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 17267.28,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4964.64,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 3029.64,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5009.1,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3137.42,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5259.95,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4663.28,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc672e911fbe3da815273baec68ef87223f7fff6",
          "message": "chore(main): release 7.10.0 (#624)",
          "timestamp": "2026-11-03T14:41:16-05:00",
          "tree_id": "6321c95b1693ebe2ca92fd3ab4cee94a4cf62019",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dc672e911fbe3da815273baec68ef87223f7fff6"
        },
        "date": 1793735868592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5967.92,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 16999.17,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 4969.46,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2947.11,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5017.27,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 3082.2,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5211.94,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4645.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "819abc7a90cf7dcb611ad0f7bd50425d3563a995",
          "message": "chore(main): release 7.11.0 (#634)",
          "timestamp": "2026-11-05T19:36:36-05:00",
          "tree_id": "4fdc7e5267da5dcc72925e30d494854e488dc61b",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/819abc7a90cf7dcb611ad0f7bd50425d3563a995"
        },
        "date": 1793926178878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4792.67,
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 12525.97,
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3524.41,
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2136.51,
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3802.91,
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2279.36,
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3707.89,
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3233.65,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c00cef771c8147cc73166ddca969c450743d5f3",
          "message": "chore(main): release 7.11.1 (#638)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T12:24:51-05:00",
          "tree_id": "27f64d1a64a9a5f151330bdf83ff02789bc476fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3c00cef771c8147cc73166ddca969c450743d5f3"
        },
        "date": 1793986847419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 6084.74,
            "range": "6024.86-6228.18ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 6077.72,
            "range": "6020.21-6223.74ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.34,
            "range": "4.44-7.02ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 13578.31,
            "range": "13558.84-15098.26ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 13453.87,
            "range": "13437.51-14977.32ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 121.12,
            "range": "116.66-124.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5155.4,
            "range": "5115.38-5282.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 5149.98,
            "range": "5110.63-5277.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.12,
            "range": "4.75-5.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2803.38,
            "range": "2737.39-2844.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1986.65,
            "range": "1945.26-2004.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 816.73,
            "range": "782.82-844.23ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5229.24,
            "range": "5157.27-5522.9ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 5223.06,
            "range": "5152.34-5517.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.61,
            "range": "4.92-7.18ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2904.35,
            "range": "2873.24-2940.11ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 2064.53,
            "range": "2035.56-2114.83ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 828.41,
            "range": "819.1-872.35ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5451.19,
            "range": "5419.77-5477.44ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 5446.35,
            "range": "5415.29-5472.48ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.96,
            "range": "4.48-5.04ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4000.5,
            "range": "3934.46-4262.7ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 3191.09,
            "range": "3137.73-3421.89ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 802.58,
            "range": "793.08-840.81ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e9cb62c932e9da1ec9d01be35c5cf7b93185e3c",
          "message": "chore(main): release 7.11.2 (#640)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T16:14:34-05:00",
          "tree_id": "16039113b2a724fa8219102bfe3eb51eea7c11be",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/9e9cb62c932e9da1ec9d01be35c5cf7b93185e3c"
        },
        "date": 1794000478942,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 5682.76,
            "range": "5653.8-5724.67ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 5673.8,
            "range": "5648.79-5720.12ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.37,
            "range": "4.54-8.96ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 4220.28,
            "range": "4153.87-4348.59ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 4105.06,
            "range": "4026.23-4236.7ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 116.59,
            "range": "111.89-127.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 5215.51,
            "range": "5189.15-5307.05ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 5209.75,
            "range": "5183.98-5300.08ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.77,
            "range": "5.17-7.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2824.93,
            "range": "2743.18-2944.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 2007.39,
            "range": "1932.55-2138.23ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 810.63,
            "range": "787.09-831.4ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 5220.55,
            "range": "5193.61-5288.79ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 5215.01,
            "range": "5188.23-5284.12ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.38,
            "range": "4.67-5.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2839.48,
            "range": "2786.79-3110.16ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 2009.66,
            "range": "2006.25-2287.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 799.77,
            "range": "777.13-846.71ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 5495.37,
            "range": "5487.53-5665.07ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 5489.77,
            "range": "5482.05-5658.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.59,
            "range": "4.99-6.8ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 4028.9,
            "range": "3961.85-5010.12ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 3170.6,
            "range": "3127.01-4181.79ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 834.84,
            "range": "808.13-869.19ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5c4e943e7e5d3a4cab16041a9758dee6cadabd4",
          "message": "chore(main): release 7.11.3 (#643)",
          "timestamp": "2026-11-06T16:54:52-05:00",
          "tree_id": "24e18592914fd3182e8098ab792a838d97b806fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a5c4e943e7e5d3a4cab16041a9758dee6cadabd4"
        },
        "date": 1794002822857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 3489.63,
            "range": "3193.72-4154.48ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 3485.21,
            "range": "3189.2-4151.04ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.25,
            "range": "3.44-4.52ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 4320.64,
            "range": "3648.93-6008.57ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 4236.48,
            "range": "3561.58-5927.53ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 87.35,
            "range": "81.04-97.04ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 2532.44,
            "range": "2509.22-2664.25ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 2529.23,
            "range": "2505.72-2659.67ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 3.86,
            "range": "3.21-4.58ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 2134.71,
            "range": "2063.88-2237.91ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1579.62,
            "range": "1514.78-1672.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 565.28,
            "range": "543.18-627.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 2531.69,
            "range": "2506.47-2555.49ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 2528.29,
            "range": "2503.36-2551.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 3.62,
            "range": "3.11-3.99ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2161.42,
            "range": "2126.79-2283.99ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1585.91,
            "range": "1560.09-1739.04ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 566.7,
            "range": "519.98-575.93ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 2665.89,
            "range": "2651.48-2738.4ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 2662.15,
            "range": "2648.17-2735.19ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 3.31,
            "range": "3.11-3.76ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2907.72,
            "range": "2852.84-3084.93ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2396.85,
            "range": "2345.62-2639.7ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 500.17,
            "range": "445.23-562.16ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d08eaf5f2aca57a0bfb05e0bf645c9face2dd7f3",
          "message": "chore(main): release 7.11.4 (#645)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T15:46:00-05:00",
          "tree_id": "c0fc119c9304e74243a36719665cee32a6aee2d7",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d08eaf5f2aca57a0bfb05e0bf645c9face2dd7f3"
        },
        "date": 1794085106989,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 3972.17,
            "range": "3949.08-4171.74ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 3967.45,
            "range": "3944.31-4167.22ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.72,
            "range": "4.5-4.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3808.01,
            "range": "3687-3826.73ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3688.72,
            "range": "3573-3713.45ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 113.99,
            "range": "109.87-119.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3395.26,
            "range": "3362.67-3421.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 3390.93,
            "range": "3357.3-3416.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 4.9,
            "range": "4.33-5.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1994.5,
            "range": "1955.26-2128.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1873.21,
            "range": "1818.5-1984.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 131.29,
            "range": "80.91-144.08ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3457.77,
            "range": "3451.66-3468.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 3452.52,
            "range": "3446.28-3463.13ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.25,
            "range": "4.69-6.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2052.73,
            "range": "1996.76-2246.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1966.91,
            "range": "1919.89-2108.82ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 85.82,
            "range": "72.01-137.59ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3708.57,
            "range": "3619.22-3818.89ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 3703.55,
            "range": "3614.56-3814.2ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.96,
            "range": "4.66-5.71ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3143.74,
            "range": "3105.97-3181.74ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 3060.69,
            "range": "3026.64-3128.6ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 53.13,
            "range": "46.93-130.9ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "227b33d905d5723c9f9f49968da711f4984ae7da",
          "message": "chore(main): release 7.11.5 (#647)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T16:14:09-05:00",
          "tree_id": "026193b40ada8e1e4e22d9633706ceb392af69e7",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/227b33d905d5723c9f9f49968da711f4984ae7da"
        },
        "date": 1794086862937,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 4119.56,
            "range": "4012.58-4316.19ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 4114.28,
            "range": "4007.76-4311.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.99,
            "range": "4.38-5.53ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 4063.64,
            "range": "3867.11-4231.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3938.8,
            "range": "3744.08-4101.67ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 123.03,
            "range": "115.82-129.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 3474.42,
            "range": "3426.86-3599.59ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 3469.37,
            "range": "3422.07-3594.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.05,
            "range": "4.79-5.72ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1998.26,
            "range": "1942.63-2004.9ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1869.98,
            "range": "1820.71-1925.85ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 130.92,
            "range": "71.25-137.94ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 3484.53,
            "range": "3453.8-3667.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 3480.08,
            "range": "3449.17-3660.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.63,
            "range": "4.45-6.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 2065.63,
            "range": "2040.52-2092.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1971.95,
            "range": "1932.07-1998.96ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 93.75,
            "range": "68.56-133.56ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 3677.79,
            "range": "3621.04-3715.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 3671.74,
            "range": "3615.8-3708.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 6.05,
            "range": "5.24-7.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3153.68,
            "range": "3116.35-3336.15ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 3108,
            "range": "3070.09-3286.31ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 46.26,
            "range": "42.85-49.84ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75b30c7cbd783394a72bb6970bdfd678179620ad",
          "message": "chore(main): release 7.11.6 (#649)",
          "timestamp": "2026-11-07T17:07:53-05:00",
          "tree_id": "a4a51a792d76a00b3b1080a1c82931a1191af6e3",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/75b30c7cbd783394a72bb6970bdfd678179620ad"
        },
        "date": 1794089988394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2181.06,
            "range": "2132.31-2246.38ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2171.91,
            "range": "2125.06-2242.01ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.51,
            "range": "4.37-9.15ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3342.31,
            "range": "3270.81-3436.72ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3231.9,
            "range": "3170.27-3321.12ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 110.41,
            "range": "100.37-115.59ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1235.2,
            "range": "1204.04-1269.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1230.27,
            "range": "1199.46-1264.36ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.53,
            "range": "4.58-6.91ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1729.67,
            "range": "1635.04-1763.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1621.38,
            "range": "1560.4-1637.88ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 111.88,
            "range": "74.64-125.77ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1169.7,
            "range": "1123.61-1252.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1165.11,
            "range": "1118.72-1245.84ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.89,
            "range": "4.6-6.78ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1778.48,
            "range": "1744.7-1853.79ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1692.23,
            "range": "1633.26-1738.91ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 111.44,
            "range": "76.25-114.88ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1406.73,
            "range": "1273.5-1463.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1402.11,
            "range": "1267.77-1458.43ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.47,
            "range": "4.62-7.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2698.29,
            "range": "2623.42-2926.9ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2613.48,
            "range": "2512.49-2879.52ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 53.3,
            "range": "47.37-113.21ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae7a67eceb909494eebfdafe84add98cacbda510",
          "message": "chore(main): release 7.11.7 (#651)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T21:18:41-05:00",
          "tree_id": "b5ccd1be38522c8b0bc6631fc1e720458b521ddc",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ae7a67eceb909494eebfdafe84add98cacbda510"
        },
        "date": 1794105036387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2366.15,
            "range": "2336.6-2419.26ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2359.12,
            "range": "2330.08-2413.28ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 6.01,
            "range": "5.33-7.02ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3585.59,
            "range": "3530.52-3613.78ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3475.51,
            "range": "3413.15-3491.32ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 119.77,
            "range": "110.08-131.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1325.51,
            "range": "1207.52-1379.17ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1319.2,
            "range": "1203.09-1374.21ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 4.85,
            "range": "4.43-6.31ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1808.08,
            "range": "1800.23-2138.39ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1713.39,
            "range": "1665.53-2056.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 130.56,
            "range": "81.73-142.55ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1332.27,
            "range": "1283.58-1372.87ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1327.02,
            "range": "1279.07-1367.52ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.77,
            "range": "4.3-5.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1905.7,
            "range": "1873.41-1910.5ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1789.48,
            "range": "1777.91-1813.34ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 119.55,
            "range": "78.17-130.58ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1481.59,
            "range": "1360.88-1557.14ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1476.44,
            "range": "1356.09-1552.41ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.79,
            "range": "4.74-5.57ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2992.4,
            "range": "2942.29-3373.08ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2900.56,
            "range": "2844.41-3322.15ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 50.93,
            "range": "41.73-130.58ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a32f40e5591ee7855b76fb817f86232b10465ff",
          "message": "chore(main): release 7.11.8 (#655)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-08T10:26:33-05:00",
          "tree_id": "e07a7f04aeb37855bbc16ea291befce16d1aa0b5",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7a32f40e5591ee7855b76fb817f86232b10465ff"
        },
        "date": 1794152428384,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2454.08,
            "range": "2313.5-2484.3ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2442.82,
            "range": "2308.16-2479.17ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.33,
            "range": "5.12-11.26ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3753.26,
            "range": "3544.88-3765.54ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3604.76,
            "range": "3404.55-3635.89ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 140.33,
            "range": "129.65-153.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1252.14,
            "range": "1233.4-1355.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1247.58,
            "range": "1226.91-1350.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.03,
            "range": "4.56-6.48ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1834.93,
            "range": "1779.33-1878.53ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1739.56,
            "range": "1682.42-1758.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 88.24,
            "range": "84.88-150.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1369.78,
            "range": "1265.26-1405.56ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1364.48,
            "range": "1258.65-1400.01ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.54,
            "range": "4.36-6.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1896.21,
            "range": "1857.1-1935.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1771.28,
            "range": "1724.22-1804.7ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 132.88,
            "range": "91.27-140.71ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1466.48,
            "range": "1360.3-1547.25ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1461.37,
            "range": "1355.46-1542.31ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.95,
            "range": "4.44-5.43ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2964.23,
            "range": "2934.74-3023.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2886.19,
            "range": "2826.23-2920.53ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 53.88,
            "range": "48.71-136.86ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d647f44c7309e3a35f545fc488c30c3b450f43e2",
          "message": "chore(release): publish a manyfiles-overrides perf baseline after each release (#657)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T15:37:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d647f44c7309e3a35f545fc488c30c3b450f43e2"
        },
        "date": 1794231932535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2401.39,
            "range": "2375.5-2577.93ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2393.17,
            "range": "2370.68-2571.83ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.47,
            "range": "4.68-8.22ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3682.9,
            "range": "3636.05-3847.68ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3563.47,
            "range": "3501.32-3686.3ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 135.55,
            "range": "119.43-161.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1376.94,
            "range": "1275.52-1385.25ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1370.01,
            "range": "1269.27-1380.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.87,
            "range": "4.87-6.93ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1843.33,
            "range": "1821.09-2048.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1748.37,
            "range": "1675.28-1920.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 128,
            "range": "89.05-145.81ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1397.85,
            "range": "1265.29-1405.87ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1391.26,
            "range": "1260.46-1401.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 6.07,
            "range": "4.68-6.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1931.86,
            "range": "1872.06-2047.96ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1838.99,
            "range": "1782.87-1957.58ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 92.15,
            "range": "89.19-135.96ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1446.99,
            "range": "1388.7-1553.37ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1441.1,
            "range": "1383.59-1548.18ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.19,
            "range": "4.71-6.9ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3096.81,
            "range": "3048.81-3310.85ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2965.55,
            "range": "2919.13-3172.29ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 131.26,
            "range": "55.2-138.57ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b7f97a27a5a0722c88957eb7cd9163aae826636",
          "message": "chore(main): release 7.12.0 (#659)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T10:09:59-05:00",
          "tree_id": "10b633324d50ffb636bec423577a2917fb1d0c5e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7b7f97a27a5a0722c88957eb7cd9163aae826636"
        },
        "date": 1794237816808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2433.41,
            "range": "2352.86-2687.29ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2427.74,
            "range": "2347.84-2682.68ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.58,
            "range": "4.61-8.18ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3694.38,
            "range": "3652.42-3898.5ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3555.37,
            "range": "3511.64-3731.33ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 146.23,
            "range": "139.01-167.17ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1352,
            "range": "1340.54-1361.67ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1345.6,
            "range": "1335.52-1356.02ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.65,
            "range": "5.02-6.4ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1864.87,
            "range": "1778.93-1868.7ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1739.8,
            "range": "1695.04-1785.1ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 84.49,
            "range": "83.6-133.49ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1362.35,
            "range": "1298.7-1418.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1357.94,
            "range": "1293.64-1411.97ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.05,
            "range": "4.38-6.57ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1910.21,
            "range": "1870.82-1947.77ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1779.71,
            "range": "1728.17-1818.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 136.76,
            "range": "89.51-142.65ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1500.18,
            "range": "1398.03-1574.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1495.43,
            "range": "1393.23-1569.42ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.8,
            "range": "4.43-6.08ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 3038.34,
            "range": "2989.69-3225.28ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2903.12,
            "range": "2860.65-3168.35ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 130.96,
            "range": "56.94-135.22ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f98ed3dc03b72519ddab01150d2fd5aef4e827be",
          "message": "chore(main): release 7.12.1 (#661)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T16:00:22-05:00",
          "tree_id": "2345a08abfc18eb6873fd1686d5b216ed0c858ce",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f98ed3dc03b72519ddab01150d2fd5aef4e827be"
        },
        "date": 1794267445227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1655.09,
            "range": "1619.26-1776.14ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1651.56,
            "range": "1614.19-1772.1ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.04,
            "range": "3.07-5.07ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2532.63,
            "range": "2490.55-2625.64ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2464.8,
            "range": "2418.85-2558.76ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 71.69,
            "range": "64.95-77.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 962.28,
            "range": "913.44-1004.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 959.4,
            "range": "910.29-1001.77ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 2.84,
            "range": "2.48-3.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1262.19,
            "range": "1211.86-1271.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1191.53,
            "range": "1129.59-1226.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 75.22,
            "range": "44.78-82.27ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 968.44,
            "range": "928.68-1110.07ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 965.76,
            "range": "924.98-1107.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 3.26,
            "range": "2.69-3.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1270.23,
            "range": "1238.09-1315.14ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1223.03,
            "range": "1153.17-1278.82ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 43.52,
            "range": "30.22-84.93ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1033.86,
            "range": "1007.48-1072.77ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1031.25,
            "range": "1004.21-1070.35ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 2.99,
            "range": "2.42-3.28ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1699.04,
            "range": "1668.27-1717.85ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1665.81,
            "range": "1616.23-1681.38ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 36.47,
            "range": "33.22-56.51ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b1372800dc256ccc0be5d109c2c1933b5a7af1c",
          "message": "chore(main): release 7.12.2 (#663)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T16:12:37-05:00",
          "tree_id": "48535b960e6dd3118b5d7312a5d28aafbab57da8",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/2b1372800dc256ccc0be5d109c2c1933b5a7af1c"
        },
        "date": 1794345983140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1862.35,
            "range": "1807.63-1921.27ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1856.57,
            "range": "1802.49-1915.95ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.14,
            "range": "3.26-5.78ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2680.93,
            "range": "2655.61-2701.05ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2597.66,
            "range": "2571.7-2619.04ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 83.27,
            "range": "81.76-90ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1017.53,
            "range": "977.18-1107.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1014.41,
            "range": "973.82-1103.11ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 3.36,
            "range": "2.99-4.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1294.82,
            "range": "1249.24-1387.94ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1237.75,
            "range": "1205.28-1331.83ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 55.76,
            "range": "37.75-57.07ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1055.16,
            "range": "1018.69-1112.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1049.41,
            "range": "1015.03-1108.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.06,
            "range": "3.35-5.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1375.79,
            "range": "1353.66-1384.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1297.02,
            "range": "1284.12-1333.45ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 62.93,
            "range": "48.29-95.44ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1160.05,
            "range": "1089.01-1218.99ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1155.12,
            "range": "1083.19-1215.71ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.92,
            "range": "3.27-5.82ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1838.92,
            "range": "1806.9-1855.78ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1762.12,
            "range": "1740.49-1805.25ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 66.4,
            "range": "33.67-93.66ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20394bf263ef8e276b5683eebb7b4cced67aedbd",
          "message": "chore(main): release 7.13.0 (#665)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T11:14:45-05:00",
          "tree_id": "445107a7b6ddac7ad1e70eaad754acc96db302db",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/20394bf263ef8e276b5683eebb7b4cced67aedbd"
        },
        "date": 1794414592894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2172.44,
            "range": "1970.08-3195.75ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2168.71,
            "range": "1966.24-3192.51ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 3.68,
            "range": "3.24-3.84ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3853.68,
            "range": "2967.88-4405.17ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3755.66,
            "range": "2871.21-4305.41ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 96.67,
            "range": "91.7-99.76ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1088.85,
            "range": "1021.16-1241.39ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1083.49,
            "range": "1017.09-1236.45ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.31,
            "range": "4.07-5.59ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1403.19,
            "range": "1365.02-1415.01ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1302.85,
            "range": "1268.1-1366.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 96.92,
            "range": "47.78-106.84ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1126.07,
            "range": "1111.91-1144.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1122.21,
            "range": "1107.68-1140.91ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 3.86,
            "range": "3.78-4.23ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1506.02,
            "range": "1410.97-1556.43ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1407.3,
            "range": "1359.07-1450.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 98.73,
            "range": "51.9-114.69ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1202.39,
            "range": "1194.63-1297.04ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1197.42,
            "range": "1189.38-1293.39ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.45,
            "range": "3.65-5.25ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2196.44,
            "range": "2127.6-2223.61ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2094.97,
            "range": "2031.91-2115.64ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 101.69,
            "range": "95.69-107.98ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32",
          "message": "chore(main): release 7.14.1 (#670)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:08:23-05:00",
          "tree_id": "958028554361b5b378996edff7f4e48138731b3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32"
        },
        "date": 1794417628910,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2215.39,
            "range": "2051.09-2967.15ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2207.72,
            "range": "2046.72-2963.88ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.37,
            "range": "3.26-7.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3665.72,
            "range": "2908.1-3774.24ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3561.53,
            "range": "2804.89-3683.1ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 95.86,
            "range": "91.14-104.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1133.27,
            "range": "1082.29-1164.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1128.93,
            "range": "1078.55-1160.92ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 3.94,
            "range": "3.74-4.34ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1414.29,
            "range": "1343.54-1444.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1323.09,
            "range": "1284.88-1342.96ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 91.73,
            "range": "58.66-101.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1134.36,
            "range": "1123.38-1143.99ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1130.94,
            "range": "1118.17-1139.96ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 3.58,
            "range": "3.42-5.21ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1447.4,
            "range": "1427.59-1630.04ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1373.57,
            "range": "1339.85-1528.78ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 95.89,
            "range": "49.26-103ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1236.7,
            "range": "1185.7-1331.83ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1232.72,
            "range": "1182.01-1327.23ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 3.98,
            "range": "3.69-4.61ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2218.95,
            "range": "2064.82-2467.51ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2120.37,
            "range": "1960.47-2374.14ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 94.4,
            "range": "90.32-104.35ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4770ad3d440141be0c0b43709e24573ed747106",
          "message": "chore(main): release 7.14.2 (#672)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:22:50-05:00",
          "tree_id": "4a75c2ebb4eb442aae6f43a79c111600a26f21fc",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f4770ad3d440141be0c0b43709e24573ed747106"
        },
        "date": 1794418645125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2193.29,
            "range": "2173.58-2274.28ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2189.07,
            "range": "2169.27-2263.42ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.3,
            "range": "4.19-10.87ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3249.83,
            "range": "3210.37-3642.12ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3134.08,
            "range": "3081.77-3520.12ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 121.37,
            "range": "115.75-128.6ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1328.97,
            "range": "1250.29-1337.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1322.71,
            "range": "1245.62-1333.4ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 4.66,
            "range": "4.58-6.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1723.15,
            "range": "1677.38-1824.91ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1656.32,
            "range": "1582.27-1693.23ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 83.94,
            "range": "60.61-131.68ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1366.66,
            "range": "1321.92-1387.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1361.13,
            "range": "1315.7-1381.94ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.54,
            "range": "5.25-8.03ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1855.16,
            "range": "1832.34-1957.01ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1761.82,
            "range": "1724.01-1859.45ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 97.56,
            "range": "72.66-133.28ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1477.24,
            "range": "1433.61-1545.98ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1472.82,
            "range": "1428.85-1539.48ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.96,
            "range": "4.43-6.5ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2751.52,
            "range": "2706.41-2778.16ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2621.72,
            "range": "2573.81-2646.58ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 131.58,
            "range": "129.78-137.05ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e76d57b1ecc3e2998c31c4999f6ca4059f3025f6",
          "message": "chore(main): release 7.15.0 (#674)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-12T10:02:52-05:00",
          "tree_id": "b7ef8d8be857a9b2d99938c3a5be4c1301825024",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e76d57b1ecc3e2998c31c4999f6ca4059f3025f6"
        },
        "date": 1794496605949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2354.04,
            "range": "2325.82-2461.75ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2349.4,
            "range": "2320.34-2454.11ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.4,
            "range": "4.52-7.64ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3482.29,
            "range": "3416.28-3516.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3339.58,
            "range": "3269.44-3375.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 142.71,
            "range": "125.67-166.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1364.67,
            "range": "1258.76-1374.39ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1359.26,
            "range": "1254.07-1368.99ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.4,
            "range": "4.69-8.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1768.33,
            "range": "1699.48-1897.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1606.06,
            "range": "1571.19-1806.12ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 128.3,
            "range": "91.61-162.27ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1377.96,
            "range": "1264.54-1403.88ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1372.76,
            "range": "1258.83-1398.01ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.72,
            "range": "5.19-6.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1843.84,
            "range": "1781.27-1985.55ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1702.26,
            "range": "1658.62-1855.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 133.31,
            "range": "70.04-161.17ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1538.95,
            "range": "1403.28-1595.83ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1533.02,
            "range": "1397.49-1589.94ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.89,
            "range": "5.29-5.95ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2932.81,
            "range": "2869.18-2943.66ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2798.95,
            "range": "2756.12-2806.67ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 133.86,
            "range": "109.77-140.15ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef72174c1498d9fc3e58ce3c420c37375be2feb6",
          "message": "chore(main): release 7.16.0 (#682)",
          "timestamp": "2026-11-12T19:28:15-05:00",
          "tree_id": "2fdbf9d4037994ce09887f0a4573e70b705ea129",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ef72174c1498d9fc3e58ce3c420c37375be2feb6"
        },
        "date": 1794530476821,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2480.32,
            "range": "2409.49-2690.96ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2472.32,
            "range": "2402.71-2683.6ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 8,
            "range": "6.78-9.09ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3642.44,
            "range": "3572.02-3744.34ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3502.69,
            "range": "3432.71-3594.91ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 142.31,
            "range": "126.5-153.28ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1336.71,
            "range": "1325.97-1412.56ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1327.79,
            "range": "1319-1405.58ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.49,
            "range": "6.96-10.13ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1769.39,
            "range": "1765.64-1871.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1697.83,
            "range": "1636.05-1775.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 95.61,
            "range": "59.45-133.34ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1384.91,
            "range": "1292.13-1419.85ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1376.58,
            "range": "1283.56-1412.08ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.92,
            "range": "7.38-8.57ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1828.06,
            "range": "1817.23-1861.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1729.24,
            "range": "1681.3-1758.07ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 118.87,
            "range": "63.05-179.2ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1483.54,
            "range": "1453.54-1553.61ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1474.68,
            "range": "1446.8-1547ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 7.52,
            "range": "6.6-8.86ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2911.3,
            "range": "2896.04-3187.78ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2786.9,
            "range": "2769.72-3060.12ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 126.32,
            "range": "115.3-135.3ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0b18e193c58a62825780bd6fa193a581170e113",
          "message": "chore(main): release 7.16.1 (#686)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T08:40:16-05:00",
          "tree_id": "d6e5b1e3b81d6f6098ef6e8fc91cb99769ea6f2e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f0b18e193c58a62825780bd6fa193a581170e113"
        },
        "date": 1794578113703,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2572.03,
            "range": "2528.78-2809.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2564.57,
            "range": "2521.98-2801.69ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 7.47,
            "range": "6.8-9.26ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3622.65,
            "range": "3513.38-3733.73ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3471.22,
            "range": "3365.74-3553.31ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 151.43,
            "range": "135.25-180.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1361.33,
            "range": "1281.2-1380.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1351.71,
            "range": "1273.67-1372.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.91,
            "range": "7.54-9.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1731,
            "range": "1681.73-1771.25ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1601.3,
            "range": "1580.89-1673.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 139.96,
            "range": "80.44-150.11ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1324.17,
            "range": "1264.27-1498.4ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1317.18,
            "range": "1255.16-1487.45ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 9.11,
            "range": "6.99-11.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1786.16,
            "range": "1772.55-1825.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1693.29,
            "range": "1657.63-1700.17ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 86.94,
            "range": "79.26-141.21ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1530.96,
            "range": "1391.99-1592.11ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1523.19,
            "range": "1384.88-1584.78ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 7.77,
            "range": "7.11-8.07ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2917.36,
            "range": "2888.53-2931.18ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2787.75,
            "range": "2757.15-2812.57ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 130.67,
            "range": "118.62-131.92ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "90bfe66d387e43e7af881db7319cc5dae905c255",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-11-13T13:41:12Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/90bfe66d387e43e7af881db7319cc5dae905c255"
        },
        "date": 1794835782688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1818.27,
            "range": "1746.28-1911.7ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1813.61,
            "range": "1741.47-1907.18ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.52,
            "range": "3.72-4.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2475.96,
            "range": "2380.73-3476.1ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2400.14,
            "range": "2307.43-3408.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 68.03,
            "range": "66.3-75.82ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1031.13,
            "range": "962.08-1064.76ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1026.63,
            "range": "956.99-1060.14ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 4.5,
            "range": "4.36-5.09ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1164.92,
            "range": "1110.93-1219.67ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1108.54,
            "range": "1049.75-1132.1ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 63.24,
            "range": "36.4-87.57ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1002.16,
            "range": "975-1013.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 997.21,
            "range": "970.5-1009.32ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.49,
            "range": "3.69-4.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1177.72,
            "range": "1161.03-1212.52ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1130.63,
            "range": "1110.67-1156.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 48.41,
            "range": "39.32-81.88ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1076.72,
            "range": "1068.37-1095.06ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1072.96,
            "range": "1063.07-1090.23ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 4.83,
            "range": "3.75-5.29ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1600.86,
            "range": "1514.43-1625.22ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1522.43,
            "range": "1460.32-1561.06ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 77.59,
            "range": "48.49-81.61ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ba35df3d2daa3c861ba11d32588aa417d18407b",
          "message": "chore(main): release 7.16.2 (#689)",
          "timestamp": "2026-11-16T21:18:22-05:00",
          "tree_id": "486572c32ae179d3c6ec8fc77ceb4999c917fe06",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4ba35df3d2daa3c861ba11d32588aa417d18407b"
        },
        "date": 1794882608303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1960.11,
            "range": "1870.36-2123.28ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1954.56,
            "range": "1866.16-2118.59ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.18,
            "range": "4.2-5.87ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2849.04,
            "range": "2695.65-3180.43ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2765.55,
            "range": "2606-3096.87ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 83.56,
            "range": "77.61-95.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1053.26,
            "range": "1035.61-1068.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1048.91,
            "range": "1030.99-1063.86ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 4.62,
            "range": "4.29-6.36ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1284,
            "range": "1249.58-1310.93ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1233.71,
            "range": "1206.23-1273.81ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 40.69,
            "range": "37.12-63.55ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1062.01,
            "range": "987.98-1113ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1057.47,
            "range": "983.49-1108.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 4.57,
            "range": "4.49-38.88ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1264.73,
            "range": "1247.93-1380.26ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1206.1,
            "range": "1161.7-1293.55ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 86.22,
            "range": "58.63-89.85ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1106.91,
            "range": "1038.97-1139.8ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1102.49,
            "range": "1033.94-1134.74ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.05,
            "range": "4.43-5.79ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1748.42,
            "range": "1703.7-1763.52ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1667.78,
            "range": "1622.24-1703.12ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 80.64,
            "range": "47.76-82.44ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T00:18:43-05:00",
          "tree_id": "c59e93da5fd738b0b07d62239ddb28ec2283b7d6",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1794979743579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1820.3,
            "range": "1786.68-2007.82ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1815.87,
            "range": "1782.02-2003.38ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 4.66,
            "range": "4.42-5.11ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2554.57,
            "range": "2450.03-2579.79ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2507.58,
            "range": "2410.05-2536.97ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 46.58,
            "range": "39.98-51.92ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 999.19,
            "range": "970.15-1024.57ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 993.8,
            "range": "964.61-1019.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 5.38,
            "range": "4.83-5.97ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1149.56,
            "range": "1110.45-1212.57ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1104.74,
            "range": "1086.01-1155.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 40.01,
            "range": "24.44-57.18ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 982.03,
            "range": "950.66-1015.77ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 976.68,
            "range": "945.54-1011.09ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 5.24,
            "range": "4.68-5.81ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1186.82,
            "range": "1154.47-1196.9ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1159.2,
            "range": "1092.85-1179.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 12.59,
            "range": "9.95-61.62ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1036.83,
            "range": "1028.79-1054.97ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1031.15,
            "range": "1023.24-1050.39ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.27,
            "range": "4.57-5.68ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1642.33,
            "range": "1618.27-1691.26ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1605.47,
            "range": "1561.95-1655.12ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 37.51,
            "range": "36.14-56.32ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T05:18:43Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1795448997444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2497.39,
            "range": "2383.21-2537.38ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2486.23,
            "range": "2375.52-2528.33ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 8.15,
            "range": "7.64-11.16ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3532.11,
            "range": "3518.45-3960.12ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3441.36,
            "range": "3425.1-3878.1ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 82.02,
            "range": "77.67-95.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1382.9,
            "range": "1259.43-1399.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1373.53,
            "range": "1248.9-1390.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.38,
            "range": "8.4-10.53ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1724.17,
            "range": "1698.99-1750.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1688.17,
            "range": "1652.91-1703.51ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 37.91,
            "range": "19.53-96.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1356.44,
            "range": "1288.4-1440.8ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1347.76,
            "range": "1279.55-1432.22ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 8.85,
            "range": "8.58-9.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1812.7,
            "range": "1778.3-1877.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1770.84,
            "range": "1717.28-1790.51ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 44.92,
            "range": "32.15-92.67ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1512.03,
            "range": "1435.62-1583.12ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1503.69,
            "range": "1426.92-1575.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 8.62,
            "range": "8.07-8.82ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2684.93,
            "range": "2668.03-2757.42ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2663.86,
            "range": "2606.73-2670.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 61.3,
            "range": "16.43-95.39ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T12:05:08-05:00",
          "tree_id": "17961b5d4f35a63bfbf5d3c1a295f954b3f8b1fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1795714011542,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1264.26,
            "range": "1231.73-1400.89ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1256.46,
            "range": "1223.2-1393.33ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 7.56,
            "range": "6.13-8.52ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 2011.9,
            "range": "1946.33-2021.73ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 1947.57,
            "range": "1898.54-1974.22ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 49.69,
            "range": "47.51-65.11ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 677.88,
            "range": "623.36-712.97ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 671.5,
            "range": "617.6-705.32ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 6.38,
            "range": "5.77-7.65ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1009.23,
            "range": "997.76-1021.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 956.74,
            "range": "949.2-963.51ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 54.45,
            "range": "45.72-59.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 663.61,
            "range": "649.4-728.09ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 657.48,
            "range": "642.7-717.56ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 6.81,
            "range": "6.13-10.53ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1047.02,
            "range": "996.33-1055.1ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 991.99,
            "range": "958.71-995.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 55.03,
            "range": "32.39-62.41ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 770.45,
            "range": "703.93-838.42ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 763.6,
            "range": "698.28-831.67ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 6.75,
            "range": "5.44-6.9ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1471.09,
            "range": "1418.49-1474.56ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1418.32,
            "range": "1364.82-1421.86ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 52.77,
            "range": "28.23-59.28ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T17:05:08Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1796057104954,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2467.21,
            "range": "2372.47-4664.24ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2458.8,
            "range": "2365.65-4656.94ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 7.29,
            "range": "6.46-8.4ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 4285.97,
            "range": "3359.5-5753.75ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 4213,
            "range": "3283.62-5689.6ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 70.92,
            "range": "64.15-75.87ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1180.56,
            "range": "1159.27-1185.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1172.8,
            "range": "1151.66-1177.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.76,
            "range": "6.85-9.07ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1493.89,
            "range": "1452.41-1526.37ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1467.85,
            "range": "1400.7-1500.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 43.09,
            "range": "24.65-53.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1143.26,
            "range": "1099.61-1164.88ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1135.02,
            "range": "1092.1-1157.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.51,
            "range": "7.35-8.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1497.66,
            "range": "1442.46-1727.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1443.9,
            "range": "1411.22-1674.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 40.05,
            "range": "20.56-71.52ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1267.25,
            "range": "1231.48-1414.55ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1259.63,
            "range": "1224.21-1406.78ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 7.7,
            "range": "7.27-8.32ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2140.16,
            "range": "2134.1-2199.24ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2072.32,
            "range": "2061.86-2115.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 72.41,
            "range": "61.78-83.97ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce7ff39680108d4e11c9c5885c571d286e640dcf",
          "message": "chore(main): release 7.19.0 (#721)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T16:43:34-05:00",
          "tree_id": "f97aa083ed511a26e63bf257ddee00bebc8dc19d",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ce7ff39680108d4e11c9c5885c571d286e640dcf"
        },
        "date": 1796162541190,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2513.2,
            "range": "2455.3-2601.94ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2503.15,
            "range": "2442.45-2590.82ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 10.04,
            "range": "9.09-12.85ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3633.31,
            "range": "3603.76-3651.08ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3525.41,
            "range": "3483.62-3544.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 108.83,
            "range": "106.41-120.14ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1389.04,
            "range": "1304.36-1466.56ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1378.23,
            "range": "1295.13-1456.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.83,
            "range": "9.06-10.8ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1744.21,
            "range": "1724.37-1793.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1635.32,
            "range": "1588.18-1693.97ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 108.9,
            "range": "65.23-160.72ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1389.91,
            "range": "1316.81-1424.22ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1380.25,
            "range": "1307.21-1415.32ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 9.66,
            "range": "8.91-11.18ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1813.66,
            "range": "1797.31-1884.43ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1722.94,
            "range": "1697.11-1842.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 87.9,
            "range": "39.64-100.2ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1547.9,
            "range": "1466.11-1610.58ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1536.08,
            "range": "1454.97-1600.92ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 10.21,
            "range": "9.66-14.69ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2879.5,
            "range": "2812.14-2910.16ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2783.1,
            "range": "2713.87-2873.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 96.4,
            "range": "19.09-102.95ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "915778d85b3a7f894cf53bdf74ea57b6b37a4493",
          "message": "chore(main): release 8.0.0 (#729)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-05T10:54:40-05:00",
          "tree_id": "5f1f395c342d9eb53d3fdc2ed6c5e4b93a4e2c92",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/915778d85b3a7f894cf53bdf74ea57b6b37a4493"
        },
        "date": 1796487130247,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2570.1,
            "range": "2484.98-2748.49ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2554.64,
            "range": "2474.82-2739.7ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 10.16,
            "range": "8.79-15.45ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3651.89,
            "range": "3623.97-3663.04ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3555.88,
            "range": "3520.46-3558.15ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 98.48,
            "range": "94.22-104.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1389.68,
            "range": "1314.32-1489.48ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1379.73,
            "range": "1305.33-1478.21ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.96,
            "range": "8.99-11.26ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1778.55,
            "range": "1725.03-1923.94ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1701.83,
            "range": "1686.07-1798.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 61.28,
            "range": "23.2-156.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1433.65,
            "range": "1311.21-1448.34ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1422.97,
            "range": "1300.56-1437.09ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 10.68,
            "range": "10.65-11.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1795.82,
            "range": "1755.68-1819.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1697.34,
            "range": "1675.98-1722.64ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 102.54,
            "range": "42.8-122.04ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1485.62,
            "range": "1393.58-1529.54ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1475.6,
            "range": "1382.39-1520.39ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 10.02,
            "range": "9.15-11.51ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2921.88,
            "range": "2918.82-3014.34ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2847.75,
            "range": "2822.25-2911.32ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 99.53,
            "range": "54.68-103.02ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e070f0668c4e92f7545b9079c0d669603ec2f13",
          "message": "chore(main): release 8.0.1 (#731)",
          "timestamp": "2026-12-05T18:40:52-05:00",
          "tree_id": "a2f181a80667c687e74e59894e7746546dc188b2",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3e070f0668c4e92f7545b9079c0d669603ec2f13"
        },
        "date": 1796515011423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2414,
            "range": "2099.4-2950.45ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2406.96,
            "range": "2092.46-2941.06ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 7.29,
            "range": "6.95-9.39ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3191.36,
            "range": "3134.04-3320.4ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3123.77,
            "range": "3065.74-3248.86ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 67.59,
            "range": "65.6-71.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1155.07,
            "range": "1138.46-1186.19ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1147.52,
            "range": "1131.18-1178.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.48,
            "range": "7.29-8.29ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1461.21,
            "range": "1440.26-1488.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1375.64,
            "range": "1363.51-1460.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 73.07,
            "range": "27.62-101.48ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1151.92,
            "range": "1127.21-1172ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1144.23,
            "range": "1119.6-1163.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.68,
            "range": "7.59-9.1ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1479.55,
            "range": "1455.16-1573.71ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1431.87,
            "range": "1409.45-1489.81ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 50.01,
            "range": "23.29-83.9ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1284.8,
            "range": "1184.4-1287.97ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1277.18,
            "range": "1177.58-1279.02ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 7.62,
            "range": "6.82-8.95ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2153.33,
            "range": "2126.04-2204.65ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2076.99,
            "range": "2048.28-2126.98ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 77.21,
            "range": "75.85-77.76ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "09bed7e4c8965050244179d7168c4b9dac766fcd",
          "message": "docs: add internal commit, pull-request, and verify skills (#734)",
          "timestamp": "2026-12-06T18:28:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/09bed7e4c8965050244179d7168c4b9dac766fcd"
        },
        "date": 1796662103862,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2151.35,
            "range": "1947.08-2339.22ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2146.19,
            "range": "1941.02-2333.92ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.3,
            "range": "5.16-6.56ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3072.49,
            "range": "2789.57-3293ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2956.03,
            "range": "2731.25-3239.04ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 59.17,
            "range": "53.97-116.46ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1106.36,
            "range": "1046.15-1127ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1098.73,
            "range": "1039.15-1119.08ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.64,
            "range": "7-7.93ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1340.87,
            "range": "1264.24-1361.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1283.59,
            "range": "1228.96-1326.87ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 57.35,
            "range": "14-70.16ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1121.17,
            "range": "1091.86-1185.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1113.62,
            "range": "1084.13-1177.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.54,
            "range": "6.64-7.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1449.5,
            "range": "1330.64-1479.9ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1378.56,
            "range": "1296.69-1418.32ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 61.58,
            "range": "25.02-70.93ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1183.01,
            "range": "1139.03-1222.69ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1176.95,
            "range": "1131.61-1214.11ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 7.42,
            "range": "6.06-8.58ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1843.97,
            "range": "1815.44-1943.88ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1793.25,
            "range": "1762.66-1870.69ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 52.78,
            "range": "28.52-73.19ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2",
          "message": "chore(main): release 8.1.0 (#736)",
          "timestamp": "2026-12-07T16:52:46-05:00",
          "tree_id": "d84d14c46d503cc6e5f7891983d92ba8d6e11c3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2"
        },
        "date": 1796681643779,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2500.34,
            "range": "2488.48-2550.97ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2490.73,
            "range": "2478.19-2542.69ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 9.61,
            "range": "8.28-10.29ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3594.44,
            "range": "3565.35-3661.68ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3489.29,
            "range": "3459.82-3552.78ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 105.15,
            "range": "93.25-120.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1408.95,
            "range": "1370.6-1419.16ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1398.09,
            "range": "1362.33-1410.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 8.49,
            "range": "8.27-10.86ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1698.52,
            "range": "1676.97-1810.25ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1657.57,
            "range": "1627.13-1702.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 49.84,
            "range": "35.68-107.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1430.99,
            "range": "1401.84-1468.22ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1420.24,
            "range": "1392.27-1457.51ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 10.46,
            "range": "8.77-11.23ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1821.62,
            "range": "1794.2-1904.46ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1747.95,
            "range": "1713.29-1798.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 105.48,
            "range": "33.11-108.9ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1493.44,
            "range": "1429.91-1591.05ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1481.84,
            "range": "1420.1-1580.64ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 10.4,
            "range": "9.46-11.6ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2955.71,
            "range": "2923.25-2999.31ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2871.82,
            "range": "2836.08-2915.68ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 87.17,
            "range": "83.45-101.26ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c208ddbec9519930c033b51cf0416f42394c8e7e",
          "message": "chore(main): release 8.2.0 (#739)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-09T09:11:14-05:00",
          "tree_id": "cd62aa0e095ff0936d031c6f40874b1dd2b34f13",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/c208ddbec9519930c033b51cf0416f42394c8e7e"
        },
        "date": 1796909296292,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2483.25,
            "range": "2412.35-2574.1ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2473.59,
            "range": "2404.41-2566.31ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 9.02,
            "range": "7.79-9.66ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3648.96,
            "range": "3568.82-3745.34ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3559.82,
            "range": "3468.23-3646.15ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 99.19,
            "range": "88.22-105.85ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1344.29,
            "range": "1261.86-1400.41ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1336.47,
            "range": "1254.09-1392.49ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.92,
            "range": "7.78-8.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1681.63,
            "range": "1659.04-1802.7ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1633.97,
            "range": "1561.57-1653.14ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 92.3,
            "range": "47.66-166.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1378.72,
            "range": "1267.81-1418.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1370.81,
            "range": "1259.5-1410.33ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 8.23,
            "range": "7.91-9.27ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1757.82,
            "range": "1699.89-1776.31ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1661.45,
            "range": "1659.87-1683.6ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 92.61,
            "range": "38.44-97.95ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1517.19,
            "range": "1422.87-1584.45ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1508.03,
            "range": "1414.02-1576.31ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 9.01,
            "range": "8.15-9.16ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2804.75,
            "range": "2766.88-2843.03ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2717.06,
            "range": "2673.63-2748.51ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 92.16,
            "range": "87.7-94.52ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4db5ce77494462b81b6c5a4447bdc13ef01f1163",
          "message": "ci: set concurrency on tests done from a PR",
          "timestamp": "2026-12-14T00:58:10Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4db5ce77494462b81b6c5a4447bdc13ef01f1163"
        },
        "date": 1797286350625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1341.03,
            "range": "1179.07-1348.97ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1334.16,
            "range": "1172.76-1341.92ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 6.87,
            "range": "6.04-7.82ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 1933.38,
            "range": "1922.19-1993.87ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 1882.06,
            "range": "1875.57-1945.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 51.33,
            "range": "46.62-61.27ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 658.09,
            "range": "607.63-683.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 652.02,
            "range": "600.66-676.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 6.83,
            "range": "6.07-7.12ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 959.86,
            "range": "922.32-992.25ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 900.98,
            "range": "865.08-930.04ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 58.88,
            "range": "53.85-62.21ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 668.69,
            "range": "653.23-679.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 662.22,
            "range": "646.26-673.38ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 6.51,
            "range": "5.72-7.24ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 975.99,
            "range": "967.36-1018.98ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 920.42,
            "range": "902.17-968.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 53.36,
            "range": "50.83-73.81ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 750.41,
            "range": "694.86-784.19ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 742.53,
            "range": "688.01-777.26ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 6.85,
            "range": "6.16-7.88ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1397.27,
            "range": "1376.67-1416.32ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1345.52,
            "range": "1320.37-1360.93ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 51.75,
            "range": "50.76-56.3ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b02dc8883b6683b2f415cf32c31bfff1b9113d3f",
          "message": "chore(main): release 8.3.0 (#743)",
          "timestamp": "2026-12-14T19:33:30-05:00",
          "tree_id": "c9d5722572669cbf3892c300ec483ce63d34ce6e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b02dc8883b6683b2f415cf32c31bfff1b9113d3f"
        },
        "date": 1797295933663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1987.83,
            "range": "1922.39-2132.92ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1978.7,
            "range": "1915.41-2127.26ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 7.07,
            "range": "5.67-9.13ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3028.7,
            "range": "2893.21-3453.35ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 2976.99,
            "range": "2836.54-3393.6ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 56.67,
            "range": "51.7-59.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1089.45,
            "range": "1053.64-1227.72ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1082.97,
            "range": "1046.65-1213.37ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.17,
            "range": "6.49-14.35ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1295.1,
            "range": "1246.85-1397.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1272.09,
            "range": "1233.35-1371.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 19.82,
            "range": "13.5-69.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1120.01,
            "range": "1057.44-1139.74ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1112.89,
            "range": "1050.17-1133.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.22,
            "range": "6.44-10.8ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1348.65,
            "range": "1301.68-1377.54ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1315.82,
            "range": "1280.59-1365.18ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 14.72,
            "range": "11.91-78.52ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1156.11,
            "range": "1053.98-1178.4ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1149.86,
            "range": "1046.85-1171.96ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 6.55,
            "range": "6.25-7.97ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1801.66,
            "range": "1662.98-1823.97ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1730.89,
            "range": "1651.87-1770.91ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 63.1,
            "range": "11.11-70.76ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T12:06:39-05:00",
          "tree_id": "b07ab5a5fdb34ed1f10f5a5177b6574cf0283faf",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797787429348,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2205.05,
            "range": "2079.2-2731.99ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2198.76,
            "range": "2072.7-2725.46ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 6.5,
            "range": "6.29-7.43ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3222.12,
            "range": "2987.8-3278.46ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3159.59,
            "range": "2918.21-3219.27ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 65.28,
            "range": "59.2-69.58ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1105.7,
            "range": "1074.37-1134.02ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1097.88,
            "range": "1066.24-1127.34ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 7.32,
            "range": "6.04-8.12ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1464.46,
            "range": "1386.27-1472.72ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1397.01,
            "range": "1359.7-1433.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 67.07,
            "range": "26.57-77.05ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1114.94,
            "range": "1056.28-1171.7ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1107.6,
            "range": "1047.84-1165.12ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 7.35,
            "range": "6.58-8.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1552.03,
            "range": "1451.07-1578.45ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1497.51,
            "range": "1424.85-1562.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 43.61,
            "range": "16.15-67.47ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1191.86,
            "range": "1134.25-1238.66ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1184.42,
            "range": "1127.68-1232.49ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 6.73,
            "range": "6.17-7.43ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1861.42,
            "range": "1847.91-1915.99ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1814.14,
            "range": "1784.85-1865.49ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 51.19,
            "range": "38.22-69.03ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797857391872,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2526.49,
            "range": "2469.27-2639.79ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2516.39,
            "range": "2458.78-2630.62ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 10.1,
            "range": "9.08-11.16ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3606.01,
            "range": "3563.91-3619.01ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3499.01,
            "range": "3468.17-3508.71ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 105.64,
            "range": "95.74-110.3ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1310.65,
            "range": "1288.32-1390.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1301.69,
            "range": "1279.16-1379.47ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.93,
            "range": "8.96-11.2ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1848.9,
            "range": "1703.83-2003.06ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1718.22,
            "range": "1641.81-1887.6ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 115.46,
            "range": "44.02-169.37ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1425.28,
            "range": "1281.2-1449.15ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1416.55,
            "range": "1272.42-1440.18ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 8.97,
            "range": "8.73-9.75ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1822.5,
            "range": "1725.66-1988.73ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1695.22,
            "range": "1667.24-1880.63ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 132.49,
            "range": "30.44-148.56ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1550.56,
            "range": "1505.28-1678.41ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1540.97,
            "range": "1496.49-1669.49ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 8.92,
            "range": "8.76-10.09ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2893.36,
            "range": "2886.12-3039.06ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2792.89,
            "range": "2782.93-2937.3ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 100.47,
            "range": "92.7-103.2ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1798466548480,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2655.36,
            "range": "2601.33-2762.42ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2644.69,
            "range": "2589.17-2753.52ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 10.67,
            "range": "8.9-12.16ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3757.2,
            "range": "3719.53-3828.8ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3643.81,
            "range": "3610.55-3750.49ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 102.4,
            "range": "78.31-113.4ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1427.02,
            "range": "1306.7-1461.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1418.17,
            "range": "1296.2-1452.13ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.32,
            "range": "8.84-10.49ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1813.97,
            "range": "1743.21-1919.82ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1716.75,
            "range": "1667.35-1770.92ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 97.22,
            "range": "43.55-148.89ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1447.04,
            "range": "1429.63-1472.97ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1437.39,
            "range": "1420.58-1463.56ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 9.41,
            "range": "9.05-11.44ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1816.61,
            "range": "1791.68-2005.42ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1775.63,
            "range": "1710.95-1901.59ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 42.06,
            "range": "33.48-105.66ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1568.34,
            "range": "1465.04-1651.02ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1558.79,
            "range": "1452.77-1638.86ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 9.97,
            "range": "9.55-12.27ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2973.71,
            "range": "2943.77-3222.02ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2867.83,
            "range": "2837.61-3129.73ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 102.59,
            "range": "59.59-108.43ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8a0aa5116a7351317a0969c48054ddb8a9ac82b",
          "message": "chore(main): release 8.5.0 (#750)",
          "timestamp": "2026-12-28T19:37:20-05:00",
          "tree_id": "8ff8cc716703157e12f17283ad30ba024f2ccf95",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d8a0aa5116a7351317a0969c48054ddb8a9ac82b"
        },
        "date": 1798505559893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 1304.77,
            "range": "1170.87-1354.24ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 1299.56,
            "range": "1165.09-1347.21ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 5.78,
            "range": "5.21-7.03ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 1880.96,
            "range": "1871.79-1936.02ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 1834.99,
            "range": "1825.37-1891.59ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 46.42,
            "range": "44.43-51.07ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 643.32,
            "range": "638.86-677.22ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 637.57,
            "range": "632.78-669.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 6.07,
            "range": "5.18-8.31ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 936.25,
            "range": "931.66-957.9ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 883.82,
            "range": "882.86-906.87ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 51.09,
            "range": "48.51-52.43ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 628.67,
            "range": "602.17-676.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 622.99,
            "range": "595.26-668.81ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 6.58,
            "range": "5.47-7.85ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 966.41,
            "range": "949.34-990.94ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 921.14,
            "range": "894.68-932.48ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 54.65,
            "range": "44.74-58.45ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 728.48,
            "range": "716.87-755.15ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 721.9,
            "range": "711.4-748.53ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 5.89,
            "range": "5.46-6.62ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 1376.56,
            "range": "1364.63-1394.62ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 1330.48,
            "range": "1314.73-1340.86ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 49.9,
            "range": "41.89-53.76ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "badb65706efb32ed5eed31791f578f618c7b1f19",
          "message": "chore(main): release 8.6.0 (#753)",
          "timestamp": "2027-01-01T11:16:42-05:00",
          "tree_id": "1e6a35b045616a8c5f6eed72210ab134c52bde9c",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/badb65706efb32ed5eed31791f578f618c7b1f19"
        },
        "date": 1798821340028,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "large.xml.decompose",
            "value": 2581.71,
            "range": "2510.5-2720.02ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.crate",
            "value": 2571.15,
            "range": "2501.56-2711.48ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.decompose.wrapper",
            "value": 10.39,
            "range": "8.54-12.69ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose",
            "value": 3730.97,
            "range": "3673.05-3797ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.crate",
            "value": 3619.43,
            "range": "3577.41-3687.81ms",
            "unit": "ms"
          },
          {
            "name": "large.xml.recompose.wrapper",
            "value": 109.18,
            "range": "90.12-111.53ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose",
            "value": 1395.95,
            "range": "1318.88-1417.92ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.crate",
            "value": 1386.83,
            "range": "1309.84-1409.13ms",
            "unit": "ms"
          },
          {
            "name": "large.json.decompose.wrapper",
            "value": 9.04,
            "range": "8.48-9.88ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose",
            "value": 1805.65,
            "range": "1740.46-2012.32ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.crate",
            "value": 1705.68,
            "range": "1690.39-1912.95ms",
            "unit": "ms"
          },
          {
            "name": "large.json.recompose.wrapper",
            "value": 98.11,
            "range": "34.78-128.61ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose",
            "value": 1405.95,
            "range": "1304.19-1491.66ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.crate",
            "value": 1397.02,
            "range": "1293.57-1482.69ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.decompose.wrapper",
            "value": 8.96,
            "range": "8.79-10.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose",
            "value": 1825.17,
            "range": "1779.89-1885.08ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.crate",
            "value": 1759.39,
            "range": "1755.94-1810.62ms",
            "unit": "ms"
          },
          {
            "name": "large.json5.recompose.wrapper",
            "value": 35.72,
            "range": "21.94-125.69ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose",
            "value": 1573.19,
            "range": "1449.9-1694.17ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.crate",
            "value": 1564.37,
            "range": "1440.98-1682.68ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.decompose.wrapper",
            "value": 8.92,
            "range": "8.61-11.5ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose",
            "value": 2910.07,
            "range": "2904.35-3003.43ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.crate",
            "value": 2816.77,
            "range": "2801.29-2904.64ms",
            "unit": "ms"
          },
          {
            "name": "large.yaml.recompose.wrapper",
            "value": 97.87,
            "range": "93.29-103.07ms",
            "unit": "ms"
          }
        ]
      }
    ],
    "Decompose Runtime (manyfiles)": [
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "728fc131b3fd1368faa2eb0cc1a7f9f342b841f1",
          "message": "chore(perf): give each profile its own benchmark-action series/comment\n\nBoth matrix profiles published under the same benchmark-action `name`\n(\"Decompose Runtime\"/\"Decompose Memory\"). Each publish call appends a\nfresh entry to that shared series rather than merging into an existing\nentry for the same commit, so large/manyfiles publishes interleaved as\nalternating single-profile entries -- whichever profile wasn't the\nmost recent entry showed a blank \"Previous\" column in PR comments\n(confirmed on PR #528). Worse, both matrix jobs' PR comments shared\nthe same sticky-comment title, so whichever job finished last silently\noverwrote the other profile's comment.\n\nSuffixes `name:` with matrix.profile so each profile gets its own\nseries and its own sticky comment, with no shared state to collide\nover. This starts fresh series on gh-pages for both profiles (no\nexisting history under the old shared name is lost, it's just no\nlonger what new publishes append to).\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T20:58:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/728fc131b3fd1368faa2eb0cc1a7f9f342b841f1"
        },
        "date": 1783545016401,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3515.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13426.09,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3765.96,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2750.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3770.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2826.46,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 4128.39,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3339.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8e31e3bedd2720f77cc70e85f5c892e203b3ff2",
          "message": "chore(main): release 6.38.4 (#532)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-11T15:25:45-04:00",
          "tree_id": "983b6471c795a6e6609dfd0b9e4703b49927c6c0",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8e31e3bedd2720f77cc70e85f5c892e203b3ff2"
        },
        "date": 1783799071037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3559.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13575.46,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3540.68,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2636.1,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3402.43,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2590.34,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3741.4,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3005.01,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b8e31e3bedd2720f77cc70e85f5c892e203b3ff2",
          "message": "chore(main): release 6.38.4 (#532)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-11T19:25:45Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8e31e3bedd2720f77cc70e85f5c892e203b3ff2"
        },
        "date": 1783931509382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3497.92,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13390.5,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3434.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2540.08,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3400.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2460.98,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3851.09,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3063.39,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a8564089ffa3e3aa732ffe3bf4f484131a4b8b34",
          "message": "chore(perf): diff PR benchmarks against same-runner base ref (#534)\n\n* chore(perf): diff PR benchmarks against same-runner base ref\n\nComparing PR perf against gh-pages history mixes in cross-runner/cross-time\nnoise (20-30% swings), forcing loose alert thresholds. Now the PR job\nbenchmarks the base ref and head ref back-to-back on the same runner and\ndiffs those directly (scripts/compare-perf-baseline.mjs), so the PR comment\ncan use a tighter regression threshold with fewer false alarms. gh-pages\npublishing (schedule/release) is unchanged.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\n\n* chore(perf): fetch PR base sha explicitly before checkout\n\nfetch-depth: ${{ cond && 0 || 1 }} always evaluated to 1 -- Actions\nexpressions treat 0 as falsy, so `0 || 1` collapses to 1 regardless of\ncond. The PR checkout stayed shallow, so the base sha was never fetched\nand `git checkout` on it failed with \"unable to read tree\". Fetch the\nbase commit explicitly instead of relying on an unshallow clone.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-13T13:45:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a8564089ffa3e3aa732ffe3bf4f484131a4b8b34"
        },
        "date": 1783951069421,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 4535.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 14364.33,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 4565.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 3353.87,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 4402.62,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 3348.8,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 4730.51,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3913.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc0c994c476fdc4a0b218d71990ba65f9b5acf80",
          "message": "chore(main): release 6.38.5 (#537)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-13T10:40:27-04:00",
          "tree_id": "91df8733ca9ca932ec660c566a21f8a0ab84a178",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/cc0c994c476fdc4a0b218d71990ba65f9b5acf80"
        },
        "date": 1783954824187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3401.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13197.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3257.14,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2320,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3240,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2371.56,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3640.92,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2882.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45a75a4db2f0335f5378bb305c3087cf0fc99aaf",
          "message": "chore(main): release 6.39.0 (#543)",
          "timestamp": "2026-07-14T08:47:53-04:00",
          "tree_id": "5a7fbd50bde503ffe76f2496af9024dcfd73c998",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/45a75a4db2f0335f5378bb305c3087cf0fc99aaf"
        },
        "date": 1784034345229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2847.49,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12004.14,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2751.75,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1862.75,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2675.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1902.36,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2933.05,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2266.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74025626610c4b45d0bd7ae81a389d911b795b9d",
          "message": "chore(main): release 6.39.1 (#545)",
          "timestamp": "2026-07-16T13:33:06-04:00",
          "tree_id": "674c9eb5af44c15802774a8e634f7f991f90ac63",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/74025626610c4b45d0bd7ae81a389d911b795b9d"
        },
        "date": 1784224654643,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2652.29,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 9892.33,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2575.01,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1967.35,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2617.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1950.48,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2880.84,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2326.72,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "74025626610c4b45d0bd7ae81a389d911b795b9d",
          "message": "chore(main): release 6.39.1 (#545)",
          "timestamp": "2026-07-16T17:33:06Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/74025626610c4b45d0bd7ae81a389d911b795b9d"
        },
        "date": 1784535530232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2583.41,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 9835.57,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2528.08,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1953.46,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2571.26,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1900.91,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2773.4,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2262.62,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3edbe6dc9c4cffb06bae1c8dc06b4eed1213ecba",
          "message": "chore(main): release 6.39.2 (#548)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-20T14:00:16-04:00",
          "tree_id": "e21d82a52ea57c69ebd21d070b4754fa15b9b097",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3edbe6dc9c4cffb06bae1c8dc06b4eed1213ecba"
        },
        "date": 1784571741432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3500.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13481.01,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3397.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2586.92,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3374.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2586.84,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3801.22,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3203.54,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "95a32c13dc43bdbd20465d26c8456954a0d6dd75",
          "message": "chore(audit): require existing entry to cover all required fields, not just one\n\nThe prior alreadyCovered fix suppressed a candidate if any existing pool\nentry shared a single field with the child, which wrongly suppressed\nProfile's loginIpRanges: the pool's bare `startAddress` (added for some\nother Profile child) \"covered\" ProfileLoginIpRange even though that child\nneeds both startAddress and endAddress to avoid collisions. Now an existing\nentry only counts as coverage if it includes every one of the child's\nrequired string fields (or all string fields, if none are required) — so a\nsingle shared field no longer masks a real compound-key gap.",
          "timestamp": "2026-07-22T16:16:08Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/95a32c13dc43bdbd20465d26c8456954a0d6dd75"
        },
        "date": 1785142022855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3415.24,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12680.97,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3794.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2541.88,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3876.8,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2535.41,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 4183.19,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2986.72,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26e6b8994a120072dd6c462d2b4e26f986303c92",
          "message": "chore(main): release 6.39.3 (#553)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T09:19:39-04:00",
          "tree_id": "f9500dcf14532cfefabe64b1d273008fd8c2f544",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e6b8994a120072dd6c462d2b4e26f986303c92"
        },
        "date": 1785159601967,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3554.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13680.07,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3405.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2546.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3366.83,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2638.59,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3840.34,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3124.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "26e6b8994a120072dd6c462d2b4e26f986303c92",
          "message": "chore(main): release 6.39.3 (#553)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T13:19:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e6b8994a120072dd6c462d2b4e26f986303c92"
        },
        "date": 1785746723578,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3765.28,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13400.86,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3818.86,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2529.71,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 5478.2,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 3099.79,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 5895.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3354.37,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50a8a9c7f26f3c60d85c588e392233ab7ab732ea",
          "message": "chore(main): release 7.0.0 (#556)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T09:28:05-04:00",
          "tree_id": "1bfae309b865e06e5f6541487c557fd46406c18f",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/50a8a9c7f26f3c60d85c588e392233ab7ab732ea"
        },
        "date": 1785937631093,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2928.19,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12064.33,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3012.19,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1947.88,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3007.56,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2047.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3109.14,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2385.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1313dfbb21caf2db8a93bb94522e119bd0eaed8b",
          "message": "chore: create github funding button",
          "timestamp": "2026-08-05T15:12:25Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1313dfbb21caf2db8a93bb94522e119bd0eaed8b"
        },
        "date": 1786343029954,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3422.72,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13398.05,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3429.38,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2540.33,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3408.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2557.32,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3774.35,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3075.64,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0b7e13af5becb9e20d3bef0779010177e5d52ab",
          "message": "chore(main): release 7.0.1 (#560)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-12T10:31:33-04:00",
          "tree_id": "a515a162b648e1ac334f0cdbca813fd89de98dcd",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d0b7e13af5becb9e20d3bef0779010177e5d52ab"
        },
        "date": 1786546367587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2999.84,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12678.13,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2851.52,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2157.08,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2913.69,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2207.83,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3066.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2596.16,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ec9ec7e9a033ba422849874d0ea4f33dc881c4f",
          "message": "chore(main): release 7.1.0 (#565)",
          "timestamp": "2026-08-15T20:24:05-04:00",
          "tree_id": "ceb1972050a88e7ef8d8da96ecf4775b28a93981",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1ec9ec7e9a033ba422849874d0ea4f33dc881c4f"
        },
        "date": 1786840925251,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3409.53,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13463.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3421.94,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2570.4,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3327.52,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2582.33,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3711.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3051.54,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1ec9ec7e9a033ba422849874d0ea4f33dc881c4f",
          "message": "chore(main): release 7.1.0 (#565)",
          "timestamp": "2026-08-16T00:24:05Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1ec9ec7e9a033ba422849874d0ea4f33dc881c4f"
        },
        "date": 1786945704456,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3338.18,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13343.98,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3239.86,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2355.8,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3261.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2426.12,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3691.97,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3010,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d31d097134285b72630c7262c2ee8d9775034d6",
          "message": "chore(main): release 7.1.1 (#567)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-18T14:07:31-04:00",
          "tree_id": "61b6ebb92dc24dd27e74016e5958b0df62e64bb6",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7d31d097134285b72630c7262c2ee8d9775034d6"
        },
        "date": 1787077642918,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3488.47,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13707.31,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3336.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2452.92,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3406.88,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2608.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3922.71,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3274.59,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3e3ac915356b2a14ee3ab812f6171d08597a51ad",
          "message": "chore: add readme script to wireit",
          "timestamp": "2026-08-20T19:22:31Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3e3ac915356b2a14ee3ab812f6171d08597a51ad"
        },
        "date": 1787550622030,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3378.2,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12950.07,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3660.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2802.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3552.12,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2882.51,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3834.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3213.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e311426a7a5d5b9ef63ef4e0b661ae94783cd31e",
          "message": "chore(main): release 7.2.0 (#569)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-24T16:14:10-04:00",
          "tree_id": "0718272b116f1043b7bf4501edd47158b39c5073",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e311426a7a5d5b9ef63ef4e0b661ae94783cd31e"
        },
        "date": 1787603594808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3895.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13773.11,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3923.86,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2752.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 8091.61,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 4005.11,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 8583.66,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 4120.41,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e9deb0bdfdf1a239bc109d16ff963bc0743d307",
          "message": "chore(main): release 7.3.0 (#573)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-24T16:56:14-04:00",
          "tree_id": "3afab6a1eba363b95b2b8312fe22d9f62b4d500e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/0e9deb0bdfdf1a239bc109d16ff963bc0743d307"
        },
        "date": 1787606116539,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3608.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12898.34,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3512.47,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2656.26,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3572.69,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2728.01,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3877.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3153,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b35bde1c129db5985c1f03a50e4bae75a915b341",
          "message": "chore(main): release 7.3.2 (#577)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-25T07:42:49-04:00",
          "tree_id": "4f5f86d55384019cc43205d4da0c36a8f286421d",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b35bde1c129db5985c1f03a50e4bae75a915b341"
        },
        "date": 1787659308016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3510.6,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13514.52,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3509.53,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2629.05,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3629.13,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2776.11,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3821.47,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3211.42,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "21e773aa0fbefa08613e362003cc0cf54b6a25ed",
          "message": "docs(metadata): support AiAgentDefinition, AiAgentDefinitionVersion\n\nRefreshes METADATA_SUPPORT.md against the vendored SDR registry snapshot.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-25T18:55:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/21e773aa0fbefa08613e362003cc0cf54b6a25ed"
        },
        "date": 1788176251707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2735.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 10404.76,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2590.77,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2264.96,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2617.83,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2089.23,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2839.84,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2432.44,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1244212d59f897dc44e3d3483126a22e5d81dd4",
          "message": "chore(main): release 7.3.3 (#590)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-02T16:36:43-04:00",
          "tree_id": "ac0bf64bac869f49be7be35454dcff5d72d99bb5",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e1244212d59f897dc44e3d3483126a22e5d81dd4"
        },
        "date": 1788382587162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3299.23,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12686.97,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3173.5,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2334.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3149.35,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2385.8,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3508.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2823.57,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48b16dfdc324c8595a63e71ba7b1e01341a39dd0",
          "message": "chore(main): release 7.3.4 (#592)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-03T12:05:37-04:00",
          "tree_id": "a0024253d5638004ee6a3eb5fd020c393c448098",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/48b16dfdc324c8595a63e71ba7b1e01341a39dd0"
        },
        "date": 1788453054994,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3687.82,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13770.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3512.12,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2779.46,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3564.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2896,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3908.79,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3280.46,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a4d07d8e412a5ccd310c5b184b073d7e0a93738",
          "message": "chore(main): release 7.4.0 (#596)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T12:57:05-04:00",
          "tree_id": "6fd26eac4db86ab5776d0329a02be55cc56cf0f8",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/9a4d07d8e412a5ccd310c5b184b073d7e0a93738"
        },
        "date": 1788542158491,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3335.94,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12755.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3177.39,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2366.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3287.43,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2504.68,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3598.47,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3034.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "1432d1d14dfdef57a9189959e5cbd755826db824",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-04T16:58:10Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/1432d1d14dfdef57a9189959e5cbd755826db824"
        },
        "date": 1788775982073,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3375.52,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12882.59,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3270.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2495.83,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3329.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2510.61,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3644.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2945.12,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f8d8633ed04c36f24423dee1af12427e7cab8b1",
          "message": "chore(main): release 7.4.1 (#598)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T09:47:37-04:00",
          "tree_id": "d9db1908bbc3c7c52cc0c151cfe0d22124f758e3",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/5f8d8633ed04c36f24423dee1af12427e7cab8b1"
        },
        "date": 1788876287220,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3356.01,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13166.47,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3237.36,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2410.6,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3280.13,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2483.87,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3709.27,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3040.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3cc06a1ba59074c6ccce442cd32bac1632ec7475",
          "message": "chore(main): release 7.4.2 (#600)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T10:56:45-04:00",
          "tree_id": "79e7d34ab2c37b739ef6878da42469439bd0e806",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3cc06a1ba59074c6ccce442cd32bac1632ec7475"
        },
        "date": 1788880605509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3509.45,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13533.35,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3423.96,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2496.15,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3426.69,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2578.26,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3856.52,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3133.45,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "602412fdfcbd401d0548870ca768e605489cc0d0",
          "message": "chore(main): release 7.4.3 (#603)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-09T15:42:53-04:00",
          "tree_id": "38e5f5c17e887c8ecc8802a907fe67b0f75a04df",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/602412fdfcbd401d0548870ca768e605489cc0d0"
        },
        "date": 1788984259427,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3547.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13603.24,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3445.09,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2655.02,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3361.7,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2607.55,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3891.53,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3331.51,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "8f15fbb5748443baa5d872af1d4a83e74d94c268",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-09T19:43:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8f15fbb5748443baa5d872af1d4a83e74d94c268"
        },
        "date": 1789382289412,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2654.56,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 11423.61,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2593.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1791.08,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2571.34,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1806.66,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2754.8,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2146.59,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "8f15fbb5748443baa5d872af1d4a83e74d94c268",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-09-09T19:43:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8f15fbb5748443baa5d872af1d4a83e74d94c268"
        },
        "date": 1789987388258,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2014.1,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 6732.66,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2072.48,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1736.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1996.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1848.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2133.76,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1905.67,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f023202ee6a43bf707dac47d0b560649ae7eee56",
          "message": "chore(main): release 7.5.0 (#605)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-21T09:06:35-04:00",
          "tree_id": "f173c1491ae88ff9cd4d089335b0279665746486",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f023202ee6a43bf707dac47d0b560649ae7eee56"
        },
        "date": 1789997206625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2512.94,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 9746.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2428.82,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1890.54,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2623.88,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2035.28,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2849.11,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2385.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "249439c67fe626eb158c893764fa2a8bb8a45495",
          "message": "ci(release): poll npm registry before triggering smoke test\n\nnpm publish can return before the registry finishes propagating, causing\nsf plugins install in smoke-test.yml to 404 on the just-published version.\nAdd a wait-for-npm job that polls npm view until the version resolves\n(15s interval, 10min cap) before smoke-test runs.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T13:18:29Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/249439c67fe626eb158c893764fa2a8bb8a45495"
        },
        "date": 1790595870915,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3474.76,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13517.36,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3355.98,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2508.95,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3319.85,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2482.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3703.23,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3030.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3eb83c0acc4cbd918f251a209c37adb1c66b789a",
          "message": "fix(deps): bump the dependencies group across 1 directory with 3 updates (#608)",
          "timestamp": "2026-10-05T00:42:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3eb83c0acc4cbd918f251a209c37adb1c66b789a"
        },
        "date": 1791202557283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2178.23,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 7278.82,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2295.37,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1943.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2389.13,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2110.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2539.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2239.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3eb83c0acc4cbd918f251a209c37adb1c66b789a",
          "message": "fix(deps): bump the dependencies group across 1 directory with 3 updates (#608)",
          "timestamp": "2026-10-05T00:42:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3eb83c0acc4cbd918f251a209c37adb1c66b789a"
        },
        "date": 1791810284155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3942.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13950.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3643.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2747.98,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3789.16,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2957.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 4244.5,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3518.65,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cba238539e4ec7ec4718371a188e8cd3fbf539fe",
          "message": "chore(main): release 7.5.1 (#609)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-13T10:18:45-04:00",
          "tree_id": "99722c1ede7d6f6e088e7dd9831cfaa9b2d8c6ee",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/cba238539e4ec7ec4718371a188e8cd3fbf539fe"
        },
        "date": 1791902467519,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2236.48,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 7489.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2144.08,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1825.38,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2271.7,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2020.44,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2434.99,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2286.83,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "id": "37fa00c637b6fa6231e4303d3319ab3a7a3241bd",
          "message": "docs: add troubleshooting for removing stale metadata references\n\nExplain how to delete decomposed files for deleted or uninstalled\ncomponents (e.g. managed package namespaces) and recompose, so\npermission sets and profiles deploy without stale references.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-14T12:41:06Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/37fa00c637b6fa6231e4303d3319ab3a7a3241bd"
        },
        "date": 1792406773281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3463.32,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13402.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3371.39,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2449.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3376.67,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2530.93,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3781.44,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3058.48,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8143b042d86301b97542d9978ab884c528fa382",
          "message": "chore(main): release 7.6.0 (#612)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-19T09:16:51-04:00",
          "tree_id": "c9760da29cf1414253ecdb231b3d403930ec6391",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b8143b042d86301b97542d9978ab884c528fa382"
        },
        "date": 1792417338998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3660.79,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13712.49,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3576.83,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2827.31,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3717.29,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2956.77,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 4117.01,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3452.49,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "27787c9f56e99964e927ca115b5cb357ff627e87",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-10-19T13:18:09Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/27787c9f56e99964e927ca115b5cb357ff627e87"
        },
        "date": 1793012471898,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2026.43,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 6807.6,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1886.72,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1587.44,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1953.79,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1677.38,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2084.64,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1937.65,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a29e6f54a3eccf8b25662dfa848f7ffb5472927d",
          "message": "chore(main): release 7.7.0 (#614)",
          "timestamp": "2026-10-26T10:11:18-04:00",
          "tree_id": "8aaf5baa6831fc1bafce5e61e514e775630a536e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a29e6f54a3eccf8b25662dfa848f7ffb5472927d"
        },
        "date": 1793025178581,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3634.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13684.45,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3592.34,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2866.81,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3546.22,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2835.78,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3986.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3273.77,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15e6a1a94e35b0a71e74d25811df0b452a3e1906",
          "message": "chore(main): release 7.8.0 (#617)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-31T13:58:00-04:00",
          "tree_id": "63a674d0aa5fe72422127e38a4eb6974a562458b",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/15e6a1a94e35b0a71e74d25811df0b452a3e1906"
        },
        "date": 1793470778758,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1947.29,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 6849.94,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1884.45,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1524.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1886.78,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1536.66,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2050.72,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2091.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e99955923cd5f1836f16336816119806e0c1bc9",
          "message": "docs: remove v66 refs",
          "timestamp": "2026-10-31T20:51:05Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/8e99955923cd5f1836f16336816119806e0c1bc9"
        },
        "date": 1793626060488,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3519.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13254.72,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3702.29,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2687.21,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3699.24,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2812.89,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3858.85,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3713.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26e9f5661de672a15ccc17e67e290f159e1e435f",
          "message": "chore(main): release 7.9.0 (#621)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T13:15:19-05:00",
          "tree_id": "69ee026a459d1ff727d99da047355d0338a8650f",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/26e9f5661de672a15ccc17e67e290f159e1e435f"
        },
        "date": 1793644611035,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2978.39,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 12019.71,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2948.11,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2147.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2934.74,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2145.25,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3115.63,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2926.47,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc672e911fbe3da815273baec68ef87223f7fff6",
          "message": "chore(main): release 7.10.0 (#624)",
          "timestamp": "2026-11-03T14:41:16-05:00",
          "tree_id": "6321c95b1693ebe2ca92fd3ab4cee94a4cf62019",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dc672e911fbe3da815273baec68ef87223f7fff6"
        },
        "date": 1793736171444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 3529.76,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 13615.48,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 3304.58,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2425.31,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 3289.5,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2527.49,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 3642.48,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3876.59,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "819abc7a90cf7dcb611ad0f7bd50425d3563a995",
          "message": "chore(main): release 7.11.0 (#634)",
          "timestamp": "2026-11-05T19:36:36-05:00",
          "tree_id": "4fdc7e5267da5dcc72925e30d494854e488dc61b",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/819abc7a90cf7dcb611ad0f7bd50425d3563a995"
        },
        "date": 1793926418538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2700.85,
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 9924,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2674.18,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2060.77,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2701.42,
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2145.39,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2877.9,
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3086.67,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c00cef771c8147cc73166ddca969c450743d5f3",
          "message": "chore(main): release 7.11.1 (#638)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T12:24:51-05:00",
          "tree_id": "27f64d1a64a9a5f151330bdf83ff02789bc476fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3c00cef771c8147cc73166ddca969c450743d5f3"
        },
        "date": 1793987047538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2081.51,
            "range": "2039.46-2176.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 2078.85,
            "range": "2036.51-2173.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 2.67,
            "range": "2.65-2.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 5812.22,
            "range": "5702.48-6266.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 5737.37,
            "range": "5634.93-6197.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 70.8,
            "range": "67.55-75.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1996.43,
            "range": "1947.1-2172.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1993.26,
            "range": "1944.36-2169.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 2.74,
            "range": "2.66-3.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1387.14,
            "range": "1343.84-1521.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1319.04,
            "range": "1260.99-1363.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 77.44,
            "range": "68.1-157.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1985.61,
            "range": "1930.76-2572.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1980.67,
            "range": "1927.57-2568.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.64,
            "range": "2.62-4.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1402.61,
            "range": "1306.69-1498.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1327.35,
            "range": "1235.08-1428.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 71.61,
            "range": "69.45-75.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2182.36,
            "range": "2166.98-2303.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 2179.58,
            "range": "2163.33-2300.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 2.96,
            "range": "2.78-5.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1988.56,
            "range": "1865.28-2069.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1909.43,
            "range": "1787.32-1991.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 77.95,
            "range": "74.5-80.19ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e9cb62c932e9da1ec9d01be35c5cf7b93185e3c",
          "message": "chore(main): release 7.11.2 (#640)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T16:14:34-05:00",
          "tree_id": "16039113b2a724fa8219102bfe3eb51eea7c11be",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/9e9cb62c932e9da1ec9d01be35c5cf7b93185e3c"
        },
        "date": 1794000674462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2630.1,
            "range": "2614.19-2661.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 2625.13,
            "range": "2609.14-2657.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.97,
            "range": "4.18-5.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1680.45,
            "range": "1672.67-1709.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1579.85,
            "range": "1577.45-1602.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 101,
            "range": "95.22-107.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2546.81,
            "range": "2459.07-2588.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 2542.69,
            "range": "2454.02-2583.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 5.04,
            "range": "4.12-5.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1520.77,
            "range": "1458.12-1583.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1425.22,
            "range": "1364.39-1487.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 95.95,
            "range": "88.72-96.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2485.73,
            "range": "2463.88-2577.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 2480.51,
            "range": "2459.51-2572.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 5.22,
            "range": "4.36-6.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1533.51,
            "range": "1484.53-1591.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1443.25,
            "range": "1385.88-1487.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 98.66,
            "range": "90.26-105.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2718.36,
            "range": "2657.7-2874.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 2713.21,
            "range": "2653.63-2869.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.33,
            "range": "4.07-7.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2378.78,
            "range": "2364.33-2396.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2279.78,
            "range": "2268.18-2288.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 102.68,
            "range": "96.14-111.23ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5c4e943e7e5d3a4cab16041a9758dee6cadabd4",
          "message": "chore(main): release 7.11.3 (#643)",
          "timestamp": "2026-11-06T16:54:52-05:00",
          "tree_id": "24e18592914fd3182e8098ab792a838d97b806fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a5c4e943e7e5d3a4cab16041a9758dee6cadabd4"
        },
        "date": 1794002972147,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1607.78,
            "range": "1513.29-1831.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1604.33,
            "range": "1508.5-1828.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.17,
            "range": "2.89-4.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1622.98,
            "range": "1581.75-2700.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1547.8,
            "range": "1500-2490.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 81.75,
            "range": "75.18-210.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1552.72,
            "range": "1470.16-1604.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1549.61,
            "range": "1467.26-1601.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.08,
            "range": "2.9-3.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1540.23,
            "range": "1454.53-1661.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1466.8,
            "range": "1379.12-1580.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 80.97,
            "range": "73.43-81.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1449.9,
            "range": "1400.33-1494.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1447.05,
            "range": "1397.57-1490.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 2.82,
            "range": "2.76-3.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1402.92,
            "range": "1324.51-1500.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1326.32,
            "range": "1247.69-1423.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 77.27,
            "range": "71.87-123.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1538.84,
            "range": "1455.01-1633.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1533.9,
            "range": "1451.6-1630.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.41,
            "range": "2.62-4.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1870.31,
            "range": "1750.58-1930.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1797.03,
            "range": "1675.01-1854.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 75.63,
            "range": "73.28-81.45ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d08eaf5f2aca57a0bfb05e0bf645c9face2dd7f3",
          "message": "chore(main): release 7.11.4 (#645)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T15:46:00-05:00",
          "tree_id": "c0fc119c9304e74243a36719665cee32a6aee2d7",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d08eaf5f2aca57a0bfb05e0bf645c9face2dd7f3"
        },
        "date": 1794085325751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 2520.22,
            "range": "2402.87-2642.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 2514.8,
            "range": "2394.68-2637.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 5.42,
            "range": "4.64-8.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2427.95,
            "range": "2284.29-2558.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 2287.32,
            "range": "2157.58-2411.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 131.8,
            "range": "125.59-146.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 2330.84,
            "range": "2281.23-2414.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 2324.27,
            "range": "2275.55-2409.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 5.68,
            "range": "5.18-6.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 2073.13,
            "range": "2038.5-2113.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1957.74,
            "range": "1914.17-1989.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 124.43,
            "range": "114.56-128.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 2160.17,
            "range": "2136.02-2258.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 2152.24,
            "range": "2131.26-2252.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 5.43,
            "range": "4.75-7.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 2055.9,
            "range": "1991.29-2073.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1934.53,
            "range": "1873.17-1954.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 118.81,
            "range": "116.73-127.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 2351.14,
            "range": "2292.93-2464.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 2345.99,
            "range": "2287.06-2457.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.87,
            "range": "5.1-7.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3240.43,
            "range": "3182.28-3484.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 3119.1,
            "range": "3060.67-3358.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 121.34,
            "range": "116.42-125.28ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "227b33d905d5723c9f9f49968da711f4984ae7da",
          "message": "chore(main): release 7.11.5 (#647)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T16:14:09-05:00",
          "tree_id": "026193b40ada8e1e4e22d9633706ceb392af69e7",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/227b33d905d5723c9f9f49968da711f4984ae7da"
        },
        "date": 1794087033968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1813.67,
            "range": "1789.47-1956.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1809.85,
            "range": "1785.89-1952.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.82,
            "range": "3.58-3.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1787.7,
            "range": "1627.69-1871.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1699.14,
            "range": "1542.75-1785.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 87.45,
            "range": "84.94-91.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1728.31,
            "range": "1648.36-1785.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1724.94,
            "range": "1644.92-1782.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.77,
            "range": "3.36-5.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1677.14,
            "range": "1605.8-1763.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1590.1,
            "range": "1517.55-1675.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 88.24,
            "range": "87.04-89.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1740.94,
            "range": "1729.38-1773.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1737.28,
            "range": "1724.93-1769.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.99,
            "range": "3.46-4.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1675.34,
            "range": "1663.31-1720.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1582.57,
            "range": "1573.8-1633.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 90.77,
            "range": "86.54-92.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1826.76,
            "range": "1776.5-1857.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1823.19,
            "range": "1772.58-1853.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.61,
            "range": "3.46-3.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2432.54,
            "range": "2378.62-2512.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2342.17,
            "range": "2292.57-2419.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 86.2,
            "range": "84.67-92.73ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75b30c7cbd783394a72bb6970bdfd678179620ad",
          "message": "chore(main): release 7.11.6 (#649)",
          "timestamp": "2026-11-07T17:07:53-05:00",
          "tree_id": "a4a51a792d76a00b3b1080a1c82931a1191af6e3",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/75b30c7cbd783394a72bb6970bdfd678179620ad"
        },
        "date": 1794090139744,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1130.13,
            "range": "1034.51-1286.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1126.12,
            "range": "1031.27-1282.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.36,
            "range": "3.24-4.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1747.97,
            "range": "1648.06-2153.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1659.43,
            "range": "1559.16-2049.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 88.9,
            "range": "87.36-104.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 983.09,
            "range": "928.99-1216.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 979.23,
            "range": "925.55-1212.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.87,
            "range": "3.29-4.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1605.06,
            "range": "1470.68-1776.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1514.95,
            "range": "1385.04-1688.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 90.11,
            "range": "85.64-92.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 987.34,
            "range": "948.64-1066.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 982.05,
            "range": "944.72-1063.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.91,
            "range": "3.4-5.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1576.88,
            "range": "1528.39-1623.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1486.54,
            "range": "1442.46-1528.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 87.57,
            "range": "83.34-117.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1078.93,
            "range": "1018.13-1456.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1075.07,
            "range": "1014.12-1453.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.86,
            "range": "3.29-4.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2302.52,
            "range": "2250.14-2452.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2218.89,
            "range": "2163.17-2363.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 88.66,
            "range": "83.63-89ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae7a67eceb909494eebfdafe84add98cacbda510",
          "message": "chore(main): release 7.11.7 (#651)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T21:18:41-05:00",
          "tree_id": "b5ccd1be38522c8b0bc6631fc1e720458b521ddc",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ae7a67eceb909494eebfdafe84add98cacbda510"
        },
        "date": 1794105160818,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 835.62,
            "range": "807.41-1154.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 832.11,
            "range": "803.99-1149.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.07,
            "range": "3.43-4.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1480.55,
            "range": "1423.17-1704.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1400.35,
            "range": "1343.5-1530.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 79.67,
            "range": "75.16-174.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 762.36,
            "range": "694.54-802.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 759.6,
            "range": "691.13-797.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 2.84,
            "range": "2.75-4.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1359.35,
            "range": "1314.49-1386.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1268.74,
            "range": "1243.12-1312.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 74.63,
            "range": "71.36-112.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 802.39,
            "range": "721.39-838.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 799.08,
            "range": "718.68-835.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.31,
            "range": "2.71-3.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1415.92,
            "range": "1313.49-1564.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1340.68,
            "range": "1237.81-1497.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 75.67,
            "range": "66.96-84.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 860.72,
            "range": "844.22-915.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 857.53,
            "range": "841.41-912.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.16,
            "range": "2.74-3.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1970.17,
            "range": "1887.59-2008.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1886.05,
            "range": "1802.63-1927.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 81.64,
            "range": "75.01-84.96ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a32f40e5591ee7855b76fb817f86232b10465ff",
          "message": "chore(main): release 7.11.8 (#655)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-08T10:26:33-05:00",
          "tree_id": "e07a7f04aeb37855bbc16ea291befce16d1aa0b5",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7a32f40e5591ee7855b76fb817f86232b10465ff"
        },
        "date": 1794152598576,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1123.89,
            "range": "1116.61-1132.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1119.72,
            "range": "1110.95-1127.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.76,
            "range": "4.17-5.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2009.5,
            "range": "1967.02-2056.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1893.14,
            "range": "1842.9-1934.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 121.65,
            "range": "116.36-124.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1048.4,
            "range": "1038.35-1072.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1042.91,
            "range": "1032.81-1067.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.86,
            "range": "4.75-6.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1782.34,
            "range": "1710.87-1833.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1660.44,
            "range": "1597.38-1707.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 121.9,
            "range": "113.49-131.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1049.45,
            "range": "1039.92-1071.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1044.79,
            "range": "1033.02-1067.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.84,
            "range": "4.34-6.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1843.71,
            "range": "1795.09-1884.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1723.33,
            "range": "1668.64-1773.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 120.38,
            "range": "110.5-126.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1216.4,
            "range": "1213.03-1245.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1211.49,
            "range": "1207.93-1240.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 4.91,
            "range": "4.69-5.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3068.33,
            "range": "3042.53-3070.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2947.35,
            "range": "2934.8-2954.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 116.67,
            "range": "106.64-123.19ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d647f44c7309e3a35f545fc488c30c3b450f43e2",
          "message": "chore(release): publish a manyfiles-overrides perf baseline after each release (#657)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T15:37:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d647f44c7309e3a35f545fc488c30c3b450f43e2"
        },
        "date": 1794231945349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1167.5,
            "range": "1150.4-1171.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1161.85,
            "range": "1145.35-1166.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 5.16,
            "range": "4.82-5.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2142.49,
            "range": "2075.06-2193.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 2026.62,
            "range": "1958.13-2080.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 115.87,
            "range": "112.07-119.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1068.81,
            "range": "1058.15-1090.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1063.27,
            "range": "1053.35-1085.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.97,
            "range": "4.7-5.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1830.85,
            "range": "1793.34-1873.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1716.2,
            "range": "1676.85-1759.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 115.91,
            "range": "114.29-120.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1067.63,
            "range": "1048.89-1099.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1062.98,
            "range": "1041.54-1093.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.24,
            "range": "4.14-7.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1906.24,
            "range": "1863.86-1976.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1790.58,
            "range": "1737.9-1862.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 115.65,
            "range": "112.11-135.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1239.52,
            "range": "1228.85-1256.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1235.07,
            "range": "1223.32-1250.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.53,
            "range": "4.45-6.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3119.86,
            "range": "3017.27-3357.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 3002.36,
            "range": "2901.46-3239.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 117.5,
            "range": "115.81-122.08ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b7f97a27a5a0722c88957eb7cd9163aae826636",
          "message": "chore(main): release 7.12.0 (#659)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T10:09:59-05:00",
          "tree_id": "10b633324d50ffb636bec423577a2917fb1d0c5e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7b7f97a27a5a0722c88957eb7cd9163aae826636"
        },
        "date": 1794237958428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 992.01,
            "range": "961.29-1002.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 988.63,
            "range": "957.37-998.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.61,
            "range": "3.38-3.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1686.68,
            "range": "1654.26-1708.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1589.03,
            "range": "1572.84-1616.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 89.1,
            "range": "78.48-97.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 904.39,
            "range": "870.76-933.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 900.82,
            "range": "867.07-929.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.69,
            "range": "3.57-4.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1538.77,
            "range": "1513.35-1615.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1445.96,
            "range": "1423.6-1516.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 92.13,
            "range": "83.73-99.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 892.1,
            "range": "859.62-934.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 888.18,
            "range": "856.16-930.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.93,
            "range": "3.46-4.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1569.69,
            "range": "1526.69-1608.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1485.26,
            "range": "1433.56-1505.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 93.13,
            "range": "78.5-102.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1026.28,
            "range": "998.97-1091.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1021.88,
            "range": "995.33-1087.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.64,
            "range": "3.48-4.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2323.93,
            "range": "2294.91-2338.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2223.2,
            "range": "2213.9-2245.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 87.09,
            "range": "81.01-100.73ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f98ed3dc03b72519ddab01150d2fd5aef4e827be",
          "message": "chore(main): release 7.12.1 (#661)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T16:00:22-05:00",
          "tree_id": "2345a08abfc18eb6873fd1686d5b216ed0c858ce",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f98ed3dc03b72519ddab01150d2fd5aef4e827be"
        },
        "date": 1794267596161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 957.39,
            "range": "924.38-989.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 953.67,
            "range": "919.77-984.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.03,
            "range": "3.72-4.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1855.76,
            "range": "1807.92-1877.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1686.23,
            "range": "1637.78-1787.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 165.78,
            "range": "90.43-198.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1078.06,
            "range": "971-1302.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 976.28,
            "range": "942.91-1208.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.92,
            "range": "3.8-359.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1899.11,
            "range": "1680.32-2020.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1808.35,
            "range": "1573.83-1934.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 93.5,
            "range": "85.45-106.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 887.05,
            "range": "886.57-1018.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 882.71,
            "range": "882.55-1011.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.34,
            "range": "3.87-6.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1740.92,
            "range": "1675.29-1820.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1618.62,
            "range": "1547.61-1683.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 91.25,
            "range": "87.39-193.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1084.83,
            "range": "978.97-1116.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1079.58,
            "range": "974.89-1112.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 4.31,
            "range": "3.68-5.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2565.21,
            "range": "2303.38-2668.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2337.25,
            "range": "2138.38-2571.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 99.23,
            "range": "86.14-251.1ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b1372800dc256ccc0be5d109c2c1933b5a7af1c",
          "message": "chore(main): release 7.12.2 (#663)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T16:12:37-05:00",
          "tree_id": "48535b960e6dd3118b5d7312a5d28aafbab57da8",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/2b1372800dc256ccc0be5d109c2c1933b5a7af1c"
        },
        "date": 1794346129655,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 958.95,
            "range": "938.94-1763.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 955.5,
            "range": "935.44-1759.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.56,
            "range": "3.45-4.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1713.76,
            "range": "1544.65-1999.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1533.78,
            "range": "1460.57-1912.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 86.88,
            "range": "84.07-191.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 840,
            "range": "828.42-885.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 836.58,
            "range": "824.85-882.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.87,
            "range": "3.42-5.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1424.55,
            "range": "1379.08-1528.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1308.5,
            "range": "1292.35-1442.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 87.57,
            "range": "86.02-168.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 890.75,
            "range": "840.03-1157ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 887.37,
            "range": "836.62-1151.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.41,
            "range": "3.31-5.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1488.13,
            "range": "1451.53-1574.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1391.11,
            "range": "1288.61-1481.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 94.31,
            "range": "87.21-169.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 952.8,
            "range": "951.09-1215.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 949.16,
            "range": "946.16-1211.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.52,
            "range": "3.37-5.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2294.11,
            "range": "2220.09-2386.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2167.53,
            "range": "2127.68-2288.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 92.41,
            "range": "87.04-172.18ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20394bf263ef8e276b5683eebb7b4cced67aedbd",
          "message": "chore(main): release 7.13.0 (#665)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T11:14:45-05:00",
          "tree_id": "445107a7b6ddac7ad1e70eaad754acc96db302db",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/20394bf263ef8e276b5683eebb7b4cced67aedbd"
        },
        "date": 1794414761796,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 975.68,
            "range": "910.25-1058.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 972.2,
            "range": "906.6-1054.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.73,
            "range": "3.48-4.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1650.68,
            "range": "1533.85-1735.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1557.97,
            "range": "1456.78-1646.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 89.2,
            "range": "77.07-173.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 893.12,
            "range": "844.01-954.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 884.61,
            "range": "839.9-938.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 8.98,
            "range": "4.1-47.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1432.35,
            "range": "1413.13-1666.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1339.11,
            "range": "1322.87-1423.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 90.74,
            "range": "83.85-287.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 901.58,
            "range": "873.78-948.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 897.56,
            "range": "870.39-944.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.69,
            "range": "3.37-4.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1559.86,
            "range": "1523.5-1710.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1484.5,
            "range": "1440.3-1621.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 86.29,
            "range": "75.36-90.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1021.45,
            "range": "1016.23-1292.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1016.87,
            "range": "1012.77-1288.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.54,
            "range": "3.46-5.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2248.76,
            "range": "2202.05-2541.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2156.71,
            "range": "2111.45-2455.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 90.59,
            "range": "86.51-99.91ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32",
          "message": "chore(main): release 7.14.1 (#670)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:08:23-05:00",
          "tree_id": "958028554361b5b378996edff7f4e48138731b3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32"
        },
        "date": 1794417788973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1104.13,
            "range": "1083.25-1334.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1098.35,
            "range": "1077.37-1329.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 5.78,
            "range": "4.77-6.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1945.4,
            "range": "1929.4-2027.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1833.4,
            "range": "1792.71-1902.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 119.89,
            "range": "105.56-154.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1032.4,
            "range": "1025.16-1036.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1027.62,
            "range": "1020.22-1031.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.78,
            "range": "4.37-7.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1746.44,
            "range": "1702.67-1824.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1627.13,
            "range": "1574.8-1714.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 119.31,
            "range": "109.76-127.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1031.92,
            "range": "1026.68-1042.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1027.17,
            "range": "1019.23-1038.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 5.16,
            "range": "4.75-7.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1807.01,
            "range": "1757.83-1864.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1691.35,
            "range": "1638.92-1748.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 115.92,
            "range": "114.23-129.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1203.6,
            "range": "1194.94-1214.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1198.21,
            "range": "1189.81-1209.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.39,
            "range": "4.27-5.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2938.79,
            "range": "2893.55-2996.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2809.35,
            "range": "2781.34-2885.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 118.94,
            "range": "110.46-131.33ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4770ad3d440141be0c0b43709e24573ed747106",
          "message": "chore(main): release 7.14.2 (#672)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:22:50-05:00",
          "tree_id": "4a75c2ebb4eb442aae6f43a79c111600a26f21fc",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f4770ad3d440141be0c0b43709e24573ed747106"
        },
        "date": 1794418808597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1136.27,
            "range": "1134.13-1287.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1131.66,
            "range": "1129.25-1280ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.9,
            "range": "4.61-7.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2051.45,
            "range": "1971.26-2115.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1926.18,
            "range": "1866.88-2000.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 115.49,
            "range": "104.38-125.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1066.75,
            "range": "1051.66-1078.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1060.99,
            "range": "1046.14-1072.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 5.53,
            "range": "4.48-5.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1791.54,
            "range": "1789.04-1812.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1677.01,
            "range": "1668.29-1685.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 118.77,
            "range": "112.03-127.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1062.77,
            "range": "1060.53-1731.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1057.75,
            "range": "1055.26-1726.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.99,
            "range": "4.82-5.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1854.9,
            "range": "1794.88-1963.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1722.95,
            "range": "1674.22-1786.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 122.58,
            "range": "113.93-231.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1243.88,
            "range": "1224.82-1351.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1238.44,
            "range": "1219.6-1346.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.1,
            "range": "4.76-5.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3030.16,
            "range": "2978.5-3133.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2905.16,
            "range": "2858.41-2974.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 124.07,
            "range": "120.08-159.33ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e76d57b1ecc3e2998c31c4999f6ca4059f3025f6",
          "message": "chore(main): release 7.15.0 (#674)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-12T10:02:52-05:00",
          "tree_id": "b7ef8d8be857a9b2d99938c3a5be4c1301825024",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e76d57b1ecc3e2998c31c4999f6ca4059f3025f6"
        },
        "date": 1794496772701,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1076.21,
            "range": "1064.78-1104.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1071.72,
            "range": "1059.74-1098.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 5.04,
            "range": "4.49-6.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1966.97,
            "range": "1859.43-2035.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1853.42,
            "range": "1742.42-1930.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 110.8,
            "range": "105.5-117.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1020.6,
            "range": "1010.58-1031.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1015.51,
            "range": "1005.59-1027.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.63,
            "range": "4.39-5.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1814.4,
            "range": "1710.34-1834.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1706,
            "range": "1599.23-1731.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 110.73,
            "range": "103.26-120.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1023.17,
            "range": "1006.3-1036.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1018.54,
            "range": "1001.64-1031.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.86,
            "range": "4.58-7.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1824.03,
            "range": "1760.46-1831.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1701.97,
            "range": "1648.12-1723.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 112.34,
            "range": "103.96-129.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1173.7,
            "range": "1157.25-1200.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1169.1,
            "range": "1151.49-1194.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.25,
            "range": "4.6-5.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2769.52,
            "range": "2711.96-2807.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2657.96,
            "range": "2610.79-2707.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 102.7,
            "range": "100.4-112.61ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef72174c1498d9fc3e58ce3c420c37375be2feb6",
          "message": "chore(main): release 7.16.0 (#682)",
          "timestamp": "2026-11-12T19:28:15-05:00",
          "tree_id": "2fdbf9d4037994ce09887f0a4573e70b705ea129",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ef72174c1498d9fc3e58ce3c420c37375be2feb6"
        },
        "date": 1794530602545,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 808.52,
            "range": "768.17-885.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 804.29,
            "range": "764.23-881.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 3.95,
            "range": "3.45-4.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1427.58,
            "range": "1368.31-1505.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1340.65,
            "range": "1221.49-1437.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 72.72,
            "range": "67.92-146.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 841.95,
            "range": "785.11-846.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 837.7,
            "range": "780.71-842.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.25,
            "range": "3.62-4.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1318,
            "range": "1289.42-1488.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1243.62,
            "range": "1207.38-1409.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 77.85,
            "range": "74.38-83.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 860.68,
            "range": "828.11-923.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 856.04,
            "range": "822.74-918.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.64,
            "range": "4.09-5.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1446.63,
            "range": "1337.15-1514.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1364.8,
            "range": "1249.96-1431.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 81.84,
            "range": "69.01-87.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 915.23,
            "range": "891.46-1013.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 910.77,
            "range": "887.24-1008.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 4.46,
            "range": "3.63-6.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1956.03,
            "range": "1818.05-1993.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1873.53,
            "range": "1731.08-1919.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 77.7,
            "range": "71.06-86.98ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0b18e193c58a62825780bd6fa193a581170e113",
          "message": "chore(main): release 7.16.1 (#686)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T08:40:16-05:00",
          "tree_id": "d6e5b1e3b81d6f6098ef6e8fc91cb99769ea6f2e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f0b18e193c58a62825780bd6fa193a581170e113"
        },
        "date": 1794578233534,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 780.99,
            "range": "721.38-794.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 777.42,
            "range": "717.34-790.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.04,
            "range": "3.21-4.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1332.1,
            "range": "1239.55-1395.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1256.18,
            "range": "1174.12-1260.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 75.92,
            "range": "65.43-139.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 712.12,
            "range": "680.09-803.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 708.57,
            "range": "676.29-800.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 3.8,
            "range": "3.21-3.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1290.46,
            "range": "1202.38-1306.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1147.73,
            "range": "1106.51-1220.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 133.78,
            "range": "68.99-152.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 692.06,
            "range": "672.89-702.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 688.32,
            "range": "669.4-699.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 3.74,
            "range": "3.22-3.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1288.96,
            "range": "1250.6-1314.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1161.52,
            "range": "1111.95-1241.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 132.49,
            "range": "73.65-145.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 763.45,
            "range": "741.21-775.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 759.71,
            "range": "737.8-771.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 3.74,
            "range": "3.42-4.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1680.1,
            "range": "1677.37-1751.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1552.75,
            "range": "1541.97-1640.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 128.49,
            "range": "67.73-135.4ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "90bfe66d387e43e7af881db7319cc5dae905c255",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-11-13T13:41:12Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/90bfe66d387e43e7af881db7319cc5dae905c255"
        },
        "date": 1794835796668,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1161.93,
            "range": "1142.15-1197.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1154.17,
            "range": "1135.67-1191.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.28,
            "range": "5.92-8.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2040.27,
            "range": "2019.59-2365.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1913.53,
            "range": "1897.01-2241.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 123.64,
            "range": "119.03-126.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1076.56,
            "range": "1056.66-1093.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1068.41,
            "range": "1049.89-1086.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 6.56,
            "range": "5.49-8.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1826.79,
            "range": "1818.95-1876.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1703.78,
            "range": "1691.77-1752.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 119.64,
            "range": "109.46-135.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1084.94,
            "range": "1074.72-1106.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1077.46,
            "range": "1067.95-1100.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.77,
            "range": "6.36-7.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1977.44,
            "range": "1892.12-2008.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1842.32,
            "range": "1776.35-1871.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 119.96,
            "range": "115.77-138.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1256.43,
            "range": "1234.24-1275.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1249.94,
            "range": "1228.71-1268.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 6.44,
            "range": "5.53-6.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3074.73,
            "range": "3040.2-3117.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2955.46,
            "range": "2899.7-2997.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 130.04,
            "range": "117.97-148.02ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ba35df3d2daa3c861ba11d32588aa417d18407b",
          "message": "chore(main): release 7.16.2 (#689)",
          "timestamp": "2026-11-16T21:18:22-05:00",
          "tree_id": "486572c32ae179d3c6ec8fc77ceb4999c917fe06",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4ba35df3d2daa3c861ba11d32588aa417d18407b"
        },
        "date": 1794882711809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 610.46,
            "range": "597.73-755.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 606.45,
            "range": "592.9-750.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 4.56,
            "range": "4.02-4.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1157.62,
            "range": "1137.22-1448.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1091.83,
            "range": "1058.7-1368.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 69.53,
            "range": "64.8-82.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 570.71,
            "range": "567.37-576.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 565.02,
            "range": "561.58-572.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 4.92,
            "range": "3.93-5.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1034.61,
            "range": "1016.63-1070.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 966.35,
            "range": "947.97-1008.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 66.92,
            "range": "62.41-71.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 566.46,
            "range": "546.75-574.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 562,
            "range": "541.84-569.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 4.73,
            "range": "4.23-5.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1062.24,
            "range": "1043.88-1129.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 988.97,
            "range": "967.83-1062ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 67.9,
            "range": "61.75-76.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 690.46,
            "range": "672.8-692.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 685.62,
            "range": "668.81-688.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 4.53,
            "range": "3.99-5.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1509.73,
            "range": "1486.57-1526.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1444.82,
            "range": "1425.1-1459.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 66.52,
            "range": "61.28-73.45ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T00:18:43-05:00",
          "tree_id": "c59e93da5fd738b0b07d62239ddb28ec2283b7d6",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1794979853982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 618.53,
            "range": "609.13-642.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 611.87,
            "range": "603.51-635.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 6.66,
            "range": "5.62-7.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1145.92,
            "range": "1090.6-1396.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1129.54,
            "range": "1074.49-1375.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 16.62,
            "range": "16.12-21.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 565.94,
            "range": "559.89-578.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 555.85,
            "range": "553.02-570.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 8.06,
            "range": "6.29-10.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1014.45,
            "range": "1003.1-1036ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 997.66,
            "range": "986.07-1020.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 16.23,
            "range": "15.52-25.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 569.81,
            "range": "557.57-572.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 562.89,
            "range": "551.95-566.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.51,
            "range": "5.62-7.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1028.72,
            "range": "1015.64-1047.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1010.45,
            "range": "998.75-1032.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 18.26,
            "range": "15.83-19.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 700.07,
            "range": "678.14-709.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 693.32,
            "range": "671.18-702.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 6.75,
            "range": "5.96-7.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1473.28,
            "range": "1462.46-1504.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1454.94,
            "range": "1444.92-1485.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 18.35,
            "range": "16.51-21.03ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T05:18:43Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1795449015918,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1213.82,
            "range": "1177.27-1240.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1203.49,
            "range": "1167.3-1227.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 10.28,
            "range": "9.53-12.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2094.64,
            "range": "2076.87-2132.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 2057.58,
            "range": "2044.22-2103.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 32.88,
            "range": "28.82-37.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1165.07,
            "range": "1148.37-1189.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1155.01,
            "range": "1137.41-1177.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 10.39,
            "range": "9.57-12.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1879.16,
            "range": "1777.11-2125.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1842.5,
            "range": "1741.53-2085.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 35.59,
            "range": "30.9-40.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1166.68,
            "range": "1148.86-1185.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1157.92,
            "range": "1138.44-1176.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 10.42,
            "range": "8.76-13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1950.03,
            "range": "1923.64-1996.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1916.03,
            "range": "1885.73-1962.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 34.9,
            "range": "33.67-37.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1338.73,
            "range": "1308.11-1646.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1327.94,
            "range": "1297.25-1632.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 10.8,
            "range": "9.45-14.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3071.02,
            "range": "3022.26-3138.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 3040.89,
            "range": "2986.72-3102.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 36.2,
            "range": "30.13-36.76ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T12:05:08-05:00",
          "tree_id": "17961b5d4f35a63bfbf5d3c1a295f954b3f8b1fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1795714151798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1002.35,
            "range": "985.52-1009.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 993.59,
            "range": "977.86-1000.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.66,
            "range": "6.88-8.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1645.97,
            "range": "1616.64-1663.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1621.99,
            "range": "1595.61-1641.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 21.9,
            "range": "21.04-26.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 886.29,
            "range": "877.03-1028.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 878.57,
            "range": "869.89-1021.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 7.14,
            "range": "6.71-7.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1442.18,
            "range": "1389.52-1647.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1420.35,
            "range": "1368.63-1625.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 21.68,
            "range": "20.89-21.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 954.99,
            "range": "931.57-973.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 948.26,
            "range": "924.8-966.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.76,
            "range": "6.38-7.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1495.81,
            "range": "1427.96-1524.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1473.95,
            "range": "1406.31-1503.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 21.65,
            "range": "20.55-21.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1061.81,
            "range": "1052.31-1074.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1054.75,
            "range": "1044.45-1066.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 7.06,
            "range": "6.63-7.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2197.06,
            "range": "2162.13-2259.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2175.32,
            "range": "2140.09-2238.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 20.98,
            "range": "20.49-22.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T17:05:08Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1796057124765,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 702.46,
            "range": "613.14-886.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 693.58,
            "range": "606.35-878.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.15,
            "range": "6.78-8.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1238.42,
            "range": "1128.09-1324.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1219.35,
            "range": "1110.04-1304.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 19.06,
            "range": "15.72-21.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 560.38,
            "range": "555.85-587.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 553.03,
            "range": "548.27-581.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 7.36,
            "range": "6.25-7.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 976.14,
            "range": "960.06-1010.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 959.42,
            "range": "941.58-991.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 18.06,
            "range": "15.82-18.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 569.77,
            "range": "565.66-575.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 564.17,
            "range": "558.21-568.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.18,
            "range": "5.59-8.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1028.62,
            "range": "986.58-1057.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1012.02,
            "range": "971.4-1029.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 17.61,
            "range": "15.18-28.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 691.78,
            "range": "679.27-723.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 686.06,
            "range": "672.77-716.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 6.74,
            "range": "5.72-8.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1459.84,
            "range": "1447.63-1488.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1443.8,
            "range": "1430.68-1471.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 16.94,
            "range": "16.04-17.75ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce7ff39680108d4e11c9c5885c571d286e640dcf",
          "message": "chore(main): release 7.19.0 (#721)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T16:43:34-05:00",
          "tree_id": "f97aa083ed511a26e63bf257ddee00bebc8dc19d",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ce7ff39680108d4e11c9c5885c571d286e640dcf"
        },
        "date": 1796162685234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 990.08,
            "range": "981.98-999.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 982.72,
            "range": "974.67-993.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.36,
            "range": "6.86-7.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1579.69,
            "range": "1537.8-1630.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1558.88,
            "range": "1514.15-1609.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 21.73,
            "range": "20.78-24.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 932.51,
            "range": "930.02-970.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 926.04,
            "range": "922.07-963.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 7.36,
            "range": "6.46-9.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1431.89,
            "range": "1414.11-1457.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1410.62,
            "range": "1393.62-1435.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 21.74,
            "range": "20.5-22.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 943.69,
            "range": "920.81-988.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 936.74,
            "range": "914.39-980.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 7.52,
            "range": "6.42-7.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1522.19,
            "range": "1502.38-1717.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1500.96,
            "range": "1480.07-1694.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 21.64,
            "range": "20.64-22.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1065.25,
            "range": "1047.8-1071.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1057.85,
            "range": "1040.42-1064.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 7.4,
            "range": "7.37-7.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2186.22,
            "range": "2166.68-2201.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2164.07,
            "range": "2146.04-2180.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 22.15,
            "range": "20.6-22.84ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "915778d85b3a7f894cf53bdf74ea57b6b37a4493",
          "message": "chore(main): release 8.0.0 (#729)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-05T10:54:40-05:00",
          "tree_id": "5f1f395c342d9eb53d3fdc2ed6c5e4b93a4e2c92",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/915778d85b3a7f894cf53bdf74ea57b6b37a4493"
        },
        "date": 1796487252262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 884.46,
            "range": "841.44-1009.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 878.46,
            "range": "834.59-1004.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 5.75,
            "range": "5.73-6.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1385.91,
            "range": "1341.88-1727.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1368.89,
            "range": "1324.34-1710.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 17.3,
            "range": "16.84-18.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 799,
            "range": "746.26-828.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 793.05,
            "range": "739.14-822.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 6.42,
            "range": "5.67-7.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1328.66,
            "range": "1219.53-1346.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1310.01,
            "range": "1203.11-1328.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 18.16,
            "range": "16.42-26.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 810.02,
            "range": "793.63-843.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 803.92,
            "range": "787.22-836.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.46,
            "range": "6.1-6.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1312.18,
            "range": "1222.13-1405.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1288.52,
            "range": "1204.72-1388.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 17.67,
            "range": "17.26-23.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 860.36,
            "range": "845.19-899.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 853.86,
            "range": "839.15-894.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 5.8,
            "range": "5.11-6.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1680.24,
            "range": "1635.66-1689.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1664.26,
            "range": "1619.23-1672.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 16.44,
            "range": "15.91-17.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e070f0668c4e92f7545b9079c0d669603ec2f13",
          "message": "chore(main): release 8.0.1 (#731)",
          "timestamp": "2026-12-05T18:40:52-05:00",
          "tree_id": "a2f181a80667c687e74e59894e7746546dc188b2",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3e070f0668c4e92f7545b9079c0d669603ec2f13"
        },
        "date": 1796515170040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1197.23,
            "range": "1178.67-1428.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1186.8,
            "range": "1167.93-1412.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 10.74,
            "range": "10.43-15.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2024.27,
            "range": "2007.59-2367.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1991.18,
            "range": "1974.74-2326ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 33.1,
            "range": "32.85-41.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1109.03,
            "range": "1095-1130.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1099.41,
            "range": "1084.33-1118.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 10.75,
            "range": "9.62-11.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1714.52,
            "range": "1699.76-1841.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1681.61,
            "range": "1668.35-1806.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 32.9,
            "range": "31.38-35.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1105.42,
            "range": "1098.35-1123.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1095.53,
            "range": "1087.84-1111.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 10.51,
            "range": "9.89-11.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1822.59,
            "range": "1744.79-2139.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1790.78,
            "range": "1709.61-2096.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 33.69,
            "range": "31.11-42.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1274.06,
            "range": "1265.39-1284.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1263.46,
            "range": "1254.41-1273.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 10.68,
            "range": "9.6-10.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2965.96,
            "range": "2954.9-3025.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2933.5,
            "range": "2919.43-2991.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 34.32,
            "range": "32.46-35.47ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "09bed7e4c8965050244179d7168c4b9dac766fcd",
          "message": "docs: add internal commit, pull-request, and verify skills (#734)",
          "timestamp": "2026-12-06T18:28:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/09bed7e4c8965050244179d7168c4b9dac766fcd"
        },
        "date": 1796662125311,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1208.69,
            "range": "1197.1-1219.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1197.77,
            "range": "1185.17-1209.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 10.92,
            "range": "9.61-11.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2022.53,
            "range": "2003.61-2102.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1983.75,
            "range": "1971.88-2071.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 33.67,
            "range": "31.27-38.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1126.58,
            "range": "1121.26-1137.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1115.36,
            "range": "1109.96-1127.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 10.5,
            "range": "9.67-11.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1759.07,
            "range": "1729.73-1811.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1729.18,
            "range": "1699.1-1775.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 36.1,
            "range": "29.76-38.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1142.65,
            "range": "1135.26-1161.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1131.56,
            "range": "1125.61-1150.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 11.25,
            "range": "9.65-12.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1852.78,
            "range": "1840.52-1917.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1820.41,
            "range": "1805.93-1879.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 35.59,
            "range": "29.09-39.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1289.9,
            "range": "1282.93-1309.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1280.17,
            "range": "1273.29-1297.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 11,
            "range": "9.64-11.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2972.09,
            "range": "2957.22-2983.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2938.45,
            "range": "2921.2-2949.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 34.63,
            "range": "32.01-39.89ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2",
          "message": "chore(main): release 8.1.0 (#736)",
          "timestamp": "2026-12-07T16:52:46-05:00",
          "tree_id": "d84d14c46d503cc6e5f7891983d92ba8d6e11c3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2"
        },
        "date": 1796681792516,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1010.08,
            "range": "996.02-1102.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1002.22,
            "range": "988.33-1094.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.85,
            "range": "7.69-9.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1665.58,
            "range": "1624.74-1869.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1641.21,
            "range": "1602.27-1847.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 22.47,
            "range": "21.86-24.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 961.76,
            "range": "911.02-979.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 953.63,
            "range": "901.64-972.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 8.13,
            "range": "7.06-9.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1474.89,
            "range": "1416.04-1588.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1454.47,
            "range": "1393.49-1565.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 22.41,
            "range": "20.42-22.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 953.52,
            "range": "942.17-967.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 945.53,
            "range": "935.15-959.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 8.09,
            "range": "7.03-8.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1538.39,
            "range": "1493.47-1600.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1515.59,
            "range": "1472.82-1576.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 23.41,
            "range": "20.65-24.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1065.72,
            "range": "1050.81-1080.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1057.63,
            "range": "1043.47-1070.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 8.09,
            "range": "7.34-9.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2242.8,
            "range": "2195.25-2252.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2221.21,
            "range": "2170.4-2226.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 24.55,
            "range": "21.56-30.11ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c208ddbec9519930c033b51cf0416f42394c8e7e",
          "message": "chore(main): release 8.2.0 (#739)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-09T09:11:14-05:00",
          "tree_id": "cd62aa0e095ff0936d031c6f40874b1dd2b34f13",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/c208ddbec9519930c033b51cf0416f42394c8e7e"
        },
        "date": 1796909458998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1121.27,
            "range": "1113.94-1356.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1110.59,
            "range": "1104.64-1346.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 9.63,
            "range": "9.3-10.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1907.4,
            "range": "1853.18-1930.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1880.57,
            "range": "1825.68-1901.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 27.49,
            "range": "26.84-28.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1056.37,
            "range": "1055.77-1076.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1047.37,
            "range": "1045.62-1067.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 9.64,
            "range": "9-10.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1719.58,
            "range": "1698.65-1740.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1690.69,
            "range": "1670.23-1711.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 28.64,
            "range": "28.05-30.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1066.11,
            "range": "1056.15-1119.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1054.77,
            "range": "1045.38-1108.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 10.92,
            "range": "10.77-12.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1801.42,
            "range": "1751.42-1907.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1771.04,
            "range": "1723.66-1877.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 29.77,
            "range": "27.76-30.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1201.2,
            "range": "1198.48-1233.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1189.82,
            "range": "1189.41-1224.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 9.3,
            "range": "8.91-11.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2658.91,
            "range": "2650.81-2741.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2632.98,
            "range": "2620.42-2714.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 27.42,
            "range": "25.03-30.38ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4db5ce77494462b81b6c5a4447bdc13ef01f1163",
          "message": "ci: set concurrency on tests done from a PR",
          "timestamp": "2026-12-14T00:58:10Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4db5ce77494462b81b6c5a4447bdc13ef01f1163"
        },
        "date": 1797286367686,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1070.18,
            "range": "997.46-1254.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1061.6,
            "range": "988.64-1247.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 8.25,
            "range": "6.03-8.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1947.2,
            "range": "1633.07-2315.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1924.89,
            "range": "1612.23-2294.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 21.73,
            "range": "20.84-22.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1069.29,
            "range": "936.26-1141.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1060.16,
            "range": "928.43-1133.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 7.9,
            "range": "7.02-9.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1469.56,
            "range": "1428.08-1523.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1446.42,
            "range": "1403.96-1498.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 23.13,
            "range": "21.4-24.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1021.1,
            "range": "949.56-1213.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1011.71,
            "range": "942.16-1204.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 7.4,
            "range": "7-9.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1524.03,
            "range": "1438.61-1617.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1501.34,
            "range": "1415.9-1594.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 22.71,
            "range": "22.28-26.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1106.58,
            "range": "1048.08-1203.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1098.79,
            "range": "1040.66-1194.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 7.96,
            "range": "7.42-8.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2215.3,
            "range": "2175.27-2398.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2192.94,
            "range": "2153.94-2377.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 22.32,
            "range": "20.93-22.71ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b02dc8883b6683b2f415cf32c31bfff1b9113d3f",
          "message": "chore(main): release 8.3.0 (#743)",
          "timestamp": "2026-12-14T19:33:30-05:00",
          "tree_id": "c9d5722572669cbf3892c300ec483ce63d34ce6e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b02dc8883b6683b2f415cf32c31bfff1b9113d3f"
        },
        "date": 1797296080274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1017.36,
            "range": "939.92-1104.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1009.76,
            "range": "931.84-1096.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 8.08,
            "range": "7.6-9.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1642.12,
            "range": "1599.88-1725.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1618.31,
            "range": "1576.35-1703.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 23.53,
            "range": "22.25-23.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 943.69,
            "range": "929.89-1057.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 936.81,
            "range": "920.71-1050.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 6.88,
            "range": "6.36-9.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1441.75,
            "range": "1409.76-1490.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1420.09,
            "range": "1387.32-1467.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 22.44,
            "range": "21.66-24.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 951.73,
            "range": "943-974.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 944.1,
            "range": "934.75-966.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 8.21,
            "range": "6.89-8.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1531.26,
            "range": "1526.88-1610.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1509.56,
            "range": "1502.66-1586.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 23.11,
            "range": "21.71-25.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1069.74,
            "range": "1050.73-1081.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1061.54,
            "range": "1042.65-1070.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 8.2,
            "range": "7.75-10.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2235.21,
            "range": "2216.59-2287.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2212.64,
            "range": "2191.55-2265.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 22.91,
            "range": "21.4-25.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T12:06:39-05:00",
          "tree_id": "b07ab5a5fdb34ed1f10f5a5177b6574cf0283faf",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797787580466,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1097.85,
            "range": "978.85-1295.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1090.27,
            "range": "971.76-1285.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.09,
            "range": "6.5-9.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1556.24,
            "range": "1516.5-1861.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1535.48,
            "range": "1495.46-1841.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 20.76,
            "range": "20.3-21.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 976.46,
            "range": "878.05-1120.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 968.62,
            "range": "870.48-1112.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 7.79,
            "range": "7.57-7.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1467.67,
            "range": "1382.3-1542.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1447.07,
            "range": "1359.53-1519.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 22.36,
            "range": "20.6-22.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 933.97,
            "range": "923.74-1169.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 925.76,
            "range": "915.64-1162.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 7.52,
            "range": "7.14-8.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1619.58,
            "range": "1479.54-1688.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1598.08,
            "range": "1454.41-1666.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 21.5,
            "range": "20.89-25.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1057.2,
            "range": "1044.8-1085.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1050.33,
            "range": "1037.47-1077ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 7.33,
            "range": "6.86-8.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2213.97,
            "range": "2172.3-2420.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2193.44,
            "range": "2150.55-2397.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 22.85,
            "range": "20.53-23.63ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797857411111,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 631.58,
            "range": "613.9-728.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 625.14,
            "range": "606.71-722.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 6.79,
            "range": "6.19-9.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1114.89,
            "range": "1079.74-1327.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1097.37,
            "range": "1061.19-1305.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 18.55,
            "range": "17.52-28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 564.21,
            "range": "563.05-574.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 558.14,
            "range": "556.51-567.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 6.41,
            "range": "5.84-6.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 995.37,
            "range": "971.11-1132.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 977.61,
            "range": "954.39-1115.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 17.34,
            "range": "16.72-18.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 569.61,
            "range": "565.24-572.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 561.98,
            "range": "558.93-565.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 6.85,
            "range": "6.31-8.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1017.2,
            "range": "1000.19-1055.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 999.43,
            "range": "980.48-1038.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 17.77,
            "range": "16.27-19.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 704.01,
            "range": "692.32-704.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 697.63,
            "range": "686.45-698.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 6.38,
            "range": "5.88-6.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 1473.52,
            "range": "1454.47-1497.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 1455.15,
            "range": "1437.91-1479.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 17.81,
            "range": "16.56-20.28ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1798466567714,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1221.17,
            "range": "1203.47-1258.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1209.55,
            "range": "1194.72-1247.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 10.42,
            "range": "8.75-11.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2152.51,
            "range": "2066.49-2251.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 2114.55,
            "range": "2027.93-2214.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 36.86,
            "range": "35.51-38.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1171.7,
            "range": "1162.98-1181.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1160.43,
            "range": "1152.92-1171.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 10.06,
            "range": "8.96-11.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1903.42,
            "range": "1813.96-2248.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1869.22,
            "range": "1778.56-2214.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 35.02,
            "range": "33.99-46.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1201.24,
            "range": "1186.77-1210.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1190.08,
            "range": "1176.64-1199.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 11.02,
            "range": "10.13-11.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1936.83,
            "range": "1904.5-2019.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1900.77,
            "range": "1866.78-1982.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 37.46,
            "range": "35.37-38.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1318.09,
            "range": "1304.21-1333.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1306.59,
            "range": "1293.54-1322.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 10.67,
            "range": "10.27-11.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3095.13,
            "range": "3058.34-3433.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 3057.71,
            "range": "3020.56-3397.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 36.7,
            "range": "32.83-39.74ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8a0aa5116a7351317a0969c48054ddb8a9ac82b",
          "message": "chore(main): release 8.5.0 (#750)",
          "timestamp": "2026-12-28T19:37:20-05:00",
          "tree_id": "8ff8cc716703157e12f17283ad30ba024f2ccf95",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d8a0aa5116a7351317a0969c48054ddb8a9ac82b"
        },
        "date": 1798505712489,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1063.5,
            "range": "974.7-1400.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1056.18,
            "range": "967.6-1392.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 7.35,
            "range": "7.1-8.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 1750.84,
            "range": "1662.58-1880.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 1725.35,
            "range": "1640.59-1849.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 22.61,
            "range": "21.29-30.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1011.52,
            "range": "926.59-1095.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1003.26,
            "range": "919.12-1086.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 8.26,
            "range": "7.47-12.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1514.4,
            "range": "1507.22-1543.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1492.24,
            "range": "1484.76-1517.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 24.55,
            "range": "21.43-25.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 972.39,
            "range": "953.51-1078.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 964.98,
            "range": "945.7-1070.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 7.69,
            "range": "7.41-7.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1549.62,
            "range": "1517.32-1647.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1526.21,
            "range": "1495.32-1625.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 22.78,
            "range": "22.01-23.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1095.3,
            "range": "1069.92-1170.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1087.01,
            "range": "1062.38-1162.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 7.54,
            "range": "7.23-9.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 2239.83,
            "range": "2203.47-2308.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 2215.37,
            "range": "2177.93-2285.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 22.66,
            "range": "22.42-25.54ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "badb65706efb32ed5eed31791f578f618c7b1f19",
          "message": "chore(main): release 8.6.0 (#753)",
          "timestamp": "2027-01-01T11:16:42-05:00",
          "tree_id": "1e6a35b045616a8c5f6eed72210ab134c52bde9c",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/badb65706efb32ed5eed31791f578f618c7b1f19"
        },
        "date": 1798821505550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles.xml.decompose",
            "value": 1259.42,
            "range": "1247.77-1332.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.crate",
            "value": 1248.9,
            "range": "1237.26-1321.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.decompose.wrapper",
            "value": 10.8,
            "range": "10.51-11.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose",
            "value": 2122.05,
            "range": "2082.62-2166.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.crate",
            "value": 2088.85,
            "range": "2045.51-2128.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.xml.recompose.wrapper",
            "value": 37.11,
            "range": "33.2-43.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose",
            "value": 1188.57,
            "range": "1159.04-1230.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.crate",
            "value": 1179.25,
            "range": "1148.4-1219.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.decompose.wrapper",
            "value": 10.49,
            "range": "9.32-13.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose",
            "value": 1852.11,
            "range": "1801.76-2131.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.crate",
            "value": 1818.27,
            "range": "1760.71-2088.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json.recompose.wrapper",
            "value": 40.34,
            "range": "33.84-43.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose",
            "value": 1187.66,
            "range": "1163.31-1203.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.crate",
            "value": 1174.99,
            "range": "1153.86-1192.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.decompose.wrapper",
            "value": 10.09,
            "range": "9.41-12.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose",
            "value": 1942.33,
            "range": "1891.65-2006.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.crate",
            "value": 1906.58,
            "range": "1858.02-1968.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.json5.recompose.wrapper",
            "value": 35.76,
            "range": "33.62-41.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose",
            "value": 1404.73,
            "range": "1374.36-1624.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.crate",
            "value": 1392.35,
            "range": "1365.37-1613.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.decompose.wrapper",
            "value": 11.1,
            "range": "8.99-12.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose",
            "value": 3142.78,
            "range": "3121.15-3152.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.crate",
            "value": 3105.32,
            "range": "3088.82-3114.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles.yaml.recompose.wrapper",
            "value": 37.12,
            "range": "32.33-39.73ms",
            "unit": "ms"
          }
        ]
      }
    ],
    "Decompose Runtime (manyfiles-overrides)": [
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d647f44c7309e3a35f545fc488c30c3b450f43e2",
          "message": "chore(release): publish a manyfiles-overrides perf baseline after each release (#657)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T15:37:15Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d647f44c7309e3a35f545fc488c30c3b450f43e2"
        },
        "date": 1794231959434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1202.69,
            "range": "1189.07-1214.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1196.14,
            "range": "1183.17-1206.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.55,
            "range": "5.9-7.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 2143.29,
            "range": "2098.32-2158.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 2036.92,
            "range": "1980.62-2037.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 111.81,
            "range": "106.12-121.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1138.77,
            "range": "1106.53-1393.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 1132.07,
            "range": "1098.34-1385.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.7,
            "range": "5.76-8.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1892.39,
            "range": "1864.45-1958.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1774.88,
            "range": "1736.78-1853.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 116.29,
            "range": "105.83-127.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1143.9,
            "range": "1122.73-1155.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1137.79,
            "range": "1116.92-1149.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.82,
            "range": "5.52-6.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1917.32,
            "range": "1862.61-1974.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1801,
            "range": "1742.97-1863.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 116.32,
            "range": "110.4-121.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1302.68,
            "range": "1271.88-1325.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1296.52,
            "range": "1265.25-1319.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.16,
            "range": "5.42-8.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 3102.19,
            "range": "3079.93-3387.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2982.8,
            "range": "2965.45-3266.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 119.39,
            "range": "114.48-129.33ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b7f97a27a5a0722c88957eb7cd9163aae826636",
          "message": "chore(main): release 7.12.0 (#659)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T10:09:59-05:00",
          "tree_id": "10b633324d50ffb636bec423577a2917fb1d0c5e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/7b7f97a27a5a0722c88957eb7cd9163aae826636"
        },
        "date": 1794238110653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1153.72,
            "range": "1037.96-1160.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1147.73,
            "range": "1033.21-1155.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 4.85,
            "range": "4.26-6.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1777.67,
            "range": "1737.09-1822.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1675.68,
            "range": "1641.7-1733.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 95.38,
            "range": "88.84-110.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1026.29,
            "range": "957.78-1047.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 1019.76,
            "range": "952.19-1043.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.24,
            "range": "4.66-6.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1637.51,
            "range": "1596.21-1668.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1542.75,
            "range": "1496.1-1580.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 94.76,
            "range": "87.87-100.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1035.48,
            "range": "955.12-1121.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1030.72,
            "range": "946-1116.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.68,
            "range": "4.76-9.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1666.54,
            "range": "1629.1-1771.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1569.21,
            "range": "1487.86-1677.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 94.15,
            "range": "82.1-161.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1211.91,
            "range": "1108.85-1462.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1207.03,
            "range": "1101.72-1456.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.75,
            "range": "4.89-7.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2513.89,
            "range": "2450.14-2524.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2403.2,
            "range": "2292.99-2425.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 110.69,
            "range": "98.96-157.15ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f98ed3dc03b72519ddab01150d2fd5aef4e827be",
          "message": "chore(main): release 7.12.1 (#661)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T16:00:22-05:00",
          "tree_id": "2345a08abfc18eb6873fd1686d5b216ed0c858ce",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f98ed3dc03b72519ddab01150d2fd5aef4e827be"
        },
        "date": 1794267733339,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 988.32,
            "range": "956.2-996.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 983.14,
            "range": "950.23-992.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 4.64,
            "range": "4.22-5.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1594.55,
            "range": "1489.54-1633.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1501.89,
            "range": "1401.06-1550.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 88.47,
            "range": "82.9-93.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 979.04,
            "range": "857.69-1034ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 974.84,
            "range": "853.45-1028.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4.24,
            "range": "4.06-5.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1413.47,
            "range": "1394.16-1464.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1326.51,
            "range": "1251.86-1364.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 89.34,
            "range": "84.89-148.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 987.55,
            "range": "931.1-1193.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 983.42,
            "range": "926.98-1188.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.13,
            "range": "3.98-4.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1474.69,
            "range": "1459.96-1512.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1388.72,
            "range": "1363.3-1425.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 87.33,
            "range": "85.84-96.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1089.51,
            "range": "1031.11-1621.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1084.9,
            "range": "1027.01-1616.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.61,
            "range": "3.92-4.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2317.82,
            "range": "2227.76-2837.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2213.25,
            "range": "2136-2751.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 91.77,
            "range": "81.66-104.57ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b1372800dc256ccc0be5d109c2c1933b5a7af1c",
          "message": "chore(main): release 7.12.2 (#663)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T16:12:37-05:00",
          "tree_id": "48535b960e6dd3118b5d7312a5d28aafbab57da8",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/2b1372800dc256ccc0be5d109c2c1933b5a7af1c"
        },
        "date": 1794346305245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1002.26,
            "range": "920-1034.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 997.56,
            "range": "915.84-1030.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 4.39,
            "range": "4.16-5.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1617.42,
            "range": "1550.85-1739.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1526.88,
            "range": "1462.32-1619.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 90.54,
            "range": "83.84-120.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 942.56,
            "range": "855.91-957.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 937.88,
            "range": "849.5-952.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4.7,
            "range": "4.66-6.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1452.72,
            "range": "1354.34-1508.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1361.9,
            "range": "1198.39-1414.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 94.05,
            "range": "88.09-155.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 953.09,
            "range": "937.54-995.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 948.89,
            "range": "933.31-990.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.56,
            "range": "4.21-4.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1470.72,
            "range": "1431.97-1533.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1377.86,
            "range": "1341.76-1444.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 90.21,
            "range": "83.88-95.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1070,
            "range": "973.07-1118.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1065.82,
            "range": "968.6-1114.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.18,
            "range": "4.11-4.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2194.2,
            "range": "2149.93-2202.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2109.59,
            "range": "1998.85-2116.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 86.15,
            "range": "84.05-151.09ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20394bf263ef8e276b5683eebb7b4cced67aedbd",
          "message": "chore(main): release 7.13.0 (#665)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T11:14:45-05:00",
          "tree_id": "445107a7b6ddac7ad1e70eaad754acc96db302db",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/20394bf263ef8e276b5683eebb7b4cced67aedbd"
        },
        "date": 1794414949098,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1008.83,
            "range": "933.09-1033.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1003.78,
            "range": "928.56-1027.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.05,
            "range": "4.53-5.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1627.81,
            "range": "1584.3-1895.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1538.5,
            "range": "1441.24-1765.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 91.2,
            "range": "87.74-180.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 927.62,
            "range": "842.54-975.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 923.47,
            "range": "838.59-971.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4.56,
            "range": "3.95-5.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1390.26,
            "range": "1377.16-1407ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1287.94,
            "range": "1254.56-1300.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 95.85,
            "range": "89.51-152.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 941.49,
            "range": "849.18-965.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 936.35,
            "range": "844.88-952.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.13,
            "range": "4.3-12.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1439.04,
            "range": "1403.13-1494.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1344.04,
            "range": "1314.03-1388.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 93.57,
            "range": "89.1-162.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1038.25,
            "range": "965.48-1068.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1033.91,
            "range": "961.18-1064.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.3,
            "range": "4.1-4.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2183.3,
            "range": "2166.79-2232.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2097.48,
            "range": "2009.58-2142.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 91.69,
            "range": "84.34-157.22ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32",
          "message": "chore(main): release 7.14.1 (#670)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:08:23-05:00",
          "tree_id": "958028554361b5b378996edff7f4e48138731b3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/36ffcbbb2a7cac260a4cdb0da5f6a5c8c7e16a32"
        },
        "date": 1794417915832,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 878.49,
            "range": "860.37-897.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 874.65,
            "range": "856.05-894.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 4.1,
            "range": "3.84-4.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1431.89,
            "range": "1378.79-1453.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1351.87,
            "range": "1278.68-1380.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 83.44,
            "range": "73.08-100.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 822.04,
            "range": "762.91-934.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 817.54,
            "range": "758.32-930.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4,
            "range": "3.62-4.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1273.74,
            "range": "1216.12-1326.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1201.14,
            "range": "1082.55-1247.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 78.72,
            "range": "72.6-133.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 864.47,
            "range": "837.16-897.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 859.23,
            "range": "833.36-893.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.09,
            "range": "3.79-5.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1318.9,
            "range": "1259.37-1351.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1229.9,
            "range": "1178.35-1273.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 81.02,
            "range": "78.19-89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 920.67,
            "range": "906.89-931.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 916.41,
            "range": "902.94-927.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 3.96,
            "range": "3.63-4.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1818.46,
            "range": "1793.87-1874.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1742.21,
            "range": "1713.76-1795.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 80.11,
            "range": "76.25-84.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4770ad3d440141be0c0b43709e24573ed747106",
          "message": "chore(main): release 7.14.2 (#672)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T12:22:50-05:00",
          "tree_id": "4a75c2ebb4eb442aae6f43a79c111600a26f21fc",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f4770ad3d440141be0c0b43709e24573ed747106"
        },
        "date": 1794418925340,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 816.02,
            "range": "793.25-889.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 812.63,
            "range": "790.08-885.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 3.81,
            "range": "3.17-5.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1250.99,
            "range": "1215.57-1371.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1172.92,
            "range": "1148.23-1240.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 72.35,
            "range": "67.33-130.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 840.34,
            "range": "803.63-849.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 836.37,
            "range": "800.32-846.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 3.96,
            "range": "3.32-5.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1263.82,
            "range": "1234.3-1317.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1195.97,
            "range": "1163.34-1243.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 71.77,
            "range": "67.85-78.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 766.97,
            "range": "747.04-770.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 762.91,
            "range": "742.75-767.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 3.67,
            "range": "3.33-4.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1156.54,
            "range": "1148.42-1193.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1086.91,
            "range": "1078.34-1114.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 70.09,
            "range": "69.35-78.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 839.51,
            "range": "827.02-888.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 836.11,
            "range": "823.96-885.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 3.25,
            "range": "3.06-3.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1666.54,
            "range": "1640.12-1716.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1596.12,
            "range": "1568.32-1640.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 70.42,
            "range": "70.06-75.24ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e76d57b1ecc3e2998c31c4999f6ca4059f3025f6",
          "message": "chore(main): release 7.15.0 (#674)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-12T10:02:52-05:00",
          "tree_id": "b7ef8d8be857a9b2d99938c3a5be4c1301825024",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/e76d57b1ecc3e2998c31c4999f6ca4059f3025f6"
        },
        "date": 1794496921474,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1002.5,
            "range": "949.09-1109.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 997.87,
            "range": "944.45-1104ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.08,
            "range": "4.63-6.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1623.03,
            "range": "1537.83-1716.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1530.71,
            "range": "1455.66-1618.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 92.57,
            "range": "82.17-97.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 968.7,
            "range": "872.39-1058.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 964.17,
            "range": "867.3-1054.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4.81,
            "range": "4.36-5.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1485.68,
            "range": "1390.34-1561.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1393.3,
            "range": "1301.94-1465.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 92.38,
            "range": "88.39-95.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 954.63,
            "range": "946.48-1048.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 950.34,
            "range": "942.43-1043.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.2,
            "range": "4.01-4.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1566.3,
            "range": "1468.8-1725.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1480.45,
            "range": "1363.78-1643.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 89.81,
            "range": "82.46-105.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1070.15,
            "range": "1063.28-1242.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1065.88,
            "range": "1058.49-1238.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.79,
            "range": "4.28-5.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2234.37,
            "range": "2202.26-2363.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2150.15,
            "range": "2125.53-2276.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 82.78,
            "range": "76.73-87.07ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef72174c1498d9fc3e58ce3c420c37375be2feb6",
          "message": "chore(main): release 7.16.0 (#682)",
          "timestamp": "2026-11-12T19:28:15-05:00",
          "tree_id": "2fdbf9d4037994ce09887f0a4573e70b705ea129",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ef72174c1498d9fc3e58ce3c420c37375be2feb6"
        },
        "date": 1794530723986,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 885.03,
            "range": "800.95-983.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 880.16,
            "range": "797.27-976.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 4.87,
            "range": "3.68-8.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1331.01,
            "range": "1285.66-1522.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1262.47,
            "range": "1212.68-1444.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 78.19,
            "range": "68.54-97.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 823.47,
            "range": "742.19-875.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 819.8,
            "range": "738.7-871.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 3.67,
            "range": "3.5-3.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1262.24,
            "range": "1232.43-1485.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1182.67,
            "range": "1042.74-1408.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 77.13,
            "range": "69.52-286.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 813.13,
            "range": "757.41-828.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 809.47,
            "range": "753.09-823.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.18,
            "range": "3.66-5.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1271.32,
            "range": "1231.64-1339.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1196.9,
            "range": "1121.08-1270.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 73.93,
            "range": "64-150.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 884.08,
            "range": "829.73-908.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 878.93,
            "range": "825.62-904.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.11,
            "range": "3.9-5.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1727.03,
            "range": "1624.28-1757.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1649.86,
            "range": "1546.96-1679.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 77.32,
            "range": "63.24-81.46ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0b18e193c58a62825780bd6fa193a581170e113",
          "message": "chore(main): release 7.16.1 (#686)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-13T08:40:16-05:00",
          "tree_id": "d6e5b1e3b81d6f6098ef6e8fc91cb99769ea6f2e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/f0b18e193c58a62825780bd6fa193a581170e113"
        },
        "date": 1794578395711,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 927.21,
            "range": "844.8-994.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 921.68,
            "range": "838.86-987.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.63,
            "range": "5.01-7.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1529.34,
            "range": "1498.66-1679.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1424.35,
            "range": "1365.46-1498.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 93.54,
            "range": "85.85-180.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 827.91,
            "range": "793.01-849.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 820.59,
            "range": "785.71-842.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 7.3,
            "range": "6.19-7.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1377.85,
            "range": "1353.68-1654.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1295.33,
            "range": "1263.86-1562.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 89.81,
            "range": "82.53-92.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 860.02,
            "range": "800.22-878.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 855.01,
            "range": "795-871.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.22,
            "range": "5.01-7.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1361.23,
            "range": "1282.07-1437.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1273.56,
            "range": "1195.31-1344.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 87.67,
            "range": "84.53-93.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1024.69,
            "range": "941.87-1039.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1018.63,
            "range": "935.69-1033.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.96,
            "range": "5.17-6.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2028.49,
            "range": "1995.7-2047.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1948.49,
            "range": "1845.45-1956.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 83.69,
            "range": "80-161.61ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mcarvin8",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "90bfe66d387e43e7af881db7319cc5dae905c255",
          "message": "docs: regenerate command reference [skip ci]",
          "timestamp": "2026-11-13T13:41:12Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/90bfe66d387e43e7af881db7319cc5dae905c255"
        },
        "date": 1794835813036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 894.68,
            "range": "767.16-1122ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 890.9,
            "range": "763.23-1116.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 3.92,
            "range": "3.66-5.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1341.43,
            "range": "1293.21-1603.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1262.28,
            "range": "1199.22-1499.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 80.83,
            "range": "71.51-141.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 838.39,
            "range": "744.08-862.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 834.63,
            "range": "738.96-858.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 4.33,
            "range": "3.76-5.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1259.68,
            "range": "1240.37-1273.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1187.62,
            "range": "1166.18-1199.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 72.98,
            "range": "67.07-78.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 824.94,
            "range": "781.02-841.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 821.21,
            "range": "777.31-837.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 3.78,
            "range": "3.71-4.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1313.95,
            "range": "1233.36-1437.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1230.45,
            "range": "1092.67-1350.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 86.93,
            "range": "69.08-140.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 891.14,
            "range": "844.74-933.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 887.27,
            "range": "840.31-929.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.06,
            "range": "3.87-4.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1827.46,
            "range": "1767.01-1846.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1746,
            "range": "1643.31-1769.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 81.01,
            "range": "72.48-123.7ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ba35df3d2daa3c861ba11d32588aa417d18407b",
          "message": "chore(main): release 7.16.2 (#689)",
          "timestamp": "2026-11-16T21:18:22-05:00",
          "tree_id": "486572c32ae179d3c6ec8fc77ceb4999c917fe06",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4ba35df3d2daa3c861ba11d32588aa417d18407b"
        },
        "date": 1794882822221,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 796.35,
            "range": "731.34-834.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 791.98,
            "range": "728.13-830.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 3.52,
            "range": "3.21-4.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1243.56,
            "range": "1221.48-1281.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1175.57,
            "range": "1093.99-1209.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 71.64,
            "range": "66.93-127.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 769.3,
            "range": "711.9-898.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 765.79,
            "range": "707.83-894.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 3.72,
            "range": "3.48-4.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1187.77,
            "range": "1166.73-1233.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1105.21,
            "range": "1038.1-1160.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 73.77,
            "range": "70.4-128.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 778.15,
            "range": "692.88-806.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 773.33,
            "range": "689.04-803.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 4.21,
            "range": "3.83-5.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1219.38,
            "range": "1163.68-1261.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1124.44,
            "range": "1088.74-1190.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 71.1,
            "range": "69.34-127.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 850.09,
            "range": "772.38-861.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 846.59,
            "range": "767.56-857.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 4.69,
            "range": "3.37-4.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1707.32,
            "range": "1609.17-1796.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1636.35,
            "range": "1482.59-1726.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 73.45,
            "range": "70.08-126.58ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T00:18:43-05:00",
          "tree_id": "c59e93da5fd738b0b07d62239ddb28ec2283b7d6",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1794980019803,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1189.39,
            "range": "1173.44-1196.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1180.01,
            "range": "1163.09-1186.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 9.77,
            "range": "8.37-10.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1998.01,
            "range": "1938.91-2037.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1965.91,
            "range": "1905.13-2006.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 33.27,
            "range": "30.37-35.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1123.72,
            "range": "1116.38-1142.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 1115.04,
            "range": "1106.36-1131.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 9.78,
            "range": "8.14-10.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1770.36,
            "range": "1690.53-1806.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1736.58,
            "range": "1657.35-1774.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 33.18,
            "range": "29.24-33.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1122.14,
            "range": "1110.88-1383.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1114.2,
            "range": "1102.51-1371.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 9.08,
            "range": "7.94-12.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1753.28,
            "range": "1717.66-1810.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1719.72,
            "range": "1688.18-1777.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 32.91,
            "range": "29.48-33.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1290.15,
            "range": "1271.8-1384.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1278.63,
            "range": "1261.66-1375.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 8.88,
            "range": "8.41-11.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2965.43,
            "range": "2924.03-3024.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2929.49,
            "range": "2889.65-2990.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 35.86,
            "range": "34.16-36.39ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dac0d2657f86afef5ec489fff636aaa880f37d24",
          "message": "chore(main): release 7.17.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T05:18:43Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/dac0d2657f86afef5ec489fff636aaa880f37d24"
        },
        "date": 1795449034961,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1166.83,
            "range": "1140.43-1188.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1158.35,
            "range": "1130.52-1177.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 8.61,
            "range": "8.47-11.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1971.57,
            "range": "1945.24-2149.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1941.35,
            "range": "1911.26-2121.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 33.98,
            "range": "28.38-35.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1108.54,
            "range": "1083.46-1149.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 1099.6,
            "range": "1074.72-1137.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 8.9,
            "range": "8.13-12.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1754.58,
            "range": "1660.41-1873.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1726.28,
            "range": "1627.49-1839.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 32.92,
            "range": "28.3-36.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1096.37,
            "range": "1088.93-1113.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1086.94,
            "range": "1077.61-1103.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 9.95,
            "range": "9.1-11.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1740.05,
            "range": "1716.48-1795.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1709.55,
            "range": "1683.56-1764.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 31.2,
            "range": "27.83-34.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1263.73,
            "range": "1252.47-1318.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1253.3,
            "range": "1237.69-1306.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 10.43,
            "range": "7.92-14.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2918.37,
            "range": "2895.76-3116.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2889.57,
            "range": "2863.99-3077.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 30.68,
            "range": "28.8-38.83ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T12:05:08-05:00",
          "tree_id": "17961b5d4f35a63bfbf5d3c1a295f954b3f8b1fe",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1795714275331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 735.08,
            "range": "639.62-991.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 727.37,
            "range": "632.71-985.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.9,
            "range": "5.9-7.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1128.87,
            "range": "1103.52-1431.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1110.8,
            "range": "1085.75-1405.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.07,
            "range": "15.75-26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 596.73,
            "range": "591.91-605.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 590.39,
            "range": "586.05-598.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.34,
            "range": "5.85-7.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 994.27,
            "range": "968.73-1034.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 977.24,
            "range": "952.27-1016.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 18,
            "range": "16.46-20.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 601.42,
            "range": "592.58-610.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 594.23,
            "range": "585.93-604.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6.65,
            "range": "6.27-7.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1035.02,
            "range": "989.01-1048.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1015.89,
            "range": "970.11-1031.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 17.16,
            "range": "17.04-19.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 732.6,
            "range": "722.56-739.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 725.66,
            "range": "716.04-732.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.82,
            "range": "6.35-7.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1467.08,
            "range": "1461.9-1484.45ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1449.63,
            "range": "1444.58-1463.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 17.59,
            "range": "17.32-20.72ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "68ff6fb08a4efcde861e46f57582dd6f36394773",
          "message": "chore(main): release 7.18.0 (#718)",
          "timestamp": "2026-11-26T17:05:08Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/68ff6fb08a4efcde861e46f57582dd6f36394773"
        },
        "date": 1796057142643,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1234.32,
            "range": "1194.77-1495.07ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1223.07,
            "range": "1185.36-1484.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 11.03,
            "range": "9.41-11.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 2011.87,
            "range": "1992.18-2244.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1975.47,
            "range": "1956.69-2202.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 35.49,
            "range": "34.6-41.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1154.12,
            "range": "1130.83-1203.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 1143.48,
            "range": "1120.47-1192.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 10.35,
            "range": "10.16-10.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1753.96,
            "range": "1696.46-1766.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1719.42,
            "range": "1665.44-1727.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 34.79,
            "range": "31.02-38.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1153.3,
            "range": "1128.1-1186.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1144.43,
            "range": "1116.89-1177.43ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 9.18,
            "range": "8.77-11.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1794.84,
            "range": "1748.63-1827.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1761.03,
            "range": "1709.05-1794.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 35.47,
            "range": "32.96-39.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1305.25,
            "range": "1295.79-1333.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1294.55,
            "range": "1284.93-1322.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 10.7,
            "range": "10.16-13.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 3017.07,
            "range": "2987.04-3087.72ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2985.57,
            "range": "2951-3056.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 31.69,
            "range": "30.66-36.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce7ff39680108d4e11c9c5885c571d286e640dcf",
          "message": "chore(main): release 7.19.0 (#721)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T16:43:34-05:00",
          "tree_id": "f97aa083ed511a26e63bf257ddee00bebc8dc19d",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/ce7ff39680108d4e11c9c5885c571d286e640dcf"
        },
        "date": 1796162821396,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 892.6,
            "range": "807.79-1068.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 886.46,
            "range": "800.18-1061.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 7.21,
            "range": "6.14-9.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1345.01,
            "range": "1304.5-1546.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1326.49,
            "range": "1286.05-1521.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.52,
            "range": "16.5-25.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 857.76,
            "range": "781.53-869.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 852.48,
            "range": "775.26-863.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.89,
            "range": "5.29-7.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1221.06,
            "range": "1189.16-1269.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1203.36,
            "range": "1171.74-1253.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 17.45,
            "range": "16.46-18.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 874.13,
            "range": "780.62-875.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 869.15,
            "range": "773.4-869.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.6,
            "range": "4.97-7.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1257.39,
            "range": "1238.24-1300.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1239.23,
            "range": "1220.72-1281.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 18.16,
            "range": "16.57-19.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 951.91,
            "range": "866.87-955.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 944.44,
            "range": "859.97-949.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.46,
            "range": "5.87-7.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1753.11,
            "range": "1746.86-1807.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1734.47,
            "range": "1728.73-1788.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 18.47,
            "range": "18.13-18.9ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "915778d85b3a7f894cf53bdf74ea57b6b37a4493",
          "message": "chore(main): release 8.0.0 (#729)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-05T10:54:40-05:00",
          "tree_id": "5f1f395c342d9eb53d3fdc2ed6c5e4b93a4e2c92",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/915778d85b3a7f894cf53bdf74ea57b6b37a4493"
        },
        "date": 1796487363376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 733.77,
            "range": "637.11-862.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 725.5,
            "range": "631.19-856.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.92,
            "range": "5.22-8.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1291.7,
            "range": "1115.35-1343.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1271.27,
            "range": "1096.53-1288.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 20.43,
            "range": "17.99-54.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 587.92,
            "range": "580.88-624.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 579.56,
            "range": "574.14-618.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.74,
            "range": "5.28-8.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 959.24,
            "range": "950.25-976.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 940.43,
            "range": "932.41-957.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 18.4,
            "range": "15.95-19.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 579.62,
            "range": "573.6-590.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 574.04,
            "range": "567.93-582.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6.67,
            "range": "5.58-7.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1007.39,
            "range": "976.87-1030.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 990.5,
            "range": "957.74-1013.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 16.92,
            "range": "15.77-21.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 707.16,
            "range": "703.51-715.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 699.54,
            "range": "695.92-708.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 7.54,
            "range": "6.22-7.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1445.55,
            "range": "1428.79-1448.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1427.99,
            "range": "1410.73-1428.66ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 18.18,
            "range": "17.56-20.04ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e070f0668c4e92f7545b9079c0d669603ec2f13",
          "message": "chore(main): release 8.0.1 (#731)",
          "timestamp": "2026-12-05T18:40:52-05:00",
          "tree_id": "a2f181a80667c687e74e59894e7746546dc188b2",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/3e070f0668c4e92f7545b9079c0d669603ec2f13"
        },
        "date": 1796515299007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 963.25,
            "range": "875.15-984.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 956.46,
            "range": "869.38-978.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.7,
            "range": "5.77-7.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1429.7,
            "range": "1344.15-1465.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1409.93,
            "range": "1324.51-1444.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 19.77,
            "range": "19.64-20.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 907.12,
            "range": "847.71-943.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 901.02,
            "range": "842.38-936.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.45,
            "range": "5.33-7.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1308.77,
            "range": "1221.41-1341.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1288.93,
            "range": "1203.74-1320.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 19.84,
            "range": "17.67-20.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 887.6,
            "range": "839.46-926.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 882.43,
            "range": "833.63-918.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.83,
            "range": "5.17-8.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1307.31,
            "range": "1282.31-1372.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1287.84,
            "range": "1262.08-1353.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 19.13,
            "range": "18.37-20.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 954.88,
            "range": "888.19-987.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 949.39,
            "range": "882.51-981.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.26,
            "range": "5.49-6.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1821.2,
            "range": "1815.41-1857.55ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1803.98,
            "range": "1795.01-1838.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 18.58,
            "range": "17.22-20.63ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "09bed7e4c8965050244179d7168c4b9dac766fcd",
          "message": "docs: add internal commit, pull-request, and verify skills (#734)",
          "timestamp": "2026-12-06T18:28:52Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/09bed7e4c8965050244179d7168c4b9dac766fcd"
        },
        "date": 1796662143040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 919.8,
            "range": "915.4-1065.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 909.46,
            "range": "907.06-1058ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 8.34,
            "range": "6.87-11.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1476.76,
            "range": "1444.92-1547.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1451.14,
            "range": "1419.09-1517.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 30.1,
            "range": "25.63-32.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 851.43,
            "range": "850.97-874.35ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 842.35,
            "range": "840.57-864.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 9.37,
            "range": "8.22-10.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1313.2,
            "range": "1293.62-1337.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1282.35,
            "range": "1265.39-1310.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 28.22,
            "range": "26.51-30.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 838.82,
            "range": "823.04-847.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 830.1,
            "range": "815.44-838.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 9.29,
            "range": "7.59-9.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1355.59,
            "range": "1306.37-1377.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1328.2,
            "range": "1276.63-1348.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 28.77,
            "range": "27.39-29.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1011.54,
            "range": "1001.67-1044.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1002.63,
            "range": "992.34-1033.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 8.91,
            "range": "7.9-10.94ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2167.49,
            "range": "2117.8-2218.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2138.38,
            "range": "2090.83-2190.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 28.26,
            "range": "26.15-29.96ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2",
          "message": "chore(main): release 8.1.0 (#736)",
          "timestamp": "2026-12-07T16:52:46-05:00",
          "tree_id": "d84d14c46d503cc6e5f7891983d92ba8d6e11c3e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/0e6cb0c7d3408f4a253445397a8ef5c1b8f7dfb2"
        },
        "date": 1796681905061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 637.89,
            "range": "632.38-1049.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 631.21,
            "range": "626.12-1043.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.26,
            "range": "5.39-7.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1209.1,
            "range": "1091.2-1411.7ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1190.82,
            "range": "1073.79-1395.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 17.41,
            "range": "16.43-27.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 589.88,
            "range": "582.78-600.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 583.86,
            "range": "574.63-594.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.35,
            "range": "6.01-8.16ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 992.8,
            "range": "963.89-1008.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 975.47,
            "range": "946.4-988.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 17.48,
            "range": "17.08-19.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 595.84,
            "range": "591.08-617.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 589.74,
            "range": "584.74-610.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6.34,
            "range": "6.09-6.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1032.79,
            "range": "1018.73-1052.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1015.58,
            "range": "999.75-1033.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 18.91,
            "range": "16.45-19.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 729.2,
            "range": "714.1-731.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 722.56,
            "range": "705.76-725.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.49,
            "range": "5-8.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1476.34,
            "range": "1467.86-1490.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1459.03,
            "range": "1447.66-1473.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 17.52,
            "range": "17.05-20.19ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c208ddbec9519930c033b51cf0416f42394c8e7e",
          "message": "chore(main): release 8.2.0 (#739)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-09T09:11:14-05:00",
          "tree_id": "cd62aa0e095ff0936d031c6f40874b1dd2b34f13",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/c208ddbec9519930c033b51cf0416f42394c8e7e"
        },
        "date": 1796909609919,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1031.62,
            "range": "963.25-1062.9ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1024.52,
            "range": "953.73-1056.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 7.21,
            "range": "6.84-9.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1615.41,
            "range": "1550.06-1778.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1591.91,
            "range": "1527.71-1755.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 23.5,
            "range": "22.35-24.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 987.83,
            "range": "936.81-1277.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 980.47,
            "range": "929.95-1270.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 7.36,
            "range": "6.58-7.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1491.11,
            "range": "1399.1-1758.36ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1469.86,
            "range": "1376.61-1734.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 22.49,
            "range": "21.25-26.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 960.05,
            "range": "918.17-1010.15ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 953.6,
            "range": "911.14-1003.17ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 7.03,
            "range": "6.46-8.05ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1488.95,
            "range": "1407.3-1492.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1461.13,
            "range": "1385.06-1466.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 25.38,
            "range": "21.3-31.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1099.05,
            "range": "1036.27-1140.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1091.55,
            "range": "1029.93-1132.57ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 7.05,
            "range": "6.34-7.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2225.41,
            "range": "2197.75-2290.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2202.15,
            "range": "2175.09-2266.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 23.11,
            "range": "21.1-24.1ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Matt Carvin",
            "username": "mcarvin8",
            "email": "90224411+mcarvin8@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4db5ce77494462b81b6c5a4447bdc13ef01f1163",
          "message": "ci: set concurrency on tests done from a PR",
          "timestamp": "2026-12-14T00:58:10Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/4db5ce77494462b81b6c5a4447bdc13ef01f1163"
        },
        "date": 1797286382036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 868.18,
            "range": "788.38-882.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 862.37,
            "range": "782.22-876.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.16,
            "range": "5.8-6.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1286.49,
            "range": "1282.37-1381.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1267.2,
            "range": "1266.5-1363.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.25,
            "range": "15.87-19.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 779.6,
            "range": "734.98-846.44ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 773.47,
            "range": "728.5-840.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.8,
            "range": "5.44-6.48ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1178.05,
            "range": "1142.98-1184.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1160.74,
            "range": "1111.89-1167.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 17.72,
            "range": "17.07-31.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 832.65,
            "range": "772.03-864.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 826.65,
            "range": "767.52-858.21ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6,
            "range": "4.51-6.29ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1193.39,
            "range": "1155.06-1219.6ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1176.91,
            "range": "1136.29-1203.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 16.82,
            "range": "16.32-18.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 892.75,
            "range": "831.2-923.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 886.93,
            "range": "824.3-917.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.82,
            "range": "4.97-6.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1729.54,
            "range": "1624.21-1757.83ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1711.26,
            "range": "1605.72-1741.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 18.32,
            "range": "16.77-18.51ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b02dc8883b6683b2f415cf32c31bfff1b9113d3f",
          "message": "chore(main): release 8.3.0 (#743)",
          "timestamp": "2026-12-14T19:33:30-05:00",
          "tree_id": "c9d5722572669cbf3892c300ec483ce63d34ce6e",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/b02dc8883b6683b2f415cf32c31bfff1b9113d3f"
        },
        "date": 1797296213137,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 884.02,
            "range": "870.14-1170.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 878.08,
            "range": "863.36-1160.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.37,
            "range": "5.15-9.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1334.05,
            "range": "1304.74-1548.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1314.87,
            "range": "1286.51-1529.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.64,
            "range": "16.35-19.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 863.32,
            "range": "766.82-881.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 856.99,
            "range": "759.21-875.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.34,
            "range": "5.19-7.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1222.62,
            "range": "1194.51-1252.74ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1204.79,
            "range": "1177.5-1234.79ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 17.94,
            "range": "17.01-18.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 855.38,
            "range": "787.51-913.28ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 849.24,
            "range": "781.45-906.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6.18,
            "range": "6.06-7.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1238.41,
            "range": "1224.06-1353.39ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1219.74,
            "range": "1206.69-1336.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 17.38,
            "range": "16.85-18.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 930.89,
            "range": "863.43-936.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 923.98,
            "range": "855.87-930.71ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.21,
            "range": "5.83-8.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1762.41,
            "range": "1747.52-1795.22ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1745.17,
            "range": "1728.43-1777.42ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 17.8,
            "range": "16.81-19.09ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T12:06:39-05:00",
          "tree_id": "b07ab5a5fdb34ed1f10f5a5177b6574cf0283faf",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797787712810,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 639,
            "range": "632.44-733.14ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 632.86,
            "range": "626.2-725.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 6.24,
            "range": "5.43-7.52ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1199.51,
            "range": "1074.22-1269.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1180.53,
            "range": "1055.55-1251.34ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 17.92,
            "range": "17.34-18.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 583.28,
            "range": "570.93-592.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 576.79,
            "range": "565.24-587.13ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.77,
            "range": "5.39-6.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 972.17,
            "range": "951.65-1040.86ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 953.17,
            "range": "933.69-1021.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 18.29,
            "range": "17.11-19.08ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 590.24,
            "range": "573.23-593.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 583.97,
            "range": "567.53-587.18ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 6.02,
            "range": "5.71-6.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1002.84,
            "range": "990.71-1009.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 984.12,
            "range": "973.85-989.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 18.1,
            "range": "16.86-21.95ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 701.77,
            "range": "694.75-716.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 695.9,
            "range": "687.97-711.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.9,
            "range": "5.85-6.78ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1435.58,
            "range": "1415.55-1453.33ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1419.74,
            "range": "1398.29-1434.03ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 17.26,
            "range": "15.84-19.3ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1797857427809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 861.98,
            "range": "786.92-912.1ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 856.74,
            "range": "781.91-906.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.54,
            "range": "5.01-7.96ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1324.29,
            "range": "1296.39-1439.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1306.25,
            "range": "1278.33-1422.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.04,
            "range": "17.12-18.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 830.69,
            "range": "739.48-898.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 824.87,
            "range": "733.66-891.85ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.82,
            "range": "5.52-6.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1182.57,
            "range": "1147.13-1204.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1165.56,
            "range": "1128.75-1187ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 17.91,
            "range": "17-18.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 822.96,
            "range": "747-842.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 817.84,
            "range": "740.47-835.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.9,
            "range": "5.07-6.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1180.25,
            "range": "1116.77-1308.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1162.95,
            "range": "1098.74-1292.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 17.3,
            "range": "16.18-19.49ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 921,
            "range": "865.72-930.84ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 915.42,
            "range": "859.66-925.65ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.58,
            "range": "5.19-6.06ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1716.98,
            "range": "1702.11-1749.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1699.46,
            "range": "1684.28-1733.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 17.52,
            "range": "15.71-18.16ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a07aace369f210b0b4d437ca2440a3dc1aca4395",
          "message": "chore(main): release 8.4.0 (#747)",
          "timestamp": "2026-12-20T17:06:39Z",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/a07aace369f210b0b4d437ca2440a3dc1aca4395"
        },
        "date": 1798466585702,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1030.69,
            "range": "975.36-1258.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1022.93,
            "range": "965.86-1251.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 7.75,
            "range": "6.84-9.59ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1670.23,
            "range": "1505.12-1746.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1649.3,
            "range": "1482.77-1721.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 22.35,
            "range": "20.93-24.99ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 965.75,
            "range": "894.45-985.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 958.3,
            "range": "887.85-977.68ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 7.43,
            "range": "6.61-8.27ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1363.12,
            "range": "1360.22-1428.53ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1341.67,
            "range": "1338.83-1406.01ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 22.33,
            "range": "21.39-22.87ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 1017.5,
            "range": "986.01-1199.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 1010.97,
            "range": "978.32-1191.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 7.57,
            "range": "6.53-7.82ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1529.05,
            "range": "1323.69-1574.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1505.48,
            "range": "1301.65-1548.93ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 22.65,
            "range": "20.44-25.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1075.38,
            "range": "1024.26-1164.88ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1068.57,
            "range": "1016.94-1157.91ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.96,
            "range": "6.55-7.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2196.64,
            "range": "2102.34-2238.19ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2172.99,
            "range": "2080.94-2214.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 23.22,
            "range": "21.4-23.73ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8a0aa5116a7351317a0969c48054ddb8a9ac82b",
          "message": "chore(main): release 8.5.0 (#750)",
          "timestamp": "2026-12-28T19:37:20-05:00",
          "tree_id": "8ff8cc716703157e12f17283ad30ba024f2ccf95",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/d8a0aa5116a7351317a0969c48054ddb8a9ac82b"
        },
        "date": 1798505837371,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 860.36,
            "range": "788.71-1116.23ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 854.96,
            "range": "783.73-1109.24ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 5.4,
            "range": "4.98-6.98ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1276.06,
            "range": "1232.47-1617.76ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1256.99,
            "range": "1215.4-1601.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 18.11,
            "range": "15.97-25.4ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 829.27,
            "range": "750.99-840.89ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 822.6,
            "range": "745.46-835.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 5.64,
            "range": "5.53-6.67ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1180.07,
            "range": "1151.97-1219.37ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1159.15,
            "range": "1134.64-1199.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 20.62,
            "range": "17.33-21.26ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 799.78,
            "range": "731.3-818.02ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 794.68,
            "range": "725.84-812.64ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 5.34,
            "range": "4.86-5.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1170.1,
            "range": "1156.51-1183.47ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1154.14,
            "range": "1140.25-1165.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 17.64,
            "range": "15.96-18.25ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 873.11,
            "range": "812.49-933.61ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 868.04,
            "range": "807.53-927.58ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 5.62,
            "range": "4.96-7.92ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 1632.94,
            "range": "1569.47-1660.09ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 1617.26,
            "range": "1551.61-1643.51ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 16.57,
            "range": "14.13-17.9ms",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "badb65706efb32ed5eed31791f578f618c7b1f19",
          "message": "chore(main): release 8.6.0 (#753)",
          "timestamp": "2027-01-01T11:16:42-05:00",
          "tree_id": "1e6a35b045616a8c5f6eed72210ab134c52bde9c",
          "url": "https://github.com/mcarvin8/sf-decomposer/commit/badb65706efb32ed5eed31791f578f618c7b1f19"
        },
        "date": 1798821643319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "manyfiles-overrides.xml.decompose",
            "value": 1043.89,
            "range": "954.27-1143.54ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.crate",
            "value": 1036.37,
            "range": "948.45-1135.81ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.decompose.wrapper",
            "value": 7.52,
            "range": "5.82-9.04ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose",
            "value": 1580.66,
            "range": "1517.01-1620.38ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.crate",
            "value": 1558.3,
            "range": "1495.39-1597.73ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.xml.recompose.wrapper",
            "value": 22.37,
            "range": "20.85-23.31ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose",
            "value": 1004.16,
            "range": "910.18-1485.46ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.crate",
            "value": 997.67,
            "range": "903.53-1478.41ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.decompose.wrapper",
            "value": 6.93,
            "range": "6.49-7.11ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose",
            "value": 1430.38,
            "range": "1408.89-1481.12ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.crate",
            "value": 1406.6,
            "range": "1384.83-1460.32ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json.recompose.wrapper",
            "value": 23.78,
            "range": "20.8-24.5ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose",
            "value": 992.05,
            "range": "970.6-1003.3ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.crate",
            "value": 984.25,
            "range": "963.56-995.77ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.decompose.wrapper",
            "value": 7.09,
            "range": "6.83-7.8ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose",
            "value": 1466.44,
            "range": "1381.11-1580.63ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.crate",
            "value": 1445.05,
            "range": "1360.61-1558.56ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.json5.recompose.wrapper",
            "value": 21.75,
            "range": "20.5-23.69ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose",
            "value": 1119.64,
            "range": "1011.98-1193.97ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.crate",
            "value": 1113.01,
            "range": "1004.78-1187.62ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.decompose.wrapper",
            "value": 6.86,
            "range": "6.36-7.2ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose",
            "value": 2228.55,
            "range": "2188.66-2248.75ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.crate",
            "value": 2205.85,
            "range": "2167.05-2227ms",
            "unit": "ms"
          },
          {
            "name": "manyfiles-overrides.yaml.recompose.wrapper",
            "value": 22.59,
            "range": "21.61-23.07ms",
            "unit": "ms"
          }
        ]
      }
    ]
  }
}