// frontend/src/components/sections/__tests__/AboutSection.test.jsx
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import postcss from 'postcss';
// The "seeking" line reads useAbout() since 2026-09-16 (owner decision:
// the admin toggle and its availability note drive it). vi.mock, not
// vi.spyOn — Vite's SSR transform makes each export getter-only.
const useAbout = vi.hoisted(() => vi.fn());
vi.mock('../../../hooks/useAbout', () => ({ useAbout }));
// PF-143 — the Education + Certificates row has its own tests
// (EducationCertificates.test.jsx); here both lists are empty, so it renders nothing.
vi.mock('../../../hooks/useEntries', () => ({
  useEducation:    () => ({ data: [] }),
  useCertificates: () => ({ data: [] }),
}));
import { AboutSection } from '../AboutSection';
import { MotionProvider } from '../../../providers/MotionProvider';
import { leadsWithIcon } from '../../../test/leadsWithIcon';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(here, '../AboutSection.module.css'), 'utf8');

/** The declaration block of a single rule, by exact selector. */
function ruleBody(selector) {
  const i = css.indexOf(`\n${selector} {`);
  if (i === -1) throw new Error(`no rule for "${selector}"`);
  return css.slice(i, css.indexOf('}', i));
}

function mockMatchMedia(matches) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches,
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  );
}

/**
 * A flushable requestAnimationFrame queue — same reasoning as
 * HeroSection.test.jsx. Deliberately NOT a stub that invokes the callback
 * synchronously: the component does `raf = requestAnimationFrame(cb)`, and
 * a synchronous stub runs cb — which clears `raf` — before that assignment
 * lands, so `raf` holds a stale handle and the coalescing guard latches
 * shut forever. Real rAF is always async.
 *
 * It also has to exist at all: reading el.style.transform straight after
 * dispatching a scroll event would read it before any real frame had run.
 */
let rafQueue = [];
function queueRaf() {
  rafQueue = [];
  vi.stubGlobal('requestAnimationFrame', (cb) => rafQueue.push(cb));
  vi.stubGlobal('cancelAnimationFrame', () => {});
}
function flushRaf() {
  const pending = rafQueue;
  rafQueue = [];
  act(() => { pending.forEach((cb) => cb()); });
}

function mockRect(el, rect) {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue(rect);
}

const withMotion = (ui) => <MotionProvider>{ui}</MotionProvider>;
const pick = (container, name) => container.querySelector(`[class*="${name}"]`);
const pickAll = (container, name) => container.querySelectorAll(`[class*="${name}"]`);
// Selected by class, not by alt text. The four parallax tests below only
// need "the portrait <img>", and coupling them to the alt copy meant a
// change to that copy failed them for a reason unrelated to what they
// assert. The `img` qualifier disambiguates from .portraitFrame and
// .portraitFade, which the [class*=] substring form would otherwise match
// (see CLAUDE.md on [class*="name"] matching longer class names).
// (.portraitSweep was a third such match until it was removed 2026-09-07.)
const portrait = (container) => container.querySelector('img[class*="portraitImg"]');

