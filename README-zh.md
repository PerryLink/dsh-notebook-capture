# dsh-notebook-capture

[English](README-en.md) | 简体中文

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
已验证于 DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 对等依赖 `dsh-research-core ^0.1.0` · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,202**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-notebook-capture)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-notebook-capture 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## 简介

`dsh-notebook-capture` 在不执行代码的前提下静态解析已保存的 Jupyter Notebook（`.ipynb`）文件，记录内核信息、单元格计数、执行顺序异常、Python/R 导入、运行时包安装、随机种子、绝对路径与输出状态，同时对邻近环境声明文件计算哈希，并生成不可变 REP 证据记录、Markdown 报告卡与 SARIF 2.1.0 结果。

## 快速上手

安装本插件及科研基础对等依赖：

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
# macOS / Linux
dsh --profile <name> --dump-config | grep dsh-notebook-capture
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-notebook-capture
```

安装后在对话中直接试一句：`用 nb_analyze 静态检查 ./analysis.ipynb 的执行顺序与随机种子缺口，再用 nb_card 生成审阅报告卡`（需要封存哈希证据时可调用 `nb_capture`）。

## 核心能力

- **静态 Notebook 检查（`nb_analyze`）**：解析 `.ipynb` JSON 的内核/语言/版本、代码与 Markdown 单元格数、执行顺序（`out_of_order` / `unexecuted_cells`）、Python/R 导入、运行时安装（`runtime_install`）、随机种子缺失（`no_seed`）、绝对路径（`absolute_paths`）与输出缺失（`outputs_missing`）。
- **不可变哈希与环境采集（`nb_capture`）**：对 `.ipynb` 及邻近环境文件（`requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile`）计算 SHA-256 哈希并写入不可变 REP 证据记录。
- **审阅报告卡（`nb_card`）**：输出结构化 Markdown 报告卡与 SARIF 2.1.0 告警，并针对每类问题附带整改建议。

## 工作原理

![dsh-notebook-capture 工作流程图](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

已保存的 `.ipynb` 先经静态解析生成结构化问题清单（`analysis.issues[]`），再连同邻近环境声明一起计算哈希并写入 REP 记录（`capture`），最后由 `nb_card` 渲染为 Markdown 与 SARIF 2.1.0。

## 命令、工具与界面

- `nb_analyze` — 静态审计 `.ipynb` JSON，输出内核、导入、随机种子、路径与可复现问题清单。
- `nb_capture` — 计算 Notebook 及环境文件哈希，并在 `root` 目录下写入不可变 REP 证据。
- `nb_card` — 生成 Markdown 采集报告卡与 SARIF 2.1.0 载荷。

## 配置

主要配置项为 `enabled`（`true`）、`root`（`".notebook-capture"`）、`workspaceRoot`（`process.cwd()`）、`maxBytes`（`10485760`）与 `persist`（`true`）。完整参数说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零代码执行**：绝不启动内核或执行单元格，仅对已保存的 JSON 字节作静态解析。
- **工作区边界**：所有读取路径均严格限制在 `workspaceRoot` 内，并受 `maxBytes` 单文件上限保护。
- **结论边界**：采集卡仅证明已保存文件当前的声明与哈希状态，不代表重新运行一定能复现相同输出。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已验证于 `dsh-v0.4.0-rc.1`）。
- **Node.js**：`>=24.9.0 <25 || >=26.13.1`（仅 ESM）。
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 扩展与进阶

- 可配合 `dsh-repro-audit` 完成整个代码仓库的可复现清单扫描与漂移检测。
- 在只读 CI 流水线中可将 `persist` 设为 `false`，仅生成 `nb_card` 报告而不落盘。

## FAQ

- **运行 `nb_analyze` 需要安装 Python 或 Jupyter 吗？** 不需要，插件在 Node.js 中直接解析 `.ipynb` JSON，零运行时依赖。
- **会自动采集哪些环境声明文件？** 会自动检测并哈希同目录下的 `requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile` 与 `Dockerfile`。

## 生态与互操作

属于 PerryLink DeepSeek Harness 插件家族。完整插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可发布，安全策略见 [SECURITY.md](SECURITY.md)。

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
