# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,202** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-notebook-capture); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-notebook-capture real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Visão geral

`dsh-notebook-capture` inspeciona estaticamente notebooks Jupyter salvos (`.ipynb`) sem executar nenhuma célula. Ele registra metadados do kernel, contagens de células, anomalias de ordem de execução, importações de Python/R, instalações de pacotes em tempo de execução, sementes aleatórias, caminhos absolutos e presença de saídas, calcula o hash de declarações de ambiente adjacentes e empacota o resultado como evidência REP imutável, um cartão de captura em Markdown e achados SARIF 2.1.0.

## Início rápido

Instale o plugin junto com o peer compartilhado do núcleo de pesquisa:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-notebook-capture
```

Peça ao agente para inspecionar um notebook do espaço de trabalho com `nb_analyze`, selar seus hashes com `nb_capture` e renderizar um resumo revisável com `nb_card`.

## Recursos principais

- **Inspeção estática de notebook (`nb_analyze`)**: Analisa o JSON `.ipynb` para kernel/linguagem/versão, contagens de células de código vs. markdown, contagens de execução `out_of_order` e `unexecuted_cells`, importações Python/R, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths` e `outputs_missing`.
- **Captura imutável de ambiente e hashes (`nb_capture`)**: Calcula o hash do arquivo `.ipynb` junto com declarações de ambiente adjacentes (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) e armazena um registro imutável de evidência REP.
- **Relatórios prontos para revisão (`nb_card`)**: Renderiza um cartão de captura em Markdown e um relatório SARIF 2.1.0 com dicas concretas de remediação para cada problema detectado.

## Como funciona

![dsh-notebook-capture workflow diagram](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

Um arquivo `.ipynb` salvo é analisado estaticamente em achados estruturados (`analysis.issues[]`), tem seu hash calculado junto com arquivos de ambiente adjacentes em um registro REP (`capture`) e é renderizado via `nb_card` como Markdown e SARIF 2.1.0.

## Comandos, ferramentas e interface

- `nb_analyze` — Auditoria estática de JSON `.ipynb` relatando metadados, importações, sementes, caminhos e problemas de reprodutibilidade.
- `nb_capture` — Calcula o hash do notebook e dos pinos de ambiente adjacentes e grava um registro REP imutável em `root`.
- `nb_card` — Gera um cartão de captura em Markdown e um payload de achados SARIF 2.1.0.

## Configuração

Opções principais: `enabled` (`true`), `root` (`".notebook-capture"`), `workspaceRoot` (`process.cwd()`), `maxBytes` (`10485760`) e `persist` (`true`). Consulte [docs/configuration.md](docs/configuration.md) para todos os detalhes.

## Limites de segurança, permissões e limitações conhecidas

- **Zero execução de código**: Células e kernels do notebook nunca são executados; a análise opera estritamente sobre bytes JSON salvos.
- **Confinamento ao espaço de trabalho**: Todos os caminhos de notebook e ambiente devem resolver dentro de `workspaceRoot` e respeitar o limite de tamanho `maxBytes`.
- **Escopo**: Um cartão de captura documenta o que o arquivo salvo contém; não comprova que reexecutar o notebook reproduzirá saídas idênticas.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado em `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (somente ESM).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensões e uso avançado

- Combine com `dsh-repro-audit` para manifestos de reprodutibilidade em todo o repositório e verificações de deriva.
- Defina `persist: false` em pipelines de CI somente leitura para gerar relatórios `nb_card` sem gravar em disco.

## Perguntas frequentes

- **O `nb_analyze` precisa de Python ou Jupyter instalados?** Não. Ele analisa JSON `.ipynb` diretamente no Node.js com zero dependências de execução.
- **Quais arquivos de ambiente têm hash calculado automaticamente?** Arquivos adjacentes `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile` e `Dockerfile` no diretório do notebook.

## Ecossistema e interoperabilidade

Parte da família de plugins PerryLink para DeepSeek Harness. Navegue pelo catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Política de segurança em [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
