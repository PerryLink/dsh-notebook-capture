const SECRET_CELL_RE = /\b(?:sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16})\b/;

/**
 * Redacts embedded credentials from captured Jupyter notebook cell outputs
 * before sealing into a REP v1 snapshot.
 */
export function sanitizeNotebookCaptureCells(cells: readonly string[]): {
  sanitized: string[];
  redactedCount: number;
} {
  let redactedCount = 0;
  const sanitized = cells.map((c) => {
    if (SECRET_CELL_RE.test(c)) {
      redactedCount += 1;
      return c.replace(new RegExp(SECRET_CELL_RE.source, 'g'), '[REDACTED_SECRET]');
    }
    return c;
  });
  return { sanitized, redactedCount };
}
