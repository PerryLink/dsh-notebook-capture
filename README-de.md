# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Statisches Jupyter-Notebook-Reproduzierbarkeits-Plugin für DeepSeek Harness (`nb_analyze`, `nb_capture`, `nb_card`): prüft `.ipynb`-JSON ohne Zellenausführung, hasht benachbarte Umgebungsdateien und erzeugt unveränderliche REP-Nachweise, Markdown-Karten und SARIF-2.1.0-Befunde.

![dsh-notebook-capture Tool-Karte](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Überblick

`dsh-notebook-capture` inspiziert gespeicherte Jupyter-Notebooks (`.ipynb`) rein statisch, ohne eine einzige Zelle auszuführen. Es erfasst Kernel-Metadaten, Zellzahlen, Abweichungen in der Ausführungsreihenfolge, Python-/R-Imports, Laufzeit-Installationen, Zufalls-Seeds, absolute Pfade und Ausgaben, hasht benachbarte Umgebungsdateien und verpackt das Ergebnis als unveränderlichen REP-Nachweis, Markdown-Karte und SARIF-2.1.0-Bericht.

## Schnellstart

Gemeinsam mit `dsh-research-core` installieren:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

Minimaler Ablauf:

1. `nb_analyze` auf `./analysis.ipynb` ausführen, um Ausführungsreihenfolge, Imports, Seeds und absolute Pfade zu prüfen.
2. Mit `nb_capture` das Notebook und benachbarte Umgebungsdateien hashen und einen unveränderlichen REP-Eintrag unter `root` speichern.
3. Mit `nb_card` eine Markdown-Karte und SARIF-2.1.0-Befunde für Reviews erstellen.

## Kernfunktionen

- **Statische Notebook-Prüfung (`nb_analyze`)**: Analysiert `.ipynb`-JSON auf Kernel/Sprache/Version, Code- vs. Markdown-Zellen, `out_of_order`, `unexecuted_cells`, Python-/R-Imports, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths` und `outputs_missing`.
- **Unveränderliche Umgebungs- & Hash-Erfassung (`nb_capture`)**: Hasht `.ipynb` samt benachbarten Dateien (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) als REP-Nachweis.
- **Review-fertige Berichte (`nb_card`)**: Erzeugt Markdown-Karten und SARIF-2.1.0-Berichte mit konkreten Behebungshinweisen.

## Funktionsweise

![dsh-notebook-capture Ablauf](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

Eine gespeicherte `.ipynb`-Datei wird statisch in strukturierte Befunde (`analysis.issues[]`) zerlegt, zusammen mit benachbarten Umgebungsdateien in einen REP-Eintrag (`capture`) gehasht und über `nb_card` als Markdown sowie SARIF 2.1.0 ausgegeben.

## Befehle, Tools & UI

| Tool | Zweck | Zentrale Ausgaben |
| --- | --- | --- |
| `nb_analyze` | Statisches `.ipynb`-JSON-Audit | Kernel-Metadaten, Imports, Seeds, Pfade, `analysis.issues[]` |
| `nb_capture` | Hashing von Notebook & Umgebungsdateien | Unveränderlicher REP-Eintrag unter `root` |
| `nb_card` | Ausgabe von Karte und Diagnosen | Markdown-Karte und SARIF-2.1.0-Befunde |

## Konfiguration

Wichtige Optionen (vollständiges Schema in [docs/configuration.md](docs/configuration.md)):

| Schlüssel | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Aktiviert oder deaktiviert `dsh-notebook-capture`. |
| `root` | `string` | `".notebook-capture"` | Relatives Speicherverzeichnis für REP-Einträge. |
| `workspaceRoot` | `string` | `process.cwd()` | Erlaubte Workspace-Grenze für Lesezugriffe. |
| `maxBytes` | `number` | `10485760` | Maximale lesbare Notebook-Größe in Bytes (10 MiB). |
| `persist` | `boolean` | `true` | Schreibt REP-Einträge auf Platte (`false` für Read-only-CI). |

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Keine Codeausführung**: Zellen und Kernel werden niemals gestartet; ausgewertet werden ausschließlich gespeicherte JSON-Bytes.
- **Workspace-Eingrenzung**: Alle Pfade müssen innerhalb von `workspaceRoot` liegen und `maxBytes` einhalten.
- **Geltungsbereich**: Eine Capture-Karte dokumentiert den gespeicherten Zustand, beweist aber keine identische Reproduzierbarkeit bei erneutem Lauf.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verifiziert auf `dsh-v0.4.0-rc.1`, angepasst an `0.4.1-alpha.1` PTC-Standardmodus).
- **Node.js**: `^24.22.3 || >=26.13.1` (nur ESM).
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Erweiterungen & fortgeschrittene Nutzung

- Kombinierbar mit `dsh-repro-audit` für Repository-weite Reproduzierbarkeits-Manifeste und Drift-Prüfungen.
- Setzen Sie `persist: false` in Read-only-CI-Pipelines, um `nb_card`-Berichte ohne Schreibzugriff zu erzeugen.

## FAQ

**Benötigt `nb_analyze` eine lokale Python- oder Jupyter-Installation?**  
Nein. Das Plugin parst `.ipynb`-JSON direkt in Node.js ohne Laufzeitabhängigkeiten.

**Welche Umgebungsdateien werden automatisch gehasht?**  
Benachbarte Dateien `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile` und `Dockerfile`.

## Ökosystem & Interoperabilität

Teil der PerryLink-DeepSeek-Harness-Plugin-Familie. Der vollständige Katalog steht in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

- Prüfung: `pnpm run check`
- Lizenz & Sicherheit: [LICENSE](LICENSE) (Apache-2.0), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md)
