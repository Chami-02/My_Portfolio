# Silent failures — full catalogue

Split out of `.claude/CLAUDE.md` on 2026-09-02. CLAUDE.md keeps a compact
list of every trap here (the rule, the fix, the tell). This file is the
full entry for each: mechanism, build output, measurement tables, the
discovery context, and the mutation-test record.

Read the compact list in CLAUDE.md first; come here when you need the
measurements or the "how it was found".

---

## Silent failures

This project has been bitten repeatedly. Assume any of these can happen with no
error message:

- **Mistyped CSS custom property** → declaration dropped, element inherits
- **Mistyped `animation-name`** → element simply does not animate. `drift-blog`
  is the trap here: it looks like it should exist by symmetry, and it does not.
- **⚠️ Naming a keyframe inside a `*.module.css` breaks it — always.** The most
  expensive silent failure found so far, and **not a typo class**: correctly
  spelled names fail too. CSS Modules scopes `@keyframes` names, and it rewrites
  the name inside an `animation` / `animation-name` declaration to match. The
  library lives in `styles/keyframes/*.css`, which are **not** modules, so those
  names stay global — and the two never meet.

  **The wrong pattern**, which looks completely ordinary:

  ```css
  /* Splash.module.css */
  .ringOuter { animation: pulsering 6s ease-in-out infinite; }
  ```

  **What it actually compiles to.** Real build output, not a description —
  dev naming first, then the same rule in production:

  ```css
  .Splash-module__ringOuter{…;animation:6s ease-in-out infinite Splash-module__pulsering;…}
  /* production: animation:6s ease-in-out infinite EWAVTs */
  ```

  …while the only matching rule in the whole bundle is `@keyframes pulsering`.
  So it resolves to **a scoped name that matches nothing** — not to empty, and
  not to the real keyframe. The declaration is valid CSS and present in the
  sheet; it just names an animation that does not exist, and per spec no
  animation is applied.

  **The fix — `composes: kf-<name> from global`:**

  ```css
  /* styles/animations.css — a plain global sheet, NOT a module */
  .kf-pulsering { animation-name: pulsering; }

  /* Splash.module.css */
  .ringOuter {
    composes: kf-pulsering from global;   /* must be the first declaration */
    animation-duration: 6s;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }
  ```

  ```css
  /* emitted: two classes on the element, name supplied by the global one */
  .Splash-module__ringOuter{…;animation-duration:6s;animation-timing-function:ease-in-out;…}
  .kf-pulsering{animation-name:pulsering}
  ```

  **Why the indirection works when a direct reference in the same file does
  not:** `composes` does not write a name into the module at all — it adds a
  second class to the element, and the name is declared in `animations.css`,
  which is not a module and so is never rewritten. The module keeps only the
  timing values, which the compiler has no reason to touch.

  **Longhands, never the shorthand.** `animation: 6s ease-in-out infinite` with
  the name omitted resets `animation-name` to `none` and undoes the composed
  class. That is why the timing is spelled out property by property.

  There is no per-declaration escape hatch: `:global(name)` in a value position
  fails to parse (`CssSyntaxError: Double colon`), and `:global .foo {}` works
  only by making the class global too.

  **Detection — do not trust computed style.** `getComputedStyle` reports
  `animationName: "Splash-module__pulsering"` and `animationPlayState: "running"`
  for an animation that does not exist. The only reliable tell is
  **`element.getAnimations().length === 0`**.

  **Scope when found (2026-08-17)**, from the live site, reported as "the splash
  has no motion" — it had none. **16 declarations, every one shipped**, across
  three tickets: 14 in `Splash.module.css` (PF-78), 1 on the navbar's CONTACT
  pill (`glowpulse`, PF-79), 1 on `Marquee`'s track (`marq`, PF-74). All 16
  fixed in `e087712`; the splash is 14 of them at discovery and 12 today, since
  the two scan lines were later removed. Guarded by
  `styles/__tests__/animations.test.js`, which fails on any module naming a
  keyframe and prints the offending file — confirmed by mutation.

  **This is the second global-stylesheet interaction to fail silently in Sprint
  11**, and the pair is worth reading together: here a global `@keyframes` that
  a scoped rule could not reach, and in PF-79 a global `motion.css` rule that
  could not reach the root element (see the `html[data-motion="reduced"] *`
  entry below). Both were correct-looking CSS that simply never applied. When a
  rule spans the module/global boundary, verify it in a browser rather than by
  reading it. (Distinct from the `tokens.css`-after-`global.css` ordering rule
  in Locked decisions — that one is global-vs-global cascade order, no modules
  involved.)
- **⚠️ A bare `transition:` on a `Reveal`-wrapped element silently eats the
  entrance easing.** Found independently **twice** — `.rolePill` (PF-80) and
  `.statCard` (PF-81) — before anyone wrote it down, which is why it is a
  standing rule here rather than a note inside one section's entry.

  `Reveal` puts its own class on the element it renders and drives the
  entrance with `transition`. A section class on that same element declares
  a hover `transition`. **One element, one `transition` property — they
  cannot merge, so one wins outright.**

  **The wrong pattern**, which looks completely ordinary:

  ```css
  /* AboutSection.module.css */
  .statCard { padding: 22px 18px; transition: border-color .25s, transform .25s; }
  .statCard:hover { border-color: var(--acc); transform: translateY(-4px); }
  ```

  **What it silently produces.** `.statCard` is (0,1,0). `Reveal.module.css`'s
  `.reveal` is also **(0,1,0)** — an exact tie, broken by stylesheet order,
  and a section module is emitted after `Reveal`'s. So the section wins and
  the element's transition becomes `border-color .25s, transform .25s`.
  `Reveal`'s `opacity .85s / transform 1.05s cubic-bezier(.16,1,.3,1)`
  entrance is **gone** — the card still appears, because `opacity` and
  `transform` still change, but it snaps in over 0.25s on the wrong curve
  instead of easing over 1.05s. Nothing errors. Nothing fails a test. It
  reads as "the reveal animation looks a bit off", which is exactly how
  both prior occurrences were found: in a browser, by eye.

  **THE RULE — never declare a `transition` on a `Reveal`-wrapped element.
  Not gated. Not at all.** Settled in PF-93 (2026-08-21) after the previous
  remedy shipped broken on four elements. Delete the declaration; `Reveal`
  already owns the property and keeps owning it after the entrance, so a
  hover lift eases for free.

  **⚠️ THE GATE THIS FILE TAUGHT FROM 2026-08-17 TO 2026-08-21 DOES NOT
  WORK.** It was:

  ```css
  .statCard[data-reveal='in'] {          /* (0,2,0) — beats .reveal outright */
    transition: border-color .25s, transform .25s;
  }
  ```

  The specificity arithmetic is right and the premise underneath it was
  wrong. This file claimed `Reveal` sets `data-reveal="in"` "at the moment
  the entrance completes". It does not: `setRevealed(true)` fires from the
  IntersectionObserver callback the moment the element **intersects** —
  `Reveal.jsx:57`, the *start* of the entrance. It has to, because
  `.reveal[data-reveal='in']` is `opacity: 1; transform: none`, i.e. the
  state being transitioned **to**; an attribute set at completion could not
  drive the entrance at all.

  So the gate matched immediately and each element animated its ENTRANCE on
  the hover values. Measured in Chromium on the production build, sampled
  from the frame `data-reveal` flipped to `in`:

  | element | opacity reaches 1 | transform settles | should be |
  | --- | --- | --- | --- |
  | About `.statCard` | **0ms** | **283ms** | ~733ms / ~700ms |
  | Skills `.card` | **0ms** | **300ms** | ~750ms / ~700ms |
  | Hero `.rolePill` | **0ms** | **448ms** | ~700ms / ~1017ms |
  | Hero `.loudCta` | **0ms** | **301ms** | ~550ms / ~867ms |
  | Projects `.card` *(never gated)* | 766ms | 732ms | — control |

  **`opacity` reaching 1 at 0ms means those elements did not fade in at
  all** — `opacity` was in none of the hover lists, so it had no transition
  whatsoever and jumped. The right-hand column is the same measurement
  after PF-93 deleted all four gates; the control row is byte-identical
  before and after, which is what proves the deletion touched nothing else.

  **Why deletion is the right remedy and not merely the easy one — the
  prototype does exactly this.** `hideReveals()` (line 950) writes

  ```js
  el.style.transition = 'opacity .85s cubic-bezier(.16,1,.3,1), transform 1.05s cubic-bezier(.16,1,.3,1)';
  if (t === 'pop') el.style.transition = 'opacity .5s ease, transform .9s cubic-bezier(.34,1.56,.4,1)';
  ```

  as an **inline** style on every `[data-reveal]` element, and `showEl()`
  (line 966) changes only `opacity` and `transform` — it never clears it.
  Grepped: exactly **four** `style.transition` writes in the whole script,
  three of them in `hideReveals()` and the fourth in a safety net that
  fires at `1700ms + delay` and only when the element is still under 0.9
  opacity, i.e. only when transitions were blocked outright. So one
  declaration covers the entrance and every later property change on that
  element for the life of the page. Declaring none in CSS reproduces that,
  because `.reveal` never leaves the element either.

  **Consequence to record rather than "fix": hover `border-color`,
  `background` and `box-shadow` all SNAP,** because only `opacity` and
  `transform` are in `Reveal`'s list. That is the design's behaviour, not a
  shortfall. Measured after the fix — `border-color` changes at 6-31ms on
  all four while the lift is still easing.

  **The values differ by `data-type`, and that is correct**, not drift:

  | type | inherits | used by |
  | --- | --- | --- |
  | `up` / `rise` / `left` | `opacity .85s`, `transform 1.05s cubic-bezier(.16,1,.3,1)` | `.statCard`, Skills `.card`, Projects `.card` |
  | `pop` | `opacity .5s ease`, `transform .9s cubic-bezier(.34,1.56,.4,1)` | `.rolePill`, `.loudCta` |

  Both sets are the prototype's own, from lines 954 and 962, and
  `Reveal.module.css` transcribes both correctly — verified in PF-93
  before deleting anything, since the deletion stops overriding whatever
  PF-74 wrote and would have made a PF-74 error look like PF-93's.

  **Not every element with a `transition` is wrong — only Reveal-wrapped
  ones.** A class that is never passed to a `<Reveal>` has nothing
  supplying it a transition and must keep its own. Both cases are live:

  | | Reveal-wrapped? | declares a transition? |
  | --- | --- | --- |
  | Skills `.card`, About `.statCard` | yes | **no** — Reveal owns it |
  | Skills `.pill`, Projects `.techPill` | no | **yes** — prototype lines 256/325 |
  | `patterns.module.css` `.pill` | either | `:not([data-reveal])` only |
  | Projects `.bigCard` | **no** (its parent grid is) | no — so its hover **snaps** |

  That last row is the prototype's own asymmetry, not an oversight: its big
  card (line 318) carries no `data-reveal`, so `hideReveals()` never
  reached it and its hover snaps, while the small cards (line 357) are
  wrapped and ease over 1.05s. Measured after PF-93: big card
  `transition: all 0s`, jumps to `-8px` at 7ms; small card eases to `-8px`
  over the 1.05s curve.

  **`patterns.module.css`'s `.pill` keeps exactly one selector**, and the
  `:not()` is the whole of it:

  ```css
  .pill:not([data-reveal]) {   /* (0,2,0) — a pill used as an ordinary button */
    transition: color .2s, border-color .2s, background .2s, transform .2s;
  }
  ```

  Deleting all three selectors would have traded one silent failure for
  another: a plain pill has no `data-reveal` attribute and nothing else
  animating it, so it would lose its hover transition entirely. The two
  `[data-reveal='in']` selectors that used to sit beside it were the
  pre-emptive version of the broken gate; they never had a consumer, so
  nothing was visibly wrong — but a shared file teaching the wrong pattern
  is how it would have spread.

  **Detection.** `getComputedStyle(el).transitionDuration` during the
  entrance reads the hover value instead of `1.05s`. Under Vitest this is
  invisible — CSS Modules are compiled but no stylesheet is applied
  (`document.styleSheets.length === 0`) — so assert the stylesheet as text,
  and **parse it with `postcss` rather than searching raw text**: every
  assertion here searches for a string that also appears in the comment
  explaining the deletion. See the raw-text-matching-a-comment entry.

  **Guarded five ways since PF-93, all mutation-tested in both directions:**

  | guard | file |
  | --- | --- |
  | `.statCard` declares no `transition`, at any selector | `AboutSection.test.jsx` |
  | `.card` declares no `transition`, at any selector | `SkillsSection.test.jsx` |
  | `.rolePill` / `.loudCta` declare no `transition` | `HeroSection.test.jsx` |
  | `.pill` has exactly one transition rule, and it is the `:not()` | `patterns.test.js` |
  | **no Reveal-wrapped class anywhere declares one** | `styles/__tests__/revealTransition.test.js` |

  The last is the one that matters long-term, and it is structural rather
  than a list: it reads every `components/**/*.jsx`, extracts the local
  class names actually passed to a `<Reveal>`, and walks the sibling
  module for a `transition*` declaration on any of them — so a NEW element
  in a NEW section fails it without anyone remembering to add a guard. It
  also asserts it found >20 pairs, because a broken scanner reports "no
  offenders" exactly like a clean tree does. A sixth guard in the same file
  pins `[data-reveal='in']` to the single legitimate rule that defines it,
  `Reveal.module.css`'s own end state.

  Each `:hover` **end state** is separately guarded too, so the deletion
  cannot be over-applied into removing the hover treatment itself:
  `-4px` / `-6px` / `-2px`, re-read from prototype lines 216, 253 and 102.
- **`rgba(#hex, .5)`** → invalid, produces nothing. The five channel triplets
  (`--gnd --srf --ln --ftr --shd`) must stay as bare `R,G,B`
- **Redefined `@keyframes` of the same name** → later definition wins by
  document order
- **Connection string with no database path** → driver silently defaults to a
  database named `test`. **This already happened here**, and it is the
  reason this project's live database was called `test` for six weeks.
  The mechanism is unchanged, and is still why `assertExplicitDatabase`
  exists (PF-66) — but **this project's inventory has moved, and every
  name below the mechanism changed on 2026-08-31.**

  **⚠️ CORRECTED 2026-08-31 — PRODUCTION IS `portfolio_prod`, LOCAL
  DEVELOPMENT IS `portfolio_dev`, AND `portfolio` NO LONGER EXISTS.**
  Full account in Infrastructure above. The current inventory, read live
  with `db.adminCommand("listDatabases")` after the drops:

  | database | what it is |
  | --- | --- |
  | **`portfolio_prod`** | **PRODUCTION** — what the deployed API serves |
  | `portfolio_dev` | local development (`backend/.env`) |
  | `portfolio_test` | the backend Jest suite's wipe target |
  | `portfolio_e2e` | Playwright fixtures only |
  | `test` | **the pre-rename production database**, frozen, kept as a rollback until ~2026-09-14 |
  | `admin` · `local` | Atlas system databases |

  **Seven, not six.** `portfolio`, `portfolio_scratch` and `sample_mflix`
  were dropped on 2026-08-31 and are gone.

  ⚠️ **`test` still exists and is no longer production.** Anything
  pointed at it reads a frozen 2026-08-31 snapshot that silently stops
  matching the live site the moment anyone edits anything. That is the
  exact inverse of what the original entry warned about, so the warning
  has to be **re-read rather than remembered** — a session recalling
  "`/test` is the correct one" from this file is recalling something that
  was true and is now the bug.

  ~~**⚠️ RE-CONFIRMED 2026-08-29/30, AND THIS SHOULD NEED NO FOURTH
  CHECK.**~~ — **superseded 2026-08-31, one day later.** Kept visible
  rather than deleted, because the framing is the instructive part: it
  declared a question permanently closed on the strength of having
  answered it three times, and what actually closed it was **changing the
  answer**. "Asked and answered repeatedly" is evidence about how
  confusing a question is, never about how settled it is. The original
  account, accurate as of 08-29/30:

  > `backend/.env`'s `MONGO_URI` ends in `/test`, and that database is the
  > **live, correct one**: 7 collections, newest docs 2026-08-09. A
  > `portfolio` database also sits on the same cluster and is an abandoned
  > copy from 2026-07-18 with only 5 collections — no `vocabularies` (32
  > docs), no `contacts`. Repointing the URI at `/portfolio` to make the
  > name look right therefore rolls the site back three weeks and drops
  > two collections, and the app reports nothing either way. The owner
  > decided on 2026-08-18 to leave the name alone rather than migrate a
  > live cluster.
  >
  > | database | collections | contacts | what it is |
  > | --- | --- | --- | --- |
  > | **`test`** | 7 | **3** | **PRODUCTION** — what the deployed API serves |
  > | `portfolio_e2e` | 7 | 52 | Playwright fixtures only |
  > | `portfolio_test` | 4 | 0 | the backend Jest suite's wipe target |
  > | `portfolio` | 5 | — | abandoned 2026-07-18 copy |
  > | `portfolio_scratch` | 6 | — | dead |
  > | `sample_mflix` | 6 | — | Atlas sample data, dead |

  **Two things from that account SURVIVE the restructure**, so do not
  discard them with the rest:

  - ⚠️ **`portfolio_test` is still the easy one to miss** when listing
    "the databases to deal with", because nothing but `npm test`'s URI
    rewrite ever names it.
  - ⚠️ **"Test Recruiter" — the E2E fixture's name — reached the
    production data at some point**, and that row is now in
    `portfolio_prod`. The old entry noted the guard could not have
    prevented it: `global-setup.js:16` tests
    `/e2e|test/i.test(database)`, and **`test` matched that pattern.**
    ⚠️ **The rename incidentally closed the hole** — `portfolio_prod`
    does **not** match, so the guard that would have waved an E2E run
    through against `test` now refuses one against `portfolio_prod`.
    Verified by reading the regex, not inferred from the name.

  ⚠️ **And one claim from it is now FALSE: "there is no genuine visitor
  mail in production."** `contacts` went **2 → 3** between the 2026-08-29
  backup and the 2026-08-31 dump, and the new row is a real submission.
  **Production mail is no longer disposable**, and anything written on
  the old assumption — including "delete the PF-92 gate row through the
  admin panel" — now needs to distinguish the rows rather than clear the
  collection.
- **Inline custom property on `<html>`** → beats the `html[data-theme]` block in
  the cascade, so every subsequent edit to `tokens.css` becomes dead code. The
  page renders a stale value and nothing you change has any effect. Never write
  inline styles to `documentElement` — set `data-theme` and nothing else.
  Guarded by a test in `frontend/src/utils/__tests__/theme.test.js`.
- **A full-screen overlay with no occlusion awareness** → `IntersectionObserver`
  and geometric sweeps both measure position, never what's painted on top.
  Without a splash-readiness gate, every above-the-fold `Reveal`/`CountUp`
  finishes animating in while the splash still covers the screen — by the time
  it lifts, the entrance already happened and the hero looks static. No error,
  no failed test if the test doesn't mount a splash; it just looks like the
  hero's animation silently doesn't work. **Guarded since PF-75** — `Reveal` and
  `CountUp` both gate their observer effect on `useSplashReady()`, and **live
  since PF-78** — `HomePage` passes `initialReady={false}` whenever a splash is
  showing. Note the gate has nothing to gate yet: no section uses `Reveal` or
  `CountUp` on the page today, so PF-80's hero is the first place a regression
  here would actually be visible. `Splash.test.jsx` mounts a real `Reveal`
  beside the splash to hold the contract until then; removing `!splashReady`
  from `Reveal.jsx` fails that test, verified by mutation.
- **Prototype line 834 reads an undeclared `acc`** → transcribe it as
  `self.accColor`, which its two siblings (lines 806, 816) already use. `acc`
  appears exactly once in the whole script block, as a read, never a
  declaration — so it throws a `ReferenceError` once per frame whenever the
  cursor nears a star. The loop survives only because `requestAnimationFrame`
  re-arms on the first line of the body, before the throw; the cost is the
  cursor dot never painting and the trailing `globalAlpha = 1` reset being
  skipped, leaving alpha at `.3` for the next frame's nebula pass. Verified
  against `docs/design/Portfolio Revolution.dc.html` on 2026-08-16. This is the
  first known case of the prototype being wrong, and it is a JS bug, not a
  design value — "the prototype wins" still holds for everything visual.
- **Grain's `0.42` opacity looks like a bug and is not.** `GrainOverlay`'s two
  effects are ordered so the theme one (`.13`/`.45`) runs first on mount and the
  paint one overwrites it with `0.42` immediately after. That is the prototype:
  `componentDidMount()` calls `applyTheme(t0)` at line 881 and `paintGrain()` at
  884, and `paintGrain()` sets opacity unconditionally. So `0.42` is the real
  resting value from first load until the user's first theme toggle, in **both**
  themes — not a flash. React runs effects in declaration order, so reordering
  the two effects in that file silently changes the shipped look. Verified in a
  browser on 2026-08-16, including a fresh load already in light theme. Guarded
  by `GrainOverlay.test.jsx`. PF-75's original comment in that file claimed the
  opposite; PF-77 corrected it.
- **`el.style.opacity` reads back normalised, not as written.** The CSSOM
  canonicalises, so a component writing the prototype's `'.13'` verbatim reads
  back as `'0.13'`. A test asserting the source string fails against correct
  code. Assert the effective value; keep the verbatim write in the component.
- **CSS-Module rules are invisible to Vitest.** `frontend/vite.config.js` sets
  no `test.css`, so CSS Modules are stubbed and no stylesheet is ever applied in
  jsdom — `getComputedStyle` reports initial values and `element.style` sees
  only inline writes. A test asserting a class-declared value (`CursorGlow`'s
  resting `opacity: 0`) passes or fails for the wrong reason. Assert the
  stylesheet as text, as `styles/__tests__/tokens.test.js` does, and assert the
  DOM only for what JS actually writes inline.
- **⚠️ A raw-text CSS assertion can match a COMMENT instead of the rule.**
  This is the direct cost of the entry above: it tells you to assert the
  stylesheet as text, and text includes the prose. This codebase documents
  its CSS heavily — removed prototype values are preserved in comments, and
  gates explain their own specificity — so the exact string a test searches
  for is very often sitting in the comment *explaining* the rule.

  **What it produces is the worst possible failure shape: a test that
  reports PASS while asserting nothing.** Not a false negative that nags —
  a false *positive* that reassures. It survives review, it survives
  re-reading the test, and it is invisible to coverage, because the
  assertion genuinely ran and genuinely passed.

  **The wrong pattern**, both directions:

  ```js
  // negative — the comment says the thing is absent, so the check "passes"
  expect(css).not.toContain('composes: kf-');   // matched  "⚠️ No `composes: kf-*` in this file"
  expect(rule).not.toContain('gradient');       // matched  "the prototype paints radial-gradient(…)"
  expect(bridge).not.toMatch(/#[0-9a-f]{6}/i);  // matched  "Phase 1's indigo #818cf8 measures 2.44:1"

  // positive — indexOf lands in the comment, and the slice from there
  // contains every selector the comment lists, so all three toContain pass
  const i = css.indexOf(".pill:not([data-reveal])");
  const rule = css.slice(i, css.indexOf('}', i));
  ```

  **Fix A — strip comments before searching.** Cheap, and what this repo
  uses:

  ```js
  const cssRules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  ```

  **Fix B — parse instead of searching.** Immune rather than defended,
  because comments are a distinct node type a declaration walk never
  visits. `postcss` is already present (8.5.26, a Vite dependency) so this
  costs no new install:

  ```js
  import postcss from 'postcss';
  const root = postcss.parse(css);
  root.walkRules((rule) => rule.walkDecls((d) => /* d.prop, d.value */));
  ```

  Verified on `patterns.module.css`: the walk skips **13** comment nodes
  and returns the gated selector list exactly, while the equivalent regex
  over raw text is the thing that misfires.

  **⚠️ "Use the CSSOM" does not mean `document.styleSheets` here.** Under
  Vitest that array is **empty** — `document.styleSheets.length === 0`,
  measured, because no stylesheet is ever applied (see the entry above).
  Reaching for the browser CSSOM yields an assertion over nothing at all,
  which is the same failure again by a different route. Parse the file.

  **Occurrences.** Far more than the "third time" an earlier note in
  `patterns.test.js` claimed — that count was wrong and is corrected here.
  **Eight test files carry a comment-stripping workaround**, the earliest
  predating this sprint entirely:

  | Test file | Introduced by |
  | --- | --- |
  | `styles/__tests__/keyframes.test.js` | `5be0e66` PF-69 |
  | `components/ambient/__tests__/CursorGlow.test.jsx` | `9ad74c0` PF-77 |
  | `styles/__tests__/motion.test.js` | `060244a` PF-79 |
  | `styles/__tests__/animations.test.js` | `e087712` (keyframe-reference fix) |
  | `components/sections/__tests__/SkillsSection.test.jsx` | PF-82 — **two** sites |
  | `components/sections/__tests__/HeroSection.test.jsx` | PF-82 follow-up |
  | `styles/__tests__/tokens.test.js` | PF-82 follow-up |
  | `styles/__tests__/patterns.test.js` | PF-82 follow-up |

  The first four already had the strip when written, so it is not knowable
  from the code whether those authors hit the trap or anticipated it. The
  last four are **confirmed blind guards** — five of them, every one caught
  by mutation testing rather than by reading, and two in `patterns.test.js`
  alone on a single rule. That is the real lesson: **this trap is not
  detectable by inspection.** A guard written against raw text must be
  mutated before it is trusted, or written with Fix B so there is nothing
  to trust.
- **`border-radius` inside a `:focus-visible` rule reshapes the ELEMENT, not
  the ring.** Outlines already follow the element's own border curve in every
  current engine, so a radius declared alongside `outline` does not round the
  ring — it overwrites the element's own radius, but only while focused. The
  PF-83 ticket's sketch carried `border-radius: 4px`; against this project's
  `999px` pills (navbar CONTACT and ADMIN, the theme toggle, both hero CTAs)
  that squares them off the instant they take keyboard focus. Invisible to a
  mouse user, invisible in review, and it reads as a rendering glitch rather
  than a stylesheet bug. Omit it; the ring inherits the right shape for free.
  Verified in Chromium — all four report `borderRadius: 999px` while focused.
  Guarded by `styles/__tests__/tokens.test.js`.
- **`document.body.focus()` is a silent no-op in jsdom**, because `<body>` is
  not focusable. A test that uses it to simulate "focus has escaped this
  container" does not move `activeElement` at all, so it silently asserts a
  different case than the one it names — and can fail against perfectly
  correct code, which is how it presents. Found writing PF-83's focus-trap
  escape test. Use `document.activeElement.blur()`, which genuinely resets
  `activeElement` to `<body>`.
- **⚠️ `link.firstElementChild === svg` DOES NOT TEST ORDERING, and it
  reads exactly like it does.** Found by mutation on 2026-08-29, on four
  guards written the same way in the same hour.

  The natural way to assert "the icon is in FRONT of the label" is:

  ```js
  const svg = link.querySelector('svg');
  expect(link.firstElementChild).toBe(svg);   // asserts nothing of the kind
  ```

  **`firstElementChild` skips text nodes by definition**, and the label
  beside the icon *is* a text node. So the assertion passes just as
  happily with the icon after the label — it only ever proves the icon
  is the first ELEMENT, which is trivially true whenever it is the only
  element. Measured: moving `<GitHubIcon />` behind `VIEW ON GITHUB →`
  left the guard green, and the same held for About, Contact and the
  footer.

  It is the vacuous-assertion shape again — a test that reports PASS
  while asserting nothing — but arriving through the DOM API rather
  than through a comment match, which is why it earns its own entry
  beside the raw-text one.

  **The fix — walk `childNodes`, ignore whitespace-only text, and ask
  whether the first MEANINGFUL node is the icon.** It lives in
  `frontend/src/test/leadsWithIcon.js`, shared by all four files rather
  than copied per-file like `localName`/`pick`: it is the assertion
  itself that is subtle, so one place to read the reason is worth more
  than the usual duplication.

  ```js
  const first = [...link.childNodes]
    .find((n) => n.nodeType !== Node.TEXT_NODE || n.textContent.trim() !== '');
  return first === icon;
  ```

  Confirmed by mutation in both directions on all four call sites.
  **The generalisable bit: any `*Element*` DOM accessor silently filters
  out text**, so it cannot answer a question about where text sits.
  `firstElementChild`, `children`, `nextElementSibling` and
  `previousElementSibling` are all wrong instruments for "is this before
  the label".

- **A `[class*="name"]` test selector silently matches longer class names.**
  Distinct from the entry above about stylesheets, and easy to conflate with
  it. That one still holds exactly — verified again in PF-82,
  `document.styleSheets.length` is **0** under Vitest and a module's rules
  are never applied. But the *class names* are real: Vitest scopes them to
  `_<local>_<hash>` (e.g. `_pill_f5cf21`), so `querySelector` works, and the
  substring form every section test uses is only safe while no local name is
  a prefix of another. PF-82 has two that are — `pill`/`pillRow` and
  `card`/`cardPlaceholder` — and `[class*="pill"]` counted 31 pills where
  there were 26, while `[class*="card"]` counted loading placeholders as
  real cards. Both read as component bugs. `[class~="pill"]` does not fix
  it either: the token is `_pill_f5cf21`, not `pill`. `SkillsSection.test.jsx`
  unwraps the local name and compares it exactly, handling both Vitest's
  template and `vite.config.js`'s own `[name]__[local]`.

  ⚠️ **THE SAME TRAP HAS A SECOND SURFACE: `toContain` ON STYLESHEET
  TEXT** (found 2026-09-07). Removing About's `.portraitSweep`, the
  absence guard was paired with a survivor assertion —
  `expect(stripped).toContain('.portraitFade')` — to stop the sibling
  being swept up with it. **That is vacuous**: `.portraitFadeX` contains
  `.portraitFade`, and a mutation renaming the rule exactly that way
  **passed all 28 tests**.
  It is worth naming separately because the documented entry above is
  about a `[class*=]` DOM selector, so it reads as not applying to a
  string search over CSS source — and the fix is different too. Anchor on
  the rule's opening brace: `/\.portraitFade\s*\{/`.
  ⚠️ Generalises: **a containment check cannot answer a question about a
  NAME**, in either the DOM or the stylesheet. Only mutation testing found
  it; the guard read correctly and passed against the real code.
