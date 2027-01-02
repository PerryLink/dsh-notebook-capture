# dsh-notebook-capture — 市场详情

**一句话定位**：面向 DeepSeek Harness 的 Jupyter Notebook 静态复现采集插件，提供 `nb_analyze`、`nb_capture` 与 `nb_card` 三个零执行、零依赖工具，在不运行任何单元格的前提下完成 `.ipynb` 可复现性审计与 REP 证据封装。

![dsh-notebook-capture 工具卡片](assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## 核心价值

- **零代码执行静态审计（`nb_analyze`）**：直接解析 `.ipynb` JSON，检测内核/语言版本、代码与 Markdown 单元格数、`out_of_order` / `unexecuted_cells` 执行顺序异常、Python/R 导入、`runtime_install`（`!pip install`、`%conda install`、`install.packages`）、`no_seed`、`absolute_paths` 与 `outputs_missing`。
- **邻近环境自动哈希封存（`nb_capture`）**：对 `.ipynb` 与同目录环境清单（`requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile`）计算 SHA-256 哈希，写入不可变 REP 证据记录。
- **审阅就绪多形态报告（`nb_card`）**：输出 Markdown 复现采集卡与 SARIF 2.1.0 诊断报告，为每项问题附带修复提示。
- **严格工作区边界**：所有读取限定在 `workspaceRoot` 内且受 `maxBytes`（默认 10 MiB）约束；只读 CI 可设 `persist: false`。

## 快速安装

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

## 常用配置项

| 配置键 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | 是否启用插件。 |
| `root` | `string` | `".notebook-capture"` | REP 证据相对存储目录。 |
| `workspaceRoot` | `string` | `process.cwd()` | 允许读取的工作区根目录。 |
| `maxBytes` | `number` | `10485760` | 单个 Notebook 文件读取上限（字节）。 |
| `persist` | `boolean` | `true` | 是否将 REP 记录落盘。 |

完整配置见 [docs/configuration.md](configuration.md)，家族生态见 [docs/family.md](family.md)。
