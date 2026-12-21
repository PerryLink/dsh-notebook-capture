<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-notebook-capture: la llamada nb_card expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real de la herramienta">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>nb_card</code> — la entrada es el fixture de notebook sintético de `test/fixtures.ts` del repositorio (5 celdas, orden de ejecución 1/3/2, seed 42, una ruta absoluta, una celda nunca ejecutada), y la salida es la tarjeta de captura real de la herramienta: sha256 del notebook, hash de requirements.txt, imports, seeds y sugerencias por incidencia. La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-notebook-capture

Versión actual `0.1.16`。

**Un notebook que se ejecuta en tu máquina todavía no es reproducible. Captura lo que el archivo guardado dice realmente.**

*Lee el JSON de `.ipynb` sin ejecutarlo: kernel, orden de ejecución, imports, instalaciones en tiempo de ejecución, semillas, rutas absolutas, estado de las salidas y hashes del notebook y de sus declaraciones de entorno — como evidencia REP y tarjeta Markdown.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Qué hace

- **`nb_analyze`** — analiza el notebook y reporta: kernel/lenguaje/versión, celdas de código frente a markdown, índices de ejecución (`out-of-order` y `never run`), imports (Python y R), instalaciones en tiempo de ejecución (`!pip install`, `%conda install`, `install.packages`), literales de semilla, rutas absolutas y si se guardaron las salidas.
- **`nb_capture`** — calcula el hash del notebook y de cada declaración de entorno que lo acompaña (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`, …), guarda el notebook como evidencia REP inmutable y escribe un registro cuyos artefactos son los hashes del notebook y del entorno.
- **`nb_card`** — tarjeta Markdown + SARIF 2.1.0.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-light.svg" width="100%" alt="dsh-notebook-capture estructura: un .ipynb guardado se analiza sin ejecutarlo — kernel, orden de ejecución, imports, instalaciones en tiempo de ejecución, semillas, rutas absolutas y estado de las salidas — después se calcula el hash del notebook y de cada declaración de entorno, se guardan como evidencia REP con una comprobación por issue y se renderizan como tarjeta Markdown y SARIF 2.1.0; el veredicto queda en el revisor">
</picture>

*Estructura: analizar → capturar → reportar; `analysis.issues[]` y `capture` son las dos salidas, y `nb_card` las renderiza como Markdown y SARIF 2.1.0. Las etiquetas dentro del diagrama son los nombres reales de herramientas y campos, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Sin ejecución.** No se ejecuta nada; la tarjeta habla del archivo guardado.
- **Sin garantía de reproducibilidad.** Una tarjeta limpia significa que el archivo se autodescribe, no que los resultados puedan regenerarse.
- **Sin resolución de dependencias.** Registra archivos de entorno; no comprueba que estén completos ni que sean instalables.
- **Sin detección de estado oculto.** La memoria del kernel de la que dependía una celda pero que nunca quedó registrada es invisible aquí.
- **Sin conversión a HTML/`.py`.** Solo `.ipynb`; usa `jupyter nbconvert` primero si hace falta.

## Comprobaciones estructurales

| Código | Gravedad | Significado |
|---|---|---|
| `out_of_order` | warning | los índices de ejecución no son crecientes |
| `unexecuted_cells` | warning | celdas de código sin índice de ejecución |
| `runtime_install` | warning | paquetes instalados dentro del notebook |
| `no_seed` | warning | hay celdas de código pero ningún literal de semilla |
| `absolute_paths` | warning | literales `/home/…`, `/Users/…`, `C:\…` |
| `outputs_missing` | info | ninguna celda lleva salidas guardadas |
| `no_kernel` | warning | los metadatos no tienen kernel/lenguaje |
| `no_imports` | info | no se encontró ninguna sentencia import |
| falta la declaración de entorno | warning | se reporta en los warnings de la captura |

## Herramientas

### `nb_analyze`

`{ text? | path? }` → `{ ok, analysis }`.

### `nb_capture`

`{ path, persist? }` → `{ ok, capture, evidenceId?, recordPath? }`.

### `nb_card`

`{ capture }` → `{ ok, markdown, sarif }`.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `NOT_NOTEBOOK` · `INVALID_JSON` · `STORE_ERROR`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
```

## Configuración

| Clave | Valor por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.notebook-capture` | raíz de almacenamiento y registros |
| `workspaceRoot` | `process.cwd()` | las rutas de notebook deben resolver dentro de ella |
| `maxBytes` | `10485760` | tope del archivo o texto del notebook y de los archivos de entorno adyacentes (falla, nunca trunca) |
| `persist` | `true` | guarda el notebook como evidencia REP + registro |

## Límites de seguridad

- Solo lectura sobre el notebook; escribe únicamente bajo `root`.
- Contención mediante `realpath`; se rechazan los escapes por enlace simbólico.
- El tope de tamaño falla en voz alta; el JSON malformado se rechaza con un código estable.
- El JSON del notebook se trata como datos; el código de las celdas nunca se ejecuta.

## Evaluación

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que cada captura registra el origen de su entrada en `input_constructed`/`input_note` dentro de `capture.json` y en el `spec-<repo>.json` del lote; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

![Suite de pruebas de dsh-notebook-capture: una mockup ilustrativo (salida real renderizada) de los 4 archivos de prueba — 6 pruebas de análisis, 8 pruebas de runtime y herramientas, el contrato de montaje y 2 pruebas de plugin pasan](https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-demo.gif)

*Animado: la salida real de `pnpm test` el 2026-11-21 (4 archivos de prueba, 17 pruebas). El plugin no tiene CLI, así que su propia suite es la ejecución — parsing, detección del orden de ejecución, captura con registro REP y la tarjeta.*

**17 pruebas**: unión de arrays de source, rechazo de JSON inválido/no-notebook/celda malformada, conteo de celdas, detección de orden, celdas nunca ejecutadas, imports/instalaciones/semillas/rutas absolutas (una finding de semilla por llamada), metadatos de kernel, captura con hash de entorno + registro REP válido (artefactos de notebook + entorno), análisis desde texto y desde archivo, topes de tamaño de archivo y texto, rechazo de traversal/enlace simbólico/inválido/sobredimensionado, esquemas de herramientas, analyze→capture→card de extremo a extremo, rechazo de captura malformada, ramas de fallo, contrato de plugin, contrato de paquete. El fixture sintético del notebook vive en `test/fixtures.ts`, así que importarlo no vuelve a registrar las pruebas de otra suite.

No se declara ningún benchmark: son comprobaciones estructurales sobre un formato de archivo, fijadas por fixtures; no existe un corpus etiquetado de resultados de reproducibilidad.

## Limitaciones conocidas (v0.1)

- La detección de imports/semillas/rutas se basa en regex sobre el código de las celdas; formas de código poco habituales pueden pasar desapercibidas.
- Los archivos de entorno solo se buscan junto al notebook (no en la raíz del repositorio).
- El orden de ejecución usa el `execution_count` guardado; un notebook con los contadores borrados parece "nunca ejecutado".
- La tarjeta no puede saber si una figura provino realmente del código guardado.

## Licencia

Apache-2.0. Sin código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