- **⚠️ A guard against a FUTURE change is vacuous unless its fixture can
  tell the two outcomes apart — and "we will notice when it breaks" is
  the belief that stops anyone checking.** PF-95 left an explicit
  absence-assertion in `BlogSection.test.jsx` — `it('leaves post order
  alone — publishedAt is not wired to sort yet')` — and `sprint-log.md`
  recorded it as making PF-96's sort change "a deliberate act with a
  failing test attached". It could never have done that. The fixture,
  `LIVE_POSTS`, gives p1..p4 `publishedAt` values in DESCENDING order,
  which is the identical sequence to the `_id`-ascending tiebreak it was
  pinning; and the file's main `POSTS` fixture has **no `publishedAt` key
  at all**, so a `publishedAt ?? createdAt` comparator falls back to
  `createdAt` and behaves the same. Measured in PF-96 by reverting the
  comparator: **61 of 63 passed**, the two failures being tests PF-96 had
  just added.

  **The tell is structural, not statistical**: a guard pinning "field A
  decides" needs a fixture where ordering by A and by B give DIFFERENT
  answers. If A-order and B-order coincide — even incidentally, as they
  did here because the seed's publish dates descend in insertion order —
  the test passes under both rules and is decoration. **Fix: build the
  discriminating fixture, where the two orders are exact reverses, and
  mutation-test the guard when you write it, not when you rely on it.**
  ⚠️ Generalises past ordering: any assertion of the form "X is what
  decides" is vacuous if the fixture's X and Y agree.

- **⚠️ `insertMany` does NOT stamp a batch with one identical
  `createdAt`, and a test asserting it does will pass most of the time.**
  `timestamps: true` stamps from the driver's clock as the batch is
  built, so a 4-document insert routinely straddles a millisecond and
  produces two distinct values. Measured twice here: five trials in PF-95
  (three straddled), and again in PF-96's own dev seeds (one of three
  straddled). PF-96 wrote `expect(new Set(stamps).size).toBe(1)` as a
  fixture guard — repeating the exact belief PF-95 had already corrected
  as false — and it passed alone and in three consecutive file runs
  before failing inside the full suite. **A flaky assertion whose failure
  rate is ~40% still looks deterministic across three runs.**

  ⚠️ The deeper error was choosing a property STRONGER than the one
  needed. The fixture only required that `createdAt` order differ from
  `publishedAt` order — true whether or not the stamps tie. Asserting
  identity imported an unrelated, false assumption about Mongoose.
  **Rule: assert the weakest property the test actually depends on**; a
  stronger one adds failure modes without adding coverage.

- **A shared mutable test fixture disarms the guard that watches it.**
  `SkillsSection.test.jsx` had a module-level `SKILLS` array and a test
  asserting the component does not sort its input in place. Mutation testing
  showed the pair was **blind**: the mutant sorted `SKILLS` during the first
  test in the file, so by the time the dedicated check ran, its input was
  already sorted and nothing was left to detect — a clean PASS on a real
  defect. Running that one test alone caught it; running the file did not,
  which is the worst shape for this to take. Fixed by `Object.freeze`-ing
  the fixture, which turns every render in the file into a guard: the same
  mutant now fails 13 tests instead of 0. Worth generalising — any test
  fixture shared across cases should be frozen, and any "does not mutate"
  assertion should be mutation-tested with the **whole file**, not with
  `-t`.
- **⚠️ A green test suite actively hides dead code — it does not merely fail to
  catch it.** This is the sharper version of the usual "tests don't prove much"
  caveat, and it is worth reading twice: a module's own test file keeps
  reporting PASS forever after its last consumer disappears, because the test
  imports the module directly. The suite therefore says *alive* about code
  nothing in the app reaches, with **zero signal** that anything changed. Test
  count goes up, not down. Nothing turns red. Coverage still counts the lines.

  **Live example, created by PF-80 and left in place deliberately.** Replacing
  the Phase 1 `HeroSection` orphaned two Phase 1 modules, which were its only
  consumers:

  | Module | Consumers | Own tests | How it presents |
  | --- | --- | --- | --- |
  | `hooks/useTypewriter.js` | **0** | `hooks/__tests__/useTypewriter.test.js` — **4 passing** | reads as healthy, tested code |
  | `components/common/TerminalWindow.jsx` | **0** | none | invisible; nothing mentions it at all |

  Two different failure shapes from one cause, and `useTypewriter` is the
  dangerous one: a cleanup sweep looking for untested or unreferenced files
  finds `TerminalWindow` and walks straight past `useTypewriter`, because the
  green test looks like evidence of use. It is evidence of nothing but the test.

  **Both were left in the tree on purpose, and BOTH ARE NOW DELETED —
  PF-89, 2026-08-26**, along with `useInView`, which became the same shape
  after PF-87. Deleting Phase 1 code was cutover work rather than PF-80's:
  the Phase 1 sections around them were still mounted in `HomePage.jsx`
  until PF-81/82 replaced them. **"Not deleted" meant "noticed and
  deferred", not "missed"** — and the deferral lasted six days for the
  code and **nine** for `useTypewriter`'s tests, which kept reporting
  four passes the whole time.

  **The lesson stands whole and is why this entry is kept.** Re-check
  consumer counts before deleting — grep for the identifier and discount
  the module's own file and its own test, which is exactly the discount
  that makes the count look non-zero if skipped. PF-89 ran that grep on
  five candidates and it changed two verdicts: `apiUrl` was on the orphan
  list and had a live consumer, `useInView` was not on the list and had
  none.

  ⚠️ **The replacement for a hand-maintained orphan list is
  `styles/__tests__/cutover.test.js`**, which fails if any of the three
  is reintroduced. A list in prose drifts in both directions; a scanner
  does not. Do not re-import them — the Phase 2 hero has no typewriter
  (see the PF-80 entry on `typeLoop()`/`ROLES`), and the Phase 2 terminal
  panel is a deliberate non-port of `TerminalWindow` (see PF-85).
- **A design image referenced by URL 404s in silence.** `docs/design/assets/` is
  not served by anything — it is design reference, outside the Vite root — and
  `frontend/public/` holds only the favicon set (PF-134: `favicon.svg`, `.ico`,
  `apple-touch-icon.png`; `icons.svg` deleted). A ticket saying
  `src="/assets/logo.png"` renders a broken image with no error. **Copy the
  asset into `frontend/src/assets/` and `import` it** (established in PF-78,
  which added that directory and `logo.png`): Vite emits it hashed, and a path
  that does not resolve fails the build loudly instead of shipping a hole.
  **PF-79's ticket carried this exact mistake** (`src="/assets/logo.png"` for
  the navbar logo), so it is a live trap, not a historical one.
- **`html[data-motion="reduced"] *` never matches `<html>` itself.** It is a
  descendant selector, so `motion.css`'s universal rule reaches everything
  *inside* the root element and not the root element. That mattered exactly
  once and badly: the document's scrolling box takes `scroll-behavior` from the
  root, so `html { scroll-behavior: smooth }` escaped the reduced-motion
  override entirely — `data-motion="reduced"` was set, every descendant was
  neutralised, and anchor jumps still animated. Found in a real browser during
  PF-79 (`getComputedStyle(document.documentElement).scrollBehavior` read
  `'smooth'` with reduced motion active); PF-79 added a second rule targeting
  the root itself. Nothing else in that file needs the same treatment —
  animation and transition are only ever declared on descendants — but any
  future property that lives on the root does. Guarded by
  `styles/__tests__/motion.test.js`, added in PF-79.
- **A `var()` inside an `@supports` condition makes the condition answer
  `true` without testing anything.** Per CSS Conditional Rules, a declaration
  whose value contains a top-level `var()` reference is *assumed valid* — the
  browser cannot resolve custom properties at parse time, so it does not try.
  `@supports not (-webkit-text-stroke: 1px var(--acc))` therefore evaluates the
  inner test as true and the `not` as false **even on an engine that cannot
  paint the property at all**, which is the exact and only case the fallback
  exists for. The rule is syntactically perfect and silently never applies.
  Worse than most entries here: you cannot observe it on any engine you have,
  because on a supporting engine the correct answer is also "don't apply".
  Keep `@supports` conditions var()-free and put the token in the rule body.
  Found while writing PF-81's outline-type fallback; guarded by
  `styles/__tests__/patterns.test.js`.
- ~~**A bare `.section` class loses `scroll-margin-top` to Phase 1's
  `[id]` rule.**~~ — **THE RULE IS GONE, deleted in PF-89
  (2026-08-26).** `global.css` no longer declares any
  `scroll-margin-top`, so the tie described below cannot happen any
  more and a new section written with a bare `.hero { … }` would
  simply work.

  ⚠️ **Keep writing `section.hero`, and the guard now enforces it.**
  Two reasons the habit outlives the trap: the qualified form is
  what all six sections carry today, so a bare one is a
  gratuitous inconsistency; and it is the only form that stays
  correct if any (0,1,0) `[id]`-style rule is ever reintroduced —
  which `global.css` still could, since it survives to the admin
  rebuild. `styles/__tests__/cutover.test.js` asserts both halves:
  no blanket `[id]` scroll-margin anywhere in `global.css`, and all
  six sections qualified by element name. Both mutation-tested.
  Original account below, kept because the specificity mechanism is
  the reusable part.

- **A bare `.section` class USED TO LOSE `scroll-margin-top` to Phase
  1's `[id]` rule.** `global.css:338` carries `[id] { scroll-margin-top: 5rem }` —
  specificity (0,1,0), *identical* to a single class, so the tie breaks on
  stylesheet order and the global rule wins. A section writing
  `.hero { scroll-margin-top: var(--header-h) }` therefore computes **80px, not
  71px**, and the anchor jump lands the content 9px low: the wrong-by-a-little
  value again, on screen, with nothing in the module looking wrong. Found in a
  browser during PF-80 (`getComputedStyle(section).scrollMarginTop` read
  `'80px'` with the module rule plainly present). Fix is to qualify with the
  element name — `section.hero { … }`, specificity (0,1,1) — which settles it
  outright. **Every section from PF-81 on needs the same treatment** until
  `global.css` is trimmed at cutover. Note a jsdom test cannot catch this:
  CSS Modules are stubbed under Vitest, so no cascade exists to lose.
- **Two stacked full-size layers: only the top one gets clicks.** A backdrop
  element under a full-viewport panel receives nothing, because hit-testing
  gives the click to the topmost box at that point. Neither `z-index: -1` nor
  ordering saves it — a negative-z child of a stacking context paints *behind
  its parent's own background* and is still not hit first. There is no error;
  the dismiss simply never fires. PF-79's overlay was built this way, and only
  a browser check caught it. See the mobile-nav locked decision for the shape
  that works.
- **⚠️ A single fallback error string collapsed "wrong password" and "no
  server" into one message — and the module that fixed it shipped
  undocumented.** Two separate problems, recorded together because the
  second is why the first was still missing from this file on 2026-08-19.

  `AdminLoginPage` used to build its message inline:

  ```js
  err.response?.data?.message || 'Invalid email or password. Please try again.'
  ```

  A backend that is simply **not running** produces no `err.response` at
  all, so the `||` fell through to the credential sentence. Connection
  refused, DNS failure, CORS rejection and timeout all rendered as *"Invalid
  email or password."* The only tell was the trailing "Please try again.",
  which the API never sends — `authController.js` replies with a bare
  `Invalid email or password` — so the **fallback string itself was the
  signal**, and it read exactly like a credential rejection. That cost a
  real debugging session on 2026-08-18: nothing was listening on 5050 and
  the form blamed the password.

  Fixed by `frontend/src/utils/loginError.js` — `loginErrorMessage(err)`,
  React-free like the rest of `utils/`, branching on *no response* (with
  `ECONNABORTED` split out), *401*, and *any other status*, so the three get
  three different sentences. Consumed at `pages/AdminLoginPage.jsx:29`, 6
  tests in `utils/__tests__/loginError.test.js`.

  **The documentation half.** That module landed inside `fbc983e`, the PF-81
  *About section* commit, under a message naming none of it — so nothing in
  this file mentioned it until PF-84 went looking. It is live, tested code
  that no session would have found by reading here. Note the failure shape
  is the mirror image of the dead-code entry above: there, a green test
  makes unused code look alive; here, a green test on **used** code still
  left it invisible, because discoverability runs through this file, not
  through the suite. When a fix rides along in someone else's commit, it
  gets documented or it effectively does not exist.
- **The CORS allowlist is exact-match, so a stale dev server silently breaks
  every admin API call.** `backend/src/config/corsOptions.js` allows exactly
  `http://localhost:5173`, `http://localhost:5174` and the Vercel URL. Vite
  does **not** fail when 5173 is taken — it increments to 5175, 5176, … and
  prints the new port in a line that is easy to skim past. The site then
  loads perfectly, because the static assets come from Vite itself; only the
  cross-origin API calls are rejected, and the rejection surfaces as a
  network error rather than as anything mentioning CORS. Combined with the
  entry above, that produced the 2026-08-18 session where a login failure
  was blamed on the password.

  Check before debugging anything API-shaped:
  `lsof -sTCP:LISTEN -nP -i:5173 -i:5174` — more than one Vite listening
  means the one in the browser is probably not the one on 5173. Widening the
  allowlist to a dev port range removes the trap but is a security-posture
  change; it is on the Outstanding work list as a decision, not a fix.
- **`npm test` does not run the E2E suite, so a "full" local gate can be
  green while CI is red.** `frontend/package.json` keeps `test` (Vitest) and
  `test:e2e` (Playwright) as separate scripts, and nothing chains them. Any
  checklist that says "run the tests" therefore covers unit only unless it
  names `test:e2e` explicitly — the PF-84 ticket's own gate lists four
  commands and omits it, which is how Sprint 11 reached a green local gate
  and a red CI on the same commit.

  The failure mode is specific and worth recognising on sight: **unit green
  + E2E red almost always means a feature was REMOVED and its tests were
  not**, because unit tests import the module directly and keep passing
  after the last consumer disappears, while an E2E test drives the real page
  and cannot be fooled. Unit *red* means the opposite — code that is broken
  rather than gone. Sprint 11 hit the first: `useTypewriter`'s four unit
  tests are green today with zero consumers, and the E2E specs asserting the
  Phase 1 hero went red the moment PF-80 replaced it.

  Run five commands, not four — and name the SCRIPTS, not paths, so the
  gate cannot drift from CI (see the next entry):

  ```bash
  cd frontend && npx vitest --run
  cd frontend && npm run lint -- --max-warnings=0     # ci.yml line 88, verbatim
  cd frontend && npm run build
  cd backend  && npm test
  cd frontend && npm run test:e2e
  ```
- **⚠️ `npm run lint` used to cover `src/` ONLY, so config files at the
  frontend root were never linted — by the gate, by CI, or by anything.**
  Same shape as the entry above and worth reading beside it: there a
  green gate hid a removed feature, here a green gate hid a live syntax
  error, and both come from a command whose scope is narrower than the
  word "the tests" or "lint" implies.

  `package.json`'s script was `eslint src --ext .js,.jsx,.ts,.tsx` and
  CI runs `npm run lint -- --max-warnings=0`, so `playwright.config.js`,
  `vite.config.js`, `eslint.config.js` and all five `e2e/*.spec.js` were
  outside the path argument. Eight files, zero coverage.

  **⚠️ CI and the tickets AGREED — that is the part worth getting right,
  because the natural guess is the opposite.** `ci.yml` contains exactly
  **one** lint step (line 88) and the literal string `eslint` appears
  **nowhere** in it: CI runs the npm *script*, whatever the script says.
  So this was NOT the Sprint 11 shape where CI ran something the local
  gate didn't. CI ran `eslint src` too. The gate matched CI perfectly and
  they were both blind together, which is strictly harder to notice —
  a mismatch eventually shows up as a red CI on a green local run, and
  this never could.

  **It BECAME the Sprint 11 shape the moment the script changed.** With
  `"lint": "eslint ."`, CI is now wider than every ticket that says to run
  `eslint src`. The fix is not to re-narrow the script — it is to stop
  documenting a path at all:

  > **The gate's lint command is `npm run lint -- --max-warnings=0`**,
  > which is CI's line 88 verbatim. Name the script, never a path. A
  > documented path is a second source of truth that drifts silently the
  > next time the script changes; naming the script cannot drift, because
  > it *is* what CI runs.

  Every "run `eslint src`" in an older ticket is stale by exactly this
  much. Prefer the script.

  What it hid: `eslint.config.js` applied `globals.browser` to
  `**/*.{js,jsx}` with no Node block, so **every `process.env` read in a
  build config is a `no-undef` error**. `vite.config.js:19` has carried
  one since PF-70 (`29567ec`) and nobody saw it for ten days;
  PF-93 added two more in `playwright.config.js` and the full five-command
  gate still came back green. The only thing that surfaced any of it was
  the **IDE extension linting an open file**, which does not care what
  the npm script's path argument says.

  Fixed 2026-08-21, in three parts, because any one alone is a half-fix:

  | | |
  | --- | --- |
  | a Node-globals block for `*.config.js` and `e2e/**` | clears all 3 errors |
  | `.eslintignore` → `globalIgnores([…])` | its 8 patterns; the file was inert under ESLint 9 and `coverage/` would otherwise fail `--max-warnings=0` |
  | `"lint": "eslint ."` | the gate can finally reach them |

  Plus a fourth found by the widened scope itself: **`dist-*/` is
  ignored**, because this file's own live-verification recipe builds to
  `dist-verify/`. Without it, `eslint .` lints a 410 kB minified bundle
  and fails on `process is not defined` in rolled-up dependency code —
  i.e. following the documented verification steps would have broken CI
  for the next person. Verified to exit 0 **with `dist-verify/` present**,
  not merely after deleting it.

  Measured after: `npm run lint -- --max-warnings=0` exits **0** over
  **115** files, up from src-only, and the `ESLintIgnoreWarning` that
  printed on every run since ESLint 9 is gone. Mutation-tested — an
  undefined identifier added to `playwright.config.js` now exits 1; before
  the change the identical mutant passed.

  **⚠️ `.eslintignore` was DOUBLY inert, and the second half is the
  surprise.** Everyone knew ESLint 9 stopped reading it. What that means
  concretely is that **seven of its eight patterns were ignoring nothing
  at all** — only `dist` was live, and only because `globalIgnores(['dist'])`
  named it separately. Measured by restoring the HEAD configuration and
  asking ESLint directly, via `new ESLint().isPathIgnored()`:

  | path | at HEAD | now |
  | --- | --- | --- |
  | `dist/x.js` | IGNORED | IGNORED |
  | `coverage/block-navigation.js` | **LINTED** | IGNORED |
  | `build/main.js` | **LINTED** | IGNORED |
  | `public/vendor.min.js` | **LINTED** | IGNORED |
  | `dist-verify/assets/index-abc.js` | **LINTED** | IGNORED |

  It never showed because the script only looked at `src/`. The two
  defects were hiding each other: the dead ignore file had no consequence
  while the scope was narrow, and the narrow scope looked harmless while
  nothing needed ignoring. Widening the scope alone would have failed CI
  on `coverage/`; deleting the ignore file alone would have changed
  nothing. That is why the fix is four parts, not one.

  `isPathIgnored()` is the right instrument for any question of this
  shape — it answers per path, with no files created and no output to
  parse, where "did it appear in the report?" cannot distinguish *ignored*
  from *clean* from *never looked at*.

  **The general lesson is about path arguments, not ESLint.** A tool
  invoked with an explicit path lints exactly that path, and a file's
  absence from the report is indistinguishable from a clean file. Check
  what a gate command actually covers before trusting "lint: exit 0" —
  `npx eslint . --format json` and count the files.
- **Playwright's `toBeVisible()` ignores occlusion, so a full-screen overlay
  does not hide anything from it.** Visibility is a non-empty bounding box
  plus a non-`hidden` `visibility` — not "a user could see this". An element
  completely covered by the splash (z-index 100) still passes
  `toBeVisible()`, and an element at `opacity: 0` mid-`Reveal` does too.

  Two consequences, both live in this repo:
  - **A stale content assertion fails with "element(s) not found", not a
    timeout** — which is the useful tell that the text genuinely changed
    rather than merely arrived late.
  - **`click()` is the opposite**: actionability *does* hit-test, so a click
    under the splash retries until it unmounts, silently adding ~5.65s to
    every test rather than failing. That is a slow suite, not a red one, so
    nothing draws attention to it. `e2e/homepage.spec.js` loads
    `/?nosplash` in `beforeEach` for this reason; the splash gets its own
    two tests on a plain `/`.

- **⚠️ The prototype's reveal transition is INLINE and PERMANENT, so
  "the stylesheet declares no transition" does not mean "it snaps".**
  Found in PF-85 while implementing a ticket instruction to "implement
  the snap", which would not have produced one.

  `hideReveals()` (line 950) writes
  `el.style.transition = 'opacity .85s …, transform 1.05s …'` onto **every**
  `[data-reveal]` element, and `showEl()` (line 966) only changes `opacity`
  and `transform` — it never clears the transition. The sole place it is
  cleared is a safety net that fires at `1700ms + delay` and only if the
  element is still under 0.9 opacity, i.e. only when transitions were
  blocked outright.

  So a revealed element keeps that transition for the life of the page, and
  **any later property change on it eases rather than snaps** — including a
  `:hover` transform. The consequence for project cards, measured on the
  production build:

  | | `data-reveal`? | hover lift |
  | --- | --- | --- |
  | big card | no — its parent GRID carries it (line 317) | **snaps**, `transition-duration: 0s` |
  | small cards | yes (line 357) | **eases over 1.05s** |

  Measured: the small card reads `-0.157px` at 80ms after hover and `-8px`
  at 1480ms. That asymmetry is the design's, not a porting bug, and PF-85
  reproduces it by declaring no `transition` on either card.

  **The general rule: to know whether a prototype element animates, check
  its JS as well as its inline `style`.** A `style-hover` attribute with no
  `transition:` in the markup still eases if the element is a reveal target.
- **⚠️ Playwright's `reuseExistingServer: true` will adopt a STALE dev
  server, and the suite then tests the wrong database.** Cost two E2E
  failures in PF-85's gate that looked exactly like a regression.

  `playwright.config.js` starts two servers, the E2E backend on 5055
  (`portfolio_e2e`) and a frontend on 5174, both with
  `reuseExistingServer: true`. If anything is already listening on 5174 it
  is used **as-is, with whatever environment it was launched with**. A
  stray `npm run dev` lands there automatically, because Vite increments
  past a taken 5173 — the same port-hopping behaviour the CORS entry above
  describes.

  What that produces: the adopted server serves
  `VITE_API_URL: "http://localhost:5050/api"` from `.env.development`
  instead of the injected `:5055`, so the suite drives the real page
  against the **development** backend. Everything renders, every homepage
  test passes, and only the tests that depend on E2E-specific data fail —
  in this case both admin logins, with a **401**, because the dev
  database's admin password is not the E2E fixture's.

  **This is nastier than the CORS variant.** There, the API calls fail
  loudly. Here the site works perfectly and only the *data* is wrong, so
  the failure presents as "did my change break auth?".

  Diagnosis, in order — each step ruled out a cause:

  ```bash
  # 1. what did the page actually say?  (the 401 branch of loginError.js)
  cat frontend/test-results/<failed-test>/error-context.md
  # 2. is the E2E database intact?  (it was: 1 user, correct email)
  node -e "require('dotenv').config({path:'.env.e2e'}); …countDocuments()"
  # 3. what is on 5174, and what API does it serve?   ← the answer
  lsof -sTCP:LISTEN -nP -i:5174
  curl -s http://localhost:5174/src/services/api.js | head -3
  ```

  Step 3 is the one that finds it. `ps eww -p <pid>` showing no
  `VITE_API_URL` is corroboration, not proof — the served bundle is.

  Fix: `lsof -sTCP:LISTEN -ti:5174 | xargs kill`, re-run. 5/5, then 22/22.
  **Check 5174 before believing any E2E auth failure.**
- **⚠️ `page.route()` matches handlers in REVERSE registration order, so
  a catch-all registered LAST silently swallows every narrow stub before
  it.** Cost a verification round in PF-86. The natural way to write it
  reads correctly and does the opposite:

  ```js
  await page.route('**/api/blog', fulfillWithFixture);   // registered 1st
  await page.route('**/api/**',   fulfillWithEmptyArray); // registered 2nd — WINS
  ```

  Playwright tries the most-recently-registered handler first, so
  `/api/blog` got `{ data: [] }`. The section then rendered its **loading
  placeholder**, and every probe read `undefined` off a card that was
  never there — the failure presents as "my structural selectors are
  wrong", not as "my mock is wrong", because the page looks fine and the
  network tab shows a clean `200`. Register the catch-all FIRST.

  Worth pairing with the rate-limiter entry below: they push in opposite
  directions. Hammering the real API exhausts the limiter, so the fix is
  to stub — and then the stub has its own way of silently serving the
  wrong thing.
- **A root `node_modules/` is NOT gitignored.** The repo's root
  `.gitignore` has no `node_modules` entry — only `frontend/` and
  `backend/` cover their own. Running `npx vitest` from the REPO ROOT
  rather than from `frontend/` creates
  `node_modules/.vite/vitest/<hash>/results.json`, which then shows up as
  untracked and would be swept in by a `git add -A`. Another reason the
  working agreement says to stage explicit paths. Harmless to delete; worth
  closing in `.gitignore`.
- **The backend rate-limits at 100 requests / 15 min / IP**
  (`middleware/rateLimiter.js`; auth is stricter at 10). Automated browser
  verification hits this easily — PF-85's measurement loop across eight
  viewport widths exhausted it and the API started returning **429** with
  `{"status":"fail","message":"Too many requests…"}`. It surfaces as a
  section that renders its error state for no apparent reason. Prefer
  Playwright `route.fulfill()` with a fixture over hammering the real API;
  it is deterministic as well as polite.

- **⚠️ `test.use({ reducedMotion })` IS SILENTLY INERT IN THIS PROJECT'S
  PLAYWRIGHT CONFIG, AND A TEST USING IT ASSERTS THE WRONG PATH WHILE
  CLAIMING TO ASSERT THE RIGHT ONE.** Found in PF-88, measured rather
  than inferred — Playwright 1.61.1:

  | how the option is set | `matchMedia('(prefers-reduced-motion: reduce)').matches` |
  | --- | --- |
  | `test.use({ reducedMotion: 'reduce' })`, **file** level | **false** ✗ |
  | `test.use({ reducedMotion: 'reduce' })`, **describe** level | **false** ✗ |
  | `browser.newContext({ reducedMotion: 'reduce' })` | **true** ✅ |
  | `await page.emulateMedia({ reducedMotion: 'reduce' })` | **true** ✅ |

  With the fixture, `<html>` also carries **no `data-motion`**, so
  `MotionProvider` is running the full-motion path. Nothing errors. The
  test passes or fails on the wrong branch entirely, which is worse than
  a red test: PF-88's reduced-motion replay test failed with
  `behavior: 'smooth'` where it expected `'auto'` — the code was right
  and the harness was lying.

  **Use `await page.emulateMedia({ reducedMotion: 'reduce' })` in the
  test body, and assert the emulation took**, one line, before asserting
  anything that depends on it. `e2e/footer.spec.js` does both. The same
  caution applies to every other `emulateMedia` option — `colorScheme`,
  `forcedColors` — set through `test.use` here; none is currently used
  that way, and none should be without checking it first.

  The root cause was not chased: `playwright.config.js`'s project `use`
  is `{ ...devices['Desktop Chrome'] }`, which declares no
  `reducedMotion`, so the precedence should favour `test.use`. Whatever
  the mechanism, the measurement is what matters and the workaround is
  one line.

- **⚠️ A DUPLICATED IN-PAGE ANCHOR TURNS AN E2E SELECTOR INTO A STRICT-MODE
  THROW, AND THE FAILURE READS AS THE FEATURE BEING GONE.** PF-88's
  footer added `#about #skills #projects #blog #contact #hero` to a page
  whose header already had all six. `navigation.spec.js` clicked
  `a[href="#about"]`, which now matches **two** elements — Playwright's
  locators are strict, so the call throws rather than picking the first.

  The failure prints as an element-resolution error on a navbar test, in
  a diff that only touched the footer. The instinct is to go looking at
  the navbar. **The rule: a new section that repeats an existing anchor,
  label or role is a breaking change to every unscoped e2e selector**,
  and the tell is a strict-mode violation naming a count of 2. Scope the
  selector to its landmark (`header a[href="#about"]`) and, where a
  regression guard already exists, assert the duplicate COUNT there too —
  otherwise the scoping looks like over-caution to the next reader and
  gets removed.

  **⚠️ IT IS NOT ONLY ANCHORS, AND `aria-hidden` DOES NOT SAVE YOU.** The
  same run broke `homepage.spec.js`'s
  `getByText('Open to opportunities')`, which had matched exactly one
  element — the hero badge — and now matched **thirteen**: the badge
  plus the footer marquee's twelve repeats. The marquee band is
  `aria-hidden="true"`, and `getByText` **ignores** `aria-hidden`;
  only `getByRole` respects it. So a decorative, screen-reader-invisible
  band still breaks a text locator. Scope to the landmark
  (`page.locator('#hero').getByText(…)`) or match by role.

  Note the unit suite cannot see any of this: a component test renders
  one component, so the duplicates never coexist. Same
  unit-green + E2E-red signature as a removed feature, from the other
  direction.

  **And the third failure in that run was neither** — it was a
  pre-existing single-reading assertion going flaky. `navigation.spec.js`
  measured `#projects`'s `top` once after a fixed 1500ms wait; under
  full-suite load it read **-355px**, and the same file run alone read
  70.8. `ScrollToHash` fires one rAF after the route commits and the page
  keeps settling behind it — two unoptimised hero images plus three
  API-driven sections all change the height of the content ABOVE the
  target. Changed to `expect.poll`, which asserts where it SETTLES. Worth
  recognising the shape: **a positional assertion taken once after a
  fixed wait is a timer, not a measurement.**