describe('AboutSection (PF-81)', () => {
  beforeEach(() => {
    useAbout.mockReturnValue({ data: { availableForWork: true, availabilityNote: '' } });
    window.innerWidth = 1440;
    window.innerHeight = 900;
    queueRaf();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  // ── content ────────────────────────────────────────────────────────

  it('carries id="about" so the navbar anchor resolves', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));
    expect(container.querySelector('section#about')).not.toBeNull();
  });

  it('renders the numbered eyebrow and its decorative rule', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));

    expect(screen.getByText('01 / ABOUT')).toBeInTheDocument();
    expect(pick(container, 'eyebrowLine')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders the heading with "I am" as the outlined word', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));

    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByText('Who')).toBeInTheDocument();

    const outlined = screen.getByText('I am');
    expect(outlined).toBe(pick(container, 'outlined'));
  });

  it('renders three CountUp stats landing on the right values', () => {
    mockMatchMedia(true);          // reduced motion — CountUp lands immediately
    render(withMotion(<AboutSection />));

    expect(screen.getByText('10+')).toBeInTheDocument();
    // Two cards count to 5 — PROJECTS BUILT and GITHUB REPOS. That is the
    // prototype's, not a duplication slip on the way over.
    expect(screen.getAllByText('5+')).toHaveLength(2);

    ['PROJECTS BUILT', 'TECHNOLOGIES', 'GITHUB REPOS']
      .forEach((label) => expect(screen.getByText(label)).toBeInTheDocument());
  });

  // The fourth card has no data-count in the prototype. Rendering it
  // through CountUp with a sentinel would animate a word.
  it('renders the fourth stat card as static text, not a counter', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));

    expect(screen.getByText('Continuous')).toBeInTheDocument();
    expect(screen.getByText('LEARNING')).toBeInTheDocument();

    expect(pickAll(container, 'statCard')).toHaveLength(4);
    const staticNumber = pickAll(container, 'statNumberStatic');
    expect(staticNumber).toHaveLength(1);
    // CountUp renders a <span>; this card must contain none.
    expect(staticNumber[0].querySelector('span')).toBeNull();
  });

  it('CTAs point at the projects anchor and the real mailto address', () => {
    mockMatchMedia(false);
    render(withMotion(<AboutSection />));

    expect(screen.getByText('SEE MY WORK →').closest('a'))
      .toHaveAttribute('href', '#projects');
    expect(screen.getByText('EMAIL ME').closest('a'))
      .toHaveAttribute('href', 'mailto:pcgallege@gmail.com');
  });

  /*
   * ⚠️ NOT IN THE PROTOTYPE — owner-requested 2026-08-29. Guarded
   * because the icon is exactly the kind of addition a later fidelity
   * pass deletes to "match the export", and because nothing else here
   * would notice: the link keeps its href, its label and its accessible
   * name whether the <svg> is there or not.
   */
  it('puts the envelope mark in front of EMAIL ME, and keeps it silent', () => {
    render(withMotion(<AboutSection />));
    const link = screen.getByText('EMAIL ME').closest('a');
    const svg = link.querySelector('svg');

    expect(svg).not.toBeNull();
    // In FRONT of the label, not after it.
    expect(leadsWithIcon(link)).toBe(true);
    // aria-hidden, so the link's accessible name is still just its text.
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: 'EMAIL ME' })).toBe(link);
    // currentColor, so it tracks theme and hover with no extra rule.
    expect(svg.getAttribute('fill')).toBe('currentColor');
  });

  // ── PF-112: the portrait is now the ADMIN-MANAGED one, with a fallback ────
  // `About.avatar` had zero consumers before this — PF-111 built the routes and
  // the schema for exactly this reading.
  describe('the portrait source (PF-112)', () => {
    const AVATAR = {
      url: 'https://cdn.test/uploaded.webp', publicId: 'profile/me', fileName: 'uploaded.webp',
    };

    it('prefers the uploaded portrait', () => {
      useAbout.mockReturnValue({
        data: { availableForWork: true, availabilityNote: '', avatar: AVATAR },
      });
      const { container } = render(withMotion(<AboutSection />));

      expect(portrait(container)).toHaveAttribute('src', 'https://cdn.test/uploaded.webp');
    });

    // ⚠️ The fallback is not a nicety. `avatar.url` is empty in every
    // environment today and is cleared by REMOVE, so this is the ordinary case —
    // and a bundled asset is what stops the section rendering a broken image.
    it('falls back to the bundled asset when nothing is uploaded', () => {
      useAbout.mockReturnValue({
        data: { availableForWork: true, availabilityNote: '', avatar: { url: '' } },
      });
      const { container } = render(withMotion(<AboutSection />));

      expect(portrait(container).getAttribute('src')).not.toMatch(/^https?:/);
      expect(portrait(container).getAttribute('src')).toMatch(/about-portrait/);
    });

    it('falls back when the document has no avatar field at all', () => {
      useAbout.mockReturnValue({ data: { availableForWork: true, availabilityNote: '' } });
      const { container } = render(withMotion(<AboutSection />));

      expect(portrait(container).getAttribute('src')).toMatch(/about-portrait/);
    });

    // ⚠️ THE ALT TEXT HAS TO FOLLOW THE SOURCE. The bundled photograph's
    // description names the green Mini in it; reusing that sentence for an
    // arbitrary upload describes a picture that is not there — worse than a
    // generic alt, because a screen-reader user cannot tell it is wrong.
    it('drops the green-Mini description once the photo is a different one', () => {
      useAbout.mockReturnValue({
        data: { availableForWork: true, availabilityNote: '', avatar: AVATAR },
      });
      const { container } = render(withMotion(<AboutSection />));

      expect(portrait(container)).toHaveAttribute('alt', 'Portrait of Parindra Gallage');
      expect(screen.queryByAltText(/green Mini/)).toBeNull();
    });

    // The crop is the stylesheet's job and this ticket adds no CSS: any aspect
    // ratio is handled by `.portraitImg`'s own aspect-ratio + object-fit.
    it('adds no inline sizing for the uploaded image', () => {
      useAbout.mockReturnValue({
        data: { availableForWork: true, availabilityNote: '', avatar: AVATAR },
      });
      const { container } = render(withMotion(<AboutSection />));
      const style = portrait(container).getAttribute('style') || '';

      expect(style).not.toMatch(/width|height|object-fit|aspect-ratio/);
    });
  });

  it('renders the portrait with its alt text', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));

    expect(
      screen.getByAltText('Parindra Gallage leaning against a classic green Mini')
    ).toBeInTheDocument();
    // The fade is decoration, not content.
    expect(pick(container, 'portraitFade')).toHaveAttribute('aria-hidden', 'true');

    // ⚠️ `.portraitSweep` was removed 2026-09-07 (owner-requested) and the
    // ELEMENT must be gone, not merely transparent — a zero-opacity
    // absolute child still occupies the frame and is still walked by
    // anything reading the DOM.
    //
    // ⚠️ ASSERTED AS A PAIR WITH `.portraitFade` ABOVE, deliberately.
    // `.portraitFade` is a DIFFERENT child that softens the photo's bottom
    // edge, and it is the sibling that nearly went with the caption
    // removal in 2026-08. Checking the removal without checking the
    // survivor is how that trap fires.
    expect(pick(container, 'portraitSweep')).toBeNull();
  });

  // Owner-requested removal, 2026-08-18. Asserted as absent rather than
  // simply deleted, because the prototype still carries it at line 205 —
  // a later fidelity pass comparing the two would otherwise read this as
  // a transcription gap and "fix" it back in.
  it('does not render the prototype\'s location caption', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));

    expect(screen.queryByText(/GALLE, SRI LANKA/)).toBeNull();
    expect(screen.queryByText(/SEEING THE STACK/)).toBeNull();
    // The element, not just its text — an empty positioned div would
    // still occupy the frame's bottom-left corner.
    expect(pick(container, 'portraitCaption')).toBeNull();
    // The fade is a different element and stays.
    expect(pick(container, 'portraitFade')).not.toBeNull();
  });

  // ── stylesheet assertions ──────────────────────────────────────────
  //
  // Read as text, not through the DOM: vite.config.js sets no test.css, so
  // CSS Modules are stubbed under Vitest — `composes` never resolves and
  // getComputedStyle reports initial values. A DOM assertion here would
  // pass or fail for the wrong reason.

  describe('stylesheet', () => {
    // A bare `.about` ties with global.css:338's `[id] { scroll-margin-top:
    // 5rem }` at (0,1,0) and loses on stylesheet order, computing 80px for
    // a 71px header and landing the eyebrow 9px low. jsdom cannot catch
    // this — CSS Modules are stubbed, so no cascade exists to lose.
    it('qualifies the section selector so [id] cannot win the cascade', () => {
      expect(css).toContain('\nsection.about {');
      expect(ruleBody('section.about')).toContain('scroll-margin-top: var(--header-h)');
    });

    /**
     * ⚠️ THIS FILE DECLARES NO ANIMATION AT ALL as of 2026-09-07. It used
     * to carry exactly one — `.portraitSweep`, via `composes: kf-sweep
     * from global` — removed at the owner's request.
     *
     * ⚠️ WHY IT SURFACED WHEN IT DID: the sheen never painted until hours
     * earlier the same day. `base.css`'s `sweep` animated `transform`
     * where both prototypes declare `background-position`, so the band sat
     * outside the paint area for the whole cycle. PF-101 fixed the
     * keyframe, the owner saw the animation for the first time, and asked
     * for it gone.
     *
     * ⚠️ ASSERTED THROUGH COMMENT-STRIPPED TEXT, never a raw search. The
     * module documents the removal in prose that NAMES `.portraitSweep`
     * and quotes its whole declaration block, so `not.toContain(…)` would
     * match the explanation and pass while proving nothing. This is the
     * repo's most-repeated test trap; the BlogSection ghost-numeral
     * removal hit it directly.
     *
     * ⚠️ `kf-sweep` itself is NOT dead — BlogSection and BlogPage still
     * use it, so its carrier in animations.css stays.
     */
    it('declares no animation, the sweep having been removed', () => {
      const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
      expect(stripped).not.toContain('portraitSweep');
      expect(stripped).not.toContain('kf-sweep');
      expect(stripped).not.toMatch(/animation-/);

      // ⚠️ And the survivor is still declared, matched as a WHOLE RULE.
      //
      // `toContain('.portraitFade')` was the first version of this line and
      // it is VACUOUS: renaming the rule to `.portraitFadeX` still contains
      // that substring, and a mutation doing exactly that passed all 28
      // tests. Same family as `pill`/`pillRow` and `card`/`cardPlaceholder`
      // in CLAUDE.md — a substring match cannot answer a question about a
      // class NAME. Anchored on the opening brace instead.
      expect(stripped).toMatch(/\.portraitFade\s*\{/);
    });

    it('composes the two extracted patterns rather than redeclaring them', () => {
      ['section-eyebrow', 'section-eyebrow-label', 'section-eyebrow-line', 'outline-text']
        .forEach((name) => {
          expect(css).toContain(`composes: ${name} from '../../styles/patterns.module.css'`);
        });
      // The stroke itself lives in patterns.module.css, not here.
      expect(css).not.toContain('-webkit-text-stroke');
    });

    // PF-82 moved margin-bottom OUT of the shared .section-eyebrow — the
    // prototype's Skills eyebrow is 14px against this one's 38px, so the
    // two sections never agreed and PF-81 had generalised from a single
    // observation. This section's own 38px has to be restored locally or
    // the gap under `01 / ABOUT` silently collapses to zero.
    it('declares its own 38px eyebrow gap, no longer inherited', () => {
      expect(ruleBody('.eyebrow')).toContain('margin-bottom: 38px');
    });

    // Prototype line 211 is 18px, line 212 is 20px. Collapsing the pair to
    // one value is the wrong-by-2px change that stays invisible in review.
    it('keeps the second paragraph\'s 20px bottom margin distinct from the first\'s 18px', () => {
      expect(ruleBody('.body')).toContain('margin: 0 0 18px');
      const second = ruleBody('.bodySecond');
      expect(second).toContain('composes: body');
      expect(second).toContain('margin-bottom: 20px');
    });

    /**
     * PF-93, 2026-08-21 — the inverse of the guard that stood here.
     *
     * It used to assert that `.statCard[data-reveal='in']` EXISTS,
     * gating the hover transition behind a "finished" entrance. The
     * premise was wrong: Reveal sets data-reveal="in" from the
     * IntersectionObserver callback at the entrance's START
     * (Reveal.jsx:57), so the gate matched immediately and handed the
     * card its 0.25s hover transition for the whole entrance. Measured
     * on the production build — opacity reached 1 at 0ms (no fade at
     * all, since opacity is not in the hover list) and the slide
     * finished at 283ms instead of ~1050ms.
     *
     * The remedy is deletion, not a better gate: `.reveal` owns
     * `transition` for the life of the element and covers the hover lift
     * too, exactly as the prototype's inline write from hideReveals()
     * does. So this is now an ABSENCE guard, kept rather than deleted so
     * the pattern cannot come back via a pre-PF-93 ticket.
     *
     * postcss, not ruleBody(): the comment above the deleted rule spells
     * out both "transition" and ".statCard[data-reveal='in']" while
     * explaining why they are gone, so a raw-text search matches the
     * prose and passes while asserting nothing.
     */
    it('declares no transition on .statCard, at any selector', () => {
      const offenders = [];
      postcss.parse(css).walkRules((rule) => {
        if (!/\.statCard(?![\w-])/.test(rule.selector)) return;
        rule.walkDecls(/^transition/, (d) => {
          offenders.push(`${rule.selector} { ${d.prop}: ${d.value} }`);
        });
      });
      expect(offenders).toEqual([]);
    });

    // The hover END STATE stays — it is the prototype's (line 216) and
    // is not a transition. Asserted so the deletion above cannot be
    // over-applied into removing the lift itself.
    it('keeps the hover end state the transition used to animate', () => {
      const hover = ruleBody('.statCard:hover');
      expect(hover).toContain('border-color: var(--acc');
      expect(hover).toContain('transform: translateY(-4px)');
    });

    // The resting scale must stay inline in the JSX. Declared here it
    // would compete with the parallax effect's own write, and under
    // reduced motion there would be two sources for one value.
    it('leaves the portrait transform out of the module', () => {
      expect(ruleBody('.portraitImg')).not.toContain('transform');
    });

    // About's CTAs are visually close to the hero's and not identical:
    // 14px/24px against 16px/26px, 12px type against 12.5px, and no
    // resting shadow on the primary. Sharing a base would drift both.
    it('uses About\'s own CTA metrics, not the hero\'s', () => {
      const primary = ruleBody('.ctaPrimary');
      expect(primary).toContain('padding: 14px 24px');
      expect(primary).toContain('font-size: 12px');
      // No RESTING shadow, where the hero's primary has one. Matched as a
      // declaration, not a substring — the transition below legitimately
      // names box-shadow as a property it animates.
      expect(primary).not.toMatch(/\n\s*box-shadow:/);
      expect(ruleBody('.ctaSecondary')).toContain('padding: 14px 24px');
    });
  });

  // ── parallax ───────────────────────────────────────────────────────

  // Matches the prototype's trailing this.onScroll(). Without it a reload
  // that restores mid-page scroll leaves the portrait unshifted.
  it('writes the parallax transform once at mount, before any scroll', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));
    flushRaf();

    // jsdom rects are all-zero: mid = 0 + 0 - 450 = -450 → 450 * .05 = 22.5
    expect(portrait(container).style.transform)
      .toBe('translate3d(0px, 22.5px, 0px) scale(1.1)');
  });

  it('updates the portrait transform on scroll, at the 0.05 factor', () => {
    mockMatchMedia(false);
    const { container } = render(withMotion(<AboutSection />));
    flushRaf();                                   // drain the mount frame

    const img = portrait(container);
    mockRect(img, { top: 200, height: 500 });

    act(() => {
      window.scrollY = 400;
      window.dispatchEvent(new Event('scroll'));
    });
    flushRaf();

    // mid = 200 + 250 - 450 = 0 → no shift at viewport centre
    expect(img.style.transform).toBe('translate3d(0px, 0px, 0px) scale(1.1)');

    mockRect(img, { top: -300, height: 500 });
    act(() => { window.dispatchEvent(new Event('scroll')); });
    flushRaf();

    // mid = -300 + 250 - 450 = -500 → 500 * .05 = 25
    expect(img.style.transform).toBe('translate3d(0px, 25px, 0px) scale(1.1)');
  });

  // The scale(1.1) is the effect's, not the markup's. The prototype's
  // static scale(1.02) survives only where the effect never runs.
  it('leaves the portrait at its static scale(1.02) under reduced motion', () => {
    mockMatchMedia(true);
    const { container } = render(withMotion(<AboutSection />));
    flushRaf();

    act(() => {
      window.scrollY = 400;
      window.dispatchEvent(new Event('scroll'));
    });
    flushRaf();

    expect(portrait(container).style.transform).toBe('scale(1.02)');
  });

  it('coalesces multiple scroll events into a single frame', () => {
    mockMatchMedia(false);
    render(withMotion(<AboutSection />));
    flushRaf();                                   // drain the mount frame

    act(() => {
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('scroll'));
    });

    expect(rafQueue).toHaveLength(1);
  });

  // ── dark-theme contrast fix (PF-83, owner-approved) ────────────────

  describe('stat label contrast', () => {
    /**
     * postcss rather than ruleBody() here, deliberately. The comment
     * above the override names --muted, --muted2, data-theme, the
     * specificity pair and the failing ratio while explaining itself —
     * every assertion below would match the prose instead of the rule.
     * A declaration walk never visits comment nodes at all.
     */
    const rules = [];
    postcss.parse(css).walkRules((rule) => {
      const decls = {};
      rule.walkDecls((d) => { decls[d.prop] = d.value; });
      rules.push({ selector: rule.selector, decls });
    });
    const bySelector = (s) => rules.find((r) => r.selector === s);

    it('leaves the light theme on the prototype value', () => {
      // Prototype line 218 is color:var(--muted2), and in light theme it
      // measures 5.95:1 — over AA already. The base rule must not move.
      expect(bySelector('.statLabel').decls.color).toBe('var(--muted2)');
    });

    it('overrides only the dark theme, up one step to --muted', () => {
      const dark = bySelector(":global(html[data-theme='dark']) .statLabel");
      expect(dark).toBeDefined();
      expect(dark.decls.color).toBe('var(--muted)');
    });

    it('scopes the override to dark, never to light or unscoped', () => {
      const overrides = rules.filter(
        (r) => r.selector.includes('.statLabel') && r.decls.color,
      );
      // Exactly two rules colour this element: the base and the dark
      // override. A third — or one scoped to light — would move the
      // theme that was already compliant.
      expect(overrides).toHaveLength(2);
      expect(overrides.some((r) => r.selector.includes("data-theme='light'"))).toBe(false);
    });

    /**
     * The load-bearing one. Two rules tying at the same specificity and
     * resolving on source order is the bug that has bitten this project
     * five times (.rolePill, .statCard, .card, .pill, section-eyebrow).
     * This override must win outright: (0,2,1) against (0,1,0).
     */
    it('wins on specificity, not on being declared second', () => {
      const dark = bySelector(":global(html[data-theme='dark']) .statLabel");
      expect(dark.selector).toMatch(/\[data-theme=['"]dark['"]\]/);
      // A bare `.statLabel` second rule would tie at (0,1,0) and settle
      // on emission order instead.
      expect(dark.selector).not.toBe('.statLabel');
    });

    it('targets a class all four cards share, including the static one', () => {
      // Three cards come from the CountUp map, the fourth ("LEARNING")
      // is written out separately — one rule only fixes all four if they
      // genuinely share the class.
      const { container } = render(withMotion(<AboutSection />));
      const labels = [...container.querySelectorAll('[class]')].filter((el) =>
        [...el.classList].some((c) => c.replace(/^_|_[^_]*$/g, '').endsWith('statLabel')
          || /(^|_)statLabel(_|$)/.test(c)),
      );
      expect(labels).toHaveLength(4);
      expect(labels.map((l) => l.textContent)).toContain('LEARNING');
    });
  });

  // ── teardown ───────────────────────────────────────────────────────

  it('removes the scroll listener on unmount', () => {
    mockMatchMedia(false);
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = render(withMotion(<AboutSection />));
    unmount();

    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
  });
});

// ── the seeking line, two states — owner decision 2026-09-16 ──────────
describe('availability line', () => {
  it('ON with no note: the transcribed sentence', () => {
    render(withMotion(<AboutSection />));
    expect(screen.getByText(/Open to Work/)).toBeInTheDocument();
  });

  it('ON with a note: the panel\'s availability note replaces the sentence', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: 'Seeking a 2027 graduate role' },
    });
    const { container } = render(withMotion(<AboutSection />));
    expect(pick(container, 'seeking').textContent).toBe('Seeking a 2027 graduate role');
    expect(screen.queryByText(/Open to Work/)).toBeNull();
  });

  it('OFF: the line is not rendered at all', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: false, availabilityNote: 'Seeking a 2027 graduate role' },
    });
    const { container } = render(withMotion(<AboutSection />));
    expect(pick(container, 'seeking')).toBeNull();
    expect(screen.queryByText(/Open to Work|Seeking a 2027/)).toBeNull();
  });

  it('defaults to ON while the About document is still loading', () => {
    useAbout.mockReturnValue({ data: undefined, isLoading: true });
    render(withMotion(<AboutSection />));
    expect(screen.getByText(/Open to Work/)).toBeInTheDocument();
  });
});

