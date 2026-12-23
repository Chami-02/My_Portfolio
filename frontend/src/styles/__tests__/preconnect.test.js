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

// Parsed as HTML, not matched as text: the explanatory comment in index.html
// names the very attributes, and a parser never reads comments as elements.
// It also makes the check independent of attribute order and quoting.
const doc = new DOMParser().parseFromString(
  fs.readFileSync(path.join(root, 'index.html'), 'utf8'), 'text/html');

const hint = (href) =>
  [...doc.querySelectorAll('link[rel="preconnect"]')].find((l) => l.getAttribute('href') === href);

describe('preconnect hints', () => {
  it('opens the API connection early, as a CORS connection', () => {
    const link = hint('%VITE_API_URL%');
    expect(link).toBeDefined();
    expect(link.hasAttribute('crossorigin')).toBe(true);
  });

  it('opens the picture connection early, as a plain (no-CORS) one', () => {
    const link = hint('https://res.cloudinary.com');
    expect(link).toBeDefined();
    expect(link.hasAttribute('crossorigin')).toBe(false);
  });
});