- **⚠️ `:focus-visible` DOES match a programmatically-focused element, so
  "it's a `.focus()` call, no ring will show" is false.** Cost nothing
  only because PF-91 verified it instead of trusting the ticket that said
  it.

  The PF-91 ticket's Step 4 reads: *"confirm no focus ring appears on
  `<main>` itself (`:focus-visible` won't match a programmatic focus, but
  verify rather than assume)"*. The parenthesis is wrong. **Chromium's
  heuristic keys on the most recent input MODALITY, not on how focus was
  moved** — the skip link is activated with **Enter**, so the `.focus()`
  that follows matches `:focus-visible` exactly as a Tab would.

  Measured: `main.matches(':focus-visible') === true`, and the global ring
  rule painted **a 2px accent outline around the entire page** the moment
  the skip link was used.

  ⚠️ **And there is a second ring behind the first.** Narrowing the ring
  rule to `[tabindex]:not([tabindex="-1"])` stops OUR outline and not the
  browser's: `<main>` then took `outline: auto 1px rgb(0, 95, 204)`, the
  UA default. Same box, different colour, and easy to declare victory
  after the first fix without re-looking. Only an explicit suppression
  removes a UA default.

  Both are fixed in `tokens.css`; see the PF-91 Locked decision for why
  `main[tabindex="-1"]:focus { outline: none }` is safe where the same
  declaration on a control would not be.

- **⚠️ THE OPTIMISATION THAT MAKES A PROBE FAST IS WHAT PUTS A SURFACE
  OUTSIDE IT.** Found in PF-91, and it is the general form of a mistake
  this file already records once without naming it.

  **The instance.** PF-91's contrast sweep found the splash carrying five
  AA failures — three `--faint` labels at 3.56 dark, and two boot lines
  at **1.58** on light paper, the worst text ratio anywhere on the Phase
  2 surface. **Not one of them had ever been measured**, in any pass, by
  any ticket — including **PF-83, whose entire purpose was the a11y
  contract**, and PF-90's state matrix, which walked every cell of the
  page in both themes.

  **The cause is a good decision, not a missed step.** Every sweep loads
  `/?nosplash=1`, for the reason PF-84 documents at length: without it
  Playwright's actionability check will not click through a z-index-100
  overlay, so every test waits out the full ~5.65s splash. Adding it took
  the E2E suite from **2.1m to 1.2m while gaining two tests**. It belongs
  in the `beforeEach` and should stay there.

  So the flag that makes the suite fast is the flag that removes an
  entire surface from everything the suite can see. Nothing errors. The
  audit reports clean, because it genuinely is clean — over the subset it
  looked at.

  **⚠️ THIS IS THE SECOND OCCURRENCE, AND THE FIRST IS ALREADY IN THIS
  FILE.** PF-83's reduced-motion audit reported `getAnimations()` total 0
  and was believed for two sprints; PF-91's Locked-decisions entry on
  ungated hover lifts later found the real total is **1**, from
  `ScrollToTop`'s `fill-mode: both`. The probe was not wrong — it simply
  **never scrolled far enough to mount that button**. Same shape: a
  cheaper probe, a surface outside it, a clean report.

  | | what made the probe cheap | what fell outside it |
  | --- | --- | --- |
  | PF-83 | not scrolling to the footer | `ScrollToTop`, and its one animation |
  | PF-91 | `?nosplash` | the whole splash — 10 text nodes, 5 failures |

  **The habit that catches it: name what the probe EXCLUDES, in the same
  breath as its result.** "Zero failures" is not a finding; "zero
  failures across 246 nodes with the splash not mounted" is, and it
  states its own gap. PF-91's verification runs three passes for this
  reason — the page with `?nosplash`, the splash mounted deliberately at
  4200ms, and the Contact form's error and sent states, which only exist
  after an interaction and had likewise never been in a sweep.

  Note the mounted-splash pass needs its own control: sample too early
  and the boot lines are still at `opacity: 0` mid-entrance, which reads
  as ratio 1.00 — indistinguishable from a real failure. 4200ms is after
  the last line lands (2954ms) plus its ~1s entrance, and before the
  4500ms exit.

- **⚠️ A RED BACKEND SUITE HAS THREE DISTINCT SHAPES, and all three appear
  on a diff that never touched the backend.** The third was found in
  PF-90; collecting them is the useful part, because the first move is
  always to classify rather than to debug.

  | shape | signature | cause | first move |
  | --- | --- | --- | --- |
  | **timeout flake** | `Exceeded timeout of Nms`, **zero** `expect` diffs | Atlas round trip under full-suite load | re-run; `jest.testTimeout` already raised to 30s in PF-87 |
  | **SRV DNS** | `querySrv ENOTFOUND`, `/api/health` reports `database: null`, EVERY route fails | the machine's resolver, not the repo | `nslookup -type=SRV … 1.1.1.1` vs the default resolver |
  | **isolation residue** (PF-90) | `E11000 duplicate key error … dup key: { email: "admin@test.com" }` in a `beforeEach`, **zero** timeouts, **zero** `expect` diffs | leftover documents in `portfolio_test` | re-run; run the file alone to confirm |

  **The PF-90 instance, measured:** run 1 gave **3 failed / 239 passed in
  525s**, all three from `auth.test.js`'s `beforeEach`. Run 2 gave
  **242 / 242 in 179s**. `auth.test.js` alone passes **10/10** and has
  not been touched since Sprint 7 (`6b74e46`).

  ⚠️ **It is NOT the timeout flake, and the distinction matters** because
  the remedies differ. The suite runs `--runInBand`, so suites are
  **serial** — this is not parallel interference either. Something ahead
  of `auth.test.js` left a user in `portfolio_test` that `clearDB` did
  not remove, and `User.create(ADMIN)` then collided on the unique email
  index. A timeout has no `expect` diff *and* no error of its own; this
  has a real `MongoServerError`.

  ⚠️ **`npm test` exited 0 while reporting 3 failures** on that run, so
  an exit-code check alone would have called it green. Read the summary
  line, not just the status.

  ⚠️ **A FOURTH VARIANT, AND IT BREAKS THE "ZERO `expect` DIFFS"
  HEURISTIC THE TABLE ABOVE RELIES ON.** Seen on PF-90's close-out run:

  ```
  ● GET /api/nonexistent › returns 404 for unknown routes
      Expected: 404
      Received: 500
  ```

  A real assertion diff, no timeout, no `E11000` — which reads like a
  genuine regression in routing. It is not. **`app.js:59` mounts an
  `await connectDB()` middleware BEFORE the routes**, so *every* request,
  including one for a route that does not exist, tries the database
  first. A transient connection failure calls `next(err)` with an error
  carrying no `statusCode`, `errorHandler` defaults it to **500**, and
  the request never reaches `notFound` — so it never gets its 404.

  Run 1: **1 failed / 241 passed in 256s**. Run 2: **242 / 242 in 226s**.
  `health.test.js` alone passes **4/4**, and PF-90 changed no backend
  file.

  **So the reliable discriminator is not "no `expect` diff" — it is "the
  same suite passes in isolation and on a re-run, on a diff that never
  touched the backend."** Any DB-dependent middleware in front of the
  router can convert a network hiccup into a wrong status code, and a
  wrong status code is indistinguishable from a logic bug by shape
  alone. Classify by reproducibility first, shape second.

  **`mongodb-memory-server` removes all three at once** — no network, no
  shared cluster, no cross-run residue — and that is now the strongest
  argument for the ticket, stronger than the offline-runnability one it
  was originally filed under.

- **⚠️ `mongodb+srv://` needs SRV DNS, and a broken resolver presents as
  a broken backend.** Seen 2026-08-24 on a phone-hotspot connection: the
  API returned `{"status":"error","message":"querySrv ENOTFOUND
  _mongodb._tcp.portfolio-cluster.oexyxqo.mongodb.net"}` on every route
  and `/api/health` reported `"database": null`, while the server itself
  was listening happily on 5050 and nothing in the repo was wrong.

  The resolver (`172.20.10.1`, the hotspot gateway) returned **NXDOMAIN**
  for the SRV record; Cloudflare and Google both answered it correctly in
  the same second. Diagnose it in two commands, not by reading code:

  ```bash
  nslookup -type=SRV _mongodb._tcp.<cluster>.mongodb.net              # your resolver
  nslookup -type=SRV _mongodb._tcp.<cluster>.mongodb.net 1.1.1.1      # a known-good one
  ```

  Disagreement between those two is the whole diagnosis. Confirm
  end-to-end with a throwaway `dns.setServers(['1.1.1.1'])` before
  connecting — it proves Atlas and the credentials are fine without
  touching anything.

  **⚠️ DO NOT "FIX" IT IN THE REPO.** Rewriting `MONGO_URI` to the
  non-SRV `mongodb://host1,host2,host3` form works and hardcodes shard
  hostnames Atlas is free to change, to work around a local network. Fix
  the machine's DNS. It also resolved itself here when the connection
  stabilised, which is worth knowing before spending an hour on it.

  ⚠️ And note what it does to the backend suite: run through a forced
  resolver over a flaky link, `npm test` took **23 minutes** and reported
  25 failures, none of them with an `expect` diff. That is the
  network-timeout shape the `blogViews` entry above describes, at scale —
  a timeout with no assertion diff is never a code regression.

- **⚠️ `backdrop-filter` BEFORE `-webkit-backdrop-filter` SHIPS WEBKIT-ONLY,
  AND CHROME NO LONGER HONOURS THE PREFIX — so the blur silently does not
  render at all.** Found in PF-90 on the production build. It had been live
  on the **header** (every page, every visit) and the **mobile nav overlay**
  since PF-79, and on `.glass` since Phase 1.

  **The mechanism.** esbuild's CSS minifier — Vite's default `cssMinify`,
  and this repo sets no `browserslist` — treats the prefixed and unprefixed
  property as the same declaration and keeps only the **last** one in the
  rule. So the natural source order:

  ```css
  .overlay {
    backdrop-filter: blur(16px);            /* dropped by the minifier */
    -webkit-backdrop-filter: blur(16px);    /* the only one that ships */
  }
  ```

  built to `-webkit-backdrop-filter:blur(16px)` alone. Measured in the
  bundle: **2** standard declarations against **5** prefixed ones.

  **And the prefixed form is inert in Chrome.** Verified with a three-panel
  control — webkit-only, standard-only, neither — over a striped backdrop:
  only the standard panel blurred, and `getComputedStyle(el).backdropFilter`
  read **`none`** for the webkit-only one while `CSS.supports('backdrop-filter','blur(16px)')`
  returned **true**. That combination is the tell, and it is thoroughly
  misleading: support is real, the rule is present in the stylesheet, and
  the property still computes to `none`.

  ⚠️ **Do not diagnose this as a headless artifact.** That was the first
  guess here and it was wrong: an inline `style="backdrop-filter:blur(16px)"`
  computes correctly in the same browser, and headed mode behaves
  identically. The declaration was genuinely absent from the built CSS.

  **The fix is ORDER, not an extra declaration** — put `-webkit-` FIRST and
  the standard property LAST, which is what `ScrollToTop.module.css` already
  did and why it was the one file that survived. After: **5 standard / 5
  prefixed**, and the blur renders. Cost **81 bytes**.

  **What it looked like on screen.** Dark theme hid it almost completely —
  0.86-alpha near-black over a near-black page has little to reveal. Light
  theme did not: the hero's giant Anton wordmark and its chips read straight
  through the mobile menu. Measured as luminance spread (P90−P10) across a
  glyph-free band behind the nav links:

  | | before | after |
  | --- | --- | --- |
  | light, backdrop band | **0.0259** | **0.0004** |
  | light, hero-type zone | **0.188** | **0.0673** |
  | dark, hero-type zone | 0.0266 | 0.0086 |

  ⚠️ **The nav-link TEXT passed contrast the whole time** — ~13:1 light,
  ~19:1 dark against its own surface. So a contrast audit reports this
  section clean while the menu is visibly hard to read. The defect is
  backdrop *noise*, not ink, and only a screenshot shows it.

  Guarded by `styles/__tests__/backdropFilter.test.js` — parsed with
  **postcss**, never a text search, because the rules now document
  themselves in prose containing the exact property names being asserted.
  Four mutations: standard-first (the real bug), webkit-only, mismatched
  blur values — all caught; and a comment containing
  `backdrop-filter: blur(99px)` correctly **not** caught, which is the
  control proving the guard reads declarations rather than prose.

- **⚠️ CLIPPED AND OCCLUDED LOOK IDENTICAL IN A SCREENSHOT AND ARE
  OPPOSITE DEFECTS.** Found in PF-90 and then mis-diagnosed once before
  being measured, which is the point of the entry.

  The footer copyright rendered as **"…FROM SCRA"** at every phone width
  — the tail of "DESIGNED & BUILT FROM SCRATCH" simply absent. That is
  what a horizontal clip looks like, and it is not what was happening:

  | probe | reading |
  | --- | --- |
  | `scrollWidth === clientWidth` on the text | **equal** — no overflow |
  | the text's box vs the viewport | **16px inside** at every width |
  | `document.documentElement.scrollWidth` | equals the viewport |
  | **`elementFromPoint` at the text's own coords** | **the `ScrollToTop` BUTTON** |

  Only the last one finds it. **Clipping is an overflow bug; occlusion is
  a stacking bug** — a fixed, z-40 element painted over static text. Every
  box measurement reports clean, because every box IS clean.

  ⚠️ **THIRD MEMBER OF A FAMILY, and reading the three together is worth
  more than any one of them:**

  | | what was painted over what | what missed it |
  | --- | --- | --- |
  | the splash (PF-75) | a z-100 overlay over armed `Reveal` targets | `IntersectionObserver`, which measures position |
  | Playwright `toBeVisible()` | anything under the splash | box + `visibility`, never what is on top |
  | **this** | a z-40 button over the copyright | `scrollWidth`, box geometry, `overflow` checks |

  **The general form: a position-based check cannot see what is painted
  on top of the thing it is measuring.** Geometry answers "where is it",
  never "can it be seen". When something is invisible but measures
  correct, hit-test it — `elementFromPoint` for a static element,
  actionability for an interactive one.

  Fixed 2026-08-27 by hiding `ScrollToTop` while the footer's bottom bar
  is in view; see its own doc comment for why an IntersectionObserver and
  not a scroll offset, and why it unmounts rather than fading.

- **⚠️ A TEST FILE UNDER `src/` SHIPS DEAD CSS, because Tailwind v4 scans it
  for utility candidates.** Found in PF-90 while explaining an unexpected
  build-size jump.

  Tailwind v4 auto-detects sources under `src/`, and this repo's convention
  puts **44** test files there (per-module `__tests__/`). Any bare token in
  a test is a valid candidate — a property name in a comment, a class name
  in a string literal — so the generator emits that utility into the
  **shipped** stylesheet.

  Measured: `styles/__tests__/backdropFilter.test.js` mentions
  `backdrop-filter` and `blur`, which added **1,581 bytes** — two utilities
  plus Tailwind's `@property` chain for them. The pre-existing 43 test files
  were already contributing **193 bytes** (`.ease-in-out`, from
  `animations.test.js`).

  ⚠️ **The build number is what surfaces it, and only if you check.** The
  CSS went 64.86 → 66.52 kB and the obvious suspect was the 3-declaration
  CSS fix in the same diff. Isolating them gave **81 bytes** for the fix and
  **1,581** for the test file — the opposite of the intuition. A build-size
  delta that does not match the diff is worth ten minutes.

  Fixed in `global.css` with Tailwind v4's own `@source not`:

  ```css
  @source not "**/__tests__/**";
  @source not "**/*.test.{js,jsx}";
  ```

  ⚠️ **THE SAVING IS 193 BYTES, NOT THE 1,774 THIS ENTRY FIRST CLAIMED.**
  Corrected 2026-08-27 after the number stopped reproducing, and left
  visible rather than quietly edited.

  The 1,774 figure was measured once, mid-session, and is not
  reproducible in the finished tree. Re-measured at the end, by removing
  the directives and rebuilding: **66,621 → 66,428**, i.e. exactly the
  `.ease-in-out` leak. The two larger utilities are still emitted, and
  bisection could not isolate their source — ruled out, each by
  rebuilding without it: every file changed in PF-90, the new test file
  (moving it out changes nothing, so the exclusion IS working), and the
  prose in `global.css`'s own comments.

  **What is certain, and is the part that matters:** the leak is
  **pre-existing, not introduced here**. A build at `HEAD` with no
  working changes is **66,441 bytes and already emits both utilities**,
  against the finished tree's **66,428** — 13 bytes smaller while adding
  a footer surface, two blur declarations and a new test file. So
  nothing regressed; an earlier measurement was simply better than the
  steady state and should not have been written down as a result.

  The mechanism in the paragraph above is still real and still worth
  knowing — a test that names a utility does emit it, proven by moving
  `backdropFilter.test.js` out and back. Only the headline number was
  wrong.

  Safe because no test consumes the built stylesheet
  — CSS Modules are stubbed under Vitest and `document.styleSheets.length`
  is **0**, so tests assert stylesheets as TEXT. Verified by selector diff
  rather than by size alone: exactly **three** selectors left the bundle
  (`.backdrop-filter`, `.blur`, `.ease-in-out`), all three test-only, and
  **zero** were gained. Every utility real components use — `flex`, `grid`,
  `min-h-screen`, `items-center`, `justify-center`, `animate-fade-in-up` —
  is still emitted.

- **⚠️ PLAYWRIGHT REPORTS `flaky` IN A BUCKET SEPARATE FROM `passed`, SO A
  SUITE THAT RAN EVERYTHING CAN READ AS ONE THAT SKIPPED TWO TESTS.**
  Cost a full diagnostic pass in PF-92 (2026-08-29).

  `playwright.config.js:9` sets `retries: 1`. A test that fails on the
  first attempt and passes on the retry contributes to **neither** the
  failed count nor the passed count — it is reported as `flaky`. So:

  ```
  npx playwright test --list | grep -c "›"   →  40
  npm run test:e2e                           →  "38 passed"
  ```

  and the two missing tests **ran**. They were the two newest specs, which
  made it read as "collected but never executed" — a config filter, a
  `describe` scoped to another project, or a duplicate title dedup. It was
  none of those; the summary line just does not put flaky tests where you
  look.

  ⚠️ **The count is the symptom; a flaky test is the defect.** Diagnose it
  from the JSON reporter's per-attempt data, never from the summary:

  ```bash
  PLAYWRIGHT_JSON_OUTPUT_NAME=out.json npx playwright test --reporter=json > run.log
  # then count tests whose `results` array has length > 1
  ```

  ⚠️ Redirect stdout to a **different** file than the reporter writes —
  `global-setup.js` prints "✓ E2E backend verified…" to stdout, so
  `--reporter=json > out.json` produces invalid JSON with a `✓` on line 1.

  This file already recorded the shape once ("E2E **21 passed + 1 flaky**")
  without naming what causes the arithmetic to look wrong.

- **⚠️ A STABILITY CHECK THAT ACCEPTS THE FIRST PLATEAU IS A TIMER
  WEARING A MEASUREMENT'S CLOTHES.** The defect behind the flake above,
  and a trap this project has now hit twice in the same file.

  PF-94's first E2E spec read the target's position until two readings
  400ms apart agreed, then returned that value. It looks like the
  principled fix to "a positional assertion after a fixed wait is a
  timer" — it waits for the page to stop moving rather than for a clock.

  **It is not, because under full-suite load the main thread stalls, and a
  stall PAUSES the smooth-scroll animation.** Two readings then agree
  *mid-scroll*, the helper mistakes the pause for a settle and returns
  something like 310, the test fails, the retry passes, and the run
  reports `flaky`. Exactly the load-dependent behaviour PF-88 documented
  for the `#projects` poll two tests above it — **−355px under full-suite
  load, 70.8 alone.**

  **The fix is to retry the whole stability check rather than act on its
  first answer** — `expect.poll` around three agreeing readings, so a
  stalled-scroll plateau costs another iteration instead of deciding the
  result.

  ⚠️ **And retrying reintroduces the vacuity risk the plateau check
  existed to avoid**, so the two have to be solved together: a bare
  `expect.poll(...).toBe(71)` goes green on the broken build, which passes
  *through* 71 on its way down before the late shift drops it to 186.
  Waiting for `networkidle` first is what closes that — once the grids
  have rendered, the broken build is parked at 186 and 71 is unreachable.
  **Both halves are required; either alone is a bad test.** Verified by
  mutation against the pre-PF-94 component: `Expected 71, Received 186`,
  failing on the retry too.