// ── PF-112: the EMAIL ME button follows the panel ──────────────────────────
describe('the EMAIL ME address (PF-112)', () => {
  it('uses the stored address', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', email: 'someone@else.dev' },
    });
    render(withMotion(<AboutSection />));

    expect(screen.getByRole('link', { name: /EMAIL ME/i }))
      .toHaveAttribute('href', 'mailto:someone@else.dev');
  });

  // Kept equal to what the page has always shown, so a failed fetch degrades to
  // the old behaviour rather than to a blank mailto:.
  it('falls back to the long-standing address when there is none', () => {
    useAbout.mockReturnValue({ data: { availableForWork: true, availabilityNote: '' } });
    render(withMotion(<AboutSection />));

    expect(screen.getByRole('link', { name: /EMAIL ME/i }))
      .toHaveAttribute('href', 'mailto:pcgallege@gmail.com');
  });
});

/*
 * ── The bio paragraphs and the stat cards ───────────────────────────────────
 *
 * Both were HARDCODED until this ticket, which is the whole defect the owner
 * reported: editing either in the admin panel saved correctly and changed
 * nothing on the page.
 *
 * ⚠️ Every test below has to supply its own `useAbout` return value. The file's
 * top-level `beforeEach` mocks a document with neither field, which is exactly
 * the FALLBACK case — so a test that forgets passes against the literals and
 * proves nothing about the wiring.
 */
