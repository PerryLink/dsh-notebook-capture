# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

面向 DeepSeek Harness 的 Jupyter Notebook 靜態複現採集外掛（`nb_analyze`、`nb_capture`、`nb_card`）：不執行任何儲存格即可解析 `.ipynb` JSON、雜湊鄰近環境檔，並產出不可變 REP 證據、Markdown 採集卡與 SARIF 2.1.0 診斷報告。

![dsh-notebook-capture 工具卡片](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## 概覽

`dsh-notebook-capture` 在完全不執行任何儲存格的前提下靜態檢查已儲存的 Jupyter Notebook（`.ipynb`）。它會記錄核心中繼資料、儲存格數量、執行順序異常、Python/R 匯入、執行期套件安裝、隨機種子、絕對路徑與輸出狀態，並雜湊鄰近環境宣告檔，將結果封裝為不可變 REP 證據、Markdown 採集卡與 SARIF 2.1.0 結果。

## 快速開始

連同 `dsh-research-core` 一併安裝：

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

最小工作流程：

1. 對 `./analysis.ipynb` 執行 `nb_analyze`，檢查執行順序、匯入套件、執行期安裝、隨機種子與絕對路徑。
2. 執行 `nb_capture`，計算 `.ipynb` 與鄰近環境檔的 SHA-256 雜湊並寫入不可變 REP 紀錄。
3. 執行 `nb_card`，產出便於審閱的 Markdown 採集卡與 SARIF 2.1.0 診斷報告。

## 核心能力

- **靜態 Notebook 檢查（`nb_analyze`）**：解析 `.ipynb` JSON 中的核心／語言／版本、程式碼與 Markdown 儲存格數、`out_of_order` 與 `unexecuted_cells` 執行編號、Python/R 匯入、`runtime_install`（`!pip install`、`%conda install`、`install.packages`）、`no_seed`、`absolute_paths` 與 `outputs_missing`。
- **不可變環境與雜湊採集（`nb_capture`）**：同時雜湊 `.ipynb` 與同目錄環境檔（`requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile`），並保存為不可變 REP 證據。
- **審閱就緒報告（`nb_card`）**：產出 Markdown 採集卡與 SARIF 2.1.0 報告，為每項問題提供具體修復建議。

## 工作原理

![dsh-notebook-capture 流程圖](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

已儲存的 `.ipynb` 檔案經靜態解析得到結構化問題清單（`analysis.issues[]`），連同鄰近環境檔雜湊封裝成 REP 紀錄（`capture`），再透過 `nb_card` 轉譯為 Markdown 與 SARIF 2.1.0。

## 指令、工具與介面

| 工具 | 用途 | 主要輸出 |
| --- | --- | --- |
| `nb_analyze` | 靜態 `.ipynb` JSON 稽核 | 核心中繼資料、匯入、種子、路徑、`analysis.issues[]` |
| `nb_capture` | 雜湊 Notebook 與鄰近環境檔 | `root` 目錄下的不可變 REP 紀錄 |
| `nb_card` | 產出採集卡與診斷結果 | Markdown 採集卡與 SARIF 2.1.0 報告 |

## 設定說明

主要設定項（完整 schema 請見 [docs/configuration.md](docs/configuration.md)）：

| 鍵名 | 型別 | 預設值 | 說明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | 啟用或停用 `dsh-notebook-capture`。 |
| `root` | `string` | `".notebook-capture"` | REP 紀錄的相對儲存目錄。 |
| `workspaceRoot` | `string` | `process.cwd()` | 允許讀取 Notebook 與環境檔的工作區邊界。 |
| `maxBytes` | `number` | `10485760` | 單一 Notebook 讀取上限（10 MiB）。 |
| `persist` | `boolean` | `true` | 是否將 REP 紀錄寫入磁碟（唯讀 CI 可設為 `false`）。 |

## 安全邊界、權限與已知限制

- **零程式碼執行**：絕不啟動核心或執行儲存格，只解析已儲存的 JSON 位元組。
- **工作區邊界約束**：所有路徑皆須落在 `workspaceRoot` 之內，並受 `maxBytes` 上限約束。
- **證據範圍**：採集卡僅記錄已儲存檔案的現況，不代表重新執行必能得到相同輸出。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已於 `dsh-v0.4.0-rc.1` 驗證，適配 `0.4.1-alpha.1` PTC 預設模式）。
- **Node.js**：`^24.22.3 || >=26.13.1`（僅支援 ESM）。
- **Peer 依賴**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 擴充與進階用法

- 搭配 `dsh-repro-audit` 進行專案層級的可複現清單與漂移檢查。
- 在唯讀 CI 流程中設定 `persist: false`，直接產出 `nb_card` 報告而不寫入磁碟。

## 常見問題

**`nb_analyze` 需要安裝 Python 或 Jupyter 嗎？**  
不需要。它直接在 Node.js 內以零執行期依賴解析 `.ipynb` JSON。

**會自動雜湊哪些環境檔案？**  
同目錄下的 `requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile` 與 `Dockerfile`。

## 生態系統與互通性

屬於 PerryLink DeepSeek Harness 外掛家族，完整目錄請參閱 [docs/family.md](docs/family.md)。

## 開發與授權

- 驗證指令：`pnpm run check`
- 授權與安全政策：[LICENSE](LICENSE)（Apache-2.0）、[SECURITY.md](SECURITY.md)、[CHANGELOG.md](CHANGELOG.md)
