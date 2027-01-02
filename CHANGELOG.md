# Changelog

## [Unreleased]

## [0.1.21] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.20] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.19] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.18] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.17] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.16] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.15] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.14] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.13] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

## [0.1.12] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `nb_card` output. The repository ships no samples/quickstart and ships no .ipynb file. The tool input is the fixture notebook from the repo's own test/fixtures.ts (fixtureNotebook(), imported and serialized) plus the test's requirements.txt pin, materialized in an isolated /tmp workspace; the record store is also under /tmp so the repo stays clean. The output is the tool's genuine render() text. `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` with `input_constructed: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.1.12; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.11] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).
- Docs: sync the five-language README version lines with `package.json` (0.1.11); `README.md` still said 0.1.9 and the four translations had no version line.

## [0.1.10] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.8] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.5] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.4] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.3] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- `nb_analyze` text input now enforces the same byte cap as file input; the
  config cap previously applied to files only.
- A notebook whose `cells` array contains a non-object (e.g. `null`) or whose
  metadata is not an object is rejected as `NOT_NOTEBOOK`/ignored instead of
  throwing a raw `TypeError`.
- `nb_card` validates the capture payload and returns `INVALID_INPUT` for a
  partial or malformed object instead of throwing.
- `np.random.seed(…)` is no longer also reported as `random.seed`; the R/Python
  seed regexes overlap less.

### Changed

- Moved the synthetic notebook fixture out of `analyze.spec.ts` into
  `test/fixtures.ts`. `runtime-tools.spec.ts` imported the spec file, which
  re-registered all six analysis tests and inflated the reported count (19
  counted, 13 unique); the suite now reports its 16 real tests. Added text-cap,
  symlink, malformed-capture and plugin-mount regression tests.

First release: notebook reproducibility capture.

### Added

- `nb_analyze`: kernel/language, cell counts, execution order (out-of-order and
  never-run), imports, runtime installs, seeds, absolute paths and output state,
  with per-issue suggestions.
- `nb_capture`: sha256 of the notebook plus every environment declaration next
  to it; REP evidence with one check per issue; a record whose artifacts are the
  notebook and environment hashes.
- `nb_card`: Markdown capture card + SARIF 2.1.0.
- 19 tests.

### Notes

- Nothing is executed; findings describe the saved file.
- A clean card does not prove the notebook reproduces its outputs.
- Environment files are searched next to the notebook only.
