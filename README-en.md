# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Static Jupyter notebook reproducibility capture plugin for DeepSeek Harness (`nb_analyze`, `nb_capture`, `nb_card`): inspects `.ipynb` JSON without executing cells, hashes adjacent environment files, and emits immutable REP evidence, Markdown capture cards, and SARIF 2.1.0 findings.

![dsh-notebook-capture real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Overview

`dsh-notebook-capture` statically inspects saved Jupyter notebooks (`.ipynb`) without executing any cells. It records kernel metadata, cell counts, execution order anomalies, Python/R imports, runtime package installs, random seeds, absolute paths, and output presence, hashes adjacent environment declarations, and packages the result as immutable REP evidence, a Markdown capture card, and SARIF 2.1.0 findings.

## Quick Start

Install the plugin alongside `dsh-research-core`:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

Minimal workflow:

1. Run `nb_analyze` on `./analysis.ipynb` to inspect execution order, imports, runtime installs, random seeds, and absolute paths.
2. Run `nb_capture` to hash the `.ipynb` file and adjacent environment files into an immutable REP record under `root`.
3. Run `nb_card` to render a reviewer-ready Markdown capture card and SARIF 2.1.0 findings.

## Core Capabilities

- **Static notebook inspection (`nb_analyze`)**: Parses `.ipynb` JSON for kernel/language/version, code vs. markdown cell counts, `out_of_order` and `unexecuted_cells` execution counts, Python/R imports, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths`, and `outputs_missing`.
- **Immutable environment & hash capture (`nb_capture`)**: Hashes the `.ipynb` file alongside adjacent environment declarations (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) and stores an immutable REP evidence record.
- **Review-ready reporting (`nb_card`)**: Renders a Markdown capture card and SARIF 2.1.0 report with concrete remediation hints for each detected issue.

## How It Works

![dsh-notebook-capture workflow diagram](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

A saved `.ipynb` file is statically parsed into structured findings (`analysis.issues[]`), hashed together with adjacent environment files into a REP record (`capture`), and rendered via `nb_card` as Markdown and SARIF 2.1.0.

## Commands, Tools & UI

| Tool | Purpose | Key Outputs |
| --- | --- | --- |
| `nb_analyze` | Static `.ipynb` JSON audit | Kernel metadata, imports, seeds, paths, `analysis.issues[]` |
| `nb_capture` | Hash notebook & adjacent environment pins | Immutable REP record under `root` |
| `nb_card` | Render capture card and diagnostics | Markdown capture card and SARIF 2.1.0 findings |

## Configuration

Key options (see [docs/configuration.md](docs/configuration.md) for the complete schema):

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Enable or disable `dsh-notebook-capture`. |
| `root` | `string` | `".notebook-capture"` | Relative store directory for REP records. |
| `workspaceRoot` | `string` | `process.cwd()` | Allowed workspace boundary for notebook and environment reads. |
| `maxBytes` | `number` | `10485760` | Maximum readable notebook file size in bytes (10 MiB). |
| `persist` | `boolean` | `true` | Persist REP capture records to disk (`false` for read-only CI). |

## Security Boundaries, Permissions & Known Limitations

- **Zero code execution**: Notebook cells and kernels are never executed; analysis operates strictly on saved JSON bytes.
- **Workspace confinement**: All notebook and environment paths must resolve inside `workspaceRoot` and obey the `maxBytes` size cap.
- **Scope**: A capture card documents what the saved file contains; it does not prove that re-running the notebook will reproduce identical outputs.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verified on `dsh-v0.4.0-rc.1`, adapted for `0.4.1-alpha.1` PTC default mode).
- **Node.js**: `^24.22.3 || >=26.13.1` (ESM only).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensions & Advanced Usage

- Combine with `dsh-repro-audit` for repository-wide reproducibility manifests and drift checks.
- Set `persist: false` in read-only CI pipelines to generate `nb_card` reports without writing to disk.

## FAQ

**Does `nb_analyze` need Python or Jupyter installed?**  
No. It parses `.ipynb` JSON directly in Node.js with zero runtime dependencies.

**Which environment files are automatically hashed?**  
Adjacent `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, and `Dockerfile` files in the notebook directory.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

- Verification: `pnpm run check`
- License & security: [LICENSE](LICENSE) (Apache-2.0), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md)
