Runtime benchmarks for [Typeflow](https://github.com/typeflow/typeflow)
against jq and JSONata, with a small VitePress site that lists every dated
run over time. Deployed to
[typeflow.github.io/benchmarks](https://typeflow.github.io/benchmarks/).

Same transformation, four implementations, measured on this repo's own
machine (see [the docs' interactive /benchmark
page](https://typeflow.github.io/docs/benchmark) to measure in your own
browser instead):

- **typeflow** — `createMapping` over the compiled artifact
- **jq** — the real jq codebase, compiled to WebAssembly (`jq-wasm`), run
  in-process
- **jsonata** — the JSONata expression, async `evaluate()`
- **native** — a hand-written JS function (the ceiling)

## Running a benchmark

```console
$ bun install
$ bun run bench        # writes results/<YYYY-MM-DD>/
$ bun run docs:build   # regenerates the site's index.md from results/
```

`bun run bench` asserts all four implementations produce identical output
before timing anything, then writes `results/<date>/`: `results.json`, one
SVG chart per scenario, a summary chart, and `result.md`. Commit the new
`results/<date>/` directory to add it to the published history — the deploy
workflow regenerates the site's home page from whatever is in `results/` on
every push to `main`.

## Layout

| Path                  | Role                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| `bench-scenarios.ts`  | Scenario definitions — duplicated from `typeflow/docs`, which needs its own copy for the live in-browser demo |
| `run.ts`              | The benchmark runner, writes `results/<date>/`                                                                |
| `results/<date>/`     | Committed reports — the source of truth for the site                                                          |
| `scripts/generate.ts` | Regenerates the root `index.md` listing every run (gitignored)                                                |
| `.vitepress/`         | The site itself                                                                                               |

Depends on `typeflowjs` as a real npm package for `compile`/`createMapping`.