- **⚠️ `playwright-report/` AND `test-results/` ARE GIT-IGNORED AND WERE
  NOT ESLINT-IGNORED, SO THE SPRINT GATE BROKE ITSELF.** Found in PF-92,
  and it is the `dist-verify/` entry above repeating with different
  directories.

  `reporter: 'html'` writes `playwright-report/` on **every** E2E run and
  `test-results/` on any failure or retry, both containing minified vendor
  bundles. `frontend/.gitignore:37-38` covers both; `eslint.config.js`'s
  `globalIgnores` did not. So after `npm run test:e2e`, `eslint .`
  reported **642 errors** in someone else's code — `'process' is not
  defined`, `'Buffer' is not defined`, unnecessary escapes.

  **The gate's own five commands therefore fail whenever the E2E step runs
  before the lint step**, which the PF-92 ticket's ordering does not
  prevent. It had never surfaced because E2E had not completed in the same
  working tree as a lint run before.

  Fixed by adding both to `globalIgnores`, and verified **with both
  directories present on disk** rather than after deleting them — the same
  honesty the `dist-verify/` fix needed.

- **⚠️ A PRODUCTION OUTAGE WHERE `/api/health` RETURNED 200 THROUGHOUT, AND
  MONITORING WOULD HAVE REPORTED GREEN.** The deployed backend's
  `MONGO_URI` was set with **no database path**, so `assertExplicitDatabase`
  refused the connection and every data route returned **500** — while
  `/api/health` stayed **200**. Three of the six sections rendered their
  error states on the live site and nothing surfaced it.

  **This is the existing "connection string with no database path" entry
  firing correctly in a second environment** — the PF-66 guard doing
  exactly its job, refusing rather than silently connecting to a database
  called `test`. The guard is not the defect. **The monitoring blind spot
  is**, and it is worth naming on its own.

  **The mechanism, read out of `src/app.js` rather than reasoned:**

  ```js
  // the /api/health handler — connect failure is SWALLOWED
  try { await connectDB(); database = mongoose.connection.name || null; }
  catch (_err) { /* swallowed */ }
  res.json({ status: 'ok', env, timestamp, database });

  // ...and only THEN the connect middleware that guards the routes
  app.use(async (_req, _res, next) => {
    try { await connectDB(); next(); } catch (err) { next(err); }
  });
  // ── API Routes ── (everything below this line 500s)
  ```

  So health sits **in front of** the gate it is supposed to report on, and
  answers `status: "ok"` with `database: null` while every route behind it
  fails. Anything checking the status code, or even the `status` field,
  sees a healthy service.

  **⚠️ `database` IS THE ONLY FIELD THAT CARRIES THE TRUTH.** A health
  check on this API must assert `database` is a non-null string — and,
  better, the *expected* name. Healthy now reads
  `{"status":"ok","env":"production","database":"test"}`; during the
  incident the same endpoint returned the same `status: "ok"` with
  `database: null`.

  ⚠️ Note this is also the **fourth** backend failure shape's cause seen
  from the other side: because `connectDB()` is awaited ahead of the
  router, a connection problem converts into a *wrong status code* rather
  than a connection error — including a 500 where a 404 belongs, which is
  what makes it indistinguishable from a logic bug by shape alone.

- **⚠️ THE E2E CONTACT SPEC WRITES A ROW PER RUN AND NEVER CLEANS UP.**
  `portfolio_e2e.contacts` holds **52** documents as of 2026-08-30 —
  **51 identical "Test Recruiter"** fixtures plus one "E2E Visitor".
  Counted, not estimated.

  It is harmless where it lives — that database exists to be disposable,
  and no spec asserts a count — but it grows monotonically and it is the
  reason a `contacts` count is not a usable signal there. It also
  quantifies its own rate: the collection went **44 → 52 during a single
  session** of PF-92/PF-94 verification, i.e. one row per full-suite run.
  `global-setup.js` wipes and reseeds the fixture collections; contacts are
  written *by the tests*, after that point, so nothing removes them.

Where a mistake would be silent, add a test that would catch it.

## A `<button>` with no `type` inside a `<form>` submits it (PF-97, 2026-09-04)

**Where it fired.** `AdminBlogPanel.jsx`'s `ChipDeleteConfirm` — the
confirm dialog for deleting a tag from the shared vocabulary. It renders
inside the post `<form>`, because it hangs off `TagPicker`, which is a
form field.

**The mechanism.** HTML's default for `<button>` is `type="submit"`. A
dialog is *visually* a separate surface, so nothing about the rendered
result suggests its buttons belong to a form several hundred pixels up
the tree. Clicking **"Yes, Remove"** therefore did two things: ran its
`onClick`, and submitted the enclosing form.

**Why it survived a manual check.** The visible outcome looked correct.
The tag really was deleted. The chip really did disappear. The post was
*also* saved and the editor closed — but "returned to the list after an
action" is exactly what the panel does after a legitimate save, so the
extra behaviour was camouflaged by a plausible one.

**How it was actually found.** A component test asserted the tags field
still existed after confirming. The debug run:

```
mutateAsync calls: 1        ← the delete fired
TAGS AFTER: <element gone>  ← the editor had unmounted
```

**The fix.** `type="button"` on both dialog buttons, plus two regression
guards asserting `updateMutation.mutateAsync` was NOT called on either
confirm or cancel.

⚠️ **The sibling dialog in the same file is fine purely by accident** —
the Delete-Post modal is rendered outside the `<form>`, so its untyped
buttons never mattered. Do not read its existence as proof the pattern is
safe.

**Rule: any `<button>` that is not the form's submit gets an explicit
`type="button"`.** Cheap, and the failure mode is invisible.

## A mutation restore is only as good as WHEN the snapshot was taken (PF-97, 2026-09-04)

**The existing rule** — "mutate, then restore from a **copy**, never `git
checkout`, while unstaged work is in the tree" — is in this file because
`git checkout` once silently reverted a real edit. PF-97 found its blind
spot.

**What happened.** The copy was made at the top of the same command that
*wrote* the feature, so it captured the state **before** the
implementation. Restoring from it after the first mutation therefore
reverted the entire feature. The three remaining mutations then ran
against code that did not contain the thing they were supposed to be
testing, and dutifully reported failures — which read exactly like
"mutation caught".

**The only tell.** The **control run** at the end came back `4 failed, 25
passed` where it should have been `29 passed`, with the file reported as
"restored". Confirmed by:

```
$ grep -c "inUse" src/controllers/vocabularyController.js
0            ← the implementation, gone
```

**Two rules, and the second is what actually saves you:**

1. Take the snapshot **after** the edit under test, and name it for what
   it contains (`vc.WITH-INUSE`), not for what it replaces (`vc.orig`).
   An `.orig` name invites exactly this mistake.
2. **Always end a mutation pass with a control run.** Without one, four
   meaningless failures get recorded as evidence for code that was not
   present. A failing control means the harness is broken, not the fix —
   diagnose the harness before believing any result in the batch.

⚠️ Generalises past mutation testing: **any verification loop that
mutates and restores can end up measuring a state nobody intended.** The
control is the cheapest instrument that detects it.

## ⚠️ The `sweep` keyframe was MIS-TRANSCRIBED and its sheen never painted (found PF-98, 2026-09-05 — FIXED PF-101, 2026-09-07)

**✅ FIXED 2026-09-07.** `base.css:136` now declares
`background-position: 0 -160% → 0 160%`, matching both prototypes. One
line; all three consumers were already carrying the correct
`background-size`, so none of them changed and `animations.css` did not
either — `.kf-sweep` only ever carried the name.

**Verified with the instrument that works, and with a control:**
`el.getAnimations()[0].effect.getKeyframes()` now reports
`backgroundPositionX`/`backgroundPositionY` (Chrome splits the shorthand);
computed `background-position` reads `0px -154.101%` mid-cycle where it
used to sit static. The band's position through the 9s cycle, measured on
`/blog`'s featured card (352px box):

| t | `background-position-y` | band | inside the box? |
| --- | --- | --- | --- |
| 0ms | -160% | 1815px | no |
| 4000ms | -17.7778% | 706px | no |
| **5300ms** | **28.4444%** | **345px** | **yes** |
| **5900ms** | **49.7778%** | **179px** | **yes** |
| **6500ms** | **71.1111%** | **13px** | **yes** |
| 7500ms | 106.667% | -265px | no |

Those three crossings are the same t-values PF-98's amplified control
predicted. The amplified control was re-run after the fix (band to solid
red, opacity 1, blend normal) and the band is plainly visible crossing the
card — where before it showed nothing at any point in the cycle.

⚠️ **The shipped bundle is the check that matters, and it flipped**:
`dist/assets/*.css` carried `@keyframes sweep{0%{transform:translateY(-120%)}…}`
and now carries `@keyframes sweep{0%{background-position:0 -160%}to{background-position:0 160%}`.

⚠️ **At the prototype's real values the sheen is SUBTLE** — measured, the
layer contributes an effective source alpha of **0.0635** at the band's
peak (`rgba(252,163,17,.14)` × `opacity: .45`), i.e. about
**+16 R / +10 G / +1 B** over whatever it sits on, through
`mix-blend-mode: screen`. Clearest in motion, easy to miss in a still.
That is the design's value, not a shortfall — do not amplify it without
asking.

⚠️ **The blind spot is closed too.** `keyframes.test.js` now pins the
PROPERTY each of the 33 keyframes animates, not just its name, and has a
coverage assertion so a new keyframe cannot join unguarded. Mutation-
tested three ways: reverting `sweep` fails it, mutating `shimmer`
(the one other `background-position` keyframe — the control that proves
the guard generalises rather than special-casing `sweep`) fails it, and
adding an untabled keyframe fails it.

**The original entry follows, because the mechanism is the reusable part.**

---

**Measured, with a control. Deliberately NOT fixed in PF-98 — owner's call:
PF-101 fixes all three consumers together, so they stay identical until then.**

**Both prototypes declare `sweep` as a `background-position` animation:**

```
docs/design/Blog.dc.html:31                 @keyframes sweep{0%{background-position:0 -160%}100%{background-position:0 160%}}
docs/design/Portfolio Revolution.dc.html:39  ...byte-identical...
```

`frontend/src/styles/keyframes/base.css:136` has it as a **transform**
(`translateY(-120%)` → `translateY(120%)`). The shipped bundle carries the
wrong one — confirmed in `dist/assets/*.css`, not just in source:

```
@keyframes sweep{0%{transform:translateY(-120%)}to{transform:translateY(120%)}
```

**The mechanism, and why translating the box cannot save it.** Both consumers
paint with `background-size: 100% 300%/320%` and leave `background-position`
at its default `0% 0%`. The gradient's amber band is at 50% of the *image*, so
it sits `background-size / 2` down from the **box's own top** — and the
background is painted only inside that box. Measured live:

| element | box height | `background-size` | band sits at | inside the box? |
| --- | --- | --- | --- | --- |
| `BlogSection.module.css` `.sweep` | 322px | `100% 320%` | **515px** | **no** |
| `AboutSection.module.css` `.portraitSweep` | 784px | `100% 300%` | **1176px** | **no** |

A `transform` moves the box and its painted background *together*, so the band
stays outside the paint area at every point in the cycle. **Generalised: with
a static `background-position`, any `background-size` over 200% puts the 50%
band outside the element and nothing renders.**

**Verified in a real browser, with the control that makes the zero meaningful.**
Amplifying the layer (opacity 1, `mix-blend-mode: normal`, the band to solid
red) and stepping the paused animation to 0% / 12.5% / 60% of its 9s cycle
showed **nothing at any point**. Swapping in the prototype's keyframe on the
same element then showed the band sweeping **bottom → top** across the whole
card at t≈5300 / 5900 / 6500ms. **Same element, same probe: one paints, one
does not.**

⚠️ **Why every previous verification passed.** PF-81 and PF-86 both asserted
`getAnimations()` → one running animation named `sweep` at 8000/9000ms
(`sprint-log.md:2701`, `:3006`, `:3222`). That is true of the wrong keyframe —
the transform animation really is running. **`getAnimations()` proves an
animation exists, never that it is the right one.** The instrument that
answers the real question is
**`el.getAnimations()[0].effect.getKeyframes()`**, which returns the computed
keyframes and named `transform` outright.

⚠️ **`keyframes.test.js:31` pins the NAME `'sweep'` and not its content**, so
the whole 32-keyframe guard is blind to this class of error. Every other
keyframe in that list has the same exposure.

⚠️ **The `+1/+1/+0` reading in `sprint-log.md:1671` is not evidence against
this.** It was recorded in LIGHT as proof that `mix-blend-mode: screen` is
invisible on paper. A layer that paints nothing at all produces the same
reading, in both themes — the two explanations were never distinguished, and
the "it works in dark" half of that entry was asserted, not measured.

## ⚠️ A `fullPage` screenshot never scrolls, so every scroll-reveal below the fold is captured at opacity 0 (PF-98, 2026-09-05)

`page.screenshot({ fullPage: true })` stitches the document without moving the
viewport, so an `IntersectionObserver` gated on visibility never fires. Every
`Reveal` below the first screen is captured in its **pre-entrance** state —
`data-reveal="out"`, `opacity: 0` — and the screenshot shows a page with a
large blank region where its content should be.

**It reads exactly like a broken layout.** During PF-98 a 375px shot of
`/blog` showed the featured card followed by empty space to the footer;
measured, all four grid cards were present at their full heights (369 / 369 /
308 / 308) and simply transparent.

**The fix, when a screenshot is the instrument:** scroll the document through
before capturing, then return to the top.

```js
await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150));
  }
  window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
});
```

⚠️ **A second, opposite artefact in the same capture mode:** `position: fixed`
elements are composited once, so the fixed header can appear drawn *over*
content it does not actually cover. On the same shot the `FIELD NOTES` H1
looked clipped by the header; hit-testing with `elementFromPoint` at 320 /
375 / 430 / 768 / 1440 reported the eyebrow at 122px and the H1 at 157px
against a header bottom of 71px, **occluded: false at every width**. Same
family as the CLIPPED-vs-OCCLUDED entry above: **a screenshot cannot settle a
stacking question, and `fullPage` cannot settle a reveal question.**

## ⚠️ The E2E suite already exceeds the backend's rate limiter, and it fails silently (found PF-98, 2026-09-05)

**Measured, and it is PRE-EXISTING — not caused by PF-98.** The backend allows
100 req / 15 min / IP (`backend/src/middleware/rateLimiter.js`). A full
Playwright run makes several hundred, so the later specs are served **429**
and their sections render their error state.

```
suite WITHOUT the new blog spec :  40 tests, 27 "429" lines
suite WITH    the new blog spec :  52 tests, 29 "429" lines
```

Specs whose sections 429'd in the baseline: `admin`, `contact`, `footer`,
`homepage`, `navigation` — i.e. everything after the first few.

⚠️ **It is silent because nothing asserts on that data.** Those specs check
chrome, hrefs and scroll positions, so a section rendering its error state
changes nothing they look at. The suite is green while a large fraction of it
drives a degraded page.

⚠️ **The first spec that DOES assert on data late in the run fails, and the
failure is unreadable.** PF-98's first draft of `e2e/blog.spec.js` ran against
the real stack and failed with `Expected: > 2, Received: 1` chips — the
vocabulary request had been throttled, so the chip row rendered `'All'` alone.
Nothing about that message points at a rate limiter.

**The rule this makes concrete, already in the Playwright section above:
prefer `route.fulfill()` with a fixture.** PF-98's spec now stubs everything
except one deliberate real-stack test, which took its contribution from ~33
requests to 2.

### ✅ FIXED 2026-09-07 — and the delay cost a red CI

`globalLimiter` now carries `skip: () => process.env.NODE_ENV === 'test'`.
Both `backend/.env.e2e` and the CI e2e job already set `NODE_ENV=test`, so one
predicate covers local and CI with nothing to keep in sync — a
`RATE_LIMIT_MAX` env var would have needed setting in two places, and the one
that gets forgotten fails exactly this silently. `authLimiter` is deliberately
NOT skipped: the admin spec logs in a handful of times against a cap of 10 and
has never tripped it.

Measured, 130 requests past a cap of 100:

```
NODE_ENV=test         130 × 200,  0 × 429      ← the fix
NODE_ENV=development   99 × 200, 31 × 429      ← the control
```

⚠️ **Run the control.** "Zero 429s" is what a broken probe reports too. The
development run is what proves the instrument can still see one — and doubles
as proof that production's limit is untouched.

### ⚠️ THE PART THAT WAS NOT UNDERSTOOD UNTIL IT FIRED

**"It passes locally" proved nothing, for a reason nobody had traced.**
`express-rate-limit`'s window opens on the FIRST request and resets 15 minutes
later. CI starts the backend fresh in the workflow, so the whole ~4-minute
suite sits inside ONE window that never rolls. Locally the backend has usually
been up a while, so a boundary often falls mid-run and silently refills the
budget. **Identical suite, green or red depending on server uptime** — which
is why the measured 429 count drifted 27 → 29 → 32 across runs and read as
noise rather than as a threshold being crossed.

Same family as the `reuseExistingServer` trap: the state a local run inherits
from a long-lived server is not the state CI gets.

**What finally exposed it.** PF-106's spec
(`e2e/homepage.spec.js:79`) clicks `main a[href="/blog"]`. That link only
existed on a SUCCESSFUL fetch, so the 429 removed it and the spec died as a
30-second `waiting for locator` timeout — a message pointing at the splash it
was testing, not at the fetch. Third instance of the same shape: a rate-limit
failure surfacing as an unreadable assertion somewhere else entirely.

⚠️ **The budget was never marginal, and the arithmetic is worth keeping.** A
homepage load fires FOUR queries (blog, projects, skills, about-for-Contact),
and TanStack Query's `retry: 1` makes a rejected one cost two. 100 requests is
~25 homepage loads for a 72-test suite. Exhaustion was structural — the only
question was which spec happened to land past the line.

## ⚠️ `validateSync()` runs NO middleware, so a hook-derived field is silently not derived (PF-103, 2026-09-06)

**Where it bit.** Migration `006-blog-reading-time-honest.js` needs to know
what `readingTimeMinutes` *would* become before deciding whether a post needs
writing — that is the whole `--dry-run` contract. The obvious way to get it
without writing is to validate the document in memory, and the obvious call is
`post.validateSync()`.

**It does not fire `pre('validate')`.** Measured directly, because guessing
about middleware is how PF-95's bug survived:

```
new Blog({ ...501 words... }); doc.readingTimeMinutes = 99;
doc.validateSync()   → readingTimeMinutes stays 99      ← hook never ran
await doc.validate() → readingTimeMinutes becomes 3     ← hook ran
```

**Why it is silent, and why it is worse than a normal bug.** `validateSync()`
returns `undefined` for a valid document — exactly what a successful validation
returns. Nothing throws, nothing warns, the script exits 0. The failure mode is
that the migration reports **`Updated: 0   Already correct: 4`** — the same
output a correctly-migrated database produces. So the dry run says "nothing to
do" and the live run writes nothing, on a database that is entirely wrong.

⚠️ **This is the "always run the control" rule with real stakes.** The first
006 dry run against freshly-seeded data printed `Already correct: 4`, which was
the *true* answer for that data and would have been read as proof the script
worked. The bug only surfaced by planting production's 6/7/4/5 into the dev
database with `collection.updateOne()` (which bypasses hooks, the way 005 left
them) and re-running: a working script reports `Updated: 4`, a broken one still
reports `Already correct: 4`. **A probe that reports zero looks identical to a
clean result — construct the dirty state and check the probe sees it.**

**Fix: `await post.validate()`.** It runs the middleware. `validateSync()` is
also deprecated and slated for removal in Mongoose 10, so there is no reason to
reach for it.

**Generalises beyond Mongoose:** any `*Sync` variant of an async API is a
candidate for silently skipping the async pipeline the hooks live in. Before
using one to *observe* a derived value, prove it derives — a one-line probe
that sets the field to a sentinel and checks it changed.

⚠️ **Corollary for migrations specifically.** A migration that reads a derived
value must go through the code that derives it, never re-implement the formula.
006 deliberately contains no word counter — a second copy would be a second
source of truth, which is the drift 005's own header warns about. The cost of
that choice is this trap: the derivation is invisible in the file, so the call
that triggers it has to be the right one.

## ⚠️ Playwright's `getByRole` name matches by SUBSTRING; testing-library's does not (PF-104, 2026-09-06)

Adding a clear button beside the search button on `/blog` gave the page two
controls whose accessible names are `Search` and `Clear search`. The E2E click

```js
main(page).getByRole('button', { name: 'Search' }).click();
```

failed with a strict-mode violation resolving **2 elements** — because
Playwright matches an accessible name by **case-insensitive substring** unless
`exact: true` is passed, and `Clear search` contains `search`.

⚠️ **The trap is that the unit test for the same button passes without it.**
testing-library's `getByRole({ name })` matches a *string* name in FULL, so
the identical-looking assertion in `BlogPage.test.jsx` is exact and green.
Two libraries, opposite defaults, same-looking call — so "it works in the unit
test" is no evidence at all about the E2E one.

**Fix: `{ name: 'Search', exact: true }`.** Reach for `exact: true` whenever a
name is a prefix of, or contained in, another control's name on the same page
— which is very easy to create accidentally, since `Clear X` / `X` and
`Open menu` / `menu` are natural label pairs.

This failed LOUDLY, which is why it is cheap. The dangerous version is the
inverse: a substring match that resolves exactly one element today and starts
matching two when an unrelated control is added later — the same shape as the
`[class*="name"]` selector trap already documented above.

## ⚠️ Counting every control in a landmark as a stand-in for one component (PF-104, 2026-09-06)

`e2e/blog.spec.js` asserted the tag-chip row like this:

```js
const chips = main(page).getByRole('button');
await expect(chips).toHaveCount(TAGS.length + 1);   // + 'All'
```

It passed for a sprint because the chips genuinely were the only buttons in
`<main>`. PF-104 added one search-submit button inside the same landmark and
the test failed with `Expected: 7  Received: 8` — under the name *"the chip
row is the tag pool, and does not shrink as posts filter"*, which is not what
broke. A reader chasing that failure looks at the vocabulary API first.

**Same family as the `[class*="name"]` trap**: a locator that selects the
right set today for a reason unrelated to what the assertion is about.

**Fix — assert NAMES, not a count:**

```js
const chipLabels = (page) =>
  main(page).locator('form[role="search"] button')
    .allTextContents()
    .then((l) => l.map((t) => t.trim()).filter(Boolean));

await expect.poll(() => chipLabels(page)).toEqual(['All', ...TAGS]);
```

Two things this buys beyond not breaking: the icon-only controls have empty
text so they filter themselves out — no exclusion list to keep in step as
more are added — and the assertion now fails when the row keeps its LENGTH
while swapping a tag, which a count cannot detect.

## ⚠️ Piping a long-running command through `tail` hides all progress, and reads as a hang (PF-104, 2026-09-06)

`npm test 2>&1 | tail -20` buffers every line until the process exits, so an
in-progress run writes an **empty** output file. Combined with a backend suite
that had slowed from ~40 s to ~335 s against a laggy Atlas connection, this
produced a confident and wrong diagnosis: *the suite is hanging*. Twenty
minutes were spent killing jest, checking SRV DNS and looking for a local
Mongo before the suite was simply allowed to finish — **341 passed**.

The SRV check was not wasted, and this is the part worth keeping: the system
resolver really did return **0** SRV records for the cluster at one point
while `1.1.1.1` returned all three, matching the documented broken-resolver
entry above. It recovered on its own minutes later. So there were two
independent things going on, and the measurement that mattered
(`nslookup -type=SRV … 1.1.1.1`) correctly identified one of them.

**Rules that fall out:**

- **Redirect, do not pipe, when you intend to watch progress:**
  `npm test > /tmp/be.log 2>&1` and then `tail -f` / poll the file.
- **An empty output file is not evidence of a hang** — it is evidence of
  buffering. Check `ps` for a live process and the file's mtime before
  concluding anything.
- **`timeout` does not exist on macOS.** `timeout 540 npm test | grep …`
  fails with `command not found`, the pipeline exits 0, and the empty output
  looks exactly like a clean run that matched nothing. Use `gtimeout`
  (coreutils) or the harness's own background mode.

## ⚠️ An array silently bypassing a `typeof x === 'string'` guard (PF-105, 2026-09-06)

`buildMatch` narrowed the tag filter like this:

```js
const tagValue = typeof tag === 'string' ? tag.trim() : '';
if (tagValue && tagValue.toLowerCase() !== 'all') { …apply the filter… }
```

Correct for one tag. When PF-105 started sending `?tag=Docker&tag=DevOps`,
Express's query parser handed `buildMatch` an **array**, which failed the
`typeof` test, produced `''`, and skipped the entire block. Measured before
the fix: that request returned **all 4 posts with a 200**.

**Why it is worth an entry.** The guard was written defensively and it *is*
the right shape — it is the fallback value that lies. `: ''` means "no filter"
here, so an unexpected type is indistinguishable from an absent one. The
symptom is not an error, a 400, or an empty result: it is the feature quietly
not applying, which reads as *"the tag filter stopped working"* rather than
*"the tag filter received something it did not understand"*.

**The consequence for planning:** every layer had to change in one ticket.
A half-migrated version — page sending an array, server still on the string
path — is green, 200, and silently unfiltered.

**Rules:**

- When widening a parameter from scalar to array, **grep every
  `typeof … === 'string'` on that value first**. Those are the places that
  will fail open.
- Prefer a fallback that cannot be confused with a valid state, or normalise
  at the boundary: `(Array.isArray(x) ? x : [x]).filter(…)` handles both and
  has no silent branch.
- **Always assert a zero case.** `?tag=Nonexistent` → 0 is what separates
  "filtering correctly" from "not filtering at all". Every positive assertion
  passes under a filter that matches everything.

## ⚠️ axios serialises array params differently from `URLSearchParams` (PF-105, 2026-09-06)

`useSearchParams` — what react-router writes into the address bar — produces
the **repeat** form, `tag=a&tag=b`. axios v1 produces the **bracket** form,
`tag[]=a&tag[]=b`.

Express's `qs` parser turns *both* into an array, so this "works". That is the
trap: the URL a visitor copies is then **not** the URL the app fetches, the
React Query key is built from one shape while the request goes out in the
other, and any future check on the raw query string sees a form no client code
writes.

**Fix, once on the shared instance** (`services/api.js`):

```js
paramsSerializer: { indexes: null },   // repeat form
```

**Verify it rather than assuming**, from `performance.getEntriesByType('resource')`:
count `/[?&]tag=/` occurrences in the real request URL, and assert
`tag(%5B%5D|\[\])=` appears **zero** times. Checking only that the request
"has tags in it" passes under either serialisation.

## ⚠️ A stale DOM node reference after a React re-render reads as a theming bug (PF-105, 2026-09-06)

While measuring contrast, a chip sampled after clicking the theme toggle
reported the **dark** `--srf` and `--muted` while `:root` had correctly
flipped to light. That looks exactly like a token-inheritance bug, and about
fifteen minutes went into chasing one.

There was none. The toggle re-renders the row, React replaces the button
element, and the handle captured earlier pointed at a **detached** node —
which keeps the computed style it had when it left the document. Re-querying
`document.querySelectorAll` gave the correct light values immediately.

**Rules:**

- **Re-query after any state change**, never reuse an element handle across a
  render. The stale node does not throw; it answers with old data.
- **For theme measurements, prefer one clean page load per theme** — set the
  persisted key (`pg-theme` here) and reload — over toggling mid-session.
  Three consecutive in-session measurements disagreed with each other before
  this was noticed; the reload-per-theme numbers were stable and reproducible.
- The tell was an **impossible reading**: a disabled chip measuring 1.72
  against a background where the enabled one measured 6.13, when both declare
  the same colour. When two measurements of the same declared value disagree,
  suspect the instrument before the code.

## ⚠️ `location.key` / `history.state.idx` cannot tell an initial load from a Back to the first entry (PF-106, 2026-09-06)

PF-106 needed to answer "is this HomePage mount the initial render of this
document, or a return to it?" React Router's `location.key === 'default'` reads
like the purpose-built answer: the initial history entry is the only one
without a generated key.

**It is not.** Measured in the running app by reading `history.state` at each
step:

```
initial load of "/"       history.state = { idx: 0 }             no key
click through to /blog    history.state = { idx: 1, key: 'vuv4pcku' }
browser Back to "/"       history.state = { idx: 0 }             no key
```

Going Back **restores** the original entry, state and all. There is no key to
restore, so React Router falls back to `'default'` again — and the gate would
have replayed the splash on precisely the journey the ticket existed to stop.
`history.state.idx` is 0 in both cases and fails identically.

**The general rule:** the History API is *positional*, not *temporal*. It can
tell you **where** you are in the stack, never **how many times** you have been
there. Any question of the form "is this the first time in this document" needs
state in the JS runtime — which, usefully, is also what makes a reload reset it.

⚠️ **The near-miss is what makes this worth recording.** The `location.key`
version passes every unit test you would naturally write for it (a fresh render
has key `'default'`; a pushed navigation does not), builds clean, and is wrong
only on the one journey nobody simulates in jsdom. It was caught by driving a
real browser and reading `history.state` at three points — not by reasoning.

## ⚠️ The browser-automation round-trip is slower than the thing being measured (PF-106, 2026-09-06)

Three separate point-in-time samples reported "the splash is not showing" on a
page where it demonstrably was. The reason, once instrumented:

```
performance.now() at sample time: 8465 ms
splash window:                    0 – 4500 ms
```

Every sample landed **after** the splash had already finished. The tool call
round-trip is several seconds; the thing under test lasts 4.5.

**Rules that follow:**

- **Print the timestamp of the observation, not just its result.** One extra
  field — `msSinceNavigationStart` — turned three confusing runs into an
  obvious explanation.
- **For anything transient, observe rather than sample.** A `MutationObserver`
  armed before the action survives client-side navigation and records whether
  the element *ever* appeared, independent of when the next call lands.
- ⚠️ **An observer needs its own control.** "Never fired" is indistinguishable
  from "never worked". Inject a node that matches the predicate, confirm the
  observer flips, then reset — otherwise the negative result proves nothing.
  Same family as the documented "always run the control" entries above.
- **For anything spanning a reload, the E2E suite is the right instrument** —
  it drives the same dev server (`playwright.config.js` runs `npm run dev`),
  so it also exercises StrictMode, which is where this class of change fails.


## ⚠️ The Vite dev proxy targets a DOCKER hostname, and local dev bypasses it (found PF-99, 2026-09-06)

**The tell: `502` from the page, `getaddrinfo ENOTFOUND backend` in the
Vite log, and `/api/health` returning `200` with the right database the
whole time.** It reads exactly like "the backend is down". The backend is
fine.

```
frontend/vite.config.js:49   '/api': { target: 'http://backend:5000', … }
frontend/.env.development    VITE_API_URL = …localhost:5050
```

`backend` is the **Docker Compose service name**. It does not resolve on
the host. But `.env.development` gives the app an ABSOLUTE API URL, so
`services/api.js` calls `http://localhost:5050/api/...` directly and
**never touches the proxy**. The site works perfectly; the proxy is dead
code outside Docker and has presumably been broken locally for a long
time with nothing noticing.

**How it bites a PROBE, not the app.** A browser-console probe naturally
writes a relative URL:

```js
await fetch('/api/blog')          // → 502, ENOTFOUND backend
await fetch('http://localhost:5050/api/blog')   // → 200
```

The first is a path the application itself never uses. Measured during
PF-99's verification: the reading view had already rendered real data from
the real API, and the probe issued immediately afterwards reported the API
as unreachable.

⚠️ **Same family as `?nosplash` removing the splash from an a11y audit:
the instrument took a path the product does not.** Probe the URL the app
actually calls — read `VITE_API_URL` before assuming a relative path is
equivalent — and when a probe disagrees with a page that is visibly
working, suspect the probe.

**Not "fixed" in PF-99.** Changing the proxy target is not a reading-view
ticket's business and Docker depends on it. It is on Outstanding work.


## ⚠️ A PINNED MOCK makes a "does not happen again" guard vacuous (found 2026-09-07)

**Measured: deleting the guard left all 103 tests green.**

`/blog` scrolls to the top once per mount, via a ref, so that filtering —
which rewrites the URL on every keystroke — does not yank the page upward
mid-search. The test written to protect that ref:

```js
const c = draw();
expect(window.scrollTo).toHaveBeenCalledTimes(1);
const docker = pickAll(c, 'chip').find((b) => b.textContent === 'Docker');
await act(async () => { docker.click(); });
expect(window.scrollTo).toHaveBeenCalledTimes(1);   // still one
```

`useNavigationType` is mocked, and the mock returned **one pinned value**.
The effect's `[navigationType]` dependency therefore never changed, so the
effect never re-ran, so the assertion held **with or without the ref**. The
real router genuinely reports a new type as the URL is rewritten — the mock
was the only thing holding it still.

**The fix is one line in the FIXTURE, not the assertion:**

```js
navType.current = 'REPLACE';   // what setSearchParams really produces
```

The mutation is then caught.

⚠️ **The general rule, and this is the PF-95 lesson in a new costume: any
"X does not happen again" assertion needs a fixture where the thing that
would RE-TRIGGER X actually changes.** PF-95's version was a fixture whose
publish-date order coincided with the `_id` order it pinned; this one is a
mock returning a constant where the real dependency varies. Both look like
ordinary test setup and both disarm the guard completely.

⚠️ **Only mutation testing finds it.** The test passes, reads correctly,
and names the right behaviour. Nothing about it looks wrong.


## ⚠️ An `<ErrorBoundary>` wrapping JSX in the SAME component catches nothing that JSX throws (found PF-101, 2026-09-07)

**Measured, not reasoned about.** `BlogPostPage.jsx:146` opens an
`<ErrorBoundary>`; `:223` maps `post.sections` inside it. A section whose
`body` was a string instead of an array threw
`TypeError: (section.body ?? []).map is not a function` — and the **whole
page went blank**: `document.getElementById('root').innerHTML.length === 0`,
`document.body.innerText === ''`. The boundary's fallback renders visible
content (a 3rem-padded panel with an icon), so a caught error would have
left `root` non-empty. It did not catch.

**Why, and it is not a bug in `ErrorBoundary`.** A boundary catches errors
thrown while rendering its **children as components**. JSX children are
evaluated *eagerly by the parent* — `BlogPostPage` builds the whole element
tree, including `.map()` calls, during **its own** render, before React
ever mounts the boundary it returned. The throw therefore happens in
`BlogPostPage`, one level ABOVE the boundary, and propagates to the
nearest boundary above *that* — of which there is none, so React unmounts
the tree.

```
<ErrorBoundary>            ← protects errors thrown INSIDE child COMPONENTS
  <SkillsSection />        ← ✅ HomePage's usage. Works.
</ErrorBoundary>

<ErrorBoundary>
  <article>
    {items.map(...)}       ← ❌ evaluated during THIS component's render.
  </article>                    The boundary is never mounted.
</ErrorBoundary>
```

⚠️ **So the same component and the same JSX give opposite protection
depending on whether the risky expression sits in a child component or
inline.** `HomePage`'s six boundaries are effective; `BlogPage`'s and
`BlogPostPage`'s protect their fetch-driven inline JSX not at all.

⚠️ **NOT currently reachable through the real API** — `sectionSchema`
declares `body` as `[String]`, so Mongoose rejects a string before it can
be served. The blank page above was produced by a hand-written test
fixture. Logged rather than fixed: the fix is a structural refactor
(extracting the article body into a child component), which is beyond an
audit ticket and needs its own decision.

⚠️ **The instrument.** `page.on('pageerror')` registered *before*
`goto` — a listener attached after load catches nothing and the page just
looks empty. `root.innerHTML.length` distinguishes "boundary caught and
rendered a fallback" from "React unmounted everything"; a screenshot does
not.

## ⚠️ "Element wider than the viewport" is not a responsive defect, and flags everything (found PF-101, 2026-09-07)

A first pass at a responsive audit flagged any element whose
`getBoundingClientRect().right` exceeded `innerWidth`. It reported
**72 of 72** viewport/theme/surface combinations as broken. Every hit was
intentional: marquee tracks (`4704px` wide by design), hero blobs, the
`PageShell` clip. All are clipped by an ancestor and none of them scrolls
the page.

**Two different questions, and only the second is usually a bug:**

| question | instrument |
| --- | --- |
| does the PAGE scroll sideways? | `documentElement.scrollWidth - clientWidth` |
| is CONTENT cut off inside its own box? | `el.scrollWidth > el.clientWidth` on an element whose `overflow-x` clips |

⚠️ **The second one found the real defects the first one buried** — an
unbroken 85-character title measured 1039px of content inside a 238px
`.featuredTitle` box, clipped invisibly by `.featuredCard`'s
`overflow: hidden`, with `docOverflowX` reading **0** the whole time.

⚠️ **And it is NOT a narrow-viewport bug**, which is the second lesson:
the same title clipped at **1280px** (1970 in 1106). A sweep that only
checked phone widths would have called it clean. Content can exceed every
box the design has.

⚠️ Screen-reader-only text (`.srOnly`, `clientWidth: 1`) and marquees will
always trip the self-overflow check. Exclude them by name, or the signal
drowns again.


## ⚠️ Measuring text contrast over an IMAGE: three instruments failed before one worked (2026-09-07)

Adding a photograph behind the blog teaser's featured card needed an AA
answer. **Three different instruments each produced a confident, wrong
one.** The only thing that separated them was a control: measure with the
image removed and require PF-91's already-verified numbers back.

| # | instrument | verdict | why it was wrong |
| --- | --- | --- | --- |
| 1 | analytic composite of the background layers | **pass**, worst 5.17 | modelled the gradient OVER the image. `::before` paints **above** the element's own background, so the gradient is under the image and attenuates nothing |
| 2 | screenshot, worst pixel in the text's bounding box | **fail** | a bounding box contains starfield dots, the `mix-blend-mode: screen` sweep highlight and the gaps between glyphs — pixels no letter sits on |
| 3 | screenshot diff, worst pixel a glyph covers | **fail**, harder | glyph EDGE pixels are antialiased — part text, part background. Comparing full text colour against a half-blended pixel manufactures failures |
| 4 | glyph mask from the diff, backdrop colour from the text-hidden capture, **5th percentile** | **correct** | control reproduced 5.81 / 5.79 where PF-91 recorded ~6.3 |

⚠️ **Instruments 2 and 3 both condemned a card that PF-91 had verified.**
Without the control they would have forced a redesign of something that
was not broken — and instrument 3's numbers were *internally impossible*
(contrast got WORSE as the image faded toward nothing), which is the tell
that should have stopped it sooner.

**Rules this leaves:**

- **WCAG contrast is text colour vs BACKDROP colour.** Antialiasing is not
  part of it. Never sample the rendered text.
- **Never take the single worst pixel.** Over an image use a percentile;
  the minimum is one speck under one antialiased edge.
- **The backdrop must come from a text-hidden capture**, and the sweep
  must be frozen or the two captures differ for reasons unrelated to text.
- ⚠️ **A control is not optional here.** Three of four instruments looked
  reasonable and produced confident numbers. Measuring the same page with
  the image removed, and requiring the known-good values back, is the
  cheapest thing that tells them apart.

## ⚠️ A mutation that never applies reports as "caught" — the shell ate the newline (2026-09-07)

Five mutations against `BlogSection.module.css` were driven through
`python3 -c` with regexes passed as shell arguments. `\n` arrived as two
literal characters, so **no substitution ever happened**, every run
returned the unmutated suite, and all five would have been recorded as
green guards.

The only reason it was caught: the harness diffed the file against its
snapshot and printed `changed? NO` each time.

⚠️ **Confirm the file actually changed, every mutation, every time.** The
documented rule already said so; this is the second mechanism by which it
fails silently, after "the regex hit a comment naming the value". Prefer a
script file over `python3 -c` with shell-escaped patterns, and assert the
anchor exists before replacing it.


---

## A flex row can overflow while `document.scrollWidth === clientWidth` says the page is fine

**PF-107, 2026-09-12.** Found in the second pass, in code that ticket had just
written.

The rebuilt admin header is one flex row carrying eight children: logo,
lockup, CMS pill, spacer, email, `↗ HOME`, `⏻ SIGN OUT`, divider, theme toggle.
At a 500px viewport, measured:

```
inner.scrollWidth  534      inner.clientWidth  492      → overflowing by 42px
email      left 235  right 235  width 0                 → crushed to nothing
divider                        width 0                  → crushed to nothing
ThemeToggle left 490                                    → off the right edge
```

The theme toggle — a primary control, and the only way to change theme — was
**unreachable on a phone**.

### The tell that was not there

```js
document.documentElement.scrollWidth > document.documentElement.clientWidth
// → false
```

The page reported **no horizontal overflow at all**, correctly: the overflow
was contained inside the header's own flex row, where the default
`min-width: auto` on flex items let two of them shrink to zero rather than push
the document wider. Nothing scrolled, so nothing registered.

⚠️ **This is the third member of a family already documented twice.** The
splash gate lets `toBeVisible()` pass on an occluded element; a box measurement
reports clean on an element something is painted over. All three are the same
shape: **a check scoped to the page, or to position, cannot see a problem
confined to a descendant's layout.** The existing entry — *"`scrollWidth ===
clientWidth` proves nothing about whether a page looks right on a phone"* —
already said so for ancestors that clip and media queries that never fire.
This adds the fourth mechanism: a flex row squashing its own children.

### The instrument that works

Measure each child's rectangle against the viewport, and compare the
container's own `scrollWidth` to its `clientWidth` — not the document's:

```js
const inner = header.firstElementChild;
inner.scrollWidth > inner.clientWidth;                       // the real test
[...inner.children].map(el => {
  const r = el.getBoundingClientRect();
  return { w: Math.round(r.width), offRight: r.right > innerWidth };
});
```

⚠️ **And a zero width is the loudest signal, not a quiet one.** Two elements
reporting `width: 0` while still being in the DOM and still having
`display: inline` is what a flex squash looks like. An element that is
`display: none` never appears in that list at all, so the two states are easy
to tell apart once you print the widths — and indistinguishable if you only
check `offsetParent !== null`.

⚠️ **It was found by looking at a screenshot first.** The numbers above were
only gathered because the rendered page showed the lockup and the CMS pill
visibly colliding. The standing rule holds: **open it at a narrow width and
look**, then measure to find out why.

The fix was `flex-wrap: wrap` plus hiding the `flex: 1` spacer — which would
otherwise claim every leftover pixel on the first wrapped row and force a break
behind it, producing a two-row header with a large hole in row one.

## ⚠️ A Vercel production alias serves the PRODUCTION BRANCH — a pushed sprint-branch change is invisible there, and it looks like a cache bug (PF-108, 2026-09-13)

Measured: `curl https://<production-alias>/api/health` returned `index.html`
with `x-vercel-cache: HIT`, `age: 368`. The cache header is real and is a
**symptom**. `origin/master` simply did not contain the new rewrite rule, so
the deployment's routing table had no `/api` entry and `index.html` was the
correct answer for the code it was running. A cold cache would have returned
the identical thing.

⚠️ **Cache-busting "works" — it returns a fresh response that is identically
wrong**, which is the dangerous half: the instrument appears to have been
fixed. `?v=1` changes the CDN key; a request-side `Cache-Control: no-cache` is
ignored by Vercel's edge for static assets. Neither changes what was deployed.

**Test the branch's preview URL** (the dashboard's `…-git-<branch>-…` alias is
stable across pushes to the branch), and add `?_cb=$RANDOM` so a `HIT` can
never again be mistaken for a result.

## ⚠️ A tunnel has TWO ends — the absence of a header proves nothing until both are running the change (PF-108, 2026-09-13)

The frontend rewrite hardcoded the **production** backend, whose `master` had
no probe route. Against a correct frontend preview, the tunnel would have
forwarded to production, received `notFound`'s 404, and returned no
`set-cookie` — and "Vercel strips Set-Cookie, the tunnel is dead" would have
been concluded from a clean-looking zero. Same family as "a broken probe
reports zero exactly like a clean one": before reading an absence, confirm
every hop is on the code you think it is.

## ⚠️ Vercel Deployment Protection returns ITS OWN `Set-Cookie` — grep for the cookie's NAME, never for the header (PF-108, 2026-09-14)

Preview deployments sit behind Vercel SSO. A curl gets `302 → vercel.com/sso-api`
with `set-cookie: _vercel_sso_nonce=…; Secure; HttpOnly; SameSite=Lax`. A grep
for `^set-cookie` **reports success** on a request that never reached the
application. Only the cookie's own name (`pf_tunnel_probe`) is the assertion.

⚠️ Both frontend AND backend previews are gated, and the gate survived the
dashboard toggle being flipped off (re-measured twice; it was already ON as
Standard Protection, and stayed so). Automation from this machine cannot pass
it; the owner's signed-in browser can. **Every preview check is owner-driven.**
And a server-to-server fetch from Vercel's edge (a rewrite destination) has no
SSO session either — pointing a rewrite at a *preview* backend reproduces this
failure at one remove.

## ⚠️ A Vercel external rewrite does NOT forward the destination's `Set-Cookie` (PF-108, 2026-09-16 — the real negative)

After the three instrument failures above, the fourth measurement was the
real one. `frontend/vercel.json` rewrote `/tunnelprobe` to a public
cookie-setting endpoint (postman-echo; verified by direct curl to answer `302`
+ `Set-Cookie: pf_tunnel_probe=ok; Path=/`). Through the tunnel, in the
owner's browser, the redirect came back and `document.cookie` on the frontend
host was `""`. Vercel's rewrite engine is a proxy that drops `Set-Cookie`
(vercel/next.js#29488). And `vercel.app` is on the Public Suffix List, so a
direct cross-site cookie is a third-party cookie. **Do not design an httpOnly
session cookie for this deployment** — see locked-decisions, PF-108.

## ⚠️ `authLimiter` is live under `NODE_ENV=test` and a session suite that logs in over HTTP hits it on the 11th login (PF-108, 2026-09-16)

`session.test.js`'s first run went red from the seventh test with `429` on
`POST /api/auth/login` — every case started with a real login and the cap is
10 / 15 min per IP. **The mechanism under test was passing.** The fix was to
mint sessions through `issueSession` (exactly what the login handler calls)
and leave the login ROUTE to `auth.test.js`. Corollary for any future
login-heavy suite: count the logins before trusting a red run.

## ⚠️ `express-rate-limit` v8 has no `getOptions()` — an assertion written against `?? fallback` values compares two literals (PF-108, 2026-09-16)

`expect(refreshLimiter.getOptions?.().limit ?? 60).toBeGreaterThan(authLimiter.getOptions?.().limit ?? 10)`
passes on `60 > 10` with nothing behind it. Checked in Node: the instance
exposes only `resetKey` and `getKey`. Deleted. The threshold is pinned the only
honest way — 60 requests through a stub app, then a 429 — **in its own file**,
because the limiter's counter lives on the module instance and Jest caches
modules per file, so inside `session.test.js` every earlier refresh call would
have counted against it.

## ⚠️ Deleting a stored refresh token does NOT end a session — the in-memory access token is still valid (PF-108, 2026-09-16)

The obvious "simulate expiry" (remove `portfolio_refresh` in DevTools, click
around) proves nothing: cached queries fire no request, and even a fresh one
carries a 15-minute access token the server still honours. To produce the
real end-of-session state, revoke server-side (rotate, then replay the old
token — reuse kills the family) and THEN load the page. That is what the live
check did; the redirect it measured was one router navigate with
`history.state.usr.from` intact and a single document load.

## ⚠️ The browser tool REDACTS any result key containing "token" (2026-09-16)

`{ replayOldToken: 401 }` came back as `"[BLOCKED: Sensitive key]"` — the
VALUE was a status code, but the KEY name tripped the filter. Name result keys
after what they mean (`replayStatus`), and keep the actual token inside the
page script. The redaction is correct behaviour; it just reads as a failed
measurement.

## ⚠️ A library keyframe transcribed from the WRONG SCREEN — or from nothing — stays green for as long as nothing consumes it (PF-109, 2026-09-16)

**What happened.** PF-107 flagged `sheen-admin` as not matching the export.
PF-109, the first ticket to consume any admin-only keyframe, compared every
one it would use against `Admin.dc.html:27-38` and found **six** wrong
bodies, not one:

| keyframe | repo | prototype | class |
| --- | --- | --- | --- |
| `typeIn` | `translateY(6px)` | `translateY(14px)` | magnitude |
| `floatY` | `-10px` | `-9px` | magnitude |
| `ringPulse` | `box-shadow` expansion | `scale(1)/opacity .5 → scale(1.12)/opacity 1` | **mechanism** |
| `sheen-admin` | `-30% skewX(-20deg) → 130%` | `0% -120%; 55%,100% 220%` | shape |
| `auroraA` / `auroraB` | px offsets, 1.15 / 1.1 | % offsets, 1→1.16 / 1.1→1 | magnitude |
| `riseIn` | `14px` (one copy) | 16 / 22 / 18 per screen | **per-screen, transcribed as one** |

`base.css`'s header said "these 22 are identical across all three screens";
the PF-85 pre-flight had already corrected that sentence (only 4 of 22 are),
but the bodies were never re-checked against the screen that owns them —
they had been transcribed by symmetry with the Portfolio file, or from a
description, during E6.

**Why nothing caught it.** `keyframes.test.js` pins names (all present),
and since PF-101 pins the animated PROPERTY (correct for five of six — only
`ringPulse` was a mechanism error, and the table had been written from the
repo file so it pinned `box-shadow`, the wrong answer, and passed). No
consumer existed to look wrong on screen. `animations.test.js` checks that
every carrier points at a defined keyframe, and there were no carriers. A
green suite said nothing about any of them, for three sprints.

**The rule.** Verify a body against the prototype that OWNS it, and grep all
three `.dc.html` files before calling any keyframe "shared" — a name that
appears in two files can carry two bodies (`riseIn`, `scanline`). When a
screen's keyframes are first consumed, re-read every one, not just the one a
previous ticket happened to flag. `keyframes.test.js` now pins the corrected
magnitudes (`-9px`, `14px`, `scale(1.12)`, `translateX(220%)`, no `skewX` in
admin, and the three `riseIn` values), so the same bodies cannot drift back.

## ⚠️ An opaque `background` on an ancestor hides a `position: fixed; z-index: 0` canvas with no error at all (PF-109, 2026-09-16)

`AdminLayout.module.css`'s `.shell` declared `background: var(--bg)` (PF-107).
Mounting `StarfieldCanvas` for the shell (owner decision: admin shares the
main page's background) would have rendered a full-viewport canvas at
z-index 0 under a full-viewport opaque plate. Every instrument that reads the
canvas reports healthy — `getContext('2d')` non-null, the rAF loop running,
`canvas.width` 3420 at dpr 2, `getAnimations()` irrelevant — because the
canvas IS painting; it is just painted over. Same family as the splash gate
and `toBeVisible()`: a measurement of the element cannot see what is on top
of it. **Hit-test or screenshot**, and check whether any ancestor between
the canvas's stacking context and the content paints an opaque background.
The fix was deleting the declaration (`body` already paints `--bg`, so the
plate was redundant) and giving `.shell` `position: relative; z-index: 2` so
its in-flow content paints above the canvas. Guarded as a parsed absence in
`AdminLayout.test.jsx`, mutation-proven.


## ⚠️ A `FormData` body is silently converted to JSON by the axios instance's own `Content-Type` default, and the File is destroyed (PF-112, 2026-09-25)

**`services/api.js:10-12` sets `Content-Type: application/json` on the shared
axios instance.** That is correct for every call the frontend made before
PF-112, because every one of them sent JSON. PF-112 added the first multipart
uploads in the project, and the default turns them into JSON too.

axios 1.18.1's own `transformRequest`
(`node_modules/axios/lib/defaults/index.js:56`):

```js
if (isFormData) {
  return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
}
```

`formDataToJSON` walks the entries and builds a plain object. A `File` is not
JSON-serialisable, so it becomes `{}`. **Measured in this repo, both ways:**

```
WITH the json default  ->  string  '{"file":{}}'
WITHOUT                ->  FormData, the File intact
```

### Why it is expensive rather than merely wrong

Nothing throws anywhere on the client. The request is well-formed JSON, gets a
real HTTP response, and the server answers **400 `No file uploaded — send a
"file" field`** — because multer parsed no multipart body and `req.file` is
`undefined`.

That message points at the client's field NAME. The field name is correct. So
the evidence indicts the one thing that is not broken, and the actual cause is
a header set in a different file that the upload code never mentions.

### The fix, and the way that looks like the fix and is not

**Pass `headers: { 'Content-Type': undefined }` on the request.** Deleting the
header is what makes `hasJSONContentType` false, so axios detects the FormData
and lets the **browser** set `multipart/form-data; boundary=…`.

⚠️ **Setting `'multipart/form-data'` explicitly is also broken**, and it is the
obvious first attempt. It omits the `boundary` parameter — which only the
browser can generate, because only it knows the delimiter it used — and multer
then fails to parse a body that genuinely IS multipart. One wrong fix produces
"no file", the other produces a parse error; neither names the header.

### How it is guarded

`services/__tests__/aboutService.test.js`, driven through the **real axios
pipeline** with a scripted adapter, following `api.test.js`'s precedent. That is
not a stylistic choice here: the transform under test runs *between* the service
call and the transport, so a test that mocked `api` would pass against the
broken version while asserting nothing.

The load-bearing assertion is `expect(config.data).toBeInstanceOf(FormData)`.
Mutation-proven — removing the header override turns **5 of 10** cases red, and
the failure is `TypeError: body.get is not a function`, because the body is the
string.

⚠️ **This applies to every future upload, not just About's two.** PF-113's
project-background upload goes through the same instance. Anything that builds a
`FormData` and hands it to `api` must override the header, or it will look like
it works and send `{"file":{}}`.

---

## `overflow-x: hidden` on `<body>` kills every descendant `position: sticky`

**Found 2026-09-25, on an owner report about the admin sidebar. Live since
PF-107 — three sprints.**

### The mechanism

`overflow-x: hidden` on an element makes it a **scroll container**. A `sticky`
descendant does not stick to the viewport; it sticks to its nearest
**scrollport**. Once `<body>` becomes one, that is the scrollport for everything
inside it — and the body box is exactly as tall as its content, so it **never
scrolls**. The real scrolling happens on the viewport, one level up. The sticky
element therefore has nothing to stick inside and travels with the page exactly
like a static element.

Nothing errors. Nothing warns. `getComputedStyle(el).position` still reports
`"sticky"`.

### Measured

`/admin`, About tab, 1702×952, at `scrollY 1200`:

| element | `top` | should be |
| --- | --- | --- |
| `.header` (`position: sticky; top: 0`) | **−1200** | 0 |
| `.sidebar` (`position: sticky; top: 67px`) | **−1133** | 67 |

Both scrolled clean off the page.

Three rules were responsible, all on `body`:

- `styles/global.css:124` — inside the `body { … }` block
- `styles/global.css:365` — `html, body { max-width: 100vw; overflow-x: hidden }`
- `styles/tokens.css:153` — `overflow-x: hidden;  /* canvas and marquee overflow by design */`

### ⚠️ Why it hid for three sprints

`.header` and `.sidebar` in `AdminLayout.module.css` are the **only two
`position: sticky` declarations in the entire repo.** Everything else that stays
put — the public navbar, `SkipLink`, `Splash`, `StarfieldCanvas`, `CursorGlow`,
`GrainOverlay`, `ScrollToTop` — is `position: fixed`, which is unaffected by an
ancestor's overflow.

So the defect had exactly two victims, both on the same screen, and no third
element anywhere to contradict them. The public site looked perfect, which is
the thing that made it invisible: there was no working sticky to compare
against.

### The fix, and why `html` is left alone

**`overflow-x: clip`.** It clips identically and **does not establish a scroll
container** — that is what it was added to CSS for.

| probe | header top @ `scrollY 1200` | `scrollWidth === clientWidth` |
| --- | --- | --- |
| `hidden` (before) | −1200 | yes |
| `html` + `body` → `clip` | **0** | yes |
| **`body` → `clip`, `html` left `hidden`** | **0** | yes, on `/`, `/blog`, `/admin` |

The last row shipped. ⚠️ **`html` keeps `hidden` deliberately** — the root
element's overflow **propagates to the viewport**, which is already the scroll
container, so it costs nothing there and `hidden` has the wider support.

⚠️ **`overflow-x: clip` requires `overflow-y: visible` to stay visible.** Writing
`overflow-x: hidden; overflow-y: visible` computes the `y` to `auto`; with `clip`
the `y` stays `visible`. Verified in-browser: `computedBodyY === "visible"`.

### It is not only `body`

`components/ambient/PageShell.module.css`'s `.shell` had the same declaration,
and that component wraps **HomePage, BlogPage, BlogPostPage, NotFoundPage and
AdminLoginPage** — five of the site's six surfaces. Inert today because nothing
inside it uses sticky, which is precisely how the `body` rule sat
harmless-looking for three sprints. Changed to `clip` too.

⚠️ The `/admin` SHELL is **not** inside `PageShell` — `App.jsx` renders
`AdminLayout` directly — so it was never the cause of the reported defect. It was
the next place it would have appeared.

### Guard

`styles/__tests__/stickyOverflow.test.js`, **postcss-parsed, never text-matched**
— every one of these stylesheets documents the retired `hidden` value in prose
right where the rule lives, so a string search would match the comment and pass
while asserting nothing.

⚠️ It carries **three** assertions, not one, and the third is the one people
miss: *"does clip the horizontal overflow, in every sheet that sets it"*.
Deleting the declaration outright would also make sticky work, and would let the
starfield canvas and the 29 marquee elements produce a horizontal scrollbar on
every page. There is also an explicit **control** (`finds the body overflow
declarations at all`), because "none of them is hidden" is satisfied by a walker
that matches nothing.

**Mutation-tested:** `clip` → `hidden` in `tokens.css` turns 2 of 7 red; moving
the sticky back onto `.sidebar` turns 1 of 9 red.

---

## `align-items: start` sizes a grid column to its content, and a stretched sticky cannot travel

**Found 2026-09-25, same report as the entry above. A SECOND, independent defect
behind the same symptom.**

`.body` in `AdminLayout.module.css` declared `align-items: start`. In a grid that
sizes each item to its own content rather than to the row, so the `<aside>`
carrying the sidebar's background and `border-right` was **885px** tall inside a
row that was **1946px** tall on the About tab. The surface and the divider simply
stopped 1061px above the bottom of the page.

⚠️ **Every box measurement reads clean** — the aside's own rect is correct, it is
just short. Same family as CLIPPED-vs-OCCLUDED: compare the element's height to
its **grid row's**, not to itself.

### ⚠️ One element cannot be both the rail and the sticky box

- size it to its content → the rail is short
- stretch it → there is no room left for sticky to travel within

There is no third option, so the fix is structural: `.sidebar` stretches and
paints, a new `.sidebarInner` carries `position: sticky`.

### ⚠️ And a viewport-tall sticky column gets PUSHED at the page bottom

The obvious next move — keep the prototype's `min-height: calc(100vh - 63px)` on
the inner box so the SESSION card hangs at the bottom — is wrong here, and it was
measured rather than assumed. A sticky box travels only inside its containing
block, and **the grid row ends where the FOOTER starts, not where the viewport
does.** At the bottom of the About panel the column's top sat at **−170px**, with
MANAGE, Overview, About and Skills scrolled out of reach while the owner was
still on the page.

Content height instead: `top: 67` at the same scroll position, whole nav
reachable. The full-height surface comes from the rail.

---

## A native `required` pre-empts `onSubmit`, so custom validation never runs

**Found 2026-09-25. Live in `AdminBlogPanel` since `formErrors` was written.**

`blogForm.js`'s `formErrors()` has always contained:

```js
if (!payload.title)   errors.push('Title is required.');
if (!payload.excerpt) errors.push('Excerpt is required.');
```

Neither branch had ever executed from the UI. `#post-title` and `#post-excerpt`
carry the HTML `required` attribute, and the `<form>` had no `noValidate` — so
the browser runs constraint validation on submit, shows its own bubble, and
**`handleSubmit` is never called**. The panel's own message could not be
reached by any route.

