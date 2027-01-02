# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Plugin statique de capture de reproductibilité Jupyter Notebook pour DeepSeek Harness (`nb_analyze`, `nb_capture`, `nb_card`) : inspecte le JSON `.ipynb` sans exécuter aucune cellule, hache les fichiers d'environnement voisins et génère des preuves REP immuables, des cartes Markdown et des rapports SARIF 2.1.0.

![Carte outil dsh-notebook-capture](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-notebook-capture` analyse statiquement les notebooks Jupyter enregistrés (`.ipynb`) sans exécuter de cellules. Il relève métadonnées du noyau, comptages de cellules, anomalies d'ordre d'exécution, imports Python/R, installations à l'exécution, graines aléatoires, chemins absolus et présence des sorties, hache les déclarations d'environnement voisines et produit des preuves REP immuables, une carte Markdown et un rapport SARIF 2.1.0.

## Démarrage rapide

Installez le plugin avec `dsh-research-core` :

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

Flux minimal :

1. Exécutez `nb_analyze` sur `./analysis.ipynb` pour vérifier l'ordre d'exécution, les imports, les installations à l'exécution, les graines et les chemins absolus.
2. Exécutez `nb_capture` pour hacher le fichier `.ipynb` et les fichiers d'environnement voisins dans un enregistrement REP immuable sous `root`.
3. Exécutez `nb_card` pour générer une carte Markdown et des résultats SARIF 2.1.0 prêts pour la revue.

## Capacités principales

- **Inspection statique (`nb_analyze`)** : analyse le JSON `.ipynb` (noyau/langage/version, cellules code/Markdown, `out_of_order`, `unexecuted_cells`, imports Python/R, `runtime_install`, `no_seed`, `absolute_paths`, `outputs_missing`).
- **Capture immuable d'environnement et de hachages (`nb_capture`)** : hache le `.ipynb` et les fichiers voisins (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) dans un enregistrement REP immuable.
- **Rapports de revue (`nb_card`)** : produit une carte Markdown et un rapport SARIF 2.1.0 avec pistes de remédiation pour chaque anomalie.

## Fonctionnement

![Flux de travail dsh-notebook-capture](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

Un fichier `.ipynb` enregistré est analysé statiquement en constats structurés (`analysis.issues[]`), haché avec ses fichiers d'environnement voisins dans un enregistrement REP (`capture`), puis rendu via `nb_card` en Markdown et SARIF 2.1.0.

## Commandes, outils et interface

| Outil | Rôle | Sorties principales |
| --- | --- | --- |
| `nb_analyze` | Audit statique du JSON `.ipynb` | Métadonnées noyau, imports, graines, chemins, `analysis.issues[]` |
| `nb_capture` | Hachage du notebook et des fichiers d'environnement | Enregistrement REP immuable sous `root` |
| `nb_card` | Génération de la carte et des diagnostics | Carte Markdown et rapport SARIF 2.1.0 |

## Configuration

Options principales (schéma complet dans [docs/configuration.md](docs/configuration.md)) :

| Clé | Type | Défaut | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Active ou désactive `dsh-notebook-capture`. |
| `root` | `string` | `".notebook-capture"` | Répertoire relatif de stockage des enregistrements REP. |
| `workspaceRoot` | `string` | `process.cwd()` | Limite du workspace autorisé pour la lecture. |
| `maxBytes` | `number` | `10485760` | Taille maximale lisible d'un notebook en octets (10 Mio). |
| `persist` | `boolean` | `true` | Persiste les enregistrements REP sur disque (`false` en CI lecture seule). |

## Limites de sécurité, permissions et limitations connues

- **Zéro exécution de code** : aucune cellule ni aucun noyau n'est exécuté ; seule la représentation JSON enregistrée est lue.
- **Confinement au workspace** : tous les chemins doivent rester dans `workspaceRoot` et respecter la limite `maxBytes`.
- **Périmètre** : une carte documente le fichier enregistré mais ne prouve pas qu'une réexécution produira des sorties identiques.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (vérifié sur `dsh-v0.4.0-rc.1`, adapté au mode PTC par défaut `0.4.1-alpha.1`).
- **Node.js** : `^24.22.3 || >=26.13.1` (ESM uniquement).
- **Peers** : `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensions et usage avancé

- Associez-le à `dsh-repro-audit` pour les manifestes de reproductibilité et la détection de dérive au niveau du dépôt.
- Définissez `persist: false` dans un pipeline CI en lecture seule pour produire des rapports `nb_card` sans écriture disque.

## FAQ

**`nb_analyze` nécessite-t-il Python ou Jupyter ?**  
Non. Il analyse directement le JSON `.ipynb` dans Node.js sans aucune dépendance d'exécution.

**Quels fichiers d'environnement sont hachés automatiquement ?**  
Les fichiers voisins `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile` et `Dockerfile`.

## Écosystème et interopérabilité

Membre de la famille PerryLink DeepSeek Harness. Consultez le catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

- Vérification : `pnpm run check`
- Licence et sécurité : [LICENSE](LICENSE) (Apache-2.0), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md)
