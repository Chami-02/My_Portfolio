// Sprint 16 close — the connection hints in index.html (Lighthouse LCP on
// phones, 2026-12-23). Two easy silent mistakes, both pinned here:
//   - `crossorigin` on the Cloudinary hint: pictures are no-CORS loads, so the
//     browser would open a SECOND connection and the hint would save nothing;
//   - no `crossorigin` on the API hint: the API's requests ARE CORS fetches,
//     so the same mismatch the other way round.
// Nothing on screen changes either way; only a waterfall would show it.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '');   // the comment names the very attributes

const hint = (href) => html.match(new RegExp(`<link rel="preconnect" href="${href.replace(/[.%]/g, '\\$&')}"([^>]*)>`));

describe('preconnect hints', () => {
  it('opens the API connection early, as a CORS connection', () => {
    const m = hint('%VITE_API_URL%');
    expect(m).not.toBeNull();
    expect(m[1]).toMatch(/\bcrossorigin\b/);
  });

  it('opens the picture connection early, as a plain (no-CORS) one', () => {
    const m = hint('https://res.cloudinary.com');
    expect(m).not.toBeNull();
    expect(m[1]).not.toMatch(/crossorigin/);
  });
});