⚠️ **`blogForm.test.js` passed throughout**, because a unit test calls
`formErrors(form)` directly and never goes near the form element. This is the
documented "a green test suite actively HIDES dead code" trap wearing a
different coat: the module's test proves the FUNCTION works while nothing
proves the function is *reached*.

⚠️ **And jsdom reproduces it**, which is the useful part — measured by
mutation: removing `noValidate` again turns **four** of the panel's tests red,
not just the one asserting the attribute. So the behaviour is testable and this
does not need a real browser to catch. (The initial assumption was the
opposite — that jsdom ignored constraint validation and only the attribute
could be asserted. It does not.)

**Fix: `noValidate` on the form.** Keep `required` on the inputs for its
semantics; suppress only the browser's UI. Any panel that validates in JS needs
it, and `CLAUDE.md`'s standing admin-validation requirement now says so.

---

## `animationend` cannot be fired at all in this jsdom

**Found 2026-09-25, while testing the admin SAVE shake.**

jsdom defines **no `AnimationEvent` constructor**. Measured directly:

```js
typeof globalThis.AnimationEvent   // 'undefined'
```

Consequences, all silent:

- `fireEvent.animationEnd(el)` dispatches without error and React's
  `onAnimationEnd` **never runs**
- `fireEvent.animationEnd(el, { bubbles: true })` — same
- `el.dispatchEvent(new Event('animationend', { bubbles: true }))` — same

A test written the obvious way ("the class comes off when the animation ends")
therefore fails **as though the component were broken**, and the failure message
points at the component.

⚠️ There is a second, independent trap underneath it, worth knowing for other
events: testing-library's eventMap gives `animationEnd` `bubbles: false`, and
React 19 delegates handlers to the root container — so even with a working
constructor the default would not reach the listener.

**What to do instead:** test the handler where it can simply be called
(`renderHook` + `result.current.onShakeEnd()` in
`hooks/__tests__/useFormGuard.test.jsx`), and test the COMPONENT for the
mechanism that does not need the event — a changed `key` producing a new DOM
node, which is what restarts the animation.

---

## `scrollIntoView` does not exist in jsdom, and a throw inside rAF is invisible

**Found 2026-09-25, in `useFormGuard`.**

`element.scrollIntoView` is unimplemented in jsdom, so a bare call throws. The
call sat inside a `requestAnimationFrame` callback, where **nothing catches it**
— so it surfaced as an unhandled error rather than a failed assertion, and
because `focus()` ran on the line above, every test asserting focus **still
passed** while an exception was thrown on every single run.

⚠️ The real cost is not the noise: anything added after that line would simply
not have run, and nothing would have said so.

**Fix: `target.scrollIntoView?.({ … })`**, plus a test that supplies a
`vi.fn()` and asserts the arguments — otherwise the optional call could be
skipping silently in a real browser too and nothing would notice.

---

## `formToPayload` filters rows, so payload indexes cannot address a form input

**Found 2026-09-25, reshaping `blogForm.formErrors` to name fields.**

`formToPayload` drops empty sections (`blogForm.js`, the `.filter()` on the
sections map). A validator that walks `payload.sections` numbers them 0, 1, 2…
**with the gaps closed up**, so an empty section anywhere shifts every later
index — and an error carrying that index marks the inputs of the **wrong
card**, one row up for each empty section above it.

Harmless while an error was only a sentence ("Section 02 needs a heading");
wrong the moment it has to address an element.

**Rule: validate against the PAYLOAD for "would anything be sent", and against
the FORM for anything that names a field.** `formErrors` now does both — the
emptiness check reads `payload.sections.length`, the per-section loop walks
`form.sections` and applies the payload's trimming by hand.

⚠️ Pinned by a test with an empty section deliberately sitting **between** a
good one and the broken one. A fixture without that gap passes under either
implementation — the same "a guard needs a fixture that can tell the two
outcomes apart" trap this file already records twice.

---

## ⚠️ The browser tool drives a HIDDEN tab, so `requestAnimationFrame` never fires

**Found 2026-09-26, verifying the admin SAVE guard's focus behaviour. Cost two
wrong conclusions in a row.**

A tab driven by the browser tool sits at `document.visibilityState === 'hidden'`
with `document.hasFocus() === false` between calls. Chrome **does not run
`requestAnimationFrame` callbacks in a hidden tab**. So any behaviour scheduled
in a rAF simply does not happen while a probe is measuring it, and reads as
broken.

Measured on `/admin`:

```
document.visibilityState  'hidden'
document.hasFocus()        false
requestAnimationFrame(cb)  cb never runs
```

⚠️ **Two distinct failures came out of this, and the first one is the dangerous
shape:**

1. **A false NEGATIVE reported as a product bug.** `useFormGuard` focuses the
   first invalid field from inside a rAF. Five samples across 900ms all read
   `activeElement === BODY`, and the honest-looking conclusion was "focus never
   moves in a real browser". It moves fine — the callback was queued, not
   dropped. Taking a **screenshot** makes the tab visible, the queued callback
   runs, and the very next probe read `activeElement === 'post-title'`.

2. **A false POSITIVE from a missing control.** An earlier diagnostic in the
   same session called `t.focus()` itself inside the expression it was
   measuring, then reported `activeElement` as proof the feature worked. It was
   proof that `.focus()` works. **Always run the control** — and never let the
   probe perform the action it is checking for.

⚠️ It also explains a second symptom that looks unrelated: `await new
Promise(r => requestAnimationFrame(r))` inside a probe **hangs**, and the tool
returns `CDP "Runtime.evaluate" timed out after 45000ms — the renderer may be
frozen`. The renderer is fine; the promise is simply never settling.

**What to do:** for anything rAF-driven, take a screenshot (or otherwise make
the tab visible) and measure on the NEXT call, and print
`document.visibilityState` beside any result that depends on a frame. Same
family as the `?nosplash` entry — the instrument took a path the product does
not.


---

## ⚠️ `grep … | head -N` reads exactly like a complete answer when it truncated (PF-126, 2026-09-28)

**Cost: a whole ticket was written against a bug that did not exist.**

A read-only audit asked "is `assertExplicitDatabase` exported from
`config/db.js`?" and answered it with:

```bash
grep -n "databaseNameFrom\|assertExplicitDatabase\|module.exports" -A 18 src/config/db.js | head -60
```

The output ended at:

```
104:module.exports.databaseNameFrom = databaseNameFrom;
```

… and the audit reported the function as **not exported**. It was exported, on
**line 105**, which `head -60` had cut off.

### Why it was believed

Three things lined up, and every one of them is ordinary:

- **`head` truncating looks identical to a file ending.** There is no marker, no
  ellipsis, no non-zero exit. The last line printed is a real line.
- **`wc -l` AGREED.** It reports **104**, because line 105 has no trailing
  newline — `wc -l` counts newline characters, not lines. So the "last line is
  104" reading was independently confirmed by a second instrument that was
  wrong in the same direction for an unrelated reason.
- **`module.exports.databaseNameFrom = …` is a plausible last line of a file.**
  A truncation in the middle of a function body would have looked wrong.

### The rule

**Never answer a "does X exist / is X exported / how many are there" question
through a pipe that can truncate.** `head`, `tail`, `-m`, and a `| head` added
only to keep output short all destroy the one property the question depends on:
that you saw everything.

- For an existence question, `grep -c` or a bare `grep` with no limiter.
- For "show me the end of a file", `awk 'NR>=N'` with real line numbers, or
  `sed -n 'N,$p'` — both of which run out at the real end.
- If a limiter is genuinely needed, **print the total too** so the two can
  disagree out loud.

⚠️ **`wc -l` is not a line count.** It is a newline count. Any file whose
last line lacks a trailing newline reports one fewer than it has. Use
`awk 'END{print NR}'` when the number matters.

Same family as the `?nosplash` entry and the hidden-tab rAF entry: **the
optimisation that makes a probe cheap is what puts the answer outside it.**
Name what a probe EXCLUDES in the same breath as its result.

---

## ⚠️ A test asserting on an error MESSAGE matched the banner that DESCRIBES the condition, not the guard that responds to it (PF-126, 2026-09-28)

**Measured: the guard call was deleted and all 39 tests still passed.**

PF-126 wired `assertExplicitDatabase()` into `migrations/run.js` so the runner
refuses a `MONGO_URI` with no database name instead of silently connecting to a
database called `test`. The obvious assertion was written:

```js
expect(code).toBe(1);
expect(out).toMatch(/has no database name/);
expect(out).not.toMatch(/Applied \(/);
```

All three pass **whether or not the guard exists**:

- `run.js:92`'s own banner prints
  `Target database: (none — MONGO_URI has no database name)` from its `??`
  fallback. **The searched-for phrase is in the output either way.**
- The exit code is `1` either way — without the guard, `mongoose.connect()`
  simply dies a few seconds later on `querySrv ENOTFOUND`.
- `Applied (` is absent either way, because a failed connect never reaches
  `printList`.

### The discriminator

Only a string that exists **solely in the thrown error** can tell the two
states apart — here, the error's second line:

```js
expect(out).toMatch(/The driver would silently connect to a database called "test"/);
expect(out).not.toMatch(/querySrv|ENOTFOUND|ServerSelection|ECONNREFUSED/);
```

With those, the mutant fails **6 of 39**, and the 5 unit cases plus the CONTROL
correctly stay green.

⚠️ **`/Mongo/i` cannot be the "no connection error" assertion**, which is
the obvious choice and is why the first draft of this test shipped broken: the
guard's own message begins `MONGO_URI`, so `/Mongo/i` matches the very output
it is supposed to exclude.

### The generalisation

This is the **raw-text CSS assertion matching a COMMENT** trap, in a different
medium. This codebase writes unusually explanatory banners, errors and
comments, so **the words a test searches for are very often printed nearby for
a different reason.** A message-based assertion is only as good as the message
being unique to the state under test.

**Grep the source for your assertion's string before trusting it.** One hit
means the assertion discriminates; two means it might not. And mutation-test
every guard when you write it — this one passed three clean runs, a full
519-test suite, and reads correctly.

## ⚠️ A conditional `required` is silently skipped by `findByIdAndUpdate` (PF-113, 2026-10-03)

**Rule:** a validator that reads `this` (e.g. `required: function () { return
this.published !== false; }`) only means something on a DOCUMENT save. Use
`findById` + `set` + `save()` for any model with one.

**Mechanism.** With `runValidators: true`, Mongoose runs UPDATE validators, where
`this` is the **Query**, not the document. Worse, update validators only run on
the paths being `$set`. So `PUT { published: true }` against a title-only draft
validates exactly one path — `published` — and returns **200 with an empty
project now public**. Nothing errors; the document reads back perfectly
plausible. Same family as `validateSync()` running no middleware and
`insertMany` skipping `pre('validate')`: the write helper took a path the rule
was not on.