describe('the bio paragraphs (wired to the About panel)', () => {
  const paragraphs = (container) =>
    Array.from(pickAll(container, 'body')).map((el) => el.textContent.trim());

  it('renders the stored paragraphs, not a hardcoded pair', () => {
    useAbout.mockReturnValue({
      data: {
        availableForWork: true,
        availabilityNote: '',
        bio: ['First stored paragraph.', 'Second stored paragraph.'],
      },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(paragraphs(container))
      .toEqual(['First stored paragraph.', 'Second stored paragraph.']);
  });

  it('renders a third paragraph when the owner adds one', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', bio: ['One.', 'Two.', 'Three.'] },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(paragraphs(container)).toEqual(['One.', 'Two.', 'Three.']);
  });

  it('gives every paragraph after the first the .bodySecond class', () => {
    // ⚠️ Asserts the CLASS, not the margin — the margin is the stylesheet's
    // business and is already pinned by "keeps the second paragraph's 20px
    // bottom margin distinct from the first's 18px" above. What is being
    // checked here is that a THIRD paragraph matches the second rather than
    // reverting to the first's 18px.
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', bio: ['One.', 'Two.', 'Three.'] },
    });

    const { container } = render(withMotion(<AboutSection />));
    const classes = Array.from(pickAll(container, 'body')).map((el) => el.className);

    expect(classes[0]).not.toMatch(/bodySecond/);
    expect(classes[1]).toMatch(/bodySecond/);
    expect(classes[2]).toMatch(/bodySecond/);
  });

  it('staggers the entrances at the prototype\'s 80 and 140', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', bio: ['One.', 'Two.', 'Three.'] },
    });

    const { container } = render(withMotion(<AboutSection />));
    const delays = Array.from(pickAll(container, 'body'))
      .map((el) => el.style.transitionDelay);

    expect(delays.slice(0, 2)).toEqual(['80ms', '140ms']);
    expect(delays[2]).toBe('200ms');   // the same +60 step continued
  });

  it('falls back to the site copy while the document is still loading', () => {
    useAbout.mockReturnValue({ data: undefined, isLoading: true });

    const { container } = render(withMotion(<AboutSection />));
    const text = paragraphs(container);

    expect(text).toHaveLength(2);
    expect(text[0]).toMatch(/University of Westminster/);
  });

  it('renders NO paragraphs when the owner has emptied the bio', () => {
    // ⚠️ `[]` is not the same case as `undefined`. Handing the fallback back
    // here would reprint two paragraphs the owner just deleted, which is
    // indistinguishable from the panel refusing to save.
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', bio: [] },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(paragraphs(container)).toEqual([]);
  });
});

