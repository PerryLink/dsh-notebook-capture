<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png" width="100%" alt="dsh-notebook-capture का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में nb_card कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और टूल का वास्तविक आउटपुट">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>nb_card</code> टूल-परिणाम का Web UI रेंडर — इनपुट रिपॉज़िटरी के `test/fixtures.ts` का संश्लेषित notebook fixture है (5 सेल, निष्पादन क्रम 1/3/2, seed 42, एक निरपेक्ष पथ, एक कभी न चलाया गया सेल), और आउटपुट टूल का वास्तविक कैप्चर कार्ड है: notebook sha256, requirements.txt हैश, imports, seeds और प्रत्येक समस्या का सुझाव। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-notebook-capture

वर्तमान संस्करण `0.1.15`।

**आपकी मशीन पर चलने वाला notebook अभी reproducible नहीं है। जो सहेजी गई फ़ाइल वास्तव में कहती है, उसी को capture करें।**

*`.ipynb` JSON को बिना चलाए पढ़ता है: kernel, execution order, imports, runtime installs, seeds, absolute paths, output state, और notebook व उसकी environment declarations के hashes — REP evidence और Markdown card के रूप में।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- **`nb_analyze`** — notebook को parse करके बताता है: kernel/भाषा/version, code बनाम markdown cells, execution counts (`out-of-order` और `never run`), imports (Python और R), runtime installs (`!pip install`, `%conda install`, `install.packages`), seed literals, absolute paths, और क्या outputs सहेजे गए थे।
- **`nb_capture`** — notebook और उसके पास की हर environment declaration (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`, …) का hash निकालता है, notebook को अपरिवर्तनीय REP evidence के रूप में रखता है, और एक record लिखता है जिसके artifacts notebook और environment के hashes हैं।
- **`nb_card`** — Markdown card + SARIF 2.1.0.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-flow-v5-light.svg" width="100%" alt="dsh-notebook-capture संरचना: सहेजा गया .ipynb बिना execution के विश्लेषित होता है — kernel, execution order, imports, runtime installs, seeds, absolute paths और output state — फिर notebook और हर environment declaration का hash लिया जाता है, हर issue के लिए एक check के साथ REP evidence के रूप में रखा जाता है, और Markdown card व SARIF 2.1.0 में render होता है; निर्णय समीक्षक के पास रहता है">
</picture>

*संरचना: analyze → capture → report; `analysis.issues[]` और `capture` दो outputs हैं, और `nb_card` उन्हें Markdown व SARIF 2.1.0 के रूप में render करता है। आरेख के भीतर केवल असली tool और field नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए है।*

## यह क्या नहीं करता

- **कोई execution नहीं।** कुछ भी नहीं चलाया जाता; card सहेजी गई फ़ाइल के बारे में है।
- **reproducibility की गारंटी नहीं।** साफ़ card का अर्थ है कि फ़ाइल खुद को वर्णित करती है, यह नहीं कि परिणाम दोबारा बनाए जा सकते हैं।
- **dependency resolution नहीं।** environment फ़ाइलें दर्ज करता है; यह नहीं जाँचता कि वे पूरी या installable हैं।
- **hidden-state detection नहीं।** वह kernel memory, जिस पर कोई cell निर्भर था पर जो कभी दर्ज नहीं हुई, यहाँ अदृश्य है।
- **HTML/`.py` conversion नहीं।** केवल `.ipynb`; ज़रूरत हो तो पहले `jupyter nbconvert` चलाएँ।

## संरचनात्मक जाँचें

| कोड | गंभीरता | अर्थ |
|---|---|---|
| `out_of_order` | warning | execution counts बढ़ते क्रम में नहीं हैं |
| `unexecuted_cells` | warning | ऐसी code cells जिनका execution count नहीं है |
| `runtime_install` | warning | notebook के अंदर install किए गए packages |
| `no_seed` | warning | code cells हैं पर कोई seed literal नहीं |
| `absolute_paths` | warning | `/home/…`, `/Users/…`, `C:\…` literals |
| `outputs_missing` | info | किसी cell में सहेजा गया output नहीं है |
| `no_kernel` | warning | metadata में kernel/भाषा नहीं है |
| `no_imports` | info | कोई import statement नहीं मिला |
| environment declaration अनुपस्थित | warning | capture के warnings में बताया जाता है |

## टूल्स

### `nb_analyze`

`{ text? | path? }` → `{ ok, analysis }`.

### `nb_capture`

`{ path, persist? }` → `{ ok, capture, evidenceId?, recordPath? }`.

### `nb_card`

`{ capture }` → `{ ok, markdown, sarif }`.

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `NOT_NOTEBOOK` · `INVALID_JSON` · `STORE_ERROR`

## अनुकूलता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (2026-12-18 को सत्यापित); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| runtime dependencies | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
```

## कॉन्फ़िगरेशन

| Key | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी mount नहीं होता |
| `root` | `.notebook-capture` | store और records की जड़ |
| `workspaceRoot` | `process.cwd()` | notebook paths इसी के भीतर resolve होने चाहिए |
| `maxBytes` | `10485760` | notebook फ़ाइल, text और आसन्न environment फ़ाइल की सीमा (सीमा टूटे तो विफल, कभी truncate नहीं) |
| `persist` | `true` | notebook को REP evidence + record के रूप में सहेजता है |

## सुरक्षा सीमाएँ

- notebook पर केवल पढ़ता है; लिखता केवल `root` के नीचे है।
- `realpath` containment; symlink से बाहर निकलना अस्वीकार होता है।
- आकार की सीमा टूटने पर स्पष्ट विफलता; खराब JSON स्थिर कोड के साथ अस्वीकार होता है।
- notebook JSON को data माना जाता है; cells का source कभी नहीं चलाया जाता।

## मूल्यांकन

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png`: टूल का वास्तविक आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; इस रिपॉज़िटरी में `samples/quickstart` नहीं है, इसलिए प्रत्येक कैप्चर अपने इनपुट का स्रोत `capture.json` और बैच के `spec-<repo>.json` में `input_constructed`/`input_note` के रूप में दर्ज करता है; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

![dsh-notebook-capture टेस्ट सूट: 4 टेस्ट फ़ाइलों की इलस्ट्रेटिव मॉकअप — 6 analysis टेस्ट, 8 runtime व tool टेस्ट, mount contract और 2 plugin टेस्ट सभी पास](https://raw.githubusercontent.com/PerryLink/dsh-notebook-capture/main/docs/assets/dsh-notebook-capture-demo.gif)

*एनिमेटेड: 2026-11-21 की असली `pnpm test` output (4 टेस्ट फ़ाइलें, 17 टेस्ट)। इस plugin का CLI नहीं है, इसलिए उसका अपना suite ही वह रन है — parsing, execution-order detection, REP record के साथ capture, और card।*

**17 टेस्ट**: source arrays का जोड़, अमान्य JSON/गैर-notebook/खराब cell का अस्वीकार, cell गिनती, out-of-order पहचान, कभी न चली cells, imports/installs/seeds/absolute paths (प्रति कॉल एक seed finding), kernel metadata, environment hash + वैध REP record के साथ capture (notebook + env artifacts), text और file दोनों से analyze, file/text आकार सीमाएँ, traversal/symlink/अमान्य/अति-बड़े का अस्वीकार, tool schemas, analyze→capture→card end-to-end, खराब capture का अस्वीकार, failure शाखाएँ, plugin contract, package contract। कृत्रिम notebook fixture `test/fixtures.ts` में रहता है, इसलिए उसे import करने से किसी दूसरे suite के टेस्ट दोबारा पंजीकृत नहीं होते।

कोई benchmark दावा नहीं किया गया: ये एक फ़ाइल फ़ॉर्मैट पर संरचनात्मक जाँचें हैं, fixtures से स्थिर; reproducibility परिणामों का कोई labelled corpus नहीं है।

## ज्ञात सीमाएँ (v0.1)

- import/seed/path पहचान cell source पर regex आधारित है; असामान्य code आकार छूट सकते हैं।
- environment फ़ाइलें केवल notebook के पास खोजी जाती हैं (repository root में नहीं)।
- execution order सहेजे गए `execution_count` का उपयोग करता है; counts मिटाए गए notebook "कभी नहीं चला" जैसा दिखता है।
- card यह नहीं जान सकता कि कोई figure सचमुच सहेजे गए code से आया था या नहीं।

## लाइसेंस

Apache-2.0. runtime में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
