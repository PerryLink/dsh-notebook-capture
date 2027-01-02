# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,202** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-notebook-capture); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-notebook-capture real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Descripción general

`dsh-notebook-capture` inspecciona estáticamente cuadernos Jupyter guardados (`.ipynb`) sin ejecutar ninguna celda. Registra metadatos del kernel, recuentos de celdas, anomalías en el orden de ejecución, importaciones de Python/R, instalaciones de paquetes en tiempo de ejecución, semillas aleatorias, rutas absolutas y presencia de salidas, calcula el hash de declaraciones de entorno adyacentes y empaqueta el resultado como evidencia REP inmutable, una tarjeta de captura en Markdown y hallazgos SARIF 2.1.0.

## Inicio rápido

Instala el complemento junto con el peer compartido del núcleo de investigación:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-notebook-capture
```

Pide al agente que inspeccione un cuaderno del espacio de trabajo con `nb_analyze`, selle sus hashes con `nb_capture` y genere un resumen revisable con `nb_card`.

## Capacidades principales

- **Inspección estática de cuadernos (`nb_analyze`)**: Analiza el JSON de `.ipynb` para obtener kernel/lenguaje/versión, recuentos de celdas de código frente a markdown, recuentos de ejecución `out_of_order` y `unexecuted_cells`, importaciones de Python/R, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths` y `outputs_missing`.
- **Captura inmutable de entorno y hashes (`nb_capture`)**: Calcula el hash del archivo `.ipynb` junto con declaraciones de entorno adyacentes (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) y almacena un registro inmutable de evidencia REP.
- **Informes listos para revisión (`nb_card`)**: Genera una tarjeta de captura en Markdown y un informe SARIF 2.1.0 con sugerencias concretas de remediación para cada problema detectado.

## Cómo funciona

![dsh-notebook-capture workflow diagram](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

Un archivo `.ipynb` guardado se analiza estáticamente en hallazgos estructurados (`analysis.issues[]`), se calcula su hash junto con los archivos de entorno adyacentes en un registro REP (`capture`) y se renderiza mediante `nb_card` como Markdown y SARIF 2.1.0.

## Comandos, herramientas e interfaz

- `nb_analyze` — Auditoría estática de JSON `.ipynb` que informa metadatos, importaciones, semillas, rutas y problemas de reproducibilidad.
- `nb_capture` — Calcula el hash del cuaderno y los pines de entorno adyacentes y escribe un registro REP inmutable bajo `root`.
- `nb_card` — Genera una tarjeta de captura en Markdown y una carga de hallazgos SARIF 2.1.0.

## Configuración

Opciones clave: `enabled` (`true`), `root` (`".notebook-capture"`), `workspaceRoot` (`process.cwd()`), `maxBytes` (`10485760`) y `persist` (`true`). Consulta [docs/configuration.md](docs/configuration.md) para ver todos los detalles.

## Límites de seguridad, permisos y limitaciones conocidas

- **Cero ejecución de código**: Nunca se ejecutan celdas ni kernels del cuaderno; el análisis opera estrictamente sobre bytes JSON guardados.
- **Confinamiento al espacio de trabajo**: Todas las rutas de cuadernos y entornos deben resolverse dentro de `workspaceRoot` y respetar el límite de tamaño `maxBytes`.
- **Alcance**: Una tarjeta de captura documenta lo que contiene el archivo guardado; no demuestra que volver a ejecutar el cuaderno reproducirá salidas idénticas.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado en `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (solo ESM).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensiones y uso avanzado

- Combínalo con `dsh-repro-audit` para manifiestos de reproducibilidad a nivel de repositorio y comprobaciones de deriva.
- Establece `persist: false` en pipelines CI de solo lectura para generar informes `nb_card` sin escribir en disco.

## Preguntas frecuentes

- **¿Necesita `nb_analyze` tener Python o Jupyter instalados?** No. Analiza JSON `.ipynb` directamente en Node.js con cero dependencias de ejecución.
- **¿Qué archivos de entorno se procesan automáticamente con hash?** Los archivos adyacentes `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile` y `Dockerfile` en el directorio del cuaderno.

## Ecosistema e interoperabilidad

Parte de la familia de complementos PerryLink para DeepSeek Harness. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm run check
```

Licenciado bajo [Apache-2.0](LICENSE). Política de seguridad en [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
