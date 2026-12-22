# Configuration & Tool Reference (`dsh-notebook-capture`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `root` | `string` | `.notebook-capture` | Output root for immutable REP evidence and capture records. |
| `workspaceRoot` | `string` | `process.cwd()` | Root directory bounding all notebook and environment file reads. |
| `maxBytes` | `number` | `10485760` | Maximum `.ipynb` file size in bytes (10 MiB default). |
| `persist` | `boolean` | `true` | Whether `nb_capture` writes REP evidence records to `root`. |

## Tools

| Tool | Inputs | Outputs |
|---|---|---|
| `nb_analyze` | `{ path }` (workspace-relative `.ipynb`) | Static JSON inspection without execution: kernel/language/version, code vs. markdown cell counts, execution counts (`out_of_order`, `unexecuted_cells`), Python/R imports, `runtime_install`, `no_seed`, `absolute_paths`, and `outputs_missing`. |
| `nb_capture` | `{ path }` | SHA-256 hashes of the `.ipynb` file and adjacent environment declarations (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`), immutable REP evidence entry, and capture record. |
| `nb_card` | `{ capture }` or `{ analysis }` | Human-readable Markdown capture card and SARIF 2.1.0 findings report. |

## Security & Scope

- Static JSON parsing only; notebook cells and kernels are never executed.
- All paths are resolved and confined strictly inside `workspaceRoot`.