describe('the stat cards (wired to the About panel)', () => {
  const labels = (container) =>
    Array.from(pickAll(container, 'statLabel')).map((el) => el.textContent.trim());

  it('renders the stored stats, not the hardcoded four', () => {
    useAbout.mockReturnValue({
      data: {
        availableForWork: true,
        availabilityNote: '',
        stats: [
          { label: 'Commits', value: '900+' },
          { label: 'Coffee',  value: 'Endless' },
        ],
      },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(labels(container)).toEqual(['Commits', 'Coffee']);
  });

  it('counts a numeric value and prints a word as static text', () => {
    // The two treatments are DIFFERENT CLASSES (38px/1 against 26px/1.42 and
    // uppercase), so this asserts which element each row produced rather than
    // its text — CountUp starts at 0 and animates, so its text is not stable.
    useAbout.mockReturnValue({
      data: {
        availableForWork: true,
        availabilityNote: '',
        stats: [
          { label: 'Commits', value: '900+' },
          { label: 'Coffee',  value: 'Endless' },
        ],
      },
    });

    const { container } = render(withMotion(<AboutSection />));
    const cards = Array.from(pickAll(container, 'statCard'));

    expect(cards[0].querySelector('[class*="statNumberStatic"]')).toBeNull();
    expect(cards[1].querySelector('[class*="statNumberStatic"]')).not.toBeNull();
    expect(cards[1].textContent).toMatch(/Endless/);
  });

  it('uses the prototype\'s 200/250/300/350 stagger, not 50/50/50/350', () => {
    // ⚠️ The correction. `data-delay` on Portfolio Revolution.dc.html lines
    // 215, 219, 223 and 227 reads 200 / 250 / 300 / 350. The deleted STATS
    // const said 50 / 50 / 50 / 350, so the first three cards arrived at once.
    useAbout.mockReturnValue({
      data: {
        availableForWork: true,
        availabilityNote: '',
        stats: [
          { label: 'A', value: '1' }, { label: 'B', value: '2' },
          { label: 'C', value: '3' }, { label: 'D', value: 'Four' },
        ],
      },
    });

    const { container } = render(withMotion(<AboutSection />));
    const delays = Array.from(pickAll(container, 'statCard'))
      .map((el) => el.style.transitionDelay);

    expect(delays).toEqual(['200ms', '250ms', '300ms', '350ms']);
  });

  it('falls back to the built-in four while the document is loading', () => {
    useAbout.mockReturnValue({ data: undefined, isLoading: true });

    const { container } = render(withMotion(<AboutSection />));
    expect(labels(container))
      .toEqual(['PROJECTS BUILT', 'TECHNOLOGIES', 'GITHUB REPOS', 'LEARNING']);
  });

  it('renders NO cards when the owner has emptied the list', () => {
    useAbout.mockReturnValue({
      data: { availableForWork: true, availabilityNote: '', stats: [] },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(pickAll(container, 'statCard')).toHaveLength(0);
  });

  it('uppercases the label in CSS so a stored "Projects Built" still reads right', () => {
    // ⚠️ The seeded labels are TITLE CASE ('Projects Built'); the page has
    // always shown capitals. Doing it in CSS rather than with .toUpperCase()
    // keeps the accessible name the owner actually typed — the same call
    // .statNumberStatic already makes.
    expect(ruleBody('.statLabel')).toMatch(/text-transform:\s*uppercase/);

    useAbout.mockReturnValue({
      data: {
        availableForWork: true, availabilityNote: '',
        stats: [{ label: 'Projects Built', value: '5+' }],
      },
    });

    const { container } = render(withMotion(<AboutSection />));
    expect(labels(container)).toEqual(['Projects Built']);
  });
});
