# dsh-notebook-capture — Market Details

**One-line summary**: Static Jupyter notebook reproducibility capture plugin for DeepSeek Harness (`nb_analyze`, `nb_capture`, `nb_card`) that audits `.ipynb` JSON without executing cells, hashes adjacent environment pins, and emits immutable REP evidence, Markdown cards, and SARIF 2.1.0 reports.

![dsh-notebook-capture tool card](assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Key Highlights

- **Zero-Execution Static Audit (`nb_analyze`)**: Parses `.ipynb` JSON for kernel metadata, cell counts, `out_of_order` and `unexecuted_cells` anomalies, Python/R imports, `runtime_install` calls, `no_seed`, `absolute_paths`, and `outputs_missing`.
- **Immutable Environment Hashing (`nb_capture`)**: Hashes the notebook alongside adjacent `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, and `Dockerfile` files into an immutable REP evidence record.
- **Reviewer-Ready Reports (`nb_card`)**: Renders Markdown capture cards and SARIF 2.1.0 findings with concrete remediation hints.
- **Workspace Confinement**: Restricts reads to `workspaceRoot` within `maxBytes` (default 10 MiB) and supports `persist: false` for read-only CI pipelines.

## Quick Install

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

## Key Configuration

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Enable or disable the plugin. |
| `root` | `string` | `".notebook-capture"` | Relative store directory for REP records. |
| `workspaceRoot` | `string` | `process.cwd()` | Allowed workspace boundary for file reads. |
| `maxBytes` | `number` | `10485760` | Maximum readable notebook size in bytes. |
| `persist` | `boolean` | `true` | Persist REP capture records to disk. |

See [docs/configuration.md](configuration.md) for the full schema and [docs/family.md](family.md) for ecosystem interoperability.
