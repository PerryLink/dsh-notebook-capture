# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)](package.json)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · Peer `dsh-research-core ^0.1.0` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,202** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-notebook-capture); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-notebook-capture real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## अवलोकन

`dsh-notebook-capture` किसी भी सेल को चलाए बिना सहेजे गए Jupyter नोटबुक (`.ipynb`) का स्थिर निरीक्षण करता है। यह कर्नेल मेटाडेटा, सेल गणना, निष्पादन क्रम विसंगतियाँ, Python/R इम्पोर्ट, रनटाइम पैकेज इंस्टॉल, रैंडम सीड, पूर्ण पथ और आउटपुट उपस्थिति रिकॉर्ड करता है, समीपवर्ती पर्यावरण घोषणाओं को हैश करता है, और परिणाम को अपरिवर्तनीय REP साक्ष्य, Markdown कैप्चर कार्ड और SARIF 2.1.0 निष्कर्षों के रूप में पैकेज करता है।

## त्वरित शुरुआत

साझा रिसर्च कोर पीयर के साथ प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
dsh --profile <name> --dump-config | grep dsh-notebook-capture
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-notebook-capture
```

एजेंट से `nb_analyze` के साथ कार्यक्षेत्र नोटबुक का निरीक्षण करने, `nb_capture` के साथ उसके हैश सील करने और `nb_card` के साथ समीक्षा योग्य सारांश रेंडर करने के लिए कहें।

## मुख्य क्षमताएँ

- **स्थिर नोटबुक निरीक्षण (`nb_analyze`)**: कर्नेल/भाषा/संस्करण, कोड बनाम मार्कडाउन सेल गणना, `out_of_order` और `unexecuted_cells` निष्पादन गणना, Python/R इम्पोर्ट, `runtime_install` (`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths` और `outputs_missing` के लिए `.ipynb` JSON को पार्स करता है।
- **अपरिवर्तनीय पर्यावरण और हैश कैप्चर (`nb_capture`)**: समीपवर्ती पर्यावरण घोषणाओं (`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`) के साथ `.ipynb` फ़ाइल को हैश करता है और एक अपरिवर्तनीय REP साक्ष्य रिकॉर्ड संग्रहीत करता है।
- **समीक्षा के लिए तैयार रिपोर्टिंग (`nb_card`)**: प्रत्येक पहचानी गई समस्या के लिए ठोस सुधार संकेतों के साथ एक Markdown कैप्चर कार्ड और SARIF 2.1.0 रिपोर्ट रेंडर करता है।

## यह कैसे काम करता है

![dsh-notebook-capture workflow diagram](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

सहेजी गई `.ipynb` फ़ाइल को स्थिर रूप से संरचित निष्कर्षों (`analysis.issues[]`) में पार्स किया जाता है, समीपवर्ती पर्यावरण फ़ाइलों के साथ एक REP रिकॉर्ड (`capture`) में हैश किया जाता है, और `nb_card` के माध्यम से Markdown और SARIF 2.1.0 के रूप में रेंडर किया जाता है।

## कमांड, टूल और UI

- `nb_analyze` — मेटाडेटा, इम्पोर्ट, सीड, पथ और पुनरुत्पादन समस्याओं की रिपोर्ट करने वाला स्थिर `.ipynb` JSON ऑडिट।
- `nb_capture` — नोटबुक और समीपवर्ती पर्यावरण पिन को हैश करता है और `root` के तहत एक अपरिवर्तनीय REP रिकॉर्ड लिखता है।
- `nb_card` — एक Markdown कैप्चर कार्ड और SARIF 2.1.0 निष्कर्ष पेलोड उत्पन्न करता है।

## कॉन्फ़िगरेशन

मुख्य विकल्प: `enabled` (`true`), `root` (`".notebook-capture"`), `workspaceRoot` (`process.cwd()`), `maxBytes` (`10485760`), और `persist` (`true`)। पूर्ण विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **शून्य कोड निष्पादन**: नोटबुक सेल और कर्नेल कभी निष्पादित नहीं किए जाते; विश्लेषण सख्ती से सहेजे गए JSON बाइट्स पर काम करता है।
- **कार्यक्षेत्र सीमाबद्धता**: सभी नोटबुक और पर्यावरण पथ `workspaceRoot` के भीतर हल होने चाहिए और `maxBytes` आकार सीमा का पालन करना चाहिए।
- **दायरा**: एक कैप्चर कार्ड दस्तावेज़ित करता है कि सहेजी गई फ़ाइल में क्या है; यह साबित नहीं करता कि नोटबुक को दोबारा चलाने से समान आउटपुट मिलेंगे।

## संगतता

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`dsh-v0.4.0-rc.1` पर सत्यापित)।
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (केवल ESM)।
- **Peers**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`।

## एक्सटेंशन और उन्नत उपयोग

- रिपॉजिटरी-व्यापी पुनरुत्पादन मैनिफ़ेस्ट और ड्रिफ्ट जाँच के लिए `dsh-repro-audit` के साथ संयोजित करें।
- डिस्क पर लिखे बिना `nb_card` रिपोर्ट उत्पन्न करने के लिए केवल-पठन CI पाइपलाइनों में `persist: false` सेट करें।

## अक्सर पूछे जाने वाले प्रश्न

- **क्या `nb_analyze` के लिए Python या Jupyter इंस्टॉल होना आवश्यक है?** नहीं। यह शून्य रनटाइम निर्भरताओं के साथ सीधे Node.js में `.ipynb` JSON को पार्स करता है।
- **कौन सी पर्यावरण फ़ाइलें स्वचालित रूप से हैश की जाती हैं?** नोटबुक निर्देशिका में समीपवर्ती `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, और `Dockerfile` फ़ाइलें।

## इकोसिस्टम और अंतरसंचालनीयता

PerryLink DeepSeek Harness प्लगइन परिवार का हिस्सा। [docs/family.md](docs/family.md) में पूरा कैटलॉग ब्राउज़ करें।

## विकास और लाइसेंस

```sh
pnpm run check
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। सुरक्षा नीति [SECURITY.md](SECURITY.md) में है।

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
