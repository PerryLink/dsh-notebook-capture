# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness 向けの静的 Jupyter Notebook 再現性キャプチャプラグイン（`nb_analyze`・`nb_capture`・`nb_card`）です。セルを一切実行せずに `.ipynb` JSON を解析し、隣接する環境ファイルをハッシュ化して不変の REP 証跡・Markdown キャプチャカード・SARIF 2.1.0 レポートを生成します。

![dsh-notebook-capture ツールカード](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## 概要

`dsh-notebook-capture` は、保存済みの Jupyter Notebook（`.ipynb`）をセル実行なしで静的検査します。カーネル情報、セル数、実行順序の異常、Python/R の import、実行時パッケージ導入、乱数シード、絶対パス、出力有無を記録し、隣接する環境定義ファイルをハッシュ化して REP 証跡・Markdown カード・SARIF 2.1.0 として出力します。

## クイックスタート

`dsh-research-core` とあわせてインストールします。

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

最小ワークフロー：

1. `./analysis.ipynb` に対して `nb_analyze` を実行し、実行順序・import・シード・絶対パスを検査します。
2. `nb_capture` で `.ipynb` と隣接環境ファイルをハッシュ化し、`root` 配下に不変 REP 記録を保存します。
3. `nb_card` でレビュー向け Markdown キャプチャカードと SARIF 2.1.0 出力を生成します。

## 主な機能

- **静的 Notebook 検査（`nb_analyze`）**：カーネル／言語／バージョン、コード・Markdown セル数、`out_of_order`・`unexecuted_cells`、Python/R の import、`runtime_install`（`!pip install`、`%conda install`、`install.packages`）、`no_seed`、`absolute_paths`、`outputs_missing` を検出します。
- **不変環境・ハッシュ収集（`nb_capture`）**：`.ipynb` と隣接環境ファイル（`requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile`）をハッシュ化して REP 証跡として保存します。
- **レビュー用レポート（`nb_card`）**：各検出項目に修正ヒントを添えた Markdown カードと SARIF 2.1.0 を出力します。

## 仕組み

![dsh-notebook-capture ワークフロー](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

保存済み `.ipynb` を静的解析して `analysis.issues[]` を抽出し、隣接環境ファイルと合わせて REP 記録（`capture`）に封入したうえで、`nb_card` により Markdown および SARIF 2.1.0 を描画します。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
| --- | --- | --- |
| `nb_analyze` | 静的 `.ipynb` JSON 監査 | カーネル情報、import、シード、パス、`analysis.issues[]` |
| `nb_capture` | Notebook と隣接環境ファイルのハッシュ化 | `root` 配下の不変 REP 記録 |
| `nb_card` | キャプチャカードと診断出力の生成 | Markdown カードおよび SARIF 2.1.0 |

## 設定

主な設定項目（完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照）：

| キー | 型 | 既定値 | 説明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | `dsh-notebook-capture` の有効／無効。 |
| `root` | `string` | `".notebook-capture"` | REP 記録の保存先相対ディレクトリ。 |
| `workspaceRoot` | `string` | `process.cwd()` | Notebook・環境ファイル読み込みを許可するワークスペース境界。 |
| `maxBytes` | `number` | `10485760` | 読み込み可能な Notebook 最大サイズ（10 MiB）。 |
| `persist` | `boolean` | `true` | REP 記録をディスクへ保存するか（読み取り専用 CI では `false`）。 |

## セキュリティ境界・権限・既知の制限

- **コード実行ゼロ**：セルやカーネルは一切実行せず、保存済み JSON バイト列のみを解析します。
- **ワークスペース閉じ込め**：すべての参照パスは `workspaceRoot` 内に限定され、`maxBytes` 上限を順守します。
- **適用範囲**：キャプチャカードは保存時点の内容を記録するものであり、再実行時の完全一致を保証するものではありません。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`dsh-v0.4.0-rc.1` で検証済み、`0.4.1-alpha.1` PTC 既定モード対応）。
- **Node.js**：`^24.22.3 || >=26.13.1`（ESM 専用）。
- **Peer 依存**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 拡張と高度な使い方

- `dsh-repro-audit` と組み合わせてリポジトリ全体の再現性マニフェストとドリフト検査を実施できます。
- 読み取り専用 CI では `persist: false` を指定し、ディスク書き込みなしで `nb_card` を生成できます。

## よくある質問

**`nb_analyze` に Python や Jupyter のインストールは必要ですか？**  
不要です。Node.js 上で実行時依存関係ゼロのまま `.ipynb` JSON を直接解析します。

**どの環境ファイルが自動的にハッシュ化されますか？**  
Notebook と同じディレクトリの `requirements.txt`、`environment.yml`、`pyproject.toml`、`renv.lock`、`Pipfile`、`Dockerfile` です。

## エコシステムと相互運用性

PerryLink DeepSeek Harness プラグインファミリーの一部です。全体一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

- 検証：`pnpm run check`
- ライセンス・セキュリティ：[LICENSE](LICENSE)（Apache-2.0）、[SECURITY.md](SECURITY.md)、[CHANGELOG.md](CHANGELOG.md)
