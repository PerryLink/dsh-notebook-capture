# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,202**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-notebook-capture)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-notebook-capture real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)


### Try This First

> Run `nb_analyze` on `./analysis.ipynb` to check execution order and missing seeds, then render a capture card with `nb_card`.

## Overview

`dsh-notebook-capture` statically inspects saved Jupyter notebooks (`.ipynb`) without executing any cells. It records kernel metadata, cell counts, execution order anomalies, Python/R imports, runtime package installs, random seeds, absolute paths, and output presence, hashes adjacent environment declarations, and packages the result as immutable REP evidence, a Markdown capture card, and SARIF 2.1.0 findings.

## Quick Start

Install the plugin alongside the shared research core peer:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
# macOS / Linux
dsh --profile <name> --dump-config | grep dsh-notebook-capture
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-notebook-capture
```

Try a first prompt in chat: `Run nb_analyze on ./analysis.ipynb to check execution order and missing seeds, then render a capture card with nb_card` (or seal hashes via `nb_capture`).

## Core Capabilities

- **Static notebook inspection (`nb_analyze`)**: Parses `.ipynb` JSON for kernel/language/version, code vs. markdown cell counts, `out_of_order` and `unexecuted_cells` execution counts, Python/R imports, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths`, and `outputs_missing`.
- **Immutable environment & hash capture (`nb_capture`)**: Hashes the `.ipynb` file alongside adjacent environment declarations (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) and stores an immutable REP evidence record.
- **Review-ready reporting (`nb_card`)**: Renders a Markdown capture card and SARIF 2.1.0 report with concrete remediation hints for each detected issue.

## How It Works

![dsh-notebook-capture workflow diagram](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

A saved `.ipynb` file is statically parsed into structured findings (`analysis.issues[]`), hashed together with adjacent environment files into a REP record (`capture`), and rendered via `nb_card` as Markdown and SARIF 2.1.0.

## Commands, Tools & UI

- `nb_analyze` — Static `.ipynb` JSON audit reporting metadata, imports, seeds, paths, and reproducibility issues.
- `nb_capture` — Hashes the notebook and adjacent environment pins and writes an immutable REP record under `root`.
- `nb_card` — Generates a Markdown capture card and SARIF 2.1.0 findings payload.

## Configuration

Key options: `enabled` (`true`), `root` (`".notebook-capture"`), `workspaceRoot` (`process.cwd()`), `maxBytes` (`10485760`), and `persist` (`true`). See [docs/configuration.md](docs/configuration.md) for full details.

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

- **Does `nb_analyze` need Python or Jupyter installed?** No. It parses `.ipynb` JSON directly in Node.js with zero runtime dependencies.
- **Which environment files are automatically hashed?** Adjacent `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, and `Dockerfile` files in the notebook directory.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). Security policy in [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
