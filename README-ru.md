# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Статический плагин фиксации воспроизводимости Jupyter Notebook для DeepSeek Harness (`nb_analyze`, `nb_capture`, `nb_card`): анализирует JSON `.ipynb` без выполнения ячеек, хеширует соседние файлы окружения и формирует неизменяемые REP-доказательства, Markdown-карточки и отчёты SARIF 2.1.0.

![Карточка инструмента dsh-notebook-capture](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Обзор

`dsh-notebook-capture` статически проверяет сохранённые ноутбуки Jupyter (`.ipynb`) без запуска кода. Плагин собирает метаданные ядра, количество ячеек, нарушения порядка выполнения, импорты Python/R, установки пакетов в рантайме, генераторы случайных чисел (seed), абсолютные пути и наличие выводов, хеширует соседние файлы окружения и упаковывает результат в неизменяемую REP-запись, карточку Markdown и отчёт SARIF 2.1.0.

## Быстрый старт

Установите плагин вместе с `dsh-research-core`:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

Минимальный сценарий:

1. Запустите `nb_analyze` для `./analysis.ipynb`, чтобы проверить порядок выполнения, импорты, seed и абсолютные пути.
2. Выполните `nb_capture`, чтобы захешировать `.ipynb` и соседние файлы окружения в неизменяемую REP-запись в `root`.
3. Вызовите `nb_card`, чтобы получить Markdown-карточку и отчёт SARIF 2.1.0 для рецензентов.

## Ключевые возможности

- **Статический анализ ноутбука (`nb_analyze`)**: разбирает JSON `.ipynb` (ядро/язык/версия, кодовые и Markdown-ячейки, `out_of_order`, `unexecuted_cells`, импорты Python/R, `runtime_install`, `no_seed`, `absolute_paths`, `outputs_missing`).
- **Неизменяемая фиксация окружения (`nb_capture`)**: хеширует `.ipynb` вместе с соседними файлами (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) в REP-запись.
- **Отчёты для ревью (`nb_card`)**: формирует Markdown-карточку и SARIF 2.1.0 с конкретными рекомендациями по исправлению.

## Как это работает

![Схема работы dsh-notebook-capture](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

Сохранённый файл `.ipynb` статически разбирается в структурированный список замечаний (`analysis.issues[]`), хешируется вместе с файлами окружения в REP-запись (`capture`) и рендерится через `nb_card` в Markdown и SARIF 2.1.0.

## Команды, инструменты и интерфейс

| Инструмент | Назначение | Основные результаты |
| --- | --- | --- |
| `nb_analyze` | Статический аудит JSON `.ipynb` | Метаданные ядра, импорты, seed, пути, `analysis.issues[]` |
| `nb_capture` | Хеширование ноутбука и файлов окружения | Неизменяемая REP-запись в `root` |
| `nb_card` | Генерация карточки и диагностики | Карточка Markdown и SARIF 2.1.0 |

## Конфигурация

Основные параметры (полная схема в [docs/configuration.md](docs/configuration.md)):

| Ключ | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Включает или отключает `dsh-notebook-capture`. |
| `root` | `string` | `".notebook-capture"` | Относительный каталог хранения REP-записей. |
| `workspaceRoot` | `string` | `process.cwd()` | Граница рабочего пространства для чтения файлов. |
| `maxBytes` | `number` | `10485760` | Максимальный размер читаемого ноутбука в байтах (10 МиБ). |
| `persist` | `boolean` | `true` | Сохранять ли REP-записи на диск (`false` для CI только для чтения). |

## Границы безопасности, права и известные ограничения

- **Ноль выполнения кода**: ячейки и ядра никогда не запускаются; анализируются только сохранённые байты JSON.
- **Изоляция рабочего пространства**: все пути проверяются на принадлежность `workspaceRoot` и лимит `maxBytes`.
- **Граница доказательства**: карточка фиксирует состояние сохранённого файла, но не доказывает идентичность повторного прогона.

## Совместимость

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (проверено на `dsh-v0.4.0-rc.1`, адаптировано под режим PTC по умолчанию `0.4.1-alpha.1`).
- **Node.js**: `^24.22.3 || >=26.13.1` (только ESM).
- **Peer-зависимости**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Расширения и продвинутое использование

- Сочетается с `dsh-repro-audit` для проектных манифестов воспроизводимости и обнаружения дрейфа.
- Установите `persist: false` в read-only CI, чтобы выпускать отчёты `nb_card` без записи на диск.

## Частые вопросы

**Нужны ли Python или Jupyter для `nb_analyze`?**  
Нет. Плагин напрямую разбирает JSON `.ipynb` в Node.js без runtime-зависимостей.

**Какие файлы окружения хешируются автоматически?**  
Соседние `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile` и `Dockerfile`.

## Экосистема и совместимость

Входит в семейство плагинов PerryLink DeepSeek Harness. Полный каталог см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

- Проверка: `pnpm run check`
- Лицензия и безопасность: [LICENSE](LICENSE) (Apache-2.0), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md)