**Measured.** Mutating `updateProject` back to `findByIdAndUpdate` turns
`projects.test.js`'s "PUT publishing an incomplete draft is 400" red (see the
PF-113 sprint-log entry for the full mutation table). ⚠️ `sanitiseProjectBody`'s
dot path `backgroundImage.opacity` keeps working under `doc.set()` — the PF-111
clobber fix does not depend on `findByIdAndUpdate`.

**Corollary for the arrays:** Mongoose ≥5 treats `required` on an array as
always satisfied (`[]` passes — verified on 9.9.1), so a "non-empty" rule on an
array lives in a `validate` function, never in `required`.

## ⚠️ Cloudinary `quality`/`fetch_format` at UPLOAD made files BIGGER and optimised nothing (PF-113 batch 2, 2026-10-03)

**Rule:** what a visitor downloads is decided by the **delivery URL**
(`/upload/f_auto,q_auto/…`), never by upload options. `storage.upload` now passes
only `resource_type` + `folder`, and returns `deliveryUrl(secure_url)` for images.

**Measured against the real account** (a 1200×800 noisy PNG, uploaded and
destroyed): sent **2.88 MB** → with PF-63's `quality: 'auto', fetch_format:
'auto'` upload options STORED **3.97 MB PNG**, and the returned `secure_url`
served that 3.97 MB PNG to every browser. Without the options: stored 2.88 MB.
With `f_auto,q_auto` in the URL: **1.19 MB WebP** to a modern Accept header, PNG
to `*/*`. PF-63's comment ("hand back AVIF/WebP at automatic quality") had been
false since Sprint 9, invisibly — nothing compared bytes.

**Tell:** no error, correct-looking URL, image renders fine. Only comparing
stored/delivered BYTES and `content-type` shows it. ⚠️ Verify a delivery claim by
fetching the URL with a real `Accept` header and reading `content-type`.

## Run backend MUTATIONS in a copy when a dev server is watching (2026-10-03)

nodemon on `backend/src` reloads each mutant into the owner's running dev
server. Batch 1 did that and had to prove the restart came after the last
restore. Batch 2 ran them in `rsync`'d scratch copy with `node_modules`
symlinked — the real tree untouched — and deleted the copy afterwards (it holds
`.env`).

## ⚠️ A `raw` Cloudinary asset downloads with NO EXTENSION, and a `.pdf` id is refused outright (2026-10-04)

**Rule:** the résumé is served by `GET /api/resume` **proxying the bytes** with
its own `Content-Type: application/pdf` and `Content-Disposition` naming
`<fileName>.pdf`. Never a redirect to a Cloudinary `fl_attachment` URL, and never
a `.pdf` public id.

**What the owner saw:** DOWNLOAD CV saved `~/Downloads/PC_Gallage`, which macOS
treated as an unknown document. `file` said **PDF document, version 1.4, 2 pages**,
244,955 bytes, identical to the stored file. The bytes were right and only the name
was wrong.

**Mechanism, measured against the real account:**
- An upload with no `public_id` gets a random id with **no extension**
  (`portfolio/documents/sx2odshgfpusfuqndsae`, "Format N/A" in the console).
- `storage.attachmentUrl()` stripped the extension off `fileName` because
  "Cloudinary appends it automatically". That holds for **images**. A **raw** asset
  has no format, so Cloudinary answered `content-disposition: attachment;
  filename="PC_Gallage"` with `content-type: application/octet-stream`.
- Putting the extension in the flag (`fl_attachment:PC_Gallage.pdf`) returns **400
  `Invalid flag in transformation: pdf`**: the dot is parsed as a flag separator.
- Uploading with `public_id: '….pdf'` (probe uploaded and destroyed) made **every**
  URL return **401 `deny or ACL failure`**. The free plan's "PDF and ZIP delivery"
  restriction applies to raw assets too. **The extension-less id is the only reason
  the résumé is deliverable at all.** Do not "fix" it by adding `.pdf`.

**Tell:** no error anywhere. Preview works, because the browser sniffs the bytes.
Only the saved file's NAME is wrong, and only the OS notices.

`attachmentUrl` and the upload response's `downloadUrl` were deleted: no consumer,
and both carried the bad name. ⚠️ Turning on Cloudinary's PDF delivery setting
would also work. It was offered and declined: one switched-off checkbox would break
every CV link at once.

## ⚠️ jsdom has NO `DragEvent` — `clientX` is silently dropped and a "drop BEFORE" test passes vacuously (PF-114, 2026-10-05)

testing-library's `fireEvent.dragOver(el, { clientX })` builds a plain `Event`
when `window.DragEvent` is undefined (it is, in jsdom), and the `clientX` init
key is discarded. Code reading `e.clientX > mid` then sees `undefined > 0` →
false → "before" on EVERY drop. So every "drops before" assertion passed against
code that ignores the pointer entirely; only the "drops AFTER" test failed,
which is how it was found. **Fix:** in the test file,
`window.DragEvent = class DragEvent extends MouseEvent {}` — a MouseEvent
carries clientX. Mutation-verified: inverting the halves then fails 4 tests.
⚠️ And Chrome automation's synthetic mouse drag does NOT fire native HTML5 DnD
either — verify a real browser by dispatching `new DragEvent(type, {
dataTransfer: new DataTransfer(), clientX })` in-page, against real rects.

## ⚠️ A mutation harness whose SNAPSHOT step failed stacks every mutant into the real tree (PF-114, 2026-10-05)

zsh does NOT word-split an unquoted `$FILES`, so `for f in $FILES; do cp …`
copied nothing, every "restore" then failed, and nine mutants accumulated in
five source files — each reported a valid failure, so the RESULTS looked fine.
Caught only because the restore check printed "NOT RESTORED". Reversed by
hand-asserting each mutated string, then the control run (1802/1802) proved it.
**Rules:** check the snapshot exists and `cmp`s equal BEFORE the first mutant;
`cmp` after every restore, not once at the end; in zsh use an array
(`files=(a b)`, `"${files[@]}"`). And still: backend mutants belong in a scratch
copy when nodemon is watching (the 2026-10-03 entry) — PF-114 broke that too,
and had to prove the final reload was clean.

## ⚠️ A specificity TIE against a shared admin class is decided by emission order (PF-114, 2026-10-05)

`.sectionDelete { padding-top: 12px }` vs the shared `.btnIcon { padding: 0 0 0
3px }` — both (0,1,0); the shared one emitted later and won, so the × sat 13px
high with no error. Use a property the shared class does not set (`margin-top`)
and/or (0,2,0). Same family as the Reveal transition rule.

## ⚠️ A required check that never STARTED looks exactly like a green PR (2026-10-05)

PR #23: GitHub never delivered the PR-opened event, so `ci.yml` never ran. The
check list held only Vercel's three entries — `gh pr checks --watch` exited 0 and
counting `pass` rows said "all passed". `gh pr merge` was refused (`BLOCKED`) by
branch protection, which is the only reason nothing merged untested. **Rule:**
before merging, look for the required check BY NAME (`All Checks Pass`) and its
`pass`. Fix for a lost event: `gh pr close N && gh pr reopen N`.

## ⚠️ `gh pr checks` after a re-trigger shows the CANCELLED run's failures (2026-10-05)

Re-opening PR #23 started a second CI run; `ci.yml`'s `cancel-in-progress`
cancelled the first, whose E2E and All Checks Pass then read `fail` beside the
new run's `pending` jobs. It looked like a real failure. Read the latest run
(`gh run list --branch <b> --limit 1`, `gh run watch <id> --exit-status`).

## ⚠️ "Dev tools never reach the live site" is false for BUILD tools (2026-10-05)

vite and @vitejs/plugin-react are devDependencies yet produce the shipped bundle.
Auto-merge #10 (vite 8.0 → 8.3) went live via Vercel before this was noticed — the
site was healthy (HTTP 200, health green), and the policy now treats build tools
as live-site.

## PF-115 (2026-10-07)

### A rule enforced only in the ROUTE's validators does not cover a route that skips them
"A post needs a body" lived only in `blogRules`. `PATCH /api/blog/:id/publish`
(`togglePublish`) runs no `blogRules` — it loads, flips and saves. While no post
could exist without a body it did not matter; the moment drafts could, a
list-row PUBLISH would have put an EMPTY post on the public site with a 200.
**Put a rule that every write must respect in the MODEL, not in one route's
rule array.** And the model's refusal then surfaced as a **500**: errorHandler
has no global ValidationError mapping, so each controller maps its own.

### TanStack dedupes an invalidation into a query's FIRST, still-in-flight fetch
A save landing ~1s after `/admin` loaded (against Atlas) invalidated
`DASHBOARD_KEY` while the shell's first stats fetch was pending. No new request
went out; the first fetch's pre-save answer landed and stayed for staleTime.
Measured: `0 DRAFT` with a draft stored; letting the first fetch land first →
`1 DRAFT`. The tell is in a request log: a stats RESPONSE after the click with no
stats REQUEST after it. Probes that act faster than a human hit this; humans
rarely do. Pre-existing, every panel — on Outstanding work.

### A computed style read inside a CSS transition reports the OLD value
Reading `backgroundColor` right after clicking a filter pill (0.2s transition)
showed the OLD pill filled and the new one plain — reading exactly like a class
bug, while `aria-pressed` and the classes were right. Settled 1.2s later, correct.
Same family as "a stale DOM handle answers with old computed style": **settle,
or read the class/state, before believing a colour.**

### `[class*="…hint"]` matched ANOTHER component's `hint` first
Dev-mode CSS-module names are `<File>-module__<local>`, so `[class*="module__hint"]`
matched `VocabularyPicker-module__hint` before `AdminBlogPanel-module__hint` and
measured the wrong element (4.30 — which turned out to be a real failure of the
other one). The documented substring-selector trap; name the FILE in the selector.


## PF-117 (2026-10-11)

### A query default of `[]` turns a FAILED load into the EMPTY state
`const { data: projects = [], isLoading } = useX()` — on failure `isLoading` is
false and `data` falls back to `[]`, so the panel says "No projects yet. Add
one above." with a count of 0. Every unit test passed: none mocked `isError`.
Worse when a FORM derives from the data (About: `form = draft ??
aboutToForm(about)`): a failed load renders an EMPTY EDITABLE form whose saved
baseline is empty, so SAVE after the server returns overwrites real data with
blanks. Branch on `isError && data === undefined` BEFORE the empty branch
(`data === undefined`, because a failed BACKGROUND refetch keeps good data and
still sets isError). Measured by stopping the backend.

### `flex: 1` has a basis of 0 — a `flex-wrap` row with it NEVER wraps
`.rowBody { flex: 1 }` beside `.rowActions { flex: none }`: the body's
hypothetical size is 0, so everything "fits" on one line and the body is
crushed (5px at 375) while the actions paint over its text. Give the shrinking
item a real basis (`flex: 1 1 200px`). And `flex: none` sizes an item to
max-content, so ITS OWN `flex-wrap` never fires — add `max-width: 100%`.
The occlusion probe missed the overlap: it hit-tests controls, and what was
covered was a badge. Look at a screenshot.

### Vite DEV injects a `composes`-shared sheet once per composing module — HMR can leave a STALE copy winning
`admin.module.css` arrived as several `<style>` copies; after an edit some
updated and some did not, and a later stale copy won the cascade (`flex: 1 1 0%`
read back after the source said `1 1 200px`). Restart the dev server before
believing a CSS fix failed. The production bundle also carries several
identical copies (harmless, bloat — Outstanding).

### `npm run preview` serves the PRODUCTION env — it talks to the production API
`.env.production` sets `VITE_API_URL` to the Vercel backend. Serving `dist`
locally sent the local dev refresh token to PRODUCTION's `/auth/refresh`
(rejected, 401 — no data touched) and the app correctly cleared the local
session, signing the owner out of dev. For built-output checks: grep the built
CSS/JS, or `vite build --mode development` into a `dist-*` dir. Check `.env.*`
before serving any build.

### Chrome will not shrink below ~1141px — use a same-origin iframe, and know its traps
Media queries evaluate against an iframe's own viewport (control: `innerWidth`
+ `matchMedia` at 899/900). Traps met: (1) the refresh token is single-use with
reuse detection — load ONE iframe at a time; (2) `pg-theme` syncs across
same-origin frames via the `storage` event — two frames at once both take the
last theme; (3) reloading per width costs ~10 requests and hit the 100/15-min
limiter (429) — load once per theme and RESIZE the frame; (4) an iframe capture
can drop `backdrop-filter` (header looked see-through; fine top-level).

### `scrollIntoView` under the site's CSS smooth scroll — the rect is read BEFORE the scroll lands
Bit TWICE in one ticket: first as "controls off-viewport", then as "the 24px
hit area does not work" (it did). Set `documentElement.style.scrollBehavior =
'auto'` in every probe that scrolls then measures.

### `getAnimations()` says "running" in a tab whose timeline is frozen
A background tab's document timeline did not advance (`localTime` 0 after
600ms), so 0.01ms reduced-motion animations stayed "running". Read
`getComputedTiming()` / computed `animation-duration` instead of play state.

### Contrast probes: outline/gradient text reads 1.00, and a mid-transition read is transient
`-webkit-text-fill-color: transparent` (outline "sign in", gradient
"Parindra") measures 1.00 — exclude, it is not a colour problem. A 1.00 on every
shell text was a reading taken mid-transition; re-measured clean.


---

## PF-118 (2026-10-12)

### ⚠️ TanStack swallows an invalidation during a query's FIRST fetch
`Query.fetch` (v5) cancels an in-flight request on refetch **only when the query already
has data**. During the first fetch it has none, so `invalidateQueries` is DEDUPED into the
request already on its way — whose answer predates the mutation — and the cache holds the
stale value for `staleTime`. No error, no second request. Reproduced against a real
`QueryClient`: one fetch, stale value. Fix: `cancelQueries` THEN (after it settles)
`invalidateQueries` → two fetches, fresh value, status `success`. Issuing both in the same
tick still dedupes (the cancelled promise is still "in flight"). Lives in
`refreshDashboard()`; guarded by `useDashboardStats.test.jsx` (mutant killed).

### ⚠️ An E2E "scroll to the bottom" before the API data lands scrolls to a bottom that moves
`footer.spec.js:131` ran `scrollTo(0, body.scrollHeight)` at ~500ms with **zero** of five
API responses back (page 5801px); data then grew it to 5983px and the scroll stopped
exactly 182px short — the growth. Its guard `scrollY > 0` passed on the short scroll. The
test looked like a load-sensitive flake for weeks and became 5/5 deterministic once the page
started loading faster than its data. **"At the bottom" must be asserted as the bottom
element being on screen**, re-scrolling until it is; never `scrollY > 0`.

### express-validator `isLength` on an ARRAY checks each element
`body('x').isLength({ max })` passes `["short"]`; Mongoose then casts it to `"short"` — an
accepted write of a value nobody sent. `isString().bail()` first. Mutation-proven (5 red).

### A hidden Chrome tab never fires `requestAnimationFrame`
A probe awaiting rAF in the browser tool's background tab hung the renderer for 45s
("Runtime.evaluate timed out"); clicks there also intermittently do nothing until a
screenshot foregrounds it. Use `setTimeout`/direct reads, and re-click after a screenshot.

## PF-118 batch 2 (2026-10-12)

### ⚠️ Chrome accepts an OFFSET string as a time zone; Node 20 does not
`new Intl.DateTimeFormat('en-US', { timeZone: '+05:30' })` — measured: Chrome
(2026-10) ACCEPTS (ECMA-402 2024 offset zones), Node v20.20.2 THROWS. So "ICU accepts
it" is not "it is a place", and a test on Node 20 passes with or without a shape
check. Guard: `isTimeZone` = shape regex AND ICU; the shape check is proven by a test
that stubs `Intl.DateTimeFormat` to accept everything. ⚠️ Stub with a `function`, not
an arrow — the code calls it with `new`, and an arrow throws "not a constructor",
which the try/catch turns into a silent `false` (the control caught it).

### `useBlocker` throws under `<BrowserRouter>` — it needs a data router
App.jsx moved to `createBrowserRouter([{ path: '*', element: <AppLayout/> }])`; the
three descendant `<Routes>` keep working unchanged (full E2E 75/75 before the guard
was added). Tests of guarded UI render through `src/test/renderWithGuard.jsx`
(`createMemoryRouter`), never `MemoryRouter`.

### Back across DOCUMENTS cannot be intercepted by the app
`page.goto()` loads a new document; Back from there is a real browser navigation —
`useBlocker` never sees it, only `beforeunload` does. An E2E for the in-app dialog
must build its history IN-APP (click links), or it tests the wrong mechanism.

### jsdom cancels a `beforeunload` event from `returnValue = ''` alone
Setting the legacy `returnValue` to a falsy value sets the canceled flag, so a
mutant removing only `preventDefault()` survives in jsdom (equivalent there).
Removing both is caught; the real prompt is proven in Chrome by E2E
(`page.close({ runBeforeUnload: true })` → a `beforeunload` dialog).

### E2E sign-ins are a BUDGET: authLimiter is 10 / 15 min, per run
Five new signed-in tests pushed `--repeat-each=3` into "Too many login attempts"
(repeat 2 failed 5/5 at sign-in, guard untouched). Merged to three sign-ins. A shared
`storageState` is NOT the fix: the refresh token ROTATES, and replaying a used one
trips reuse detection and revokes the session family. The E2E backend restarts per
run, so the budget resets per `npm run test:e2e`.

### React Compiler lint: no ref reads in render, no writes through context
`react-hooks/refs` flagged reading `entryRef.current` in render — including a
render-time object holding closures that WRITE a ref; `react-hooks/immutability`
flagged `ctx.entryRef.current = …`. Fix shape: panels call a provider `register()`
callback; the dialog's words are snapshotted into STATE in events (a click, or the
router invoking the blocker function), handlers touch refs only in events.

### A test helper that renders for you can double-render a guarded test
`AdminBlogPanel.test.jsx`'s `openEditor()` calls `render()` itself; calling it after
`renderWithGuard()` mounted two panels ("Found multiple elements"). Click the row
directly in guarded tests.

## PF-119 (2026-10-12)

### ⚠️ Playwright `page.route` never sees a REDIRECT hop
A handler on `https://accounts.google.com/**` was skipped when the browser
reached Google through our API's 302 — the test landed on Google's real
"invalid_client" page (placeholder client id; harmless, but it LEFT the
machine). Intercept the route that ISSUES the redirect and read it with
`route.fetch({ maxRedirects: 0 })` → `headers().location`.

### ⚠️ `verifyIdToken` skips the audience check when `audience` is undefined
`google-auth-library` `oauth2client.js`: `if (typeof requiredAudience !==
'undefined' …)`. An unset client id would accept an ID token minted for ANY
Google app. `services/googleAuth.js` refuses to run without config instead of
passing `undefined` (mutant `audience: undefined` killed by the wrong-`aud` test).

### ⚠️ The library's verification errors contain the WHOLE token
`'Invalid token signature: ' + jwt`, `'Wrong number of segments in token: ' + jwt`.
Never log `err.message` from it — `verifyCode` swallows and rethrows a reason code.

### ⚠️ Mongoose runs `lowercase`/`trim` setters on QUERY values
`User.findOne({ email: '  X@Y.COM ' })` matches `x@y.com` — for array elements
(`loginEmails`) too. A hand-written `.trim().toLowerCase()` in front of it was
dead code; only mutation testing showed it (the mutant survived). Control:
removing `lowercase` from the schema fails 2 tests.

### Verify a JWT for real in a unit test: inject the key, stub only the network
Set `client.certificateCache = { [kid]: spkiPem }` and a future
`certificateExpiry` on the `OAuth2Client`; stub `getToken` to return a token
SIGNED with the matching private key. `verifyIdToken` then checks signature,
`iss`, `aud`, `exp` exactly as in production. ⚠️ The library allows 300 s of
clock skew — an "expired" fixture must be > 5 minutes past.

### `role="link"` + `aria-disabled` is still a link
A busy placeholder for a link is a STATUS (`role="status"`), not a disabled link.

### `body.textContent` runs neighbouring elements together
`"PANELCMS" + "owner@example.com"` → one token. Walk text nodes
(`document.createTreeWalker(…, NodeFilter.SHOW_TEXT)`) when matching per node.

### PF-119 follow-up (2026-10-13)

- **A query nobody mutates never refreshes in the admin shell.** The app sets
  `refetchOnWindowFocus: false` and the shell never remounts, so data changed
  OUTSIDE the tab (a visitor's contact message) stayed stale until a reload —
  while every in-panel mutation looked fine. `staleTime` alone refetches
  nothing; something must trigger it (interval, focus, remount).
- **"Did the value change?" inside an effect whose deps ARE that value is dead
  code** — the effect only re-runs on a change. Mutation-tested: it survived.
- **"Skip the first answer" must also skip one that was CACHED at mount.**
  `useRef(total !== undefined)` treated a cached value as already-seen and
  refetched on every mount; caught by a test that seeds the cache first.
- **`#google_error=not_allowed` for an address that SHOULD sign in → check the migration
  first.** The dev DB had `email` = pcgallege but no `loginEmails`: 009 had
  not run there. The server log line (`has migration 009 run?`) names it.

## PF-120 (2026-10-13)

### The browser tool's console never shows CSP violations
`read_console_messages` returned nothing on a page whose inline script was
CERTAINLY blocked (control: hash removed). A "0 CSP violations" read from it is
vacuous. Use `report-uri` on a probe server and read its log — the control then
reported `script-src-elem inline`.

### A CSP hash breaks silently, and only in production
`vercel.json` applies to the deployed site alone — not `npm run dev`, `vite
preview` or jsdom. Edit the inline FOUC script in `index.html` by one byte and the
browser refuses it on prod only (theme flash returns); move the API and
`connect-src` blocks every fetch on prod only. Guarded by
`styles/__tests__/securityHeaders.test.js` (mutation 9/9).

### A refused CORS origin was a 500
`corsOptions` called back a plain `Error` → errorHandler treats it as a bug: 500
and `UNEXPECTED ERROR 💥` per refused request (measured on prod). Now `AppError` 403.

### Stripping a top-level key does not strip its DOTTED paths
`const { resume, ...safe } = body` then `$set: safe` / `doc.set(safe)` still
writes `"resume.publicId"` — Mongoose reads a dotted key as the nested path.
Measured for `backgroundImage.*`, `avatar.*`, `resume.*`. Filter the prefixes.

### A seed refusal AFTER the wipe leaves an empty database
`resolveAdminCredentials()` ran after `deleteMany` on every collection — a refusal
would have wiped and then stopped. Check before connecting.

### `save()` on a document from an older schema writes the new schema's defaults
Loading a pre-009 User and calling `save()` also wrote `loginEmails: []` and bumped
`__v` (an array path was written). Harmless here; pinned in
`setAdminPassword.test.js` so anything else leaking into prod fails.

### An object passes express-validator's `trim`/`isLength` and is STORED
`name: { a: 1 }` on the public contact form was saved as `"[object Object]"`;
arrays reached Mongoose and 500'd. `isString().bail()` first.

## PF-120 production steps (2026-10-14)

### An editor selection is SENT with the message
With `backend/.env` open in VS Code and one line selected, Claude Code attaches
the selected text to the next chat message. `GOOGLE_CLIENT_SECRET` reached the
chat with nothing pasted, and the only remedy was rotation. Deselect (click
elsewhere) before sending while a secrets file is open.

### A migration's "UPDATE" line can describe a write the model undoes
On prod, 005 printed `readingTimeMinutes 1 → 6` and counted `Updated: 4`, but its
`save()` ran Blog's `pre('validate')`, which re-derives the value, so the stored
figure stayed 1. Only 006's read-back (`OK (1 min)`) shows what actually
landed. Read the NEXT migration's output, or re-query, rather than trusting a
migration's own "UPDATE".

### A hidden password prompt looks like a frozen terminal
`admin:password` echoes nothing, not even `*`. The owner read that as "can't
type". Say so up front whenever handing over a hidden prompt.

## Sprint 14 leftovers batch (2026-10-14)

### nginx drops EVERY inherited `add_header` in a location that declares its own
`frontend/nginx.conf`'s asset block had `add_header Cache-Control …`, so every
JS/CSS/image response lost the server-level X-Frame-Options / nosniff /
Referrer-Policy — no error, the HTML still had them. Now: Cache-Control from a
`map $uri`, no `add_header` inside any location (guarded; mutant killed).

### A "default to true" body field makes a DROPPED body succeed in reverse
`PATCH /contact/:id/read` treats a missing `read` as `true` (old clients). If the
service ever stops sending `{ read }`, MARK UNREAD answers 200 and marks the
message READ. Pinned at the wire (`contactService.test.js`, real axios pipeline,
scripted adapter) — a mocked `api` cannot see it.

### ErrorBoundary reset re-renders from the SAME cache that threw
Clearing `hasError` re-mounts children onto TanStack's still-fresh bad payload,
so TRY AGAIN threw again until staleTime. Fix: refetch, then re-render. The
discriminating test seeds the bad payload with `staleTime: Infinity` — without
that, a normal refetch-on-mount hides the bug.

### A test that only compares key LITERALS never sees the keys the hooks build
`useBlog.test.jsx`'s collision test asserted `[...BLOG_KEY, 'admin']` equals
`BLOG_ADMIN_KEY` — true whatever `useBlogPost` did. Now it mounts the real hooks
and counts the cache entries.

### `git rm` STAGES the deletion
Used to delete `hero-ai.png`; the owner's "stage nothing" rule then needed
`git reset -q HEAD -- <path>` (file stays deleted in the tree). Delete with `rm`.

### The dev API's global limiter fills from an open admin tab
100 req / 15 min per IP, in memory: a browser left on `/admin` (60 s polls,
focus refetches) plus probes hit 429 on EVERY route, including `GET /`. `touch
src/app.js` makes `node --watch` restart the dev server and resets it without
killing the owner's process.

## PF-126 follow-up fix (2026-10-15) — the pipeline's frontend build

### A Vercel SENSITIVE variable pulls as the literal `[SENSITIVE]`, and it WINS
`vercel pull` cannot decrypt a Sensitive variable; it writes `VITE_API_URL="[SENSITIVE]"`
into `.vercel/.env.production.local` (log: `! 1 Secret value cannot be pulled`).
`vercel build` puts that in `process.env`, and in Vite `process.env` beats the
committed `frontend/.env.production` — so the bundle's API base was `[SENSITIVE]`,
a RELATIVE path: every request went to the SPA host (login 405, sections empty).
Git-integration builds run on Vercel and decrypt it, so they were fine — the
same commit worked one way and not the other. Reproduced locally:
`VITE_API_URL='[SENSITIVE]' npx vite build` → 2 `[SENSITIVE]`, 0 backend URLs.
Fix: the variable is deleted from the Vercel project (public value; the committed
file is the one source). Guarded twice: a pre-deploy grep of `.vercel/output`
in `deploy.yml`, and `smoke-test.js`'s site checks (deploy + hourly).

### Every job green while the site was dead — the smoke test never looked at the site
All four `deploy.yml` jobs passed on run `38616456600`: the smoke test only
called the backend, which was healthy. A check of the thing users load (the
page, then its entry script naming the API) is the only one that sees a build-time
mistake in the frontend.

### Two Vercel projects from ONE checkout share `.vercel/` — and `pull` MERGES
The frontend pull printed `Kept CLOUDINARY_API_KEY, … JWT_SECRET, MONGO_URI …
(defined locally)`: the backend's pulled env survived into the frontend build.
Harmless only because Vite exposes `VITE_*` alone. `rm -rf .vercel` before each pull.

### mongodb ≥ 7.6 under Jest: the handshake loses `driver`, every DB test HANGS (2026-10-15)
7.6 loads `os` via dynamic `import()`; under Jest's CommonJS sandbox it rejects
silently, so the hello is sent without `client.driver` → `MongoServerError:
Missing required sub-document 'driver'`. Plain Node connects fine (probed) —
it is test-only, but looks like a hang (CI's 20-min timeout), not a failure.
Measured in a worktree: raw driver 7.5 OK / 7.6 + 7.7 FAIL inside Jest. Upstream
NODE-7832 (typegoose/mongodb-memory-server#1026). Held via `~7.5.0` + Dependabot
`ignore`; mongoose ≥ 9.10 requires the broken driver, held too.
**HOLD LIFTED 2026-12-10** (the fixes for critical/high `mongodb` <7.8 and `mongoose`
<9.12.2 advisories were behind it): `run-jest.js` adds `--experimental-vm-modules` to
`NODE_OPTIONS`, so the dynamic import works. Control: the same versions without the
flag still hang. Our direct `mongodb` entry was deleted (nothing required it; beside
mongoose's `~7.9` it installed a SECOND driver).

### jsdom 31 reads `style.transform` back NORMALISED (2026-12-10)
`translate3d(0,0.0px,0)` reads as `translate3d(0px, 0px, 0px)`. Assert the normalised
form; a `not.toBe('<raw string>')` would pass for ever (none existed).

### A deploy that starts on `push` runs BESIDE CI, not after it
Both `ci.yml` and `deploy.yml` triggered on push to master, so a red merge's
deploy still reached the approval button. Fixed with `workflow_run` + a
`conclusion == 'success'` gate; checkouts pin `head_sha` (the commit CI tested).

### An SPA catch-all rewrite answers a MISSING chunk with index.html + 200 (PF-127, 2026-10-19)
`/(.*)` → `/index.html` also caught `/assets/old-hash.js` (measured live: `200
text/html`). Harmless while assets were `max-age=0`; with a 1-year `immutable`
header on `/assets/*` the HTML would be stored under the chunk URL. The rewrite is
`/((?!assets/).*)` now; `securityHeaders.test.js` pins both halves.

### Two packages can ship the same bin name — npm links ONE (2026-10-19)
dotenv 18 added a `dotenv` bin; `dotenv-cli` has one too. `node_modules/.bin/dotenv`
→ dotenv's, which wants `-f` not `-e`, prints usage and exits 1 — so
`npm run dev:e2e` fails as "webServer was not able to start". CI never runs that
script, so every check stayed green. Check with `readlink node_modules/.bin/<name>`.

## PF-128 (2026-10-19) — the CDN cache of public data

- **The admin panels read the SAME URLs as the public site** (`/api/about`,
  `/skills`, `/skill-categories`, `/vocabulary/:type`). They stay fresh because
  Vercel's CDN never serves or stores a request with an `Authorization` header,
  and because `Cache-Control` carries none of `public` / `must-revalidate` /
  `s-maxage` (RFC 9111 §3.5 — any of them lets ANY shared cache reuse a signed-in
  answer; adding `public` "for clarity" silently breaks the second lock). Anything that makes an admin read go out WITHOUT the Bearer token (a
  panel mounting before `/auth/me`, a cookie session in Sprint 16) would load a
  cached, pre-SAVE copy into a form — and the next SAVE would write it back.
  When the session moves to a cookie, revisit this first.
- **A purge that does not run is invisible** — the site just shows old data for
  up to an hour. `@vercel/functions` reads Vercel's request context; off Vercel
  (tests, local, Docker) it is a silent no-op. `cache.test.js` installs a fake
  context to test the real call path; on Vercel only a live check proves it
  (SAVE → next anonymous request `x-vercel-cache: MISS`).
- **Purge from `res.end`, not `res.on('finish')`** — `finish` can fire after the
  request context is gone; off Vercel the two are indistinguishable (the one
  mutant the suite cannot kill).
- **`errorHandler` must clear the CDN headers** — `publicCache` sets them before
  the controller runs, so without `forgetPublicCache` a 404 for a slug about to
  be published would be cached for an hour.
- **A protected READ also sets `req.user`** — the purge guard must check the
  method too, or every admin panel load wipes the cache (mutant M5).

## PF-123 (2026-10-20) — the tests load the REAL `.env`

`scripts/run-jest.js` starts with `require('dotenv').config()`, and `app.js` does the
same under `npm run dev:e2e` (dotenv-cli loads `.env.e2e` first, then `.env` fills every
key it did not set). So any credential added to `backend/.env` is live inside the
test suite and the E2E server. For mail that means REAL emails from every contact
test. Measured: with fake `GMAIL_*` in the shell and the guard removed, the contact
suite reached smtp.gmail.com and logged `EAUTH 535` — green tests, real network.
- Fix: run-jest `delete`s the vars; `.env.e2e` sets them BLANK. dotenv never
  overwrites a key that exists, even as `''` (measured with a control).
- Any future secret that triggers an outward action needs the same treatment.

## PF-141 (2026-10-27) — rate-limit counts now SURVIVE a restart

Since PF-141 every limiter counts in the `ratelimits` collection. Older entries that say
"restarting the backend clears it" (express-rate-limit's memory store) are no longer true.
- **One E2E run spends 9 of authLimiter's 10** (measured on portfolio_e2e). A local re-run
  inside 15 minutes WITHOUT a reseed 429s the sign-ins — and a 429 can read like an auth
  regression. `seed.js` wipes `RateLimit`; CI uses a fresh database each run.
- **Browser probes against a dev server keep their spent budget across restarts** too —
  use a fake client IP (`X-Forwarded-For`, `trust proxy 1`) or delete the row.
- **A store that skips `connectDB()` fails only on a COLD instance** — every warm test
  already has a connection. The test resets `global._mongooseConnection` to simulate one;
  a bare `mongoose.disconnect()` does not (connectDB's cache still holds the old conn).
- **A missing `store:` on a limiter is invisible** — it silently counts in memory again.
  Guarded: the fail-closed `it.each` makes the store throw and expects a 500.
- **Mongoose 9 refuses an update pipeline (array) without `updatePipeline: true`.**
- **Two back-to-back hits can share a millisecond** — "the window end did not move"
  passed with the end moving; test with a window opened minutes earlier.

## PF-142 (2026-10-29) — a @media override cancelled by a LATER base rule

- A media query adds NO specificity. Footer.module.css's phone block sat above the base rules it
  overrode, so 4 declarations never applied for two months (status card right-aligned on phones,
  the owner's "off-centre"). No error; `mobile.test.js` passed because it reads DECLARATIONS per
  @media, not the cascade. Guard: `styles/__tests__/mediaOrder.test.js` (every sheet, self-tested).
- `toHaveTextContent('string')` is a SUBSTRING match — a removed tail still passes. Anchor it.
- Hiding an icon with `aria-hidden` CHANGES the accessible name ("↗ HOME" → "HOME"); E2E
  `getByRole({ name, exact })` breaks. Visual-only changes must keep names.

## PF-133 (2026-10-29) — two traps found building the history

- **⚠️ run-jest's `delete process.env.GMAIL_*` never worked (PF-123 → PF-133).** app.js runs
  `require('dotenv').config()` again in every Jest worker, and dotenv re-adds any key that is
  MISSING — so the deleted keys came back with the REAL Gmail values (`injected env (2)` in the
  test log was the tell). Every local backend run since PF-123 had mail ON: `contact.test.js`
  (no nodemailer mock) almost certainly emailed the owner; after PF-133 the sign-ins as
  `admin@test.com` sent real new-device alerts that BOUNCED (owner saw a "Mail Delivery
  Subsystem" bounce, 2026-10-29). CI was never affected (no `.env`). Fix: set them to `''`
  (dotenv never overwrites a set key, even blank — `.env.e2e`'s own reason). Pinned by
  `mailOffInTests.test.js` (loads app.js, then the keys must still be blank); mutant
  "back to delete" killed. Proof: delete + reload → set; blank + reload → not set.

- **Every sign-in now calls Have I Been Pwned in the background.** Dozens of suites sign in, so
  without a stub each run would call api.pwnedpasswords.com from the test machine (and from
  CI). `src/__tests__/setup/noLeakCheckCalls.js` (Jest `setupFiles`) answers "not leaked" for
  that host only. A new OUTWARD call made on a common path needs the same treatment.
- **An HTTP header's trailing space never arrives** — Node trims it. A test sending
  `Authorization: "Bearer "` to prove "blank secret is refused" passes even with the guard
  deleted (mutant survived). Pin what CAN arrive (`Bearer`, `Bearer undefined`) and call the
  guard defence in depth.

## PF-135 (2026-10-30) — six traps found building backup restore

Each was found by a test going red (round trip, flaky order, mutation run), never by reading.

1. **Blog's `pre('validate')` regenerates the SLUG on any NEW document.** `forceSlug:
   this.isModified('title')` — on `new Blog(row)` every path is "modified", so a post whose
   stored slug ≠ `makeSlug(title)` comes back at a different URL. Mongoose `insertMany` builds
   new documents too, so it does the same. Restored rows go through `Model.hydrate()` (nothing
   modified) and are written with the DRIVER's `collection.insertMany`. Mutant "Mongoose
   insertMany" → round-trip test red.
2. **`Model.hydrate()` is NOT strict** — unknown fields survive into `toObject()` (measured:
   `unknownField` kept). Strict filtering must come first: `new Model(raw).toObject()`.
3. **About's schema turns virtuals ON for `toObject`** (`hasAvatar`, `hasResume`, `id`); a
   driver insert of `toObject()` WRITES them as real fields. `toObject({ virtuals: false })`.
4. **Parallel operations on a transaction's session are refused** — `Promise.all` of reads with
   `.session(s)` inside `withTransaction` → "Only servers in a sharded cluster can start a new
   transaction at the active transaction number". Read one at a time inside a transaction.
5. **`Model.create([a, b])` saves in PARALLEL** — insertion (natural) order varies, so a
   `find()` without a sort returns rows in a different order run to run. Tests indexing
   `rows[0]` were flaky 2 in 39; backup lists are now sorted by `_id`.
6. **The in-memory test Mongo was STANDALONE — no transactions.** globalSetup now starts a
   ONE-NODE REPLICA SET. CI's e2e job could not use a `services:` container for the same reason
   (no way to pass `--replSet`) — a step starts it. A mutation test caught a weaker version of
   a guard too: a refusal case that ALSO trips another rule cannot prove its own rule —
   build each case so only one rule can catch it (the media rules, PF-135).

## PF-149 (2026-11-06) — five traps found building the Analytics panel

- **A file named `analytics.js` never loads behind an ad blocker, and takes the page with it.** The tell: `Failed to fetch dynamically imported module` for a file that answers 200 to curl. A browser `fetch` of the same URL fails while `visits.js` beside it answers 200. `useAnalytics.js` and `AdminAnalyticsPanel.jsx` got through: the rule is the exact name. Blockers' lists target the word in addresses too, so the API says `audience`. Guarded in `audienceStats.test.js`.
- **A `<table>` ignores `height` and `overflow`.** A visually-hidden class of 1 × 1 px on the table itself left it full height, absolutely positioned, running the page on past the footer. Vitest cannot see it. Put the class on a wrapping DIV, and measure `scrollHeight` against the footer's bottom edge.
- **A data router with no `errorElement` shows its own developer page** ("Unexpected Application Error! Hey developer"), to visitors too. A failed lazy chunk is exactly what reaches it, so the error screen must not be lazy. To prove it for real, import a file named `analytics.js`: the blocker does the rest. Undo it afterwards.
- **A sticky box is pushed up when its grid row ends.** With the footer under the whole grid the row ended at the footer, so the menu slid away at the end of long panels, though `position: sticky` was working. Measure the menu's top at the first and last scroll position; both must match.
- **`rows` beats `min-height`, and `line-height` adds to `min-height`.** Textareas stayed 97–124 px under a 72 px minimum until they got a `height`; inputs measured 44 px under a 40 px minimum until `line-height: 1.25`. Read sizes in the browser, not the sheet. A `padding` shorthand on the sign-in field would also wipe `.passwordWrap`'s room for the eye.

## PF-145 (2026-11-04) — three traps found building the visitor counter

- **A limiter row can break a privacy promise.** `MongoStore` writes `<limiter>:<key>` to the database, and
  the default key is the IP. A counter promising no stored address must skip `globalLimiter` AND key its
  own limiter on a scrambled value. Guard: `visits.test.js` searches EVERY collection for the raw values,
  with a control proving the scan reads real data.
- **An instance-cached value survives `clearDB`.** `saltFor` caches today's salt per instance, so after the
  first test `VisitSalt.findOne()` is null. Harmless in production. A test must use a fresh day.
- **`document.referrer` never changes in a single-page app.** Sent on every view, it credits all later pages
  to the outside site. Sent on the first view only.

# Moved verbatim from CLAUDE.md on 2026-10-08 — Silent failures

CLAUDE.md had regrown to 164,716 chars (the load warning fires at 40k). These
sections were moved here word-for-word, headings demoted one level; CLAUDE.md
now keeps a one-line rule per entry. Where an entry above says the same thing,
this copy is the newer wording.

### Silent failures

This project has been bitten repeatedly. **Assume any of these can happen
with no error message.** Every entry below is real and was found here.

**Full mechanism, measurements, build output and mutation records for each:
`.claude/silent-failures.md`.** The list here is the rule and the tell —
go there before working in an area one of these covers, and *always* before
concluding "this is fine, I read the source".

#### CSS and the cascade

- **Mistyped custom property** → declaration dropped, element inherits.
- **Mistyped `animation-name`** → element simply does not animate.
  `drift-blog` is the trap: it looks like it should exist by symmetry, and
  it does not.
- **⚠️ Naming a keyframe inside a `*.module.css` breaks it — ALWAYS**, and
  not as a typo class; correct spellings fail too. CSS Modules scopes the
  name and rewrites it in the `animation` declaration, so it resolves to a
  scoped name matching nothing. **Fix: `composes: kf-<name> from global`**
  as the first declaration, timing as longhands (the shorthand resets
  `animation-name` to `none`). ⚠️ `getComputedStyle` reports it as running;
  the only reliable tell is **`el.getAnimations().length === 0`**. 16 live
  declarations shipped this way once.
- **⚠️ A bare `transition:` on a `Reveal`-wrapped element eats the entrance
  easing.** `.reveal` and a section class both land at (0,1,0), so the
  section wins on emission order. **Rule: never declare a `transition` on a
  Reveal-wrapped element — not gated, not at all.** An element that is
  *not* Reveal-wrapped must keep its own. Guarded repo-wide by
  `styles/__tests__/revealTransition.test.js`.
- **`rgba(#hex, .5)`** → invalid, produces nothing. The five channel
  triplets must stay bare `R,G,B`.
- **Redefined `@keyframes` of the same name** → later definition wins.
- **A `var()` inside an `@supports` condition makes it answer `true`
  without testing anything** — the declaration is *assumed valid*, so the
  fallback never applies on the one engine it exists for. Keep conditions
  var()-free; put the token in the rule body.
- **`html[data-motion="reduced"] *` never matches `<html>` itself.** Cost
  the reduced-motion `scroll-behavior` override once. Any property that
  lives on the root needs its own rule.
- **`border-radius` inside a `:focus-visible` rule reshapes the ELEMENT,
  not the ring** — it squares off 999px pills while focused, and only then.
  Omit it; the outline follows the element's own curve for free.
- **⚠️ `backdrop-filter` BEFORE `-webkit-backdrop-filter` ships
  webkit-only, and Chrome ignores the prefix — so the blur silently does
  not render.** esbuild keeps only the last of the pair. **Order:
  `-webkit-` first, standard last.** Shipped broken on the header and
  mobile nav for a full sprint. ⚠️ `CSS.supports()` returns true while the
  property computes to `none`.
- **Two stacked full-size layers: only the top one gets clicks.** Neither
  `z-index: -1` nor ordering saves a backdrop under a full-viewport panel.
  The overlay root must *be* the backdrop.
- **⚠️ `overflow-x: hidden` on `<body>` SILENTLY DISABLES EVERY DESCENDANT
  `position: sticky`.** It makes body a scroll container, and the body box is
  exactly as tall as its content so it never scrolls — a sticky element has no
  scrollport to stick inside and travels with the page. Measured on `/admin` at
  `scrollY 1200`: the admin **header** read `top: -1200` and the sidebar
  `-1133`, both gone, no error. Hid for three sprints because `.header` and
  `.sidebar` are the repo's ONLY two `sticky` rules — everything else that
  stays put is `position: fixed` and unaffected, so there was no second
  witness. **Fix: `overflow-x: clip`**, which clips identically and creates no
  scrollport. ⚠️ `html` keeps `hidden` deliberately — the root's overflow
  propagates to the VIEWPORT, already the scroll container. ⚠️ Applies to any
  full-width wrapper, not just body: `PageShell.module.css` had it too, over
  five routes. Guarded by `styles/__tests__/stickyOverflow.test.js`.
- **⚠️ `align-items: start` on a grid sizes a column to its CONTENT, not the
  row** — so a sidebar's background and border stop mid-page on a long panel
  while every box measurement reads clean. And a sticky element cannot be
  stretched *and* travel: one element cannot be both the full-height rail and
  the sticky box. **Split them** — `.sidebar` stretches, `.sidebarInner`
  sticks. ⚠️ A viewport-tall sticky column is then PUSHED where its containing
  block ends, and the grid row ends at the FOOTER, not the viewport: measured
  `top: -170px` at the bottom of `/admin`'s About panel, with four nav items
  unreachable. Keep that column at content height.
- **Inline custom property on `<html>`** beats the `html[data-theme]`
  block, making every later `tokens.css` edit dead code. Set `data-theme`
  and nothing else.

#### Tests that pass while asserting nothing

- **⚠️ A raw-text CSS assertion can match a COMMENT instead of the rule.**
  This codebase documents removed values in prose exactly where the rule
  was, so the searched-for string is very often in the comment explaining
  it. Produces a **false positive** — passes while asserting nothing.
  **Fix: parse with `postcss`**, or strip comments first. Eight test files
  carry a workaround; five were confirmed blind and caught only by
  mutation. **Not detectable by inspection — mutate it or parse it.**
- **⚠️ `link.firstElementChild === svg` does not test ordering.**
  `firstElementChild` skips text nodes by definition, so the label is
  invisible to it and the icon passes from either position. Use
  `src/test/leadsWithIcon.js`. Generalises: **any `*Element*` DOM accessor
  filters out text**, so none can answer a question about where text sits.
- **⚠️ Playwright's `getByRole({ name })` matches by SUBSTRING; testing-
  library's matches a string in FULL.** `'Search'` also resolves
  `'Clear search'` — a strict-mode violation in E2E while the identical-
  looking unit assertion stays green. Pass `exact: true` whenever one
  control's name contains another's.
- **⚠️ Counting every control in a landmark as a proxy for one component.**
  `main.getByRole('button')` stood in for the chip row and broke when an
  unrelated button joined `<main>` — failing under a name that pointed at
  the wrong cause. Assert NAMES, not a count; icon-only controls have empty
  text and filter themselves out.
- **A `[class*="name"]` selector silently matches longer class names.**
  `pill`/`pillRow` and `card`/`cardPlaceholder` both exist; the substring
  form counted 31 pills where there were 26. `[class~=]` does not fix it
  (the token is `_pill_f5cf21`). Unwrap the local name and compare exactly.
- **⚠️ A PINNED MOCK disarms a "does not happen again" guard.** Measured:
  deleting the once-per-mount ref on `/blog`'s landing scroll left all 103
  tests green, because the mocked `useNavigationType` returned ONE value, so
  the effect's dependency never changed and it never re-ran. Same family as
  the entry below: **the fixture must make the thing that would RE-TRIGGER
  the behaviour actually change.** Only mutation testing finds it.
- **⚠️ A guard against a FUTURE change is vacuous unless its fixture can
  tell the two outcomes apart.** PF-95's "publishedAt is not wired to
  sort yet" absence-assertion was recorded as PF-96's safety net and was
  not one — its fixture's publish-date order coincided with the `_id`
  order it pinned, so **61 of 63 tests passed against the reverted
  rule**. Any "X is what decides" assertion needs a fixture where X-order
  and Y-order DIFFER. Mutation-test a guard when you write it.
- **⚠️ `insertMany` does NOT stamp one identical `createdAt`** — a batch
  routinely straddles a millisecond (measured: 3 of 5, then 1 of 3). A
  test asserting the stamps tie passes alone and in three consecutive
  runs, then fails in the full suite. Corollary: **assert the weakest
  property the test depends on**; a stronger one imports assumptions that
  are not yours to make.
- **A shared mutable test fixture disarms the guard watching it.** A
  "does not mutate" test passed because an earlier test in the same file
  had already sorted the fixture. `Object.freeze` it — the same mutant then
  fails 13 tests instead of 0. ⚠️ Mutation-test with the **whole file**,
  never `-t`.
- **⚠️ A green test suite actively HIDES dead code.** A module's own test
  file keeps passing forever after its last consumer disappears, so the
  suite says *alive* about unreachable code. Count consumers by grepping
  the identifier and **discounting the module's own file and its own
  test** — that discount is what makes the count look non-zero if skipped.
- **A stability check that accepts the first plateau is a timer wearing a
  measurement's clothes.** Under load the main thread stalls, which pauses
  a smooth scroll — two readings then agree mid-animation. Retry the whole
  check (`expect.poll`), and make sure the failure state does not also
  satisfy the predicate.
- **Polling a predicate the failure state also satisfies is a vacuous
  poll** — it returns on the first tick and a later assertion eats the
  failure. The poll must cover the whole condition.
- **`document.body.focus()` is a silent no-op in jsdom** (`<body>` is not
  focusable), so a test simulating "focus escaped" asserts a different case
  than it names. Use `document.activeElement.blur()`.
- **⚠️ jsdom has NO `DragEvent`** — `fireEvent.dragOver(el, { clientX })`
  silently drops `clientX`, so every "drop BEFORE" assertion passes against code
  that ignores the pointer. Polyfill `DragEvent extends MouseEvent` in the test
  (PF-114). A Chrome-automation mouse drag fires no native DnD either.
- **⚠️ A mutation harness whose snapshot step failed STACKS mutants into the real
  tree** — zsh does not word-split `$FILES`. `cmp` the snapshot before the first
  mutant and after every restore (PF-114).
- **CSS-Module rules are invisible to Vitest** — no stylesheet is ever
  applied and `document.styleSheets.length === 0`. Assert stylesheets as
  parsed text; assert the DOM only for what JS writes inline. ⚠️ This means
  "use the CSSOM" is *not* available as the fix for the comment trap above.
- **`el.style.opacity` reads back normalised** — a component writing the
  prototype's `'.13'` reads back `'0.13'`. Assert the effective value.

#### Tooling and gates whose scope is narrower than it reads

- **`npm test` does not run the E2E suite**, and CI runs it. A "full" local
  gate can be green while CI is red. **The fast gate runs coverage in BOTH
  packages, and CI runs all seven** (since 2026-10-05) — the two coverage
  steps were the second hole in this same wall. ⚠️ Unit
  green + E2E red is the signature of a **removed feature whose tests were
  not cleaned up**; unit *red* means broken code — opposite diagnoses.
- **⚠️ A required check that NEVER STARTED looks like "nothing failing".** PR #23
  (2026-10-05): GitHub never fired the PR-opened event, so CI never ran — only
  Vercel's checks existed, `gh pr checks --watch` exited 0, and a pass-count read
  as green. Branch protection blocked the merge (`BLOCKED`), correctly. **Before
  merging, confirm `All Checks Pass` is IN the list AND `pass`.** Fix for a missing
  event: close + reopen the PR.
- **⚠️ After a re-trigger, `gh pr checks` mixes the CANCELLED old run's `fail`
  rows with the new run's `pending` ones** (`ci.yml` cancels in-progress runs).
  Read the LATEST run (`gh run list --branch … --limit 1` → `gh run watch`), not
  the merged check list.
- **⚠️ Piping a long run through `tail` buffers everything to the end**, so
  an in-progress suite writes an EMPTY file and reads as a hang. Cost a
  wrong diagnosis when the backend suite slowed to 335s against a laggy
  Atlas link; it was passing throughout (341). **Redirect (`> log 2>&1`),
  don't pipe, when you mean to watch.** ⚠️ And `timeout` does not exist on
  macOS — `timeout N cmd | grep …` exits 0 with no output, which looks
  exactly like a clean run. Use `gtimeout` or background mode.
- **⚠️ Name the lint SCRIPT, never a path.** `npm run lint` once covered
  `src/` only, so eight root config files were linted by nothing — CI
  included, because CI runs the script. A live `no-undef` sat in
  `vite.config.js` for ten days. A documented path is a second source of
  truth that drifts; the script cannot.
- **A tool given an explicit path lints exactly that path, and a file's
  absence from the report is indistinguishable from a clean file.** Check
  what a gate command actually covers before trusting "exit 0".
- **`playwright-report/` and `test-results/` are git-ignored and were not
  ESLint-ignored**, so `eslint .` reported 642 errors in vendor code after
  any E2E run — the gate breaking itself. Same for `dist-*/`, which this
  file's own verification recipe creates.
- **The root `.gitignore` has no `node_modules` entry** — running vitest
  from the repo root leaves an untracked cache file that `git add -A`
  would stage.
- **A test file under `src/` ships dead CSS** — Tailwind v4 scans it and
  emits any bare utility-looking token into the shipped stylesheet.
  `global.css` carries `@source not` for `__tests__/` and `*.test.js`;
  a helper named outside those patterns is **not** excluded.

#### Playwright and E2E

- **`toBeVisible()` ignores occlusion** — an element fully covered by the
  splash still passes. `click()` is the opposite: actionability hit-tests,
  so a click under the splash silently retries for ~5.65s rather than
  failing. A slow suite, not a red one.
- **⚠️ `test.use({ reducedMotion })` is silently INERT here** — measured
  `matches === false` at file and describe level. Use
  `await page.emulateMedia({ reducedMotion: 'reduce' })` in the test body
  **and assert the emulation took**. Same caution for `colorScheme` and
  `forcedColors`.
- **`page.route()` matches handlers in REVERSE registration order** — a
  narrow stub registered before a `**/api/**` catch-all is silently
  overridden. **Register the catch-all FIRST.**
- **⚠️ `reuseExistingServer` will adopt a STALE dev server** with whatever
  env it was launched with, so the suite drives the real page against the
  *development* database. Everything renders; only the data is wrong.
  Now `!!process.env.CI` — the inverse of the usual idiom, deliberately.
  Check what is on 5174 before believing any E2E auth failure.
- **A duplicated in-page anchor turns a selector into a strict-mode
  throw**, and it reads as the feature being gone. The footer repeats all
  six section anchors. ⚠️ `getByText` **ignores `aria-hidden`** (only
  `getByRole` respects it), so a decorative marquee still breaks a text
  locator. Scope to the landmark.
- **Playwright reports `flaky` in a bucket separate from `passed`**, so a
  suite that ran everything can read as one that skipped tests. Diagnose
  from the JSON reporter's per-attempt data. ⚠️ Redirect stdout to a
  *different* file than the reporter writes.
- **The backend rate-limits at 100 req / 15 min / IP.** Automated browser
  verification exhausts it easily; it presents as sections rendering their
  error state for no reason. Prefer `route.fulfill()` with a fixture.
  ⚠️ **The E2E SUITE is exempt as of 2026-09-07** (`globalLimiter` skips
  under `NODE_ENV=test`) — but a browser-tool probe is NOT, because it drives
  the dev backend on `NODE_ENV=development`. ⚠️ And the reason this went
  unnoticed for a sprint generalises: the limiter's window opens on the FIRST
  request and resets 15 min later, so a long-lived local server refills the
  budget mid-run while a freshly-started CI one never does. **"It passes
  locally" is not evidence about a request-budget failure.**
- **The E2E contact spec writes a row per run and never cleans up** —
  `portfolio_e2e.contacts` grows monotonically. Not a usable signal there.

#### Backend, database and environment

- **⚠️ An array silently bypasses `typeof x === 'string'`.** The `: ''`
  fallback means "no filter", so an unexpected TYPE is indistinguishable
  from an absent value — the feature quietly stops applying and returns
  200. Bit `/blog`'s tag filter when it went multi-tag: measured, an array
  returned every post. **Grep every `typeof … === 'string'` on a value
  before widening it to an array, and always assert a ZERO case** — every
  positive assertion passes under a filter that matches everything.
- **⚠️ A `FormData` body sent through `api.js` is SILENTLY CONVERTED TO JSON
  and the File is destroyed.** The instance sets `Content-Type:
  application/json`, and axios's own `transformRequest` answers
  `hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data` — so the
  request leaves as **`'{"file":{}}'`**. Measured both ways. Multer then parses
  no multipart body and the server answers **400 "No file uploaded — send a
  'file' field"**, which indicts the field NAME while the name is correct.
  **Fix: `headers: { 'Content-Type': undefined }` on every multipart call.**
  ⚠️ Naming `'multipart/form-data'` explicitly is ALSO broken — it omits the
  boundary, which only the browser can generate. Applies to every future
  upload, PF-113's background included.
- **⚠️ A `raw` Cloudinary asset downloads with NO EXTENSION, and a `.pdf`
  public id is REFUSED (401) on the free plan.** `fl_attachment` cannot add one
  (a dot in the flag is a 400). The CV saved as `PC_Gallage`, a valid PDF that
  the OS could not open. **`GET /api/resume` PROXIES the bytes and names the file
  itself** (2026-10-04). Never redirect it to Cloudinary, and never add `.pdf` to
  the id.
- **⚠️ axios serialises arrays as `tag[]=a&tag[]=b`; `URLSearchParams`
  writes `tag=a&tag=b`.** `qs` parses both, so it "works" while the address
  bar and the wire disagree. `paramsSerializer: { indexes: null }` on the
  shared instance; verify from `performance.getEntriesByType('resource')`
  that the bracket form appears zero times.
- **A connection string with no database path** → the driver silently uses
  a database literally named `test`. **This already happened here** and is
  why `assertExplicitDatabase` exists (PF-66). ⚠️ Production is
  `portfolio_prod` now. The frozen `test` rollback and the unused
  `portfolio_test` were DROPPED by the owner on 2026-10-05 (verified unused
  first) — so a pathless URI now silently CREATES an empty `test` database
  instead of reading a stale one. Same trap, new symptom. Re-read, don't remember.
- **⚠️ A production outage where `/api/health` returned 200 throughout.**
  It sits *in front of* the `connectDB()` middleware and swallows connect
  errors. **`database` is the only field carrying the truth** — assert it
  is a non-null string, ideally the expected name.
- **⚠️ `findOneAndUpdate` / `findByIdAndUpdate` RUN NO `pre('save')` HOOK**,
  so a password set that way lands in the database as **plaintext** while
  every field looks correct — and every subsequent login fails with no clue
  why, because `matchPassword` bcrypt-compares against a non-hash. ⚠️ The
  document reads back perfectly in Compass. Same family as the
  `validateSync()` entry below and as `insertMany` bypassing
  `pre('validate')`. **Use `.save()` for anything a hook derives.**
- **⚠️ `validateSync()` runs NO middleware**, so a field derived by
  `pre('validate')` is silently not derived — and it returns `undefined`
  for a valid doc exactly like a success. Measured: a doc pinned at 99
  stayed 99 through `validateSync()` and became 3 through
  `await validate()`. Bit migration 006's dry run, where the failure
  prints `Already correct: 4` — **identical to the correct output**.
  ⚠️ Only the control caught it: plant the dirty state and check the
  probe sees it. Use `await doc.validate()`.
- **A red backend suite has FOUR distinct shapes**, all on diffs that never
  touched the backend: a **timeout** (no `expect` diff), **SRV DNS**
  (`querySrv ENOTFOUND`, every route fails), **isolation residue**
  (`E11000` in a `beforeEach`), and a **real assertion diff** caused by a
  transient connection — a 404 test receiving 500, because `connectDB()`
  runs ahead of the router. ⚠️ So "no `expect` diff" is *not* the reliable
  discriminator; **reproducibility is**. `mongodb-memory-server` removes
  all four.
- **⚠️ The Vite dev proxy targets `http://backend:5000` — a DOCKER
  hostname — and local dev BYPASSES it** via `.env.development`'s absolute
  `VITE_API_URL`. A probe using a relative `/api/…` URL gets `502
  getaddrinfo ENOTFOUND backend` while the app works perfectly and
  `/api/health` returns 200. **Probe the URL the app actually calls.** Same
  family as `?nosplash` removing the splash from an a11y audit: the
  instrument took a path the product does not.
- **`mongodb+srv://` needs SRV DNS** — a broken resolver presents as a
  broken backend. Compare your resolver against `1.1.1.1`. ⚠️ Do NOT "fix"
  it by hardcoding shard hostnames in the repo.
- **The CORS allowlist is exact-match**, so a stale dev server on an
  incremented Vite port breaks every API call while the site loads fine.
  A dev-port range is allowed in **non-production only**.
- **A single fallback error string collapsed "wrong password" and "no
  server" into one message.** No `err.response` fell through to the
  credential sentence. Fixed by `utils/loginError.js`. ⚠️ The
  documentation half matters too: it shipped inside an unrelated commit
  and was invisible here for three sprints.
- **⚠️ A Vercel PRODUCTION ALIAS serves the production BRANCH**, so a pushed
  sprint-branch change is invisible there and reads as a stale edge cache
  (`x-vercel-cache: HIT`). Cache-busting returns a fresh, identically wrong
  answer. Test the branch's `…-git-<branch>-…` preview alias. ⚠️ Previews
  sit behind Vercel SSO, which answers with its OWN `Set-Cookie`
  (`_vercel_sso_nonce`) — **grep the cookie's NAME, never the header** —
  and only the owner's signed-in browser passes the gate. ⚠️ **A tunnel has
  two ends**: an absent header proves nothing until both are on the change.
  Fourth and real: **a Vercel external rewrite drops `Set-Cookie`**
  (PF-108, four measurements).
- **⚠️ `authLimiter` (10 / 15 min) is live under `NODE_ENV=test`**, so a
  suite that logs in over HTTP per case goes red on the 11th login while
  the mechanism under test passes. Mint through `issueSession`; leave the
  login route to `auth.test.js`. ⚠️ And `express-rate-limit` v8 has **no
  `getOptions()`** — an assertion against `?? fallback` values compares
  literals. A limiter's counter is per module instance, per Jest file.
- **⚠️ Deleting a stored refresh token does NOT end a session** — the
  in-memory access token stays valid for 15 min and cached queries fire
  nothing. To reach the real end-of-session state, revoke server-side
  (rotate, then replay the old token), THEN load the page.

#### Prototype-specific

- **⚠️ A prototype element's real behaviour often lives in the SCRIPT
  BLOCK, not its `style` attribute.** Four times now: `data-cardbg`,
  `data-cv`, `data-strip`/`data-ok`, `data-heroimg`. **Grep the script for
  the element's own attribute before calling an href dead or a value
  complete.**
- **The prototype's reveal transition is INLINE and PERMANENT** —
  `hideReveals()` writes it and nothing clears it, so a revealed element
  eases *every* later property change including hover. "The stylesheet
  declares no transition" does not mean "it snaps".
- **Prototype line 834 reads an undeclared `acc`** → transcribe as
  `self.accColor`. The only known case of the prototype being wrong, and
  it is a JS bug, not a design value.
- **Grain's `0.42` opacity looks like a bug and is not** — `paintGrain()`
  overwrites the theme value on mount, in both themes. Reordering the two
  effects silently changes the shipped look.
- **⚠️ A library keyframe transcribed from the WRONG SCREEN — or from
  nothing — sits green for as long as nothing consumes it.** PF-109 found
  SIX admin-only bodies that matched nothing in `Admin.dc.html:27-38`
  (`typeIn` 6px vs 14px, `floatY` -10 vs -9, `ringPulse` a box-shadow ring
  vs scale+opacity, `sheen-admin` with a skew the export never had, both
  auroras in px), plus `riseIn` at 14px against three prototypes saying
  16/22/18. The name guard passed, the property guard passed for five of
  the six, and no consumer existed to look wrong. **Verify a body against
  the prototype that OWNS it, and grep all three before calling a
  keyframe "shared".** `keyframes.test.js` now pins the corrected
  magnitudes.
- **⚠️ An opaque `background` on an ancestor hides a `position: fixed;
  z-index: 0` canvas with no error at all.** `AdminLayout`'s `.shell`
  painted `var(--bg)`; mounting `StarfieldCanvas` beneath it rendered a
  full canvas nobody could see, and `getContext`, `getAnimations` and the
  rAF loop all reported healthy. The tell is a hit-test or a screenshot,
  never a measurement of the canvas itself. Guarded by a parsed
  `.shell has no background` assertion.
- **A design image referenced by URL 404s in silence.** `docs/design/assets/`
  is not served. Copy into `frontend/src/assets/` and `import` it, so an
  unresolvable path fails the build loudly.

#### Measurement

- **⚠️ `location.key`/`history.state.idx` cannot distinguish an initial
  load from a Back to the FIRST entry** — Back restores the original entry,
  so both read `{ idx: 0 }` with no key and `location.key` is `'default'`
  again. The History API is positional, not temporal: "is this the first
  time in this document" needs runtime state. Passes every unit test you
  would naturally write; wrong only on the untested journey.
- **⚠️ The browser-tool round-trip (~8s) is slower than a 4.5s splash**, so
  point-in-time samples reported "not showing" three times on a page where
  it was. **Print `msSinceNavigationStart` alongside any such result**, use
  a `MutationObserver` for anything transient — and give the observer a
  control, because "never fired" and "never worked" look identical.
- **⚠️ A stale DOM handle after a React re-render answers with OLD
  computed style**, which reads as a theme/token bug. Cost ~15 minutes in
  PF-105: a chip sampled after a theme toggle reported dark tokens while
  `:root` was light; re-querying fixed it instantly. **Re-query after any
  state change**, and for theme work prefer **one clean page load per
  theme** (set the persisted key, reload) over toggling mid-session — three
  in-session measurements disagreed before this was spotted. The tell was
  an impossible reading: two elements declaring the same colour measuring
  1.72 and 6.13.
- **⚠️ `opacity` on a disabled control can make it unreadable while looking
  fine in review.** `/blog`'s dimmed chips at `.38` measured **1.86 light /
  1.21 dark** composited against the real page. WCAG EXEMPTS inactive
  controls, so nothing flags it. Get the disabled look from losing the
  shape (no surface, no border) and keep opacity high enough to read —
  `.72` gives 3.41 / 4.36. ⚠️ `:hover` still matches a `disabled` button,
  so cancel the hover lift explicitly.
- **⚠️ CLIPPED and OCCLUDED look identical in a screenshot and are
  opposite defects** — one is overflow, one is stacking. Every box
  measurement reports clean on an occluded element, because every box *is*
  clean. **Hit-test it** (`elementFromPoint`). Third member of a family
  with the splash gate and `toBeVisible()`: **a position-based check
  cannot see what is painted on top.**
- **⚠️ The optimisation that makes a probe fast is what puts a surface
  outside it.** `?nosplash` removed the entire splash from every audit —
  five AA failures went unmeasured through a ticket whose whole purpose was
  the a11y contract. Same shape as a probe that never scrolled far enough
  to mount `ScrollToTop`. **Name what a probe EXCLUDES in the same breath
  as its result.**
- **⚠️ The browser tool REDACTS any result key containing "token"** — the
  value was a status code, the key name tripped it, and it read as a failed
  measurement. Name keys for meaning (`replayStatus`), keep tokens in-page.
- **Always run the control.** A broken probe reports zero exactly like a
  clean one. ⚠️ A rAF-based counter **self-drives** and reads ~61 in both
  modes — `getAnimations()` filtered on `playState === 'running'` is the
  instrument that works.
- **`:focus-visible` DOES match a programmatically-focused element** —
  Chromium keys on input *modality*, so a `.focus()` after an Enter press
  matches. ⚠️ And a UA default ring sits behind ours; only an explicit
  suppression removes it.
- **⚠️ A FLEX ROW can overflow while the PAGE reports no overflow at all.**
  Admin's header needed 534px against 492px at 500px wide; two children were
  crushed to `width: 0` and the theme toggle sat off-screen and unreachable —
  while `document.scrollWidth === clientWidth` stayed `false`, correctly,
  because nothing scrolled. Compare the CONTAINER's own `scrollWidth` to its
  `clientWidth` and print each child's rect. ⚠️ A `width: 0` child still in
  the DOM is the signature; `offsetParent !== null` cannot tell it from a
  healthy one. Fourth mechanism under the entry below.
- **`scrollWidth === clientWidth` proves nothing about whether a page looks
  right on a phone.** Three real defects — a field off-screen, two chips
  sliced in half, the primary nav at 32px — all sat behind an ancestor that
  clips, a media query a sweep never fires, or a width band nobody tests.
  **Open the menus and look at the screenshots.**
- **⚠️ A `<button>` inside a `<form>` with no `type` is a SUBMIT button,
  so a dialog rendered inside a form saves the form.** PF-97's tag-delete
  confirm sat inside the post `<form>`; "Yes, Remove" deleted the tag AND
  silently saved and closed the post. **It looked like it worked** — the
  tag really was gone. Caught only by a test asserting the editor was
  still open. The sibling Delete-Post modal escapes it purely by being
  rendered outside the form. **Always `type="button"` on any button that
  is not the form's submit.**
- **⚠️ Snapshot for a mutation restore AFTER the edit under test, and
  ALWAYS run a control.** In PF-97 the copy was taken *before* the
  feature was written, so the first restore silently reverted it and
  four later mutations ran against code that no longer contained the
  fix — reporting failures that meant nothing. The only tell was the
  **control run** failing. A failing control means a broken harness,
  not a broken fix. ⚠️ The documented "restore from a copy, not `git
  checkout`" rule does NOT protect you if the copy is of the wrong
  state.
- **Mutate the code, then confirm the file actually changed.** Several
  mutations reported clean because the regex hit a *comment* naming the
  value, or did not match at all. ⚠️ And restore from a **copy**, never
  `git checkout`, while unstaged work is in the tree — that silently
  reverted a real edit once.
- **⚠️ `grep … | head -N` reads exactly like a complete answer when it
  truncated.** Cost a whole ticket: an audit reported
  `assertExplicitDatabase` as unexported because `head -60` cut the output
  at line 104 — it is on 105. ⚠️ **`wc -l` AGREED (104)**, because it
  counts newlines and the last line has none, so a second instrument
  confirmed the wrong answer for an unrelated reason. **Never answer an
  existence question through a pipe that can truncate**; use `grep -c`, or
  `awk 'NR>=N'`/`awk 'END{print NR}'`, which run out at the real end.
- **⚠️ A test asserting on an error MESSAGE can match the banner that
  DESCRIBES the condition rather than the guard that responds to it.**
  Measured: the guard call was deleted and **all 39 tests still passed** —
  `run.js:92`'s own `??` fallback prints the searched-for phrase either
  way, and the exit code is 1 either way because `connect()` then dies on
  DNS. The **raw-text-matching-a-COMMENT trap in a different medium**, and
  this codebase's explanatory banners make it common. **Grep the source for
  your assertion's string before trusting it** — one hit means it
  discriminates. ⚠️ `/Mongo/i` cannot be the "no connection error"
  assertion: the guard's own message begins `MONGO_URI`.

Where a mistake would be silent, add a test that would catch it.


## `height: 100%` on an image in an `aspect-ratio` GRID frame does not fill it (PF-144, 2026-11-03)
**Mechanism.** `.frame { display: grid; place-items: center; aspect-ratio: 1.414 / 1 }` gets its
height from `aspect-ratio`, but its single grid ROW is `auto` and `place-items: center` stops the
item stretching, so an `<img>`'s `height: 100%` has no definite height to resolve against and
behaves like `auto`: the picture keeps its own ratio. `object-fit: cover` then does nothing useful.
`overflow: hidden` hides the result, so a landscape scan close to √2 looks right on a laptop.
**Measured** on prod `/certificates`, 390px wide, the same in WebKit and Chromium: 275, 526 and
528px-tall pictures in a 252px frame. The owner saw it on an iPhone.
**Fix / rule.** Fill a media frame with `position: absolute; inset: 0` (frame `position:
relative`), never with a percentage height inside a grid/flex frame. A plain BLOCK frame with
`aspect-ratio` (ProjectCard) does resolve it. Tell: compare the img's rect to the frame's.


## PF-146 (2026-11-04) — traps found moving to a custom domain
- **Cloudflare turns every new record ORANGE by default, and warns when you choose grey.** The site
  still loads when orange, so nothing looks wrong; only visitor data and limits quietly go wrong.
  Check the list after adding. Its "Recommendations" panel also lagged behind records already added.
- **Vercel's "Valid Configuration" can show minutes before or after HTTPS works.** The API name worked
  while the main name failed with `SSL_ERROR_SYSCALL` for a few minutes. Test the name, not the badge.
- **Google sign-in returns to `FRONTEND_URL`, not to the address you started from.** Before the switch,
  Google on the new address lands on the old one and looks like a redirect bug. Password sign-in does not.
- **A brand name split across markup hides from grep:** `PARINDRA<span>.</span>DEV` is not found by
  searching `PARINDRA.DEV`. `siteName.test.js` allows for the split.
- **Our browser probes can take the LOCAL API down for the owner.** Two dozen page loads use up
  `globalLimiter`'s 100/15 min, the local site then looks broken, and the counts survive a restart
  (PF-141). A refused refresh also signs the owner out (see Outstanding work). Keep probes to a few loads.
- **zsh eats shell one-liners silently.** `$m:frontend/x` applies the `:f` modifier, and a bare
  `echo ======` aborts the whole line with `===== not found`, so a `git add` after it never ran. Use
  `${m}:path`, never echo `=`, and re-check what is staged.
- **`printf` with a `%r` Python template broke a mutation harness:** 14 of 15 mutants reported "NOT
  APPLIED". The "not applied" check is what caught it. Write harnesses as a Python file.
- **Vercel: a `/:path*` redirect source forwarded every deep link but NOT `/`.** Measured on production: `/`
  answered 200 from cache, `/blog` 308. A preview cannot show it (host-conditioned), so a passing deep-link
  check hides it: test the home page too. Rule: `/(.*)` + `$1` for a whole-site forward.

## PF-147 (2026-11-05) — traps found moving the refresh token into a cookie
- **axios sends a `null` body as the four characters `null`.** With a JSON content type, `api.post(url, null)`
  stringifies it, and Express's strict JSON parser answers 400, so every renewal would fail. Pass `undefined`. A scripted
  adapter sees it (`config.data === 'null'`), and supertest never would: it doesn't go through axios.
- **Keeping the session on a glitch, alone, creates a redirect loop.** The interceptor passed on the ORIGINAL 401:
  `ProtectedRoute` reads "signed out", login reads "probably signed in", and they bounce. It lives BETWEEN modules, so
  `ProtectedRoute.sessionGlitch.test.jsx` runs both real pages over a scripted network.
- **A grace window can revive a signed-out session.** Sign-out rows are `revokedAt` too, and `replacedBy` used to be written
  only AFTER the successor existed, so "rotated" and "cancelled" looked alike. Both are now written in one update.
- **A guard can stay off after a failed exit.** `leavingRef` assumed "leaving /admin unmounts this provider". A sign-out that
  fails no longer unmounts anything. `proceed` now resolves `false` and the guard returns.
- **Through the real app, CORS refuses a foreign Origin before `fromOurSite` runs**, so a test there passes with the guard's
  Origin check deleted. That case is on a stub app, without `cors`.
- **A forged-request probe from an `https://` page proves nothing locally.** The browser blocks it as mixed/private-network
  traffic before SameSite is ever involved. Use a true cross-site page that can reach the API (`http://127.0.0.1:5999`
  against `localhost`), read the request's headers, and run the same call from the site's own page as the control.

## PF-140 (2026-11-05) — traps found building passkeys

- **A new sign-in method silently reads as "Password".** `signInLog.js` had `event.method === 'google' ? 'Google' : 'Password'`; the else was the bug waiting. Now a map, and the new-device email is tested.
- **"Everything else" arithmetic.** The digest computed `backups = rows.length - signIns - resets`, so a refused passkey change would have been reported as a backup attempt. Now counted by kind.
- **A test can pin the old world.** `AdminSettingsPanel.test.jsx` used `'passkey'` as its example of an UNKNOWN method; it would have failed correctly, and the fix is a different unknown word, not deleting the case.
- **A 401 from passkey sign-in is not a dead session.** Without `/auth/passkey/login` in `AUTH_PATHS`, the interceptor tries a refresh and the reader sees "Your session has ended" instead of the real refusal. Guarded in `api.test.js`.
- **`friendlyError` treats any error with no `response` as being offline.** A device failure (`SecurityError`) would have said "check your internet connection". `passkeyError.js` separates them on `isAxiosError`.
- **`loginErrorMessage` maps every 401 to "Incorrect email or password"**, which blames a password nobody typed. Passkey sign-in has its own message function.
- **The library's default prompt timeout is 60 s;** WebAuthn's recommended default is 300 s. Set explicitly and tested.
- **Browsers give "cancelled" and "no passkey here" the same `NotAllowedError` on purpose**, so a page can't probe for passkeys. The page can't say which happened, and mustn't try.
- **A virtual authenticator with `isUserVerified: false` is how E2E reaches that branch;** there is no real Cancel button to press in headless Chromium.
- **Empty gate output isn't a pass or a fail.** During this ticket a second Claude session on the same folder killed my runs by PID, and a filtered log looked like a run that printed nothing, while the mutation control read as RED. Keep the full log and check that a result line exists.
- **`pkill -f cat -x` on macOS hit unrelated programs** (Vite, the IDE link, a system app). "cat" is inside "Applications". Kill by exact PID, port or task only.

## 10 kb JSON limit vs content a migration inserted (2026-11-06)

- **A migration can insert what the API can't accept back.** Post 012 was 14 KB, past the 10 kb parser, so it displayed fine and could never be edited. Nothing failed until the owner pressed SAVE. A fixture sized by what the panel can create never finds this.
- **A 4xx from a library reads as a 500 in production.** `errorHandler` only trusts `isOperational`, so body-parser's own 413 became "something went wrong on our side", and development mode hid it by showing the real status. The same path still applies to `entity.parse.failed` (malformed JSON): not changed, because a browser panel doesn't send that.


## PF-151 — seasonal effects

- **A failed `lazy()` chunk test can pass with the boundary removed.** Asserting an empty container passed either way: without the boundary React unmounts the whole root, which is also empty. Keep a sibling on the page and assert it survives, with an outer boundary that records a break.
- **`var(--line)` does not exist here.** The token is `rgba(var(--ln), .18)`. An unknown custom property drops the whole `border` shorthand, so `border-color` on `:checked` then drew nothing either. Only the browser showed it; every test was green.
- **A fixture holding only the field under test cannot catch "sent too much".** `toEqual({ seasonalEffect })` passed for `{ ...about, seasonalEffect }` until the fixture had other fields.
- **`/CHANGE/` matches `REVERT CHANGES`.** Use the exact name for the card's toggle.
- **Inside `.shell`, or over the dialogs.** `.shell` has `z-index: 2`, so a stacking context: anything mounted beside it at 65 beats a dialog's 90 inside it. `GrainOverlay` sits beside the shell, so "next to the grain" was the wrong place. Pinned in `AdminLayout.test.jsx`.
- **A rate-limited About looks like a broken effect.** Browser probes against the dev API (12 page loads) hit `globalLimiter` (100/15 min). `/api/about` answered 429, a failed load means AUTOMATIC, and outside a season that shows nothing, with SNOW NOW saved. Check `/api/about`'s status before doubting the code; measure on the E2E servers. A restart does not clear it (PF-141 keeps the counts in MongoDB): it clears when the window ends. The owner hit this again by reloading while tuning.
- **A canvas whose CSS width changes with no window resize is stretched.** The drawing surface keeps the old width and the browser scales it to fit, so every piece goes wide. Hot reload did this when the strip went from 64 to 96 px, which is probably what the owner saw ("not the snow fleak wider"). The strip now compares `clientWidth` every frame.
- **A phone's address bar fires `resize` on scroll.** Setting `canvas.width` wipes and reallocates the surface, so a full-screen canvas sized from `innerHeight` redoes that while the visitor scrolls. Use `100lvh` and return early when the box did not change. `StarfieldCanvas` still resizes on every `resize`; not changed here.
- **A primary button's glow inside a fold is clipped square.** It spreads about 38 px and `.collapseInner` leaves 6–8 px. Growing that padding would show folded content, so the seasonal card drops the glow. The Password card's button uses the same class inside the same fold; left as it is, owner told.

## PF-153

- **`refetchOnWindowFocus: true` did nothing on the counts.** It refetches only STALE data. The 60 s poll keeps the data inside the app's 5-minute `staleTime`, so it never was. The old test passed because its QueryClient had a staleness of 0. `'always'` is the fix (`useDashboardStats`, `useAnalytics`), and the new test runs at 5 minutes. Found by a real browser: the dot came back only on the 60 s poll.
- **`curl -I` reads CDN MISS where GET reads HIT.** Measured on `/api/site-numbers` 2026-11-07: HEAD twice = MISS; GET three times = HIT, `age: 11`. PF-150's written check used `-I`.
- **Playwright hides from the counter twice over:** `navigator.webdriver` stops `shouldCount`, and `HeadlessChrome` in the browser name trips `isBot`. A real count needs `--disable-blink-features=AutomationControlled`, a real browser name, and a control asserting webdriver is false.
- **A forward counted as a second page.** `VisitTracker` treats any path change as "opened a second page", which would confirm a visit by itself. The `forwarded` state stops it, but only within a page load (`isSecondPage`): the mark stays in history, and a reload must still count.
- **A row's total moved, so "exactly 1" failed.** After a rename, earlier views arrive with it. Assert the change, not the total.
- **TanStack dev tools show a palm icon over everything in dev.** It is not on the live site. Do not "fix" the layout around it.
- **The 10 kB body limit fits about 370 ids**, so any bulk route needs batches and a cap under that.
- **React 19's hoisted `<title>` would silently lose.** It adds an element after index.html's, and a document uses its FIRST `<title>`. `utils/pageMeta.js` edits the existing tags instead.
- **`friendlyError` throws away a 5xx's words, except a 503's.** A 502 "Your reply wasn't sent" reached the owner as "Something went wrong on our side". A failure with useful words must be a 503.
- **The guard's `leavingRef` stayed true after a discard that stayed inside /admin** (only `?message=` changed, so the provider survived). Every later exit then left without asking, until a reload. Reset when the blocker returns to `unblocked`.
- **A `beforeEach` arrow returning a mock is a teardown.** `beforeEach(() => mock.mockResolvedValue({}))` returns the mock, Vitest runs it after each test, and a rejecting mock fails the test with a bare object and no stack. Use braces.
- **"Response has been disposed" in a Playwright stub** means the test ended while `route.fetch` was still running. It also means the assertions ran before the stub answered: wait for the response.
- **E2E under load loses to its timeouts.** `blog.spec.js:268` failed twice at load 6.6 and passed idle. Don't run E2E beside other suites; check `uptime` before suspecting the code.
- **axe flags decorative text too.** `aria-hidden` numerals are exempt from WCAG 1.4.3, but 1.21:1 was invisible anyway, so it was fixed rather than argued.


## PF-154

- **`white-space: nowrap` inside a card widened the whole card past a phone screen — and the page still did not scroll sideways**, because an admin wrapper clips. `min-width: 0` on the nowrap item does not help: its min-content CONTRIBUTION is still the whole line, and the grid/flex ancestors size to it. Measured: 3–4 elements past the right edge at 320/388 with `scrollWidth − clientWidth = 0`. Fix: a one-line CLAMP (`-webkit-line-clamp: 1`) with wrapping allowed. Probe with each element's `getBoundingClientRect().right`, never page scroll alone.
- **`mongoRateLimitStore.test.js` "never touches a closed one" flakes** (1 in ~4 full runs seen): it creates a `RateLimit` row with `resetAt` in the past, and the collection's TTL index (`expireAfterSeconds: 0`) can delete it before the read → `null.hits`. Passes 3/3 alone. **FIXED 2026-12-23 (Sprint 16 close):** the file pauses the TTL monitor (`ttlMonitorEnabled: false`, restored after); proved with a 1-second sweep control (old: fails, new: passes).
- **A fresh page load in the admin always logs one 401 (`/api/auth/me`)**: the access token lives in memory, so a new document asks once, the client refreshes through the cookie and retries. A "no console errors" probe must start AFTER that or name it.
- **The TanStack Query devtools button (dev server only) sits bottom-right over the big view's DELETE on a phone.** Not in production builds; an `elementFromPoint` probe on dev hits `tsqd-open-btn`.
- **One Lighthouse run can lie by 50 points.** Live home on the phone preset: 45 (TBT 4,500 ms, one "Unattributable" 4.3 s task) on the first run, then 92 and 97. Run 3+ times and take the median before calling anything a finding.
- **A layout shift caused by slow data does not reproduce locally under Lighthouse's default throttling**: `simulate` throttles the CALCULATION, not the requests, so a local API answers before first paint and CLS reads 0. `--throttling-method=devtools` slows the real requests and reproduced live's 0.926 (0.928).
- **`await user.click()` returns before an ASYNC click handler finishes** (`await mutateAsync()` then navigate). An assertion on the result right after the click passes alone and fails under coverage load: `SentRepliesPanel` "deletes that one, then shows the next" failed once in a full gate. Wrap the after-effect in `waitFor` / `findBy*`.


### GitHub blocked `pull_request_target`: the auto-merge died with no error (2026-12-16)
Since 2026-12-02 GitHub blocks `pull_request_target` by default in public repos.
`dependabot-automerge.yml` used it, so EVERY run ended `startup_failure` with
**zero jobs**: no log, `gh run view` only says "likely a workflow file issue",
actionlint is clean, the file had not changed since October. Seen as: safe
updates (#121, #122, #125) sat green and unmerged for days. Last success
2026-11-30, first failure 2026-12-07. Fix: trigger `pull_request` (a Dependabot
run then gets a read-only token unless `permissions:` asks — ours does).
**Tell:** a workflow that "fails" in 0 s with 0 jobs is a platform/policy refusal,
not your code. Check the run page signed in, and GitHub's changelog.

### CodeQL's ReDoS alert judged the regex ALONE (2026-12-16)
`js/polynomial-redos` on `slugify`'s `^-+|-+$`: unreachable, because the replace
before it collapses dash runs to one. A timing test passed against the OLD code
too → deleted as vacuous. Fixed by the equivalent linear `^-|-$`. A static
analyser sees one expression; check the data flow before writing a guard.

### `overrides` lifts a transitive fix the parent hasn't taken (2026-12-16)
4 medium alerts (glob ≤14.0.5, minimatch ≤11.0.7) lived only inside Jest 30.5.2,
which pins glob ^13 / minimatch ^10. `overrides` forces glob ^14.0.6 + minimatch
^11.0.8; full suite 1,817 green with identical coverage. **Remove the two entries
once Jest's own ranges include the fixed versions** (`npm ls glob minimatch`).

## PF-152

### `@redocly/openapi-core` 2.x is ESM-only — Jest can't load it (2026-12-18)
Same shape as `cookie` 2.x: `"type": "module"` with an `import`-only export, so `require()` fails. Pinned `^1` (CommonJS, OpenAPI 3.1 lint + bundle). Dependabot will offer 2.x; it needs the same hold as `cookie` or a dynamic `import()`. **Update 2026-12-23: no longer true.** Dependabot PR #139 (2.96.0) passed the full backend suite in CI, `openapi.test.js` included (1,864/1,864, 2026-12-21): the 2.x line now loads under Jest on Node 24. Safe to merge; re-check the suite if a later 2.x changes its exports.

### Postman's own converter fails the audit gate (2026-12-18)
`openapi-to-postmanv2` pulls `postman-collection` → `@faker-js/faker`, js-yaml, yaml, semver, uuid: **4 high + 3 moderate**. `npm audit --audit-level=high` (CI's audit job) would go red. Replaced by `scripts/build-postman.js` (no dependency).

### `swagger-ui-dist` is NOT dependency-free — it brings Scarf install analytics (2026-12-18)
`@scarf/scarf` runs a postinstall that reports installs. npm 11 blocks install scripts unless approved, but a CI/Vercel install might not. `"scarfSettings": { "enabled": false }` in backend/package.json is read from the ROOT package (`report.js`). Don't remove it.

### OpenAPI forbids two names at one path position (2026-12-18)
Express happily has `GET /:slug` and `PUT /:id`; OpenAPI says templated paths of the same shape MUST NOT differ only by name. The guard compares shapes with names dropped (`/{}`), so naming can't fool it — but never split such a path in the spec.

### A comma in a YAML flow-mapping description becomes a new KEY (2026-12-18)
`{ type: integer, description: Its place in the list, from 0. }` parses `from 0.` as a key; Redocly reports "Property `from 0.` is not expected" (struct error). Quote any description with a comma inside `{ … }`.

### The frontend gate times out when the machine is busy (2026-12-18)
`npm run check` while the backend server + browser probe ran: 7 admin tests hit the 5 s timeout. Alone: 3,204/3,204. Rerun alone before calling a timeout a regression.

### A route-mounting LOOP hides the rate limiter from CodeQL (2026-12-18)
PF-152 replaced 17 `app.use('/api/x', require(...))` lines with `for (const [path, router] of MOUNTS) app.use(path, router)`. Behaviour identical; every route still limited. But CodeQL's `js/missing-rate-limiting` lost the data flow from the routers back to `app.use(globalLimiter)` and raised **120 high alerts** on the first master scan after the merge. **Mount each router by name**; keep the list for tests and pin the two equal (`openapi.test.js`). Lesson: after a refactor of wiring, read the Security tab, not just the green checks.

## Sprint 16 close

### `loading="eager"` on the first card pictures made phone LCP WORSE (2026-12-23)
web.dev's rule "never lazy-load the LCP image" did not hold here. Lighthouse mobile, median of 3, local preview against the production API, every other byte equal: `/projects` 3.35 s → **4.12 s**, `/certificates` 3.47 s → **4.34 s** with the first two pictures eager. Unthrottled, the picture did start ~0.1 s sooner — only the simulated (throttled) phone, which is what PageSpeed reports, got slower: the pictures took bandwidth from the page's own JS chunks. Rejected; the reason sits in `index.html`'s preconnect comment. The two preconnect hints alone helped a little (3.19 s / 3.40 s) and shipped. **Measure an "obvious" speed fix A/B, one change at a time, with a control run after.**

### A robot merge never deployed (2026-12-23)
Auto-merge enabled with the workflow's `GITHUB_TOKEN` merges as `github-actions`, and GitHub starts no workflow from that push (loop guard). CI never ran on master, so `deploy.yml` (a `workflow_run` on CI) never started: #134–#138 merged 19–21 Dec, none went live, every check green. Fix: a GitHub App token (`dependabot-automerge.yml`, Dependabot secrets `AUTOMERGE_APP_CLIENT_ID` / `AUTOMERGE_APP_PRIVATE_KEY`), falling back to the old token when absent. The tell: Actions → Deploy has no run for a merge that is on master.

### actionlint's built-in action list lags the actions (2026-12-23)
actionlint 1.7.12 says `actions/create-github-app-token@v3` has no `client-id` input and requires `app-id`. The real v3 `action.yml` has `client-id` and marks `app-id` deprecated. Read the action's own `action.yml` at the tag before "fixing" a lint error about inputs.

