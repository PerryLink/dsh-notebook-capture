# dsh-notebook-capture

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness용 정적 Jupyter Notebook 재현성 수집 플러그인(`nb_analyze`, `nb_capture`, `nb_card`)입니다. 셀을 실행하지 않고 `.ipynb` JSON을 검사하며 인접 환경 파일을 해시해 불변 REP 증거, Markdown 캡처 카드 및 SARIF 2.1.0 보고서를 생성합니다.

![dsh-notebook-capture 도구 카드](docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png)

## 개요

`dsh-notebook-capture`는 저장된 Jupyter Notebook(`.ipynb`)을 셀 실행 없이 정적으로 검사합니다. 커널 메타데이터, 셀 수, 실행 순서 이상, Python/R 임포트, 런타임 패키지 설치, 난수 시드, 절대 경로 및 출력 상태를 기록하고 인접 환경 선언 파일을 해시해 불변 REP 증거, Markdown 카드 및 SARIF 2.1.0 결과로 묶어 제공합니다.

## 빠른 시작

`dsh-research-core`와 함께 설치하세요.

```sh
dsh plugin --profile <name> add dsh-research-core dsh-notebook-capture
```

최소 워크플로:

1. `./analysis.ipynb`에 `nb_analyze`를 실행해 실행 순서, 임포트, 런타임 설치, 시드, 절대 경로를 점검합니다.
2. `nb_capture`로 `.ipynb`와 인접 환경 파일을 해시하고 `root` 하위에 불변 REP 기록을 저장합니다.
3. `nb_card`로 검토용 Markdown 캡처 카드와 SARIF 2.1.0 결과를 렌더링합니다.

## 핵심 기능

- **정적 Notebook 검사(`nb_analyze`)**: 커널/언어/버전, 코드·Markdown 셀 수, `out_of_order`·`unexecuted_cells`, Python/R 임포트, `runtime_install`(`!pip install`, `%conda install`, `install.packages`), `no_seed`, `absolute_paths`, `outputs_missing`을 파싱합니다.
- **불변 환경·해시 수집(`nb_capture`)**: `.ipynb`와 인접 환경 파일(`requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`)을 해시해 불변 REP 증거로 저장합니다.
- **검토용 보고서(`nb_card`)**: 각 이슈별 조치 힌트가 포함된 Markdown 캡처 카드와 SARIF 2.1.0 보고서를 생성합니다.

## 작동 방식

![dsh-notebook-capture 워크플로](docs/assets/dsh-notebook-capture-flow-v5-light.svg)

저장된 `.ipynb` 파일을 정적으로 파싱해 구조화된 발견 항목(`analysis.issues[]`)을 만들고, 인접 환경 파일과 함께 REP 기록(`capture`)으로 해시한 뒤 `nb_card`로 Markdown과 SARIF 2.1.0을 출력합니다.

## 명령어, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
| --- | --- | --- |
| `nb_analyze` | 정적 `.ipynb` JSON 감사 | 커널 메타데이터, 임포트, 시드, 경로, `analysis.issues[]` |
| `nb_capture` | Notebook 및 인접 환경 파일 해싱 | `root` 하위의 불변 REP 기록 |
| `nb_card` | 캡처 카드 및 진단 출력 생성 | Markdown 캡처 카드 및 SARIF 2.1.0 |

## 설정

주요 설정 옵션(전체 스키마는 [docs/configuration.md](docs/configuration.md) 참조):

| 키 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | `dsh-notebook-capture` 활성화 여부. |
| `root` | `string` | `".notebook-capture"` | REP 기록 저장용 상대 디렉터리. |
| `workspaceRoot` | `string` | `process.cwd()` | Notebook 및 환경 파일 읽기가 허용되는 워크스페이스 경계. |
| `maxBytes` | `number` | `10485760` | 읽을 수 있는 최대 Notebook 파일 크기(10 MiB). |
| `persist` | `boolean` | `true` | REP 기록을 디스크에 저장할지 여부(읽기 전용 CI는 `false`). |

## 보안 경계, 권한 및 알려진 제한사항

- **코드 실행 제로**: 셀과 커널을 전혀 실행하지 않으며 저장된 JSON 바이트만 분석합니다.
- **워크스페이스 격리**: 모든 경로는 `workspaceRoot` 내부로 제한되며 `maxBytes` 상한을 준수합니다.
- **범위 한계**: 캡처 카드는 저장된 파일 상태를 기록하며 재실행 시 동일 출력 재현을 증명하지는 않습니다.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`(`dsh-v0.4.0-rc.1` 검증, `0.4.1-alpha.1` PTC 기본 모드 대응).
- **Node.js**: `^24.22.3 || >=26.13.1`(ESM 전용).
- **Peer 의존성**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## 확장 및 고급 사용법

- `dsh-repro-audit`와 결합해 저장소 전체 재현성 매니페스트 및 드리프트 점검을 수행할 수 있습니다.
- 읽기 전용 CI 파이프라인에서는 `persist: false`로 설정해 디스크 쓰기 없이 `nb_card`를 생성할 수 있습니다.

## 자주 묻는 질문

**`nb_analyze` 실행에 Python이나 Jupyter가 필요한가요?**  
아니요. 런타임 의존성 없이 Node.js에서 `.ipynb` JSON을 직접 파싱합니다.

**어떤 환경 파일이 자동으로 해시되나요?**  
Notebook 디렉터리의 `requirements.txt`, `environment.yml`, `pyproject.toml`, `renv.lock`, `Pipfile`, `Dockerfile`입니다.

## 생태계 및 상호운용성

PerryLink DeepSeek Harness 플러그인 패밀리의 일부입니다. 전체 목록은 [docs/family.md](docs/family.md)를 참조하세요.

## 개발 및 라이선스

- 검증: `pnpm run check`
- 라이선스 및 보안: [LICENSE](LICENSE)(Apache-2.0), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md)
