# dsh-notebook-capture Screenshot Storyboard

Purpose: Capture clean, sanitized, market-ready visuals for `dsh-notebook-capture` demonstrating static `.ipynb` inspection, environment hashing, and Markdown/SARIF 2.1.0 capture cards.

## Shot List

1. **Shot 1 — Static Notebook Audit (`nb_analyze`)**
   - **Viewport**: 1440x900 light theme using synthetic `./analysis.ipynb`.
   - **Focus**: Structured findings panel highlighting `out_of_order`, `runtime_install`, `no_seed`, and `absolute_paths` without launching any kernel.
   - **Existing Asset Reference**: `docs/assets/dsh-notebook-capture-tool-card-2026-12-13.png`

2. **Shot 2 — Immutable REP Capture (`nb_capture`)**
   - **Viewport**: 1440x900 light theme.
   - **Focus**: SHA-256 hash list covering `analysis.ipynb` and adjacent `requirements.txt` / `pyproject.toml`, persisted under `.notebook-capture`.

3. **Shot 3 — Reviewer Capture Card & SARIF (`nb_card`)**
   - **Viewport**: 1440x900 light theme.
   - **Focus**: Rendered Markdown capture card with remediation hints alongside SARIF 2.1.0 output summary.
   - **Existing Asset Reference**: `docs/assets/dsh-notebook-capture-flow-v5-light.svg`

## Sanitization Checklist

- Use synthetic notebook paths and anonymized cell code only.
- Strip host machine usernames, absolute home directories, and local tokens.
- Verify legibility at 1440x900 and 1280x640 (`docs/social-preview.png`).
