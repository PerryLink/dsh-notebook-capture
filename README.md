<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-hero-en-light.webp" width="100%" alt="dsh-notebook-capture: the fixture notebook's saved cells — execution order 1, 3, 2 flagged out_of_order, cell 5 never run, a runtime pip install and the /home/user/data.csv absolute path all warning — with the issue list, notebook sha256 and environment hashes on the right and the saved-file caveat below">
</picture>

# dsh-notebook-capture

当前版本 `0.1.9`。

**A notebook that runs on your machine is not yet reproducible. Capture what the saved file actually says.**

*Reads `.ipynb` JSON without executing it: kernel, execution order, imports, runtime installs, seeds, absolute paths, output state, and hashes of the notebook plus its environment declarations — as REP evidence and a Markdown card.*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## What it does

- **`nb_analyze`** — parses the notebook and reports: kernel/language/version, code vs markdown cells, execution counts (`out-of-order` and `never run`), imports (Python and R), runtime installs (`!pip install`, `%conda install`, `install.packages`), seed literals, absolute paths, and whether outputs were saved.
- **`nb_capture`** — hashes the notebook and every environment declaration next to it (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`, …), stores the notebook as immutable REP evidence, and writes a record whose artifacts are the notebook and environment hashes.
- **`nb_card`** — Markdown card + SARIF 2.1.0.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-light.svg" width="100%" alt="dsh-notebook-capture structure: a saved .ipynb is analyzed without execution — kernel, execution order, imports, runtime installs, seeds, absolute paths and output state — then the notebook and every environment declaration are hashed, stored as REP evidence with one check per issue, and rendered as a Markdown card and SARIF 2.1.0; the verdict stays with the reviewer">
</picture>

*Structure: analyze → capture → report; `analysis.issues[]` and `capture` are the two outputs, and `nb_card` renders them as Markdown and SARIF 2.1.0. The token labels inside the diagram are the real tool and field names, so the same picture serves all five languages.*

## What it does not do

- **No execution.** Nothing is run; the card is about the saved file.
- **No guarantee of reproducibility.** A clean card means the file is self-describing, not that the results can be regenerated.
- **No dependency resolution.** It records environment files; it does not check they are complete or installable.
- **No hidden-state detection.** Kernel memory that a cell relied on but never recorded is invisible here.
- **No HTML/`.py` conversion.** `.ipynb` only; use `jupyter nbconvert` first if needed.

## Structural checks

| Code | Severity | Meaning |
|---|---|---|
| `out_of_order` | warning | execution counts are not increasing |
| `unexecuted_cells` | warning | code cells without an execution count |
| `runtime_install` | warning | packages installed inside the notebook |
| `no_seed` | warning | code cells but no seed literal |
| `absolute_paths` | warning | `/home/…`, `/Users/…`, `C:\…` literals |
| `outputs_missing` | info | no cell carries saved output |
| `no_kernel` | warning | metadata has no kernel/language |
| `no_imports` | info | no import statement found |
| missing env declaration | warning | reported in the capture's warnings |

## Tools

### `nb_analyze`

`{ text? | path? }` → `{ ok, analysis }`.

### `nb_capture`

`{ path, persist? }` → `{ ok, capture, evidenceId?, recordPath? }`.

### `nb_card`

`{ capture }` → `{ ok, markdown, sarif }`.

### Error codes

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `NOT_NOTEBOOK` · `INVALID_JSON` · `STORE_ERROR`

## Compatibility & install

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.1`** (verified 2026-12-12); peer `>=0.2.1-0 <0.3.0 \|\| >=0.2.2-0 <0.3.0 \|\| >=0.2.3-0 <0.3.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (tested `24.22.1`), ESM only |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1` |
| Runtime dependencies | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
```

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts nothing |
| `root` | `.notebook-capture` | store/record root |
| `workspaceRoot` | `process.cwd()` | notebook paths must resolve inside it |
| `maxBytes` | `10485760` | notebook file or text cap (fails, never truncates) |
| `persist` | `true` | store notebook as REP evidence + record |

## Security boundaries

- Read-only on the notebook; writes only under `root`.
- `realpath` containment; symlink escapes rejected.
- Size cap fails loudly; malformed JSON is refused with a stable code.
- Notebook JSON is treated as data; cell source is never executed.

## Evaluation

![dsh-notebook-capture test suite: a real run of the 4 test files — 6 analysis tests, 8 runtime and tool tests, the mount contract and 2 plugin tests all pass](https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real `pnpm test` output on 2026-11-21 (4 test files, 17 tests). The plugin has no CLI, so its own suite is the run — parsing, execution-order detection, capture with a REP record, and the card.*

**17 tests**: source-array joining, invalid JSON/non-notebook/malformed-cell rejection, cell counting, out-of-order detection, never-run cells, imports/installs/seeds/absolute paths (one seed finding per call), kernel metadata, capture with environment hash + valid REP record (notebook + env artifacts), analyze from text and file, file/text size caps, traversal/symlink/invalid/oversize rejection, tool schemas, analyze→capture→card end-to-end, malformed-capture rejection, failure branches, plugin contract, package contract. The synthetic notebook fixture lives in `test/fixtures.ts`, so importing it does not re-register another suite's tests.

No benchmark is claimed: these are structural checks on a file format, pinned by fixtures; there is no labelled corpus of reproducibility outcomes.

## Known limitations (v0.1)

- Import/seed/path detection is regex-based over cell source; unusual code shapes can be missed.
- Environment files are only looked for next to the notebook (not the repo root).
- Execution order uses saved `execution_count`; a notebook cleared of counts looks like "never run".
- The card cannot know whether a figure came from the saved code at all.

## License

Apache-2.0. No third-party runtime code.
