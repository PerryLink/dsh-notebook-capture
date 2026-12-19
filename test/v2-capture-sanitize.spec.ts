import { describe, expect, it } from 'vitest';
import { sanitizeNotebookCaptureCells } from '../src/v2-capture-sanitize.js';

describe('dsh-notebook-capture v2 cell secret redaction', () => {
  it('redacts leaked API keys before sealing REP snapshots', () => {
    const res = sanitizeNotebookCaptureCells(['print("ok")', 'KEY = "sk-1234567890abcdefghijklmno"']);
    expect(res.redactedCount).toBe(1);
    expect(res.sanitized[1]).toContain('[REDACTED_SECRET]');
  });
});
