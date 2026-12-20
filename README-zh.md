<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png" width="100%" alt="dsh-notebook-capture 真实工具结果卡片：DeepSeek Harness Web UI 中 nb_card 工具调用展开后的输入参数与工具真实返回的输出">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>nb_card</code> 工具结果的真实渲染——输入为仓内 `test/fixtures.ts` 的合成 notebook 夹具（5 个 cell、执行顺序 1/3/2、seed 42、绝对路径、未执行 cell），输出是工具真实生成的捕获卡片：notebook sha256、requirements.txt 哈希、导入项、seed 与逐条问题建议。会话由真实工具输出构造成 fixture 再交给宿主读取并渲染，非示意图。</sub>

# dsh-notebook-capture

当前版本 `0.1.15`。

**能在你机器上跑通的 notebook，还不等于可复现。请记录保存下来的文件到底写了什么。**

*不执行、只读取 `.ipynb` JSON：内核、执行顺序、import、运行时安装、随机种子、绝对路径、输出状态，以及 notebook 及其环境声明文件的哈希——产出 REP 证据和 Markdown 卡片。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## 它做什么

- **`nb_analyze`** — 解析 notebook 并报告：内核/语言/版本、代码单元与 Markdown 单元、执行计数（`out-of-order` 与 `never run`）、import（Python 与 R）、运行时安装（`!pip install`、`%conda install`、`install.packages`）、种子字面量、绝对路径，以及是否保存了输出。
- **`nb_capture`** — 对 notebook 及其旁边的每个环境声明文件（`requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile` 等）计算哈希，把 notebook 存为不可变的 REP 证据，并写一条记录，其 artifacts 就是 notebook 与环境声明文件的哈希。
- **`nb_card`** — Markdown 卡片 + SARIF 2.1.0。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-light.svg" width="100%" alt="dsh-notebook-capture 结构图：保存下来的 .ipynb 在不执行的前提下被分析 —— 内核、执行顺序、import、运行时安装、种子、绝对路径与输出状态 —— 再对 notebook 与每个环境声明文件计算哈希，存为逐条问题的 REP 证据，并渲染成 Markdown 卡片与 SARIF 2.1.0；结论留给审阅人">
</picture>

*结构：分析 → 捕获 → 报告；`analysis.issues[]` 与 `capture` 是两条输出，`nb_card` 把它们渲染成 Markdown 与 SARIF 2.1.0。图内只有工具名与字段名，五语共用同一张结构图。*

## 它不做什么

- **不执行。** 什么都不运行；卡片描述的是已保存的文件。
- **不保证可复现。** 卡片干净只说明文件是自描述的，不代表结果可以重新生成。
- **不解析依赖。** 只记录环境文件，不检查它们是否完整或可安装。
- **不检测隐藏状态。** 某个单元曾经依赖、但没有被记录下来的内核内存，在这里是看不见的。
- **不做 HTML/`.py` 转换。** 只支持 `.ipynb`；如需要，先用 `jupyter nbconvert` 转换。

## 结构检查

| 代码 | 严重级别 | 含义 |
|---|---|---|
| `out_of_order` | warning | 执行计数不是递增的 |
| `unexecuted_cells` | warning | 代码单元没有执行计数 |
| `runtime_install` | warning | 在 notebook 内部安装的包 |
| `no_seed` | warning | 有代码单元但没有种子字面量 |
| `absolute_paths` | warning | `/home/…`、`/Users/…`、`C:\…` 字面量 |
| `outputs_missing` | info | 没有任何单元带有已保存的输出 |
| `no_kernel` | warning | metadata 中没有内核/语言信息 |
| `no_imports` | info | 未发现 import 语句 |
| 缺少环境声明 | warning | 在 capture 的 warnings 中报告 |

## 工具

### `nb_analyze`

`{ text? | path? }` → `{ ok, analysis }`.

### `nb_capture`

`{ path, persist? }` → `{ ok, capture, evidenceId?, recordPath? }`.

### `nb_card`

`{ capture }` → `{ ok, markdown, sarif }`.

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `NOT_NOTEBOOK` · `INVALID_JSON` · `STORE_ERROR`

## 兼容性与安装

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`**（2026-12-18 实测）；peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer 依赖 | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
```

## 配置

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `root` | `.notebook-capture` | 存储/记录根目录 |
| `workspaceRoot` | `process.cwd()` | notebook 路径必须解析到该目录内 |
| `maxBytes` | `10485760` | notebook 文件、文本及邻接环境文件上限（超限即失败，绝不截断） |
| `persist` | `true` | 把 notebook 存为 REP 证据 + 记录 |

## 安全边界

- 对 notebook 只读；只在 `root` 下写入。
- `realpath` 包含性校验；拒绝符号链接逃逸。
- 超出大小上限时明确失败；畸形 JSON 会被拒绝并返回稳定的错误码。
- notebook JSON 视为数据；单元源码永远不会被执行。

## 评测

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png`：工具的真实输出经 `make-session.mjs` 构造成宿主校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH dsh-v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；本仓无 `samples/quickstart`，输入来源与构造说明逐仓记在 `capture.json` 的 `input_constructed`/`input_note` 与同批 `spec-<repo>.json`；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用，均为示意图。

![dsh-notebook-capture 测试套件：4 个测试文件的真实运行 —— 6 个解析与分析测试、8 个运行时与工具测试、挂载契约与 2 个插件测试全部通过](https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 2026-11-21 真实运行的 `pnpm test` 输出（4 个测试文件、17 个测试）。插件没有 CLI，它自己的测试套件就是那次运行 —— 解析、执行顺序检测、带 REP 记录的 capture，以及卡片。*

**17 个测试**：source 数组拼接、无效 JSON/非 notebook/畸形单元的拒绝、单元计数、乱序检测、从未运行的单元、import/安装/种子/绝对路径（每次调用只报一条种子发现）、内核元数据、带环境哈希的 capture 与有效 REP 记录（notebook + 环境 artifacts）、分别从文本和文件 analyze、文件/文本大小上限、路径穿越/符号链接/无效/超大文件拒绝、工具 schema、analyze→capture→card 端到端、畸形 capture 拒绝、失败分支、插件契约、包契约。合成 notebook fixture 位于 `test/fixtures.ts`，因此导入它不会重复注册另一个测试套件的用例。

不宣称任何基准成绩：这些是对一种文件格式的结构性检查，由 fixture 固定；没有可复现结果的人工标注语料。

## 已知限制（v0.1）

- import/种子/路径检测基于对单元源码的正则匹配；不常见的代码写法可能漏检。
- 只在 notebook 旁边查找环境文件（不在仓库根目录）。
- 执行顺序使用保存的 `execution_count`；被清空计数的 notebook 看起来就像“从未运行”。
- 卡片无法知道某个图是否真的来自保存的代码。

## 许可

Apache-2.0。运行时零第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
