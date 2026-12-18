# Locked decisions — full record

Split out of `.claude/CLAUDE.md` on 2026-09-02. CLAUDE.md keeps a compact
list of every decision here (what it is, why, what not to do). This file is
the full entry for each: the reasoning, the measurements, the revision
passes, and — where a decision reversed an earlier one — both halves.

These are **locked**. The compact list in CLAUDE.md is authoritative for
"what is decided"; this file is the "why", so a future session does not
reopen a settled question by re-deriving it.

---

## Locked decisions — do not reopen

### ⚠️ `docs/design/` is FROZEN as of 2026-08-22 (owner decision)

Mocking the navbar changes below in Claude Design and re-exporting was
considered and **rejected, deliberately and finally**. A re-export
regenerates the entire file, eight sections are already transcribed
against the current one, and an unrequested token or timing change would
arrive **carrying design authority while every test stayed green** —
which is precisely the failure this file exists to prevent.

`docs/design/` is therefore read-only from here on. Nothing is written
there. The five entries that follow are SANCTIONED DEVIATIONS with the
same standing as the cursor-web reduction, the splash scan lines, the
section washes and the extra hero chips.

**Consequence, accepted rather than corrected: the prototype no longer
shows the site's real header.** Anyone diffing live against
`Portfolio Revolution.dc.html` or `Blog.dc.html` WILL see header
differences, and these entries are the only record that they are
intentional. That is what makes them load-bearing rather than
documentation — a fidelity pass that cannot find them here will "restore"
the prototype's switch, its loud ADMIN pill and its inboard logo.

- **⚠️ The header is FULL-BLEED, and this REVERSED an earlier decision
  the same day. Read both halves before changing it again (2026-08-22,
  owner-requested, two passes).**

  **First pass.** `.inner` was given
  `max-width: calc(1240px + 2 * clamp(16px, 4vw, 40px))` so the header's
  content box matched every section's 1240px column exactly. The reason
  it was not simply `1240px`: every section puts the padding on the
  `<section>` and `max-width: 1240px` on a **separate inner div**, so its
  content box maxes at 1240px, whereas the header carries both on **one**
  element — a bare `1240px` there gives 1240 − 2×inset = 1160px and parks
  the logo one inset inboard. (`box-sizing: border-box` is global, so
  `max-width` includes the padding.) Measured: delta 0 at nine widths.

  Note the request that produced it — "set the logo inset to
  `clamp(16px, 4vw, 40px)`" — was a **NO-OP**: `Navbar.module.css` has
  carried exactly that value since PF-79, identical to all five sections.
  The inset was never the problem; where the max-width sat was.

  **Second pass, after seeing it live: the max-width is GONE.** The owner
  wanted the logo further LEFT and ADMIN further RIGHT than the 1240px
  column allows. The header now spans the viewport with the padding alone
  holding the inset. Measured:

  | viewport | logo left | ADMIN gap from right edge | section column starts |
  | --- | --- | --- | --- |
  | 1920 | **40** | **40** | 340 |
  | 1600 | **40** | **40** | 180 |
  | 1440 | **40** | **40** | 100 |
  | 1280 | 40 | 40 | 40 |
  | 1024 | 40 | 40 | 40 |
  | 768 | 30.7 | *(nav hidden)* | 30.7 |
  | 375 | 16 | *(nav hidden)* | 16 |

  **⚠️ THE CONSEQUENCE, ACCEPTED: above ~1320px the header no longer
  aligns with section content** — at 1920px the logo sits at 40px where
  the hero's text starts at 340px, a 300px divergence **by design**. This
  is full-bleed chrome over a centred content column, and it is the
  OPPOSITE of what the first pass existed for. **Do not "restore" the
  max-width to fix the alignment; that is the thing that was rejected.**
  Below ~1320px the column is viewport-bound anyway and the two still
  line up exactly, so the divergence only opens on wide screens.

  Horizontal only in both passes — `--header-h` re-measured at **71px**
  after each.

- **ADMIN is isolated as chrome, in `--muted`, NOT `--muted2`
  (2026-08-22, owner-requested; ink corrected here and the correction
  accepted).** ADMIN is an owner-only entrance with no value to a
  visitor, so it reads as chrome rather than navigation: the pill drops
  its accent fill, accent border, glow `text-shadow` and glowing dot for
  a quiet `rgba(var(--ln),.18)` outline on transparent, and sits **32px
  clear** of the theme toggle at the far right of a full-bleed header.

  **⚠️ `.adminDivider` was BUILT AND THEN REMOVED the same day.** A
  second 1px rule (`rgba(var(--ln),.16)`, `margin: 0 16px`) between the
  toggle and ADMIN was asked for, shipped, and then judged one separator
  too many: the row read as `[nav] | [toggle] | [ADMIN]`, which **boxed
  the toggle in** rather than setting ADMIN apart. The isolation is now
  pure whitespace — 36px of measured clear space, MORE than the divider
  version gave, with one less element.

  **⚠️ `.divider` STAYS, and the two are easy to conflate.** That one is
  the PROTOTYPE'S own (line 74) and sits on the **LEFT** of the toggle;
  the removed one was on the **RIGHT**. Check which side you are looking
  at before deleting one. Verified live: exactly **1** vertical rule in
  the nav. Guarded as an absence plus a count, because "add a divider
  before ADMIN" is a natural idea that was already tried.

  **Hover is UNCHANGED** — it returns to the accent fill, and the dot
  follows the label into `--accInk` so the pill reads as one object.

  **⚠️ THE REQUESTED `--muted2` WAS NOT USED, AND THIS IS A DEVIATION
  FROM THE REQUEST RATHER THAN FROM THE DESIGN.** It fails AA in dark
  theme. Measured on this exact node against the header's own composited
  backdrop — not inherited from PF-83's About finding, which is a
  different surface:

  | | dark, backdrop `rgb(9,15,29)` | light, backdrop `rgb(230,217,197)` |
  | --- | --- | --- |
  | `--muted2` #6b7891 / #4f5d76 — as requested | **4.31 ✗ FAILS** | 4.77 ✅ |
  | `--muted` #93a0b8 / #45536d — **shipped** | **7.27** ✅ | **5.56** ✅ |

  This link is 11.5px **bold**, below the 18.66px large-text threshold,
  so AA wants 4.5:1. PF-83 closed the site at **zero** AA failures in
  both themes; `--muted2` here would have *authored* a new one rather
  than inherited one, which is a different and worse thing. So **the
  isolation comes from FORM — outline instead of fill — not from darker
  ink.** Note this is the same token failing in the same theme for the
  third time (About's stat labels, the Blog compact-row meta, now this):
  `--muted2` on a dark ground at a small size is a recurring trap, and
  `--muted` is the one-step-lighter answer each time.

  **⚠️ THE REQUESTED `margin-left: auto` WAS NOT USED EITHER, because it
  is a silent no-op in this layout.** `.inner` is
  `justify-content: space-between` with two children and `.nav` is
  content-sized, so there is no free space *inside* `.nav` for `auto` to
  absorb. It parses, ships, and does nothing. An inert declaration is
  worse than no declaration: the next reader treats it as load-bearing
  and builds around it. `.adminDivider` and its 20px of clear space are
  what actually separate ADMIN. **Do not add it back.**

  **ADMIN stays LAST in the DOM, on every route.** PF-83 specified and
  verified skip → logo → nav links → CONTACT → toggle → ADMIN. The
  divider moves it on screen without moving it in the sequence. Guarded
  across `/`, `/blog` and a 404 path.

- **The theme toggle is a sun/moon icon button, replacing the
  prototype's 30px switch (2026-08-22, owner-requested).** 44×44
  interactive area, 18px icon, `stroke-width: 1.75`, `--muted` at rest,
  `--acc` on hover. **The icon shows the DESTINATION, not the current
  state** — light theme shows a moon, dark shows a sun. Removed with the
  switch: `.track`, `.knob`, the `:global(html[data-theme='light'])
  .knob` 13px slide, and `.label`. `--acc2`/`--acc2rgb` now have **no
  component consumer at all**; they stay in `tokens.css` because the
  prototype still uses them and the Blog/Admin screens are unbuilt.

  **⚠️ 44×44 is chosen to EQUAL the logo, not to be a generous touch
  target.** The header's height is set by its tallest child, and
  12 + **44** + 12 + 2 + 1 = 71 = `--header-h`, which every section's
  `scroll-margin-top` reads. A 48px target would move `--header-h` and
  therefore every anchor jump on the site. Measured after the change:
  `document.querySelector('header').getBoundingClientRect().height` is
  **71**, toggle box **44×44**, logo **44×44**. `flex: none` keeps the
  row from compressing it below 44 silently. Re-measure before enlarging.

  **⚠️ The sun GLOWS, and the glow is THEME-SCOPED (owner-requested,
  second pass 2026-08-22).** In dark theme the sun is lit at rest and
  flares on hover; in light theme the moon has no glow at any state and
  **darkens** on hover instead. Measured on the production build, with
  the pointer parked off the control for the rest reading:

  | | rest | hover |
  | --- | --- | --- |
  | DARK (sun) | `rgb(252,163,17)` + `drop-shadow(0 0 6px ….55)` | same colour + `drop-shadow(0 0 11px ….85)`, bg `rgba(252,163,17,.12)` |
  | LIGHT (moon) | `rgb(69,83,109)` (`--muted`), `filter: none` | `rgb(11,18,32)` (`--strong`), `filter: none`, bg `rgba(20,33,61,.08)` |

  Non-text contrast against the header backdrop: **9.48 dark / 5.56
  light**, both clear of the 3:1 a UI control needs.

  Three things are load-bearing:

  - **Scoping is the whole of it.** `--acc` is amber `#FCA311` in dark
    and **brown `#7E4800`** in light, so one unscoped glow rule paints a
    brown smudge behind the moon — valid CSS, no error, reads as a
    rendering artefact. Exactly the trap that forced the terminal caret
    to become a literal hex. Both themes are named explicitly, and dark
    is a REAL attribute (`index.html:31`, `theme.js:63`), never an absent
    default — had it been implicit, `[data-theme='dark']` would match
    nothing and the glow would silently never appear.
  - **`:global(html[data-theme='…'])` wins on SPECIFICITY, (0,2,0)
    against the base rule's (0,1,0)** — not on emission order. Equal
    specificity resolving on bundle order is the tie that has bitten this
    project six times; this does not add a seventh.
  - **`drop-shadow`, never `box-shadow`.** The button is a 44px round hit
    area around an 18px icon, so `box-shadow` would halo a mostly-empty
    disc. `drop-shadow` follows the SVG's own alpha, so the light comes
    off the sun's rays. Guarded.

  The glow is **static, not animated** — it is `filter`, transitioned at
  .25s alongside colour and background, so it needs no reduced-motion
  gate and `motion.css` collapses the transition for free. A pulsing
  variant (`glowpulse` already exists, and the CONTACT pill uses it) was
  NOT built: "glow like a sun" reads as steady radiance, and a pulse
  would be autoplaying motion needing its own gate.

  **⚠️ The icon SHAPES have no design source** — the prototype has no
  icon here at all. Crescent moon and sun-with-rays is the conventional
  pairing and is what shipped; it is **owner-decidable rather than
  settled**, and swapping either shape touches nothing but two `<path>`
  strings in `ThemeToggle.jsx`.

  **⚠️ `themeModeLabel()` was DELETED, and NOT for the reason originally
  given.** The stated concern was that a destination-showing icon would
  contradict a state-naming label. It would not have: the function
  already named the destination — `themeModeLabel('dark')` returned
  `'LIGHT MODE'`, and the aria-label was already `Switch to Light
  theme`, both matching the prototype's own `themeLabel` (line 1113).
  Nothing disagreed. The real consequence of going icon-only is that it
  lost its **only** consumer while its two tests in
  `utils/__tests__/theme.test.js` would have stayed green forever,
  because a unit test imports the module directly — the `useTypewriter`
  shape this file documents. Deleted **with its tests** rather than left
  as a fifth orphan for cutover. `toggleLabel()` STAYS; it still
  composes the aria-label.

  **`aria-pressed` was dropped too.** A button whose accessible name is
  already the action ("Switch to dark theme") plus `aria-pressed`
  announces an action AND a state pointing opposite directions.
  Name-changes-on-activate and `aria-pressed` are alternative patterns
  for the same thing; running both is the bug. No test asserted it.

- **The navbar is route-aware (2026-08-22).** A LIVE BUG, not a
  preference: `App.jsx` mounts `<Navbar />` on `path="*"`, so it rendered
  on `NotFoundPage` and on `/blog` with six bare-hash links that resolve
  to nothing off the home page. PF-86 then pointed five Blog-teaser links
  at `/blog`, which has no route — putting the dead chrome **two clicks
  from the home page**.

  | route | brand | links |
  | --- | --- | --- |
  | `/` | `#hero` | `#about #skills #projects #blog` · `#contact` — **unchanged** |
  | `/blog*` | `/?nosplash=1` | `/?nosplash=1#projects` · `/?nosplash=1#about` · `← PORTFOLIO` |
  | anything else | `/?nosplash=1` | the portfolio set, absolute |

  **On `/` the hashes are returned unchanged**, deliberately — e2e's
  `a[href="#about"]` selectors depend on it, and there is a dedicated
  regression test saying so.

  **⚠️ `?nosplash=1` is the PROTOTYPE'S OWN mechanism**, on all five of
  `Blog.dc.html`'s cross-screen hrefs (lines 45, 51, 52, 53, 60), and
  `shouldShowSplash()` already reads it. Without it, returning home
  replays the ~5.65s splash *over* the anchor jump while
  `initialReady={false}` holds every reveal. Stripping the param from the
  address bar after mount is an available follow-up, not a defect.

  **⚠️ Do NOT replace it with a module-scoped flag SET AT MOUNT.**
  StrictMode's simulated remount sets it on the first mount and suppresses
  the splash on the second, so the splash never appears in development at
  all — the same dev-only footgun class as the `setReady(true)`-on-unmount
  safety net `SplashProvider` warns about.

  ⚠️ **NARROWED BY PF-106 (2026-09-06): the mount TIME was the problem,
  not the module scope.** There is now a module-scoped
  `shownThisDocument` flag in `utils/splash.js` — see the PF-106 entry
  below — and it is safe because it is set from `Splash.jsx`'s `finish()`,
  ~4.5s in. StrictMode tears the discarded first mount down within
  milliseconds and its effect cleanup clears every pending timer, so
  `finish()` never runs on it. Verified by driving the dev server, since a
  green unit suite cannot see a dev-only double mount.

  **On `/blog*` the nav WAS the Blog prototype's own content**,
  transcribed from `Blog.dc.html` lines 50-61: PROJECTS · ABOUT ·
  `← PORTFOLIO` (glowpulse pill, replacing CONTACT) · divider · toggle ·
  ADMIN. No BLOG link — you are on it. ~~**This is the one part of the
  2026-08-22 navbar rework that is transcription rather than
  deviation.**~~

  ⚠️ **THAT SENTENCE IS NO LONGER TRUE — SUPERSEDED BY PF-103
  (owner-requested, 2026-09-05).** The blog nav is now
  **ABOUT · SKILLS · PROJECTS · CONTACT · `← GO BACK`** · divider ·
  toggle · ADMIN — the portfolio's own sections, left to right, so a
  reader on `/blog` reaches any of them in one hop instead of two. See
  the sanctioned-deviation entry below. Restoring the prototype's
  two-link set to "fix" the mismatch is the thing that was rejected.
  It renders today over `NotFoundPage`, since `/blog` has no route until
  Sprint 13; blog chrome over a 404 is strictly better than portfolio
  chrome whose every link is dead.

  **⚠️ React Router v7 does NOT scroll to a hash** — it performs the
  navigation and ignores the fragment, so `<Link to="/#about">` changes
  the URL and leaves the viewport at the top. Nothing else in this repo
  handled one; `ScrollToTop.jsx` is a scroll-to-top BUTTON, not a route
  effect. `components/layout/ScrollToHash.jsx` fills the gap. A plain
  `<a href>` was rejected: a full document load discards the TanStack
  Query cache and re-fetches the two unoptimised hero images
  (1.4MB + 2.3MB).

  **⚠️ `navModel()`/`isBlogPath()` live in `utils/nav.js`, NOT in
  `Navbar.jsx`.** Same rule that puts contexts in their own module —
  `react-refresh/only-export-components` fails CI at
  `--max-warnings=0` when one file exports both a component and a plain
  function. This cost a lint cycle; it is the third time that rule has
  bitten this project.

  **⚠️ PF-83's "8 focusables" in the mobile overlay is now PER-ROUTE,
  not a constant.** Measured at 375px:

  | route | focusables |
  | --- | --- |
  | `/` | **8** — ×, ABOUT, SKILLS, PROJECTS, BLOG, CONTACT, toggle, ADMIN |
  | `/blog` | **6** — ×, PROJECTS, ABOUT, ← PORTFOLIO, toggle, ADMIN |

  Both: Tab and Shift+Tab cycle a full lap plus three without leaking,
  Escape closes, focus returns to the hamburger. The trap BEHAVIOUR is
  what is guarded, since `Navbar.test.jsx` re-queries the focusable set
  from the DOM rather than hardcoding a count.

- **`ScrollToHash` is gated on splash readiness and passes NO `behavior`
  (2026-08-22).** Two details, both load-bearing and both measured.

  **The splash gate.** A cold link to `/#projects` with no `?nosplash`
  mounts the splash AND wants to scroll. Ungated, the page scrolls behind
  a z-index-100 overlay while every reveal is still held by
  `initialReady={false}`. It reads `useSplashReady()`, which **fails open
  outside a provider** — so it is mounted **inside `SplashProvider` in
  `HomePage.jsx`, not in `App.jsx`**. An App-level mount would compile,
  render and silently skip the gate. Every hash target on this site is a
  section of that page anyway.

  Traced on the production build, `/#projects` with the splash running:

  | t | scrollY | splash up | reveals in |
  | --- | --- | --- | --- |
  | 44ms | 0 | yes | 0 |
  | 4914ms | 2 | yes | 20 |
  | 5218ms | 1933 | yes | 38 |
  | 5680ms | 2713 | yes | 44 |
  | 5831ms | **2723** | **no** | 44 |

  Final `#projects.top` = **70.83px**. Under
  `prefers-reduced-motion: reduce` the same URL lands at 2723 by
  **216ms** with no splash at all.

  **⚠️ The scroll runs DURING the splash's exit, not after it, and that
  is correct rather than sloppy.** `ready` flips 320ms into the 1s exit —
  by design, so reveals begin while the splash slides away and the page
  is not static when uncovered. The scroll simply rides the same gate.
  What the user sees: splash fades and slides up, the hero is briefly
  visible through it, the page scrolls to Projects as the splash clears.
  It lands correctly and nothing overlaps wrongly. **The debatable part,
  recorded rather than decided: the hero's entrance reveals fire and are
  immediately scrolled past.** If that is ever judged wrong, the fix is
  to gate on splash *unmount* rather than on `ready` — one condition, not
  a redesign. Do not disable the gate.

  **No `behavior` argument.** Omitting it makes `scrollIntoView()`
  inherit the root's computed `scroll-behavior` — `smooth` normally,
  `auto` under reduced motion, via `motion.css`'s ROOT-ELEMENT override.
  That override exists because `html[data-motion="reduced"] *` is a
  descendant selector and cannot reach `<html>` itself; **it has
  regressed once already**, so `ScrollToHash.test.jsx` re-asserts it
  rather than trusting `styles/__tests__/motion.test.js` alone. Passing
  `{ behavior: 'smooth' }` would animate the jump for exactly the users
  who asked it not to, invisibly to anyone not testing with reduce on.
  Guarded on the ARGUMENT, because jsdom implements no scrolling at all.

  **⚠️ PF-88 added a per-navigation guard, and it is not defensive.**
  `splashReady` is a dependency, so the effect re-runs every time the
  gate opens — and the footer's REPLAY INTRO button now closes and
  reopens it mid-session. Without the guard a visitor sitting at
  `/#projects` who clicks replay gets the scroll-to-top, the whole
  ~5.65s splash, and then a silent yank back down to `#projects` the
  instant the gate reopens. It records the react-router navigation `key`
  it actually scrolled for. Keyed on `key` rather than `hash`, so
  clicking the same hash twice still re-scrolls; and marked **inside the
  rAF, after the scroll**, because StrictMode cancels the first mount's
  rAF and an early mark would leave the second mount refusing to scroll
  at all. Both directions mutation-tested.

- **Contact's accent glow layer is removed (2026-08-22,
  owner-requested).** The prototype's line 490 — an `aria-hidden`
  absolute child, `top:-60px; left:50%; translateX(-50%)`,
  `min(90%,900px)` × 300px, `radial-gradient(ellipse at center,
  rgba(252,163,17,.16), transparent 70%)` — is gone from `#contact`.

  **⚠️ This one is worth reading as a REASONING failure, not just a
  preference.** PF-87 built it deliberately and argued to keep it, on
  the grounds that the 2026-08-18 wash removal was about *opaque ground
  tints producing stacked-panel banding*, and that an ADDITIVE amber
  bloom is a different kind of thing — the same distinction that
  correctly saved Blog's `.sweep` and About's `.portraitFade`. The
  ticket agreed and recommended keeping it.

  The distinction was real and the conclusion was still wrong, because
  it ignored a value sitting two lines above it in the same rule.
  **`overflow: hidden` on the section clips the 300px box**, so the
  gradient's soft edges terminate in hard horizontal and vertical
  seams. What renders is not a bloom bleeding into the star field; it
  is a faint yellow RECTANGLE with visible edges — precisely the
  panel look the wash removal exists to prevent. The owner saw it live
  and said so.

  **The lesson: "additive vs opaque" is a property of the gradient;
  "reads as a panel" is a property of the rendered box.** A clip turns
  the first into the second, and no amount of reading the gradient's
  alpha will show that. This is the ungated-hover mistake in a new
  costume — an argument from one property of a rule, when a neighbouring
  property changed what it meant.

  Three things to keep straight, the same shape as the splash scan
  lines, the About caption and the Blog ghost numeral:
  - The **element** is gone, not its background. A background-less
    absolute div still sits in the section's top-centre and is still
    walked by anything reading the DOM.
  - **`overflow: hidden` STAYS.** It is the prototype's own declaration
    (line 489), independent of the layer it happened to clip, and
    nothing else in the section overflows. Deleting it as "the other
    half" trades an untranscribed value for no visible change. Guarded
    explicitly, because the pairing PF-87's own comment described makes
    it a natural thing to sweep up.
  - The **section wash** (line 489's `background`) was already out under
    the 2026-08-18 decision. Two separate removals, one section.

  Verified after: all six sections report `background-image: none` /
  `rgba(0,0,0,0)` in both themes, and `#contact` reports **zero**
  aria-hidden absolute children painting a gradient. The layers that
  remain elsewhere — Hero's portrait glow and four drift blobs, About's
  `.portraitFade` and sweep, Blog's card sweep — are all CONTENT layers
  bound to a specific element, not section-spanning bands, and none was
  touched.
  ⚠️ **About's sweep in that list is STALE as of 2026-09-07** — removed at
  the owner's request; see the entry at the end of this file. The point the
  sentence makes still holds for the rest, and `.portraitFade` is very much
  still there.

  Guarded as an absence **three ways** — no `.glow` rule, no
  aria-hidden absolute child, no `radial-gradient` anywhere in the
  module — plus a fourth pinning `overflow: hidden`. Via postcss and the
  DOM, never a text search: the module documents the removed
  declarations in prose exactly where the rule used to be. Five
  mutations, each caught by a different guard: full restore, CSS-only,
  element-only, the gradient smuggled onto the section itself, and
  `overflow` swept up with it.

- **The Blog featured card's ghost numeral is removed (2026-08-22,
  owner-requested).** The prototype's translucent `01` — `top: -30px;
  right: -10px`, Anton `clamp(120px,17vw,190px)`,
  `rgba(252,163,17,.09)`, line 429 — is gone from the home teaser, and
  the `/blog` index inherits the removal when Sprint 13 builds it.

  Three things to keep straight, the same shape as the splash scan lines
  and the About caption:
  - The **element** is gone, not its opacity. A zero-opacity span still
    occupies the corner and is still walked by anything reading the DOM.
  - **`.sweep` STAYS.** It is a *different* absolute child of the same
    card — the 9s sheen at `background-size: 100% 320%` — and is not what
    was objected to. This is the trap that nearly took `.scanTexture`
    with the scan lines and `.portraitFade` with the caption. Verified
    after: the card has **1** absolute child, and it reports one running
    `sweep` at 9000ms.
  - **The compact-row numerals 02/03/04 STAY**, as does the reading
    view's meta number. Only the big one was objected to. Verified live.

  Guarded as an **absence** three ways — no element, no bare "01" text,
  no `.ghostNumeral` selector — **via postcss, not a text search**, since
  the module documents the removed declarations in prose exactly where
  the rule used to be. All three mutations caught.

- **PF-106 — the splash plays ONCE PER DOCUMENT LOAD (owner-requested
  2026-09-06).** The rule, in the owner's words: *"opens the browser and
  first open should play, and when hit the refresh button in the main page
  should replay. Nothing else."*

  | arriving at `/` | splash |
  | --- | --- |
  | first open | **plays** |
  | refresh on the home page | **plays** |
  | browser Back from `/blog` | no |
  | any nav link from `/blog` | no |

  **Mechanism: a module-scoped `shownThisDocument` in `utils/splash.js`**,
  set from `Splash.jsx`'s `finish()`. Module scope IS the mechanism, not an
  implementation detail — the variable lives exactly as long as the
  document, so a refresh re-evaluates the module and replays for free while
  a client-side navigation finds it already true. Set at COMPLETION, which
  is also why SKIP counts as seen.

  ⚠️ **NEITHER THE URL NOR THE HISTORY ENTRY CAN DO THIS JOB.**
  `location.key === 'default'` looks like a clean stateless test for "the
  initial render of this document" and is not. Measured in the running app:

  ```
  initial load of "/"      history.state = { idx: 0 }          no key
  click through to /blog   history.state = { idx: 1, key: … }
  browser Back to "/"      history.state = { idx: 0 }          no key
  ```

  The home entry after a Back is identical to the initial load, so that
  gate replays the splash on exactly the journey this fixes.
  `history.state.idx` fails the same way.

  ⚠️ **`sessionStorage` was also rejected** — it survives a reload, so
  refresh would be the one journey that did NOT replay.

  **`HomePage` now strips `?nosplash` from the address bar on mount**
  (`replaceState`, keeping pathname and hash). This is load-bearing, not
  tidying: every nav link on `/blog` points at `/?nosplash=1`, so without
  the strip a refresh would replay on a hand-typed `/` and silently not on
  the URL the site's own navigation produces. It runs after `showSplash` is
  frozen, so it cannot affect its own render's decision.

  ⚠️ **Removing `?nosplash=1` from the nav hrefs instead was rejected.** It
  would also make refresh work and would delete code rather than add it —
  but a visitor who lands on `/blog` first would then get the full 4.5s
  intro on **GO BACK**, which is the "splash over the anchor jump" the
  2026-08-22 navbar decision exists to prevent. Consequence: two E2E URL
  assertions now expect `/#projects` rather than `/?nosplash=1#projects`.

  Consistent with PF-88's removal of REPLAY INTRO — *"no one want to replay
  that splash when in the website"* — so **no replay control was added**,
  and none is needed: a new tab or a refresh is the way back.

- **PF-105 — several tag chips can be selected, and they AND together
  (owner decision 2026-09-06).** A post must carry **every** selected tag.
  `?tag=Docker&tag=DevOps`, repeated params, `$and` of one anchored
  case-insensitive regex per tag in `buildMatch`.

  ⚠️ **OR was recommended first and was WRONG.** The argument for it was
  that AND empties the page at this size — measured, `React + Java` → 0.
  The owner pushed back that selecting two tags means wanting both, and the
  same measurement cuts the other way: under OR, `Docker + DevOps` returns
  **3 of 4 posts**, so the filter barely filters. Neither semantic is
  comfortable on a four-post blog; AND is the one that matches intent, and
  its failure mode is fixable where OR's is not.

  **`$and`, deliberately NOT `$all`.** `$all` reads shorter but its
  behaviour with regex elements is inconsistent across MongoDB versions,
  and each arm has to stay a regex to keep PF-96's anchoring — `React` must
  not match `React Native`, re-asserted for the array branch because it is
  a different code path, not the same one reused.

- **PF-105 — a chip that would return zero results is DISABLED, so the row
  cannot build an empty page.** Derived during render from `everyPost`, the
  unfiltered list the count pill already fetches — no extra request.

  ⚠️ **This NARROWS PF-98's "the chip row must not shrink as you filter"
  rather than reversing it.** That decision exists because a visitor should
  not watch their own options disappear. Every chip still renders, in
  place, readable; only activation goes away. Verified against the live API
  across all 11 pool tags: every dimmed chip really returns 0 and every
  enabled one really returns ≥ 1, both directions represented.

  - ⚠️ **It must read `everyPost`, never `list`.** `list` is already
    filtered, so a rule built on it disables nearly every chip the moment a
    filter narrows the results.
  - ⚠️ **`!isSelected(label)` is load-bearing and looks redundant.** In any
    reachable state a selected chip trivially matches, so the obvious test
    cannot tell the guard is doing anything — mutation-tested, removing it
    left the suite green. It earns its place only for a combination the row
    can no longer build but a URL still can (`?tag=Docker&tag=Java`), where
    without it every chip including the selected ones is disabled and the
    visitor cannot undo either half of their own filter.
  - Nothing is disabled while `everyPost` is loading. Dimming the whole row
    during a cold load is worse than dimming none of it.

- **PF-105 — the dimmed chip's look comes from LOSING ITS SHAPE, not from
  fading the label.** `background: none`, `border-color: transparent`,
  `opacity: .72`.

  ⚠️ **`opacity: .38` alone was the first attempt and it was wrong.**
  Composited against the real page it measured **1.86 light / 1.21 dark** —
  the tag name was effectively invisible, which destroys the entire
  justification above for dimming instead of removing. `.72` measures
  **3.41 light / 4.36 dark**, clearing WCAG's 3.0 bar for a user-interface
  component in the worse theme; light sets the floor.

  ⚠️ WCAG 1.4.3 **exempts** inactive controls from the contrast minimum, so
  this beats the standard rather than meeting it — which is exactly why it
  is pinned in `BlogPage.test.jsx`: nothing else would fail if it regressed.

  ⚠️ `.chip:hover` still matches a **disabled** button (`:hover` does not
  care about `disabled`), so the hover lift is cancelled explicitly. Without
  that the chip rises and lights its border while being unclickable.

- **PF-105 — CLEAR ALL is `var(--danger)` (owner-requested 2026-09-06).**
  The design system's only sanctioned red, `#f87171` dark / `#B4231F` light,
  already read by Contact's `.errorText`. Measured on this surface: **7.32
  dark / 5.38 light**, both clearing the 4.5 that 10.5px text needs.

  **Hover keeps the red** and thickens the underline instead of switching to
  `--acc` — losing the red at the moment of committing would read as the
  warning being withdrawn, and a thickness change is not colour-only
  feedback.

  ⚠️ **Do NOT reach for the admin panel's reds.** `#dc2626`, `#f87171` and
  `rgba(239,68,68,…)` there are hardcoded Phase 1 literals that do not flip
  with the theme; `/admin`'s contrast is PF-100's, outside PF-91's scope.

- **PF-104 — `?q=` SEARCHES THE WHOLE POST, not just title/excerpt/tags
  (owner-requested 2026-09-06).** `buildMatch`'s `$or` now carries
  `sections.heading`, `sections.body` and `sections.bullets` alongside the
  original three.

  ⚠️ **This REVERSES PF-96**, which restricted the query to the design's own
  client-side filter (`Blog.dc.html:537-546`) on the reasoning that "the
  design is the authority for behaviour a visitor can observe". The owner's
  requirement is that any word belonging to a post finds it — which the
  prototype's own placeholder, "Search posts, tags, tools…", already
  implies. **Do not narrow it back to match the frozen export.**

  ⚠️ `blog.query.test.js`'s `does not match section body text` was PF-96's
  deliberate tripwire for exactly this change. It is now
  `matches section body text` and asserts the opposite. Its fixture uses the
  PHRASE `Charlie body text` — the bare word `Charlie` is in that post's
  title too, so it could not tell the two rules apart.

  **The deprecated `content` string is deliberately NOT searched** and a test
  pins that absence. No row has ever carried one.

  **Cost, accepted and recorded rather than discovered later:** no text index
  and none on `sections`, so this is a collection scan with a regex per array
  element. Irrelevant at four posts. Past a few hundred, a `$text` index is
  the move — and note it changes semantics from substring to whole-word
  stemming, so it is a visible behaviour change, not a drop-in.

- **PF-104 — `publishedAt` IS stamped at publish time (2026-09-06).**
  One line in `applyDerivedFields`:
  `if (doc.published && doc.publishedAt == null) doc.publishedAt = new Date()`.

  ⚠️ `blogQuery.js` recorded this as **rejected** — but rejected *as a
  replacement for the `$ifNull` fallback*, not as a feature. Both now exist,
  deliberately: the stamp fixes posts going forward, the fallback still
  covers every row written before it existed. That header has been rewritten;
  do not read the old note as still standing.

  **The defect it fixes:** nothing on the server ever wrote `publishedAt`.
  `togglePublish` flipped only the boolean, so a draft created in January and
  published in September fell back to its January `createdAt` and appeared as
  an old post the moment it went live.

  - **Unpublishing does NOT clear it** — a post that briefly returns to draft
    for an edit must not jump to the top of the list on republish.
  - **`== null` and not `!doc.publishedAt`** — that is what keeps seed.js's
    and migration 005's explicit dates from being overwritten on any save.
  - ⚠️ **In `applyDerivedFields`, not a new `pre('save')`.** That function
    already runs from both existing hooks, so one line covers create,
    toggle and update. A second hook beside them is the PF-95 mistake.

- **PF-104 — card dates show the FULL date, and `formatMonth` is now
  `formatDate` (owner-requested 2026-09-06).** `14 JUL 2026`, not the
  prototype's `JUL 2026`.

  - **`day: '2-digit'`, not `'numeric'`** — the dates stack down the grid in
    mono at .12em, so `4 MAY` beside `14 JUL` is a visibly ragged column.
  - **The rename is part of the change.** A function called `formatMonth`
    returning a full date is a name that lies.
  - **BOTH consumers changed** — `/blog` and the home-page teaser. Two date
    formats for the same posts on one site reads as a defect.
  - ⚠️ The `en-GB` pin and the reader's-timezone caveat are unchanged, but
    the caveat now **shows up more often**: an instant near midnight UTC
    renders as a different DAY either side of the date line, where before
    only a month boundary exposed it. Still a product call, not a bug.

- **PF-104 — `/blog` has three clearing affordances, and the active chip
  toggles off (owner-requested 2026-09-06).** None of this is in the
  prototype, which has the same gap.

  1. A `×` inside the search field, only while there is text to clear. It
     returns focus to the input.
  2. **Clicking the ACTIVE chip clears the tag.** Previously it re-set the
     same value and the only route back was the separate `All` chip.
  3. An always-visible active-filter summary with `CLEAR ALL`, reusing the
     existing `clearFilters`. Before this, `RESET FILTERS` rendered **only
     inside the empty state**, so a visitor looking at results had no
     visible way to clear anything.

  **The search row is now a real `<form role="search">`** so Enter submits
  natively and the magnifier is a `type="submit"` button; `onSubmit` flushes
  the 300 ms debounce rather than duplicating it. ⚠️ **This makes every
  chip's `type="button"` LOAD-BEARING** — PF-98 wrote them that way on
  principle when no form existed, and without it a chip click would now
  submit.

  **The filtered empty state names the term** — `No posts match "docker"
  tagged DEVOPS.` — built from the URL's `q`/`tag`, never from the input's
  draft state, so it cannot name a half-typed word nobody searched for.
  ⚠️ **Inline with `role="status"`, deliberately NOT a modal** despite the
  request for a pop-up: search is live, so typing `docker` passes through
  `d`, `do`, `doc`… and a dialog would fire on almost every keystroke.

- **PF-104 — the `/blog` card numeral is 56px, clearing the title.**
  Supersedes PF-103's 86px. Measured: ink 1.94px inside the card, clearing
  `.cardTitle` by 5.86px. `top: -2px` and `overflow: hidden` are unchanged
  from PF-103 — see that entry for why the clip stays.

- **PF-103 — the `/blog` grid numerals sit FULLY INSIDE the card
  (owner-requested 2026-09-05).** `.cardNumeral`'s `top` is **`-2px`**,
  not `Blog.dc.html:180`'s **`-18px`**.

  **Why it is a deviation and not a transcription fix:** the prototype
  clips the digits exactly as this page did. `overflow: hidden` on the
  card is the prototype's own (`Blog.dc.html:179`) and **STAYS** — the
  fix moves the numeral, it does not remove the clip. Sweeping the
  `overflow` up with it is the same shape of mistake as taking
  `.scanTexture` with the splash scan lines.

  **Measured in Chrome before the change, and this is the number that
  justifies the value:** Anton at 86px puts the digit ink **4.42px below
  the span's box top**, so `-18px` left the ink top **13.58px above the
  card's top edge**, slicing 13.58 of a **75.25px** glyph — about **18%
  of every numeral**. At `-2px` the ink sits **3.42px inside** the card
  (the extra 1px is the card's border).

  ⚠️ **Deliberately not `-4.42px` (flush).** Re-measured across the whole
  font stack: `Anton Fallback` puts the ink 14.1px down and `Arial
  Narrow` 12.19px, so every fallback lands further inside — but a flush
  value would have no margin at all if metrics shift. Verified live: all
  three cards fully visible, ink bottom and right edge inside the card,
  identical in both themes.

  Guarded in `BlogPage.test.jsx` via **postcss** (the module documents the
  old value in prose exactly where the rule sits), asserting `top`,
  `right`, `font-size`, `line-height` **and** `.card`'s `overflow:
  hidden` together. Both mutations caught: restoring `-18px`, and
  deleting the clip instead of moving the numeral.

- **PF-103 — the `/blog` nav is the portfolio's own sections
  (owner-requested 2026-09-05).** **ABOUT · SKILLS · PROJECTS · CONTACT**,
  left to right, then the glowpulse pill relabelled **`← GO BACK`**
  (same slot, same `/?nosplash=1` href), divider, toggle, ADMIN.

  - **No BLOG link** — you are on it. Unchanged from before.
  - **CONTACT is a plain link here**, where on `/` it is the pill. So
    `/blog` now carries both a CONTACT navLink and a `.contactPill`
    labelled GO BACK. ⚠️ **`.contactPill` is deliberately NOT renamed** —
    the rename touches `Navbar.jsx`, `.overlayContactPill` and guarded
    tests for zero user-visible change. It is the nav's one accent pill,
    whatever `navModel()` labels it. Commented at the class.
  - Built from `SECTIONS` with `blog` filtered out and `contact`
    appended, hrefs via `sectionHref()` — **not** four hand-written
    strings, so `?nosplash=1` stays expressed once.
  - ⚠️ **The mobile overlay focusable count for `/blog` is now 8, was
    6.** It coincidentally equals `/`'s count again; the two are asserted
    separately so they stay independently wrong-able.

  Verified live: four links in DOM order, zero bare hashes in the
  header, and the pill's `glowpulse` reported **running at 3000ms by
  `getAnimations()`** — the instrument that works, not
  `getComputedStyle`. Mutations caught: label reverted (3 failures),
  link set reverted (5).

- **PF-103 — blog reading times are DERIVED and honest; the pin is a
  separate field (owner decision 2026-09-05).** This settles the
  three-way open question recorded in `sprint-log.md`.

  **The seeded 6 / 7 / 4 / 5 were fiction.** Transcribed from
  `Blog.dc.html` for a design that assumed full-length posts; measured
  with the model's own 200-wpm formula the real bodies are **158 / 123 /
  89 / 64 words**, so every post computes to **1 minute**. Option 1 of
  the three recorded ways out — accept the computed value — plus option
  3, the override.

  - `readingTimeMinutes` is **DERIVED, with exactly one writer**
    (`applyDerivedFields`). A client-supplied value is now **ignored**,
    where PF-95 made it win.
  - **`readingTimeOverride`** (new schema field, `default: null`,
    `min: 1`) is the author's pin. `null` means compute.
  - ⚠️ **Two fields, deliberately.** One field cannot answer "was this
    pinned or computed?", and every reading-time defect here came out of
    that ambiguity — PF-95's two hooks disagreeing, then PF-97 having to
    drop the field from the admin payload because echoing a *computed*
    figure would freeze it forever. With the pin stored separately,
    `postToForm` can round-trip it safely; `readingTimeMinutes` is still
    never sent.
  - The derivation is now **unconditional**. `forceReadingTime` and its
    `isModified` gymnastics are **deleted**. This also fixes a case the
    old condition missed: a **title-only edit** used to leave a stale
    figure, because `sections` had not changed.
  - **Migration `006-blog-reading-time-honest.js`** clears the fiction in
    an existing database. ⚠️ **005 is NOT edited** — it has run in
    production and a migration that has run is frozen.
  - ⚠️ **The live site will show `1 MIN READ` on all four posts, and
    that disagrees with `docs/design/Blog.dc.html`.** Intended. Do not
    "restore" the design's figures.

- **The Blog reading view's "GOT A QUESTION ABOUT THIS BUILD? / EMAIL
  ME →" block is removed (2026-08-22, owner-requested — ⚠️ BUILT
  2026-09-06 in PF-99, after three sprints as a decision with nowhere to
  apply).** The reading view now exists (`frontend/src/pages/
  BlogPostPage.jsx`) and ships without the panel. Guarded in BOTH suites
  — `BlogPostPage.test.jsx` asserts no GOT A QUESTION text, no EMAIL ME
  text and zero `mailto:` links, and `e2e/blog.spec.js` re-asserts the
  first two against the real render — because the frozen export will
  show that panel forever and a fidelity pass reads its absence as a
  transcription bug. `Blog.dc.html:103-106` is the container (`margin-top: 44px`,
  accent-tinted gradient panel, `border: 1px solid rgba(252,163,17,.3)`)
  holding exactly those two children, and nothing else shares it —
  remove container and both children.

  **Consequence, accepted rather than corrected:** prev/next's
  `margin-top: 30px` then collapses against the last section's
  `margin-bottom: 38px`, so the tail gap goes 44px → **38px**. **Do NOT
  add a margin to hold 44px** — that invents a value to preserve a gap
  left by a deleted element, which is the opposite of transcribing the
  design.

  The Contact section's own email route is unaffected; the site still
  offers a way to make contact.


- **Both marquee bands repeat their strip MORE than the prototype's two
  times — footer 12, hero 6 (2026-08-24, raised and owner-approved).**
  A sanctioned deviation, and the fourth entry on the "nothing is
  reduced" list's sibling side: this is an *addition*, so it sits under
  the "never substitute your own judgement, even upward" rule, which is
  why it was raised before shipping rather than fixed quietly.

  **The defect.** `marq` translates the track from `translateX(0)` to
  `translateX(-50%)` **of the track's own width**, so one cycle slides it
  by exactly HALF the copies. The seamlessness requirement is therefore

  ```
  copies ≥ 2 × bandWidth / copyWidth
  ```

  — **not** `copyWidth ≥ bandWidth`, which is the intuitive reading and
  is wrong by a factor of two. With the prototype's two copies, anything
  past `copyWidth` is empty band, and the empty stretch GROWS as the
  track slides. Measured in Chromium on the production build at 1440px:

  | band | one copy | needs | shipped with 2 copies |
  | --- | --- | --- | --- |
  | footer 1440 | 600px | 4.80 | **840px of empty band** at the wrap |
  | hero 1484 | 1297px | 2.29 | **187px** |

  Screenshotted at 25% and 49% of the cycle before and after, not
  reasoned: the "before" band is visibly half empty.

  **The prototype has exactly two `<span>`s in each strip** (lines
  546-547 and 188-189), so this is not a transcription slip — the export
  renders the same hole. The owner chose to fix **both** bands; the
  hero's has been shipping the 187px version since PF-80.

  **⚠️ NO SINGLE COUNT IS CORRECT AT EVERY WIDTH**, same shape as the
  measured placeholder heights in PF-85 and PF-86. `copyWidth` is
  `clamp()`ed so it stops growing while the band keeps going. The counts
  in use are sized past any realistic window, and the coverage is stated
  rather than implied:

  | caller | copies | copy | covers a band up to |
  | --- | --- | --- | --- |
  | footer | 12 | 600px | **3600px** |
  | hero | 6 | 1297px | **3891px** |

  Verified seamless at 3440 · 2560 · 1920 · 1440 · 1280 · 1024 · 768 ·
  600 · 375. Beyond ~3600px the hole returns; raise the count, and use
  `copies/2 × copyWidth` rather than reasoning about it.

  **`copies` MUST STAY EVEN.** An odd count lands mid-copy at the wrap
  and the text visibly jumps once per cycle. Guarded, along with both
  exact counts, in `Marquee.test.jsx` — which also reads both call sites
  as source, because jsdom can measure none of this.

  **The prop defaults to 2**, so any caller that does not pass it is
  byte-identical to the pre-PF-88 component.

  Do NOT "restore" either band to the prototype's two copies to match the
  export; the mismatch is deliberate and is exactly what a fidelity pass
  flags as a bug.

- **Stars drift at `STAR_DRIFT = 0.35`, not the Portfolio prototype's
  0.09 (2026-08-21, owner-set).** The field read as so slow the motion
  was not visible. It was not: `vx`/`vy` seed as
  `(Math.random() - 0.5) * SPREAD`, so mean absolute speed is SPREAD/4
  px per frame — at 0.09 that is **1.35 px/s** at 60fps, i.e. a star
  needs **~17.8 minutes** to cross a 1440px viewport.

  | screen | spread | mean px/s | crosses 1440px |
  | --- | --- | --- | --- |
  | Portfolio Revolution.dc.html | 0.09 | 1.35 | ~17.8 min |
  | Blog.dc.html | 0.08 | 1.20 | ~20.0 min |
  | Admin.dc.html | 0.16 | 2.40 | ~10.0 min |
  | **current** | **0.35** | **5.25** | **~4.6 min** |

  **Tuned by eye in one session: 0.09 → 0.16 → 0.35.** 0.16 was
  proposed and taken first because `Admin.dc.html` runs this same star
  field at exactly that — the one faster value with a design source. On
  screen it still read too slow, and the owner set 0.35 directly.

  **⚠️ 0.35 has NO design source.** It is **3.89×** the Portfolio
  prototype and **2.19×** the fastest the design goes anywhere. That is
  a legitimate owner call — this is their site — but it is an
  aesthetic decision rather than a transcription, and it must not be
  defended as "what Admin does". It isn't.

  **Applies site-wide.** `StarfieldCanvas` is the shared ambient layer,
  so every page built from here on inherits it. That was the intent.

  **Twinkle (`s.t += 0.02 * s.ts`) was deliberately NOT touched** — only
  travel was asked for, and moving one lever at a time keeps the result
  attributable. If the field still reads too static, that 0.02 is the
  next lever, not this one.

  Named `STAR_DRIFT` at the top of `StarfieldCanvas.jsx` beside
  `WEB_LINK_PX`/`WEB_ALPHA`, following their precedent, so the next
  adjustment stays one edit.

  **Verified empirically, not just arithmetically.** A naive
  pixel-change count over a 4s gap reads **identical** at 0.09 and 0.16
  (8989 vs 9087) and is worthless — it **saturates**, because both
  values move a star far past its own ~2px diameter within 4s, so it
  fully vacates its old pixels either way. Freezing the twinkle does
  not help; the metric was never twinkle-bound. Measured at short gaps
  instead, with a **static field as the floor**:

  | `STAR_DRIFT` | changed px @300ms | @600ms |
  | --- | --- | --- |
  | 0 (static control) | 246 | 501 |
  | 0.09 | 3656 | 5026 |
  | 0.16 | 4612 | 6425 |

  The static row is the point, exactly as the 0-vs-61 rAF pair is
  elsewhere in this file: a broken probe also reports "no difference",
  and only the near-zero floor proves the metric responds to drift at
  all. Note the ratio reads ~1.3×, not the arithmetic 1.78× —
  changed-pixel count is a sub-linear proxy for displacement, already
  partly saturated at 300ms. **The speed ratio is exact arithmetic; the
  pixel proxy compresses it.** (Measured while the value was 0.16; 0.35
  was set afterwards and the arithmetic carries.)

  **⚠️ Guarded as "not the prototype's value", NOT as an exact number**
  — `StarfieldCanvas.test.jsx`. These are look-and-feel dials the owner
  re-tunes by eye, and the first version of this guard pinned `0.16`
  exactly, so the owner's very next adjustment turned the suite red for
  no defect. A test that fails on legitimate tuning trains people to
  edit the test without reading it, which destroys the thing it exists
  for. It now asserts direction — `WEB_LINK_PX < 150`, `WEB_ALPHA <
  0.14`, `STAR_DRIFT > 0.09` — plus that `STAR_DRIFT` actually reaches
  both axes, since a declared-but-unused constant is the same silent
  revert by another route. Verified both ways: 0.12/0.16/0.35/0.5 all
  pass, while reverting any constant to its prototype value fails.

  Do NOT "restore" 0.09 to match the Portfolio prototype; the mismatch
  is intentional, and it is exactly what a fidelity pass flags as a bug.

- **The About portrait is a different photograph from the prototype's
  (2026-08-21, owner-requested).** `about-portrait.jpg` (1200×1600, q90,
  798 KB) replaces the prototype's 980×1261 close-up, converted from a
  3024×4032 `about-portrait.heic` kept tracked as the source.

  **⚠️ HEIC is not a web format — only Safari decodes it.** Vite emits
  it without complaint and the `<img>` silently renders nothing in
  Chrome, Firefox and Edge. **Never point an import at the `.heic`.**
  The conversion used `sips` (no `cwebp`/`magick` on this machine, and
  `sips` cannot write WebP here).

  **No CSS changed, and the new image fits better than the old one.**
  `.portraitImg` already forces `aspect-ratio: 3/4`; the new source is
  natively 3:4, so `object-fit: cover` crops **nothing**, where the
  980×1261 PNG was being cropped. **`object-position: 50% 32%` is now
  inert** — do not "clean it up" without re-checking the intrinsic
  ratio, since it becomes load-bearing again the moment a non-3:4
  image is used.

  **⚠️ Two files share the name and only ONE is an orphan:**

  | path | status |
  | --- | --- |
  | `frontend/src/assets/about-portrait.png` | 0 code refs — **orphan**, left in place deliberately |
  | `docs/design/assets/about-portrait.png` | prototype line 202 + DESIGN.md line 27 — **design source, never delete** |

  `alt` was rewritten to `"Parindra Gallage leaning against a classic
  green Mini"`; the old copy described a different photograph.
  `AboutSection.test.jsx`'s `portrait()` helper moved off `alt` matching
  onto the class, so alt copy no longer fails four unrelated parallax
  tests.

  **⚠️ Composition is UNRESOLVED and is the owner's call.** This is an
  environmental shot with the subject small and upper-right, where the
  prototype's is a close-up. Cropping to the face is a composition
  decision and was deliberately not made here.

- **The terminal caret is a literal `#FCA311`, not `var(--acc)`
  (2026-08-21, owner-approved).** The prototype uses the token, which in
  light theme is `#7E4800` — dark brown on the panel's fixed `#0d1117`,
  measuring 2.54:1. The panel is a picture of a terminal and does not
  theme; its other seven body lines are already literal hexes. The literal
  is dark theme's own `--acc`, so dark is byte-identical and light goes
  from 2.54:1 to 9.36:1. Visible in light theme (brown → amber). Same
  shape as About's stat labels: an inherited contrast failure, raised
  rather than quietly transcribed.

  The `➜` line (`var(--faint)`, 3.33/3.12) and the chrome label
  (`#5c677d`, 3.04 both themes) are **NOT** fixed here — they are colour
  decisions and batch into PF-91 as one pass over terminal ink.

  Shipped in PF-85's follow-up; guarded in `ProjectsSection.test.jsx`
  against reversion to the token, with the `blink` animation re-confirmed
  still resolving afterwards.

- **Hover lifts are ungated under `prefers-reduced-motion`
  (2026-08-21, owner-delegated to Claude, decided and recorded here).**
  PF-74's `html[data-motion='reduced'] .reveal { transform: none }`
  (0,2,1) beat every section's `:hover` rule (0,2,0), so Reveal-wrapped
  cards did not respond to the pointer under reduce while `.bigCard` did.

  `motion.css` already collapses transitions under reduce, so an ungated
  lift is an instant resting-state change, not motion — the same category
  as the `border-color` shift beside it, and the same principle that
  leaves `CursorGlow` and the portrait tilt ungated. The prior state was
  incoherent rather than cautious.

  PF-83's audit contract is unweakened: 0 `getAnimations()`, 0 rAF,
  parallax still none, splash still absent — all re-measured against a
  motion-allowed control.

  **Implementation** — `Reveal.module.css`, one rule split into two:

  ```css
  html[data-motion='reduced'] .reveal            { opacity: 1; }
  html[data-motion='reduced'] .reveal:not(:hover) { transform: none; }
  ```

  `opacity` stays unconditional deliberately: hovering must never be able
  to make an element transparent, whatever its `data-reveal` state. The
  transform half is (0,3,1) — `:not(:hover)` contributes its argument's
  (0,1,0) — so it still beats `.reveal[data-type='pop']`'s
  `scale(.25) rotate(-28deg)` (0,2,0) at rest, which is what stops a pop
  element resting shrunk. While hovered it simply does not match, and the
  section's `:hover` inherits the same tie against `.reveal[data-reveal=
  'in']` that already governs it with motion allowed. **One mechanism in
  both modes** is the point, not two.

  **Measured in Chromium on the production build**, hover end states,
  reduce vs motion-allowed:

  | element | reduce | motion allowed |
  | --- | --- | --- |
  | Hero `.rolePill` | `-2px` at 63ms | `-2px` over 0.9s bouncy |
  | Hero `.loudCta` | `-2px` at 37ms | `-2px` over 0.9s bouncy |
  | About `.statCard` | `-4px` at 32ms | `-4px` over 1.05s |
  | Skills `.card` | `-6px` at 36ms | `-6px` over 1.05s |
  | Projects `.card` | `-8px` at 34ms | `-8px` over 1.05s |
  | Projects `.bigCard` | `-8px` at 39ms | `-8px`, **snaps** |

  Under reduce `transition-duration` reads `1e-05s`, so those tens of ms
  are sampling latency, not easing. Motion-allowed timings are unchanged
  from before the split (±6ms of the pre-change run).

  **The audit contract, re-measured, with the control beside it:**

  | check | reduced | motion allowed |
  | --- | --- | --- |
  | `data-motion` | `reduced` | `null` |
  | root `scroll-behavior` | `auto` | `smooth` |
  | splash mounted | false | false |
  | rAF in 1 idle second | **0** | **69** | ⚠️ *not reproducible — see the rAF caveat in Silent failures*
  | `getAnimations()` **running** | **0** | **28** |
  | About portrait transform | `scale(1.02)` resting | `scale(1.1)` + 92.6px parallax |
  | 44 `[data-reveal]`, not at rest | **0** | 10 (below the fold) |

  ⚠️ **`getAnimations()` TOTAL is 1 under reduce, and that is not a
  violation** — it reads 1 in *both* modes, which is what proves it.
  Phase 1's `ScrollToTop.jsx:34` writes `animation: fadeInUp .3s ease
  both` inline; `fill-mode: both` keeps a **finished** animation in the
  list forever. Under reduce it reports `playState: "finished"` at
  `duration: 0.01ms`, i.e. `motion.css` collapsed it correctly. PF-83
  recorded 0 because its probe never scrolled far enough to mount that
  button. **"Is anything moving" is the RUNNING count, not the total** —
  filter on `playState === 'running'`.

  Note `motion.css:70` has carried "Hover transitions KEPT —
  user-initiated and brief" as stated policy since PF-73. This change
  makes the code match the policy; the `.reveal` rule had been silently
  contradicting it for `transform` only. Guarded by four tests in
  `components/motion/__tests__/Reveal.test.jsx`, all mutation-tested —
  merging the rules back, dropping the `:not()`, and hover-scoping the
  opacity half each fail.

- **CORS allows a localhost dev-port range in NON-PRODUCTION only
  (2026-08-19, owner decision, shipped in PF-85).** This closes the
  long-standing Outstanding-work item.

  ```js
  const DEV_ORIGIN = /^http:\/\/localhost:(51[7-9][0-9]|5200)$/;
  if (ALLOWED_ORIGINS.includes(incomingOrigin)) return callback(null, true);
  if (process.env.NODE_ENV !== 'production' && DEV_ORIGIN.test(incomingOrigin))
    return callback(null, true);
  return callback(new Error(`CORS: Origin "${incomingOrigin}" is not allowed`));
  ```

  **The exact-match array is unchanged and production behaviour is
  provably identical** — `corsOptions.test.js` asserts every case in both
  environments, including that each dev port is REJECTED under
  `NODE_ENV=production`, and that suffix/prefix attacks
  (`localhost:5176.evil.com`, `notlocalhost:5176`), `https`, `127.0.0.1`
  and out-of-range ports are rejected even in development. The guard is
  `!== 'production'` rather than `=== 'development'` so a bare
  `node server.js` with no NODE_ENV still gets dev behaviour.
  Note `.env.e2e` sets `NODE_ENV=test`, so the branch is live under E2E —
  harmless, since 5174 is exact-matched anyway.

- **Projects: the big card is chosen by `order`, the badge by `featured`
  (2026-08-19, owner decision).** Full reasoning in the PF-85 entry above.
  The short version, because it looks like a bug from either end: two
  projects are `featured: true`, only one card shows a FEATURED badge, and
  the badge sits where the numeral would be. Do not "fix" either half.
  An unfeatured first project renders **nothing** in that slot — never a
  `01`.
  ⚠️ **Second half, 2026-09-16, owner re-decided:** EVERY featured project
  carries the badge — a small card flagged featured renders `FEATURED`
  beside its numeral (`.cardHead` row, badge right). The slot rule above is
  UNCHANGED; what changed is that "featured" outside the slot used to
  render nothing at all, and the owner reported ClearDrive.lk (order 2,
  featured) as "not looking featured". Of PF-118's three options the owner
  chose the badge, not the slot. ⚠️ The badge is NOT `position: absolute`:
  `.card > *:not(.cardBg):not(.cardScrim)` pins every direct child
  `relative` at (0,3,0) and outranked it — measured, the badge landed in
  flow at the card's left edge. A flex head row was the fix.

- **ClearDrive.lk keeps 10 tech pills; the prototype's 9 is stale
  (2026-08-19, owner decision).** The prototype omits `Tailwind CSS` for
  that one card. The API is the source of truth for project content, so a
  fidelity pass must not cut the pill back to match the export. The other
  three cards match `seed.js` exactly. Opposite resolution to PF-82's
  skill-order finding, and deliberately so — there the prototype was right.

- **`data-terminal` is attached to the terminal panel (2026-08-19, owner
  approved).** Activates `tokens.css`'s light-theme shadow rule, which had
  never matched an element in this repo OR in the prototype. Light theme
  only, alpha `.5 → .22`; dark byte-identical. Measurements in the PF-85
  entry. Do not remove the attribute to "match the prototype" — the
  prototype's omission is a wiring gap, not a design choice, and this was
  raised and approved before shipping.


### PF-91 — the accessibility contrast pass (2026-08-28)

Every value changed below was the prototype's own, so each was raised,
measured and approved before shipping — the PF-83 stat-label precedent.
**All five groups were approved by the owner.** Recorded here because a
fidelity pass diffing against `docs/design/` will flag every one of them.

**Result: ZERO AA failures across the Phase 2 surface, both themes**,
measured over **259 nodes per theme** — 246 on the page, 10 on the splash
**mounted**, 3 in the Contact form's live error and sent states. Zero
regressions; no previously-passing value moved except the four covered
below.

| Group | Change | Blast radius |
| --- | --- | --- |
| **A** | `--muted2` → `--muted`, **DARK only**, on tinted surfaces | 4 rules: footer `.role` `.bio`, Contact `.fieldLabel`, Blog `.rowMeta` |
| **B** | `--faint` → `--muted` | hero `.scrollLabel` + splash `.progressLabels` `.skip` (dark only); footer `.copyright` (**both** themes) |
| **C** | the terminal panel's ink becomes literal | Projects `.lineMuted`, `.terminalLabel` → `#8b949e` |
| **D/F** | `--ok` light `#0E7A55` → **`#0B6446`**, 4 sites adopt `var(--ok)`/`var(--danger)` | the token + footer ×2, splash ×1, Contact ×2 |
| **E** | both Blog separators unified on `var(--acc)` at `.9` | Blog `.featuredSep`, `.rowSep` |

**Group A/B scope on SPECIFICITY, never emission order.**
`:global(html[data-theme='dark']) .x` is (0,2,1) against the base rule's
(0,1,0). Light passes for all of Group A and is deliberately untouched —
the base rules still read `--muted2`, guarded in both directions.

**⚠️ Group B took TWO steps, not one, and the reason is the footer.**
`--muted2` would have cleared the page-ground nodes at **4.55** and the
light copyright at **4.69**. The owner rejected that headroom on
evidence: this project has re-litigated a borderline value three times
(the `--muted2` stat labels, the 4.47 status dot, and the PF-91 ticket's
own 4.49 that was really 4.51), and **the footer copyright itself went
4.97 → 4.28 purely from the 2026-08-27 surface tint — a change that
touched none of its own colours.** A margin under 0.2 does not survive a
backdrop change.

**⚠️ `.skip` IS A SEPARATE RULE FROM `.progressLabels`.** A scoped rule
naming only `.progressLabels` fixes LOADING and the percentage and
silently leaves SKIP INTRO at 3.56. And `.skip` has a hover, so its hover
colour is **re-declared inside the dark block** — `:global(html[data-theme=
'dark']) .skip` is (0,2,1) and `.skip:hover` is (0,2,0), so the theme rule
would win *while hovered* and the accent hover would never appear. That
is the ScrollToTop bug of 2026-08-25 exactly.

**⚠️ THE GROUP C / GROUP D BOUNDARY — the same hex gets opposite answers
in one ticket, and that is correct.** Projects' `.lineSuccess` stays the
literal `#34d399` while Contact's `.sentText` and the splash's
`.bootLineGreen` become `var(--ok)`. **The SURFACE decides, not the
colour**: the terminal is deliberately dark in both themes (DESIGN.md
line 85), so a token that flips cannot be painted on it — `#34d399`
measures **10.54 there in both themes and 1.72 on the light form**. Three
files apart, this looks exactly like an oversight, and "unifying" it
would reintroduce a 2.82:1 line while reading as a cleanup. Guarded:
`ProjectsSection.test.jsx` asserts the terminal rules name **no theme
token at all**, and pins the two raised values so a silent revert to a
failing literal also fails.

⚠️ `var(--shd)` **stays** on that panel — it is a drop SHADOW cast onto
the page behind it, which does flip, and no contrast rule reaches a
shadow. Ink is literal there; the shadow is not. Guarded both ways.

**⚠️ `--ok` and `--danger` had ZERO consumers before this ticket** — declared
in PF-67, read by nothing but Tailwind's alias for three sprints, while
four sites hardcoded the identical pair and two of them shipped a
light-theme failure. Routing through the token makes the next green
decision one edit rather than four. `--danger` needed **no value change**:
`#B4231F` is the prototype's own light value at 5.88, failing only
because the literal bypassed it.

**⚠️ `--ok` light is `#0B6446`, and the framing matters.** `applyTheme()`
line 868 **already** recolours `[data-ok]` from `#34d399` to `#0E7A55` in
light — the design saw this problem and moved the value. It landed short:
**3.67** on the badge, **4.43** on the dot. This EXTENDS the design's own
fix rather than correcting an oversight, which is what makes the
deviation small. A fidelity pass "restoring" `#0E7A55` would reintroduce
the failure it looks like it is fixing; pinned by a test.

**⚠️ `.availabilityDot` is deliberately NOT routed through `--ok`.** Only
two elements carry `[data-ok]` in the prototype — the label and the CI
dot — and the 7px decorative disc is not one of them. Recolouring it too
would be a design change wearing an accessibility fix's clothes. Guarded.

**Group E is a fidelity fix as much as a contrast one.** The prototype
implements one mark twice — a literal `rgba(252,163,17,.7)` on the
featured card (line 435) and `var(--acc)` at `.65` on the compact rows
(line 446). Only the **literal** collapses in light, keeping dark theme's
amber on paper at **1.44**; the token resolves to `#7E4800`. Unifying
them fixes the featured one for free. ⚠️ The alpha is `.9` because `.85`
**measured 4.46** against the featured card's own backdrop — 0.04 short,
found by measuring rather than by arithmetic on a neighbouring backdrop.

⚠️ **This is the one place a passing value moved**: the four dark
separators went 5.20/4.51 → 8.18/7.79. Unavoidable and approved — one
alpha necessarily serves both themes.

**⚠️ `main[tabindex="-1"]:focus { outline: none }` IS THIS REPO'S FIRST
AND ONLY `outline: none`.** PF-83 and PF-87 both record that there were
zero; both entries are corrected in place. It exists because the skip
link was scrolling to `<main>` without moving focus, and fixing that
exposed first our ring and then Chromium's UA default — see the
`:focus-visible` entry in Silent failures for both.

**The scoping is the entire justification, and it must not be quoted to
excuse an unscoped one.** A negative tabindex means "programmatically
focusable, NEVER a tab stop", so this element is only ever focused to
move the reading position. **WCAG 2.4.7 governs components a keyboard can
OPERATE** — the discriminator is operability, not focusability. Every
real tab stop keeps its ring: re-measured **11 of 11 at `2px solid`**,
999px radii intact. Guarded by extracting the selector that owns the sole
`outline: none` and asserting it is exactly this one; a widened selector
fails.

### PF-91 exemptions — decided, not omitted (2026-08-28)

Recorded as decisions so the next sweep does not read two 1.19 ratios and
six sub-3.0 borders as misses.

**The six decorative numerals stay.** Projects `02/03/04` at
`rgba(252,163,17,.28)` (1.75 dark / 1.19 light) and Blog `02/03/04` at
`.3` (1.83 / 1.20). All six are `aria-hidden` and convey nothing the
card's own heading and link do not. **WCAG 1.4.3 exempts text that is
pure decoration.**

**The 17 control borders stay, argued per row rather than as a block** —
a blanket exemption is what gets quoted later to excuse a border that
*is* the only affordance. 1.4.11 applies to indicators **required to
identify** a control, and every one of these sits on a control whose
LABEL passes comfortably:

| Border | Border ratio | The label that carries it |
| --- | --- | --- |
| footer SCROLL TO TOP pill | 1.58 / 1.41 | **7.25 / 5.46** |
| navbar links, CONTACT, ADMIN | ~1.6 / ~1.4 | **7.27 – 9.79** |
| theme toggle | 1.58 / 1.41 | non-text 9.48 / 5.56, already clear of 3.0 |
| Blog featured card, 3 compact rows | 1.58 / 1.41 | **not controls at all** |

**⚠️ The caret reads 1.00 in a single-sample sweep and is NOT a
failure.** `blink` is `step-end`, so half of every cycle sits at
`opacity: 0`. Sampled across 40 frames it alternates 0 and 1 as
specified, and its colour is PF-85's literal `#FCA311` at **9.36** on the
panel — untouched by PF-91. A sweep that reports it as failing has
sampled the dark half.


### Link icons, the live dot and the hero blob — owner-requested (2026-08-29)

Five sanctioned deviations from one request. Full measurements and the
file map are in the dated section above; these are the decisions a
fidelity pass must not undo.

- **⚠️ NINE LINKS CARRY AN ICON THE PROTOTYPE DOES NOT HAVE.** About's
  `EMAIL ME`, Projects' `VIEW ON GITHUB`, Contact's email / `GITHUB` /
  `LINKEDIN`, and every footer ELSEWHERE row. All nine are bare text in
  `Portfolio Revolution.dc.html`. Official marks for GitHub, LinkedIn,
  Facebook and Instagram; Material's `email` envelope for the three
  `mailto:` links. `components/icons/`, inline SVG on `currentColor`,
  every one `aria-hidden`.

  ⚠️ **Do NOT reach for `public/icons.svg`.** It has zero consumers and
  hardcodes `fill="#08060d"` / `stroke="#aa3bff"` on every path, so it
  neither themes nor follows a hover. `ThemeToggle.jsx` is the
  precedent, not that sprite.

  ⚠️ **The trailing `→` / `↗` are the prototype's and STAY.** The mark
  is an addition to the label, not a replacement for its arrow.
  Guarded.

- **⚠️ LIVE SITE CARRIES A PULSING GREEN DOT, AND IT ADDED THE ONLY
  NON-PROTOTYPE KEYFRAME IN THE LIBRARY.** `@keyframes dot-ok`, the
  33rd. It cannot be expressed by reusing `dot`, which writes amber into
  its own `box-shadow` — a rule cannot override a colour an animation is
  writing. `keyframes.test.js` keeps `BASE + VARIANTS` at exactly the
  design's 32 and lists this separately under `ADDITIONS`; do not fold
  it into `BASE`.

  Fill is `var(--ok)` and flips; the GLOW is a literal green in both
  themes, deliberately, because light theme's `#0B6446` glowing paints a
  dark smudge. The resting `box-shadow` on `.liveDot` is not redundant
  with the keyframe — it is what the element falls back to once
  `motion.css` collapses the animation, and `dot-ok` carries no
  fill-mode on purpose.

- **⚠️ `.blobC` IS AT z-index 2, OVERRIDING THE PROTOTYPE'S 4.**
  Owner-reported as a "mist or blurry thing in front of the image"; it
  was the only blob above `.portraitFrame`'s 3, a `blur(9px)` haze
  drifting across the portrait on a 19s loop. **Moved behind, not
  deleted** — it keeps every other value and the cluster is still four
  blobs. The PF-80 entry's "z-index 4 is the prototype's, and that is
  intentional depth" is superseded for this element only. Verified by
  hit-test: 24/25 sample points over the portrait now return the image
  itself, the 25th a floating chip.

  ⚠️ `.portraitImg`'s two-layer `mask-image` was NOT touched and is the
  other thing that could be called misty — static, at the edges, and
  itself owner-approved from 2026-08-17. Ruled out, not missed.

- **Both marquee bands run at 50 px/s** (hero 84s, footer 70.7s), down
  from 70 px/s. Equal SPEED is still the contract and equal duration is
  still the bug; the durations are un-round because they encode one
  speed over two different distances.

- Design fidelity is absolute. Nothing visible is removed or simplified for
  performance.
  **Three sanctioned exceptions exist to the "nothing is reduced" half**, all
  asked for by the site's owner. They are the only three — the third is the
  hero marquee's slimmed band, recorded with the other PF-80 deviations below.
  ⚠️ The 2026-08-24 marquee `copies` change is **not** a fourth: it ADDS
  repeats rather than removing anything, so it sits under the
  "never substitute your own judgement, even upward" rule instead. Same
  process — raised, reasoned, approved, recorded — different direction.
  First, the star-to-star
  cursor web in `StarfieldCanvas.jsx` reads more prominently on the real site
  than in the prototype, so on 2026-08-16 the user asked for it to be toned
  down — **twice now**, both times on direct request:

  | | `WEB_LINK_PX` | `WEB_ALPHA` |
  | --- | --- | --- |
  | prototype (lines 826, 828) | 150 | 0.14 |
  | 2026-08-16 | 130 | 0.1 |
  | **2026-08-17 (current)** | **105** | **0.065** |

  Both are named constants at the top of that file with the reason attached.
  They compound — a shorter link distance draws fewer lines, and each surviving
  line is fainter because alpha falls off across the shorter span — so 105/0.065
  is roughly a third of the prototype's visual weight, not two thirds.
  **The cursor's accent-coloured spray (cursor → star) is a separate line family
  and is still at the prototype's 0.3.** Every reduction so far has been to the
  star-to-star web only, because that is what was asked each time; at 3× the
  web's alpha it is now the loudest part of the cursor effect, and it is the
  next lever if the effect still reads too hot. Do not "restore" any of these —
  the mismatch is a design decision by the site's owner, not a transcription
  slip, and it is exactly the kind of thing a fidelity check flags as a bug.

  Second, **the splash's two travelling scan lines are removed** (2026-08-17).
  The prototype has two `<div>`s inside the scanline layer running the
  `scanline` keyframe down the full height — 2px orange at 4.2s, 1px white at
  6.4s with a 1.2s delay. The owner asked for them gone: they read as two
  horizontal lines scrolling down the screen. Both were **confirmed animating
  correctly first** — this was a design call, not a repair. Three things to
  keep straight:
  - The **elements** are gone, not just their animation. Removing only the
    animation leaves two static gradient lines pinned at `top: 0`, which is a
    worse artefact than the motion complained about.
  - **`.scanTexture` stays.** It is a different element — the static CRT hatch
    over the whole splash — and has never moved. It is not one of the two.
  - The `scanline` **keyframe stays in `base.css`**, and
    `styles/__tests__/keyframes.test.js` still asserts all 32. Only the
    now-unused `kf-scanline` carrier came out of `animations.css`; re-adding it
    is one line if a screen needs it.
  The splash is therefore **12 animated elements, not 14** — the count in any
  older note or ticket predates this.
- **Hero deviations (2026-08-17, owner-requested).** Five changes to PF-80's
  hero, all asked for directly after seeing it live. None is in the prototype;
  do not "restore" any of them to it.
  - **A fourth item in the pill row: the "Lets build something loud!" CTA.**
    Styled as a copy of the OPEN TO OPPORTUNITIES badge's surface — same
    border, tint, glow shadow and lead dot. **The pill's `glowpulse` outline
    still breathes; only the dot's own `dot` pulse is dropped.** That split
    was specified explicitly and is the entire reason `.loudCtaDot` exists
    beside `.badgeDot` instead of reusing it: the two are visually identical
    and animate differently, so folding them into one class silently puts the
    pulse back. `.loudCta` deliberately does not `composes:` `.badge` either —
    they match today by intent, not by rule.
    Rendered as `<a href="#contact">`, not `<button>`: it moves the reader
    to another place in the document, which is what a link is for, and it
    matches the two CTAs below it. That also inherits the native smooth
    scroll and its reduced-motion override, keyboard activation and
    open-in-new-tab, none of which a `<button>` + `scrollTo` would carry.
    Copy is transcribed exactly as written, sentence case and all — the
    badge's own text is uppercase in content, not via `text-transform`.
  - **Two extra floating chips — the prototype has eight, the hero now has
    ten.** Every added chip continues the reveal stagger rather than
    restarting it, and takes a float duration and delay no other chip uses,
    so none of them drift in phase. A test asserts all ten durations are
    distinct, and a browser pass confirms zero overlap between any pair of
    the ten boxes at 1440px.
    - **Next.js** — `top: 36%; left: -5%`, the free gap on the left flank
      between React (top 16%) and PostgreSQL (~top 57%). Float 6s / .65s,
      reveal 1280. Its dot is **`var(--strong)`, not a fixed brand hex**
      like every other chip: Next.js is monochrome, and a hardcoded black
      or white disappears into one of the two themes. `--strong` flips
      (#ffffff / #0B1220) and reads in both.
    - **Java** — `bottom: 4%; right: 12%`, below Docker on the right flank
      and clear of MongoDB over on the left. Float 6.35s / 1.25s, reveal
      1340. Dot is Java's **blue `#5382a1`, not its orange**: the orange
      marks sit a few degrees from Git's `#e8703a` and the accent itself,
      and this chip's nearest neighbours are already warm. Square, the
      least-used of the three dot shapes, between a diamond and a circle.
  - **The portrait's edges are masked, not painted as-is.** `hero-ai.png` is
    an egg-shaped cutout on transparency: the sky and the decorative arcs
    stop at a hard rim, and the turtleneck is cut flat by the bottom of the
    frame. ⚠️ **The prototype ships both edges raw IN DARK ONLY — this
    sentence used to say "both edges raw" flatly, and that is false in
    light theme. Corrected in PF-90.** `applyTheme()` (prototype line
    862, not the 853-856 the PF-90 ticket cites) applies a light-mode-only
    mask to `[data-heroimg]` and clears it in dark:

    ```js
    const m = this.themeLight ? 'radial-gradient(62% 68% at 50% 44%, #000 30%, rgba(0,0,0,.7) 56%, rgba(0,0,0,.28) 76%, transparent 92%)' : '';
    el.style.webkitMaskImage = m; el.style.maskImage = m;
    ```

    So the design DOES soften this image — just in one theme, and from
    the script block rather than the markup. **This is the fourth time a
    prototype element's real behaviour lived in JS rather than its
    `style` attribute** (`data-cardbg` PF-85, `data-cv` PF-87,
    `data-strip`/`data-ok` PF-88). Grep the script for the element's own
    attribute; do not read the markup and stop.

    ⚠️ **`data-heroimg` is NOT a dangling hook of the `data-terminal`
    kind, and the distinction matters.** `data-terminal` had a CSS rule
    in `tokens.css` with no element to match. `data-heroimg` has
    **neither** — zero occurrences anywhere in `frontend/src`. There was
    never a rule to transcribe, because the prototype drives it from JS.
    Nothing dangles; it simply was not ported.

    **PF-80's mask STANDS (owner-approved, and unchanged by PF-90).** It
    differs from the design's in two ways, both deliberate and both now
    measured side by side in a browser:

    | | PF-80 (shipped) | prototype |
    | --- | --- | --- |
    | dark | softened | **raw** — hard oval rim, flat-cut shoulders |
    | light | softened, tighter disc | softened, wider//more diffuse vignette |

    Captured side by side during PF-90 and viewed, but the shots live in the
    session scratch rather than the repo — same as PF-83's audit scripts, and
    they are one `mask-image` override away from being reproduced. The
    honest read: the prototype's light mask is the
    softer of the two and melts the image further into the paper, while
    PF-80's keeps more of the picture and leaves a slightly more defined
    circular edge. Neither is wrong; PF-80's also fixes dark, which the
    design leaves raw. **Changing it is an owner call, not a fidelity
    fix.** `.portraitImg` now carries
    two intersected mask layers — a radial that dissolves the oval rim on
    every side, and a linear that additionally dissolves the flat bottom,
    which the radial alone barely reaches (the bottom-centre sits nearest
    the ellipse's minor axis and stays near-opaque right where the shoulders
    are). Three things are load-bearing:
    - **Both radii are 50%.** That inscribes the ellipse in the element box
      so the mask reaches zero *at* the edge. Anything over 50% clips the
      gradient mid-fade and puts a hard line back — the exact artefact this
      removes, and it reads as "the mask didn't work" rather than as a
      wrong number. A test pins both radii at ≤ 50%.
    - **Both `mask-composite` spellings are present** — standard `intersect`
      and legacy `-webkit-mask-composite: source-in`. With neither, the
      property defaults to `add`: the layers union instead of intersecting,
      which covers nearly the whole box and silently hands back the
      unmasked image. Also guarded by a test.
    - **Box-relative percentages only line up because the box tracks the
      picture.** `height: 100%` with width auto derives from the intrinsic
      ratio, so `object-fit: contain` letterboxes nothing. Verified in
      Chromium: rendered box ratio 0.798 == intrinsic 0.798. Set a width
      here and the mask geometry silently stops matching the image.
  - **The marquee band is slimmer** — `.marqueeInner` padding 14px → 8px,
    `.marqueeText` font `clamp(20px,2.6vw,34px)` → `clamp(13px,1.6vw,21px)`,
    and its inter-repeat `padding-right` 34px → 24px so the gap stays
    proportional instead of opening up. Measured in Chromium at 1440px: the
    band goes **84px → 52px, a 38% reduction**. Both halves are needed —
    dropping the padding alone barely moves it, because the line box
    dominates. **The strip stays full-bleed**; "reduce the width" was
    confirmed to mean thickness, not horizontal extent, and a test asserts
    no `max-width` or horizontal margin creeps onto `.marqueeWrap`.
    Note `getBoundingClientRect().height` reads ~82px here and is not the
    band: the wrapper is rotated -1.1deg, and a 1440px-wide element rotated
    that far adds ~28px to its axis-aligned box. Measure `offsetHeight`.
- **Transparent section backgrounds, site-wide (2026-08-18,
  owner-requested).** Every section wash is removed so the
  `StarfieldCanvas` reads continuously behind the whole page. The owner's
  reasoning: the banded look read as a grid of stacked panels, and the
  galaxy is more visible and cleaner without it. Four sections carried one;
  About and Projects already had none, which is what made the banding
  obvious.

  | Section | Prototype background, now removed |
  | --- | --- |
  | Hero | `radial-gradient(120% 90% at 78% 18%, rgba(--srf,.62) 0%, rgba(--gnd,.55) 62%)` |
  | Hero | **plus a separate 74px grid LAYER — see below** |
  | Skills | `linear-gradient(180deg, rgba(--gnd,.35), rgba(--ftr,.72) 50%, rgba(--gnd,.35))` |
  | Blog *(Phase 1)* | `linear-gradient(180deg, var(--bg), var(--bg-surface) 50%, var(--bg))` |
  | Contact *(Phase 1)* | `linear-gradient(180deg, var(--bg), var(--bg-surface))` |

  **⚠️ The hero needed TWO removals, and the second was missed on the first
  pass.** Clearing `section.hero`'s wash left the grid still on screen,
  because the lattice is not a section background at all — it is its own
  absolutely-positioned layer, `.parallaxGrid`, on the prototype's
  `data-para="0.12"` element (line 84): two 1px `rgba(252,163,17,.05)`
  gradients at `background-size: 74px 74px`, radially masked.

  Worth naming why it was missed, since the same trap is still live for
  Projects/Blog/Contact in Sprint 12. This file already described that
  element — "Line 84 is the hero's grid at `0.12`" — in the PF-80 parallax
  entry, where "grid" reads naturally as the *layout* grid, and the hero
  does have one of those two lines below (`display: grid` on `.inner`).
  Grepping section rules for `background` therefore found the wash and not
  the lattice. **Grep for `background-size` and `background-image`
  separately**; a tiled decorative layer has neither the word `background:`
  nor a section selector.

  **The whole component went, not just the `background-image`.** The grid
  was that element's only visual content, so keeping it would have left an
  invisible div running a scroll listener and a `requestAnimationFrame`
  write per frame for something nobody can see — the splash scan-line
  lesson again. Removed with it: `HeroParallaxGrid`, its render site, the
  `.parallaxGrid` rule, the now-unused `useReducedMotion` and
  `computeParallaxTransform` imports in that file, four parallax tests, and
  the test file's rAF harness, which existed only to drive them.

  **`computeParallaxTransform()` itself stays** — `AboutSection`'s portrait
  still uses it at `0.05`, and `utils/__tests__/parallax.test.js` still
  covers it. **The hero now registers no scroll listener at all**; the
  portrait tilt's `pointermove` is a different listener and is untouched.
  Both facts are asserted in `HeroSection.test.jsx` rather than left
  implied.

  Phase 1's `global.css` had a second, unrelated grid — `.grid-bg`, 60px
  indigo — which is **not** this one. ⚠️ **This note used to read "still
  in use by `NotFoundPage.jsx`. Do not delete it while cleaning up."
  REWRITTEN 2026-09-07: PF-100 rebuilt that page onto the Phase 2 ambient
  layer, `.grid-bg` lost its only consumer in the same ticket, and the
  rule was deleted with it.** The instruction is not ignored — its
  premise expired, and both halves are recorded here rather than leaving
  a live note contradicting `global.css`.

  Still true, and still the reason the note existed: `.grid-bg` is NOT
  the Phase 2 grid. Do not restore one while restoring the other.

  **Card and panel surfaces are untouched** — `rgba(var(--srf), .52)` on
  Skills' cards, About's stat cards and the rest. Those carry the text and
  are what keeps it legible over a star field; only the SECTION went
  transparent. Guarded: `SkillsSection.test.jsx` asserts both halves — no
  section background, and the card surface still present.

  Guarded in `HeroSection.test.jsx` and `SkillsSection.test.jsx` as an
  **absence**, deliberately, because the prototype still has these
  gradients. A later fidelity pass diffing the two reads a missing
  background as an un-transcribed value and paints it back; the test says
  it is intentional. Note both guards must strip CSS comments before
  asserting — the rules document the removed gradient in place, so a raw
  `not.toContain('gradient')` matches the note explaining the absence.
  That tripped twice while writing them — see the Silent-failures entry on
  raw-text CSS assertions matching comments.

- **⚠️ THE FOOTER TAKES THE NAVBAR'S SURFACE — THIS REVERSES THE SCOPE OF
  THE 2026-08-18 WASH REMOVAL (2026-08-27, owner-requested).** Recorded
  as a reversal rather than a fresh value, because a fidelity pass that
  finds only the new declaration will read it as a transcription slip and
  a pass that finds only the 2026-08-18 entry will delete it.

  **What changed.** `.footer` now carries
  `background: rgba(var(--ftr), .86)` plus `blur(16px)` — the header's
  treatment verbatim, not a value invented here. `Footer.test.jsx`
  asserts the two rules match property for property, so the
  justification cannot quietly drift away from the implementation.

  **What did NOT change: the prototype's own gradient is still omitted.**
  Line 543's `linear-gradient(180deg, rgba(var(--gnd),.4),
  rgba(var(--ftr),.86))` remains untranscribed and is still guarded as an
  absence. A flat token tint has no vertical ramp, so it does not
  reintroduce the stacked-panel banding the 2026-08-18 decision targeted.
  **Keep the two straight** — restoring the gradient is still wrong.

  **The narrowing that makes it coherent: chrome vs section.** The
  2026-08-18 decision strips *section* washes so the `StarfieldCanvas`
  reads continuously down the page. The navbar has always carried this
  exact surface at the top and was never in scope. Giving the footer the
  same one makes the two ends of the page matching chrome rather than
  making the footer a sixth banded section. That is a real narrowing of
  the original scope, not a loophole — and it is the owner's call.

  **⚠️ THE BRIEF'S OWN PREMISE WAS WRONG, IN THE OWNER'S FAVOUR, AND HE
  ACCEPTED THE CORRECTION.** It cited `--ftr` light as `233,227,216` and
  predicted a 4/5/7 channel delta — "a barely-visible tint over paper".
  **`--ftr` light is `226,212,190`** (`tokens.css:108`, "tan chrome"):

  | | composited | delta vs `--bg` |
  | --- | --- | --- |
  | brief's assumed value | 234,228,217 | −3 / −4 / −6 |
  | **real value** | **228,215,195** | **−9 / −17 / −28** |

  Pixel-sampled on the rendered page, not only computed: the empty footer
  surface goes `rgb(226,223,216)` → `rgb(222,210,192)` in light and
  `rgb(16,20,26)` → `rgb(19,24,38)` in dark. It reads as **warm tan
  chrome in light and navy chrome in dark**. It does not read as "no
  change".

  **⚠️ THE PRICE, RECORDED BECAUSE IT IS THE REAL COST OF THE REVERSAL
  AND NOT JUST THE VERDICT: the star field behind the footer is roughly
  halved.** Luminance RMS in an empty footer patch:

  | | before | after | |
  | --- | --- | --- | --- |
  | dark | 0.00253 | 0.00107 | **−58%** |
  | light | 0.01963 | 0.01138 | **−42%** |

  That is exactly what the 2026-08-18 decision existed to protect, and it
  is being spent deliberately. `GrainOverlay` is z-70, *above* the
  footer, so what is lost is the star field at z-0; the grain survives.

  **Two things that were checked and need nothing:**
  - **The marquee band.** Its fill is `var(--acc)` at full opacity since
    the 2026-08-25 pass, so the surface behind it is irrelevant —
    measured byte-identical before and after, `rgb(252,163,17)` dark /
    `rgb(126,72,0)` light.
  - **The STATUS card survives**, contrary to the brief's worry that it
    might vanish. Light: composited `rgb(246,242,236)` → `rgb(241,234,222)`,
    still **+13/+19/+27** clear of the new footer surface — a lighter
    panel on a tan ground rather than near-invisible on paper.

  **⚠️ AA GOT WORSE, AND PF-91 MUST USE THE POST-CHANGE NUMBERS.** The
  full table is in the PF-90 entry. Summary: **1 → 3 failures per theme**,
  with the copyright newly failing in light (4.97 → **4.28**) and the role
  line and bio newly failing in dark (both **4.30**). The mechanism is the
  one this file already documents — `--muted2` and `--faint` on a
  *translucent surface* rather than on the page ground. Adding a surface
  is precisely what flips them.

  ⚠️ `-webkit-backdrop-filter` is declared FIRST here. The reverse order
  ships no blur at all — see the minifier entry in Silent failures.

- **The About portrait's caption is removed (2026-08-18,
  owner-requested).** The prototype's `GALLE, SRI LANKA — SEEING THE STACK`
  (line 205) is gone from `AboutSection`. Three things to keep straight,
  the same shape as the splash scan lines:
  - The **element** is gone, not just its text. An empty `position:
    absolute` div would still sit in the frame's bottom-left.
  - **`.portraitFade` stays.** It is a different element — the gradient
    that softens the photo's bottom edge into the frame — and it is not
    what was complained about. `.portraitCaption`'s rule was deleted from
    the module rather than left unused, with its values preserved in a
    comment there if it is ever wanted back.
  - The Contact section's own `GALLE, SRI LANKA · UTC+5:30` (prototype
    line 511) is **a different string in a different section** and is
    Sprint 12's. This removal does not touch it, and the location is still
    stated on the page once Contact is rebuilt.
  `AboutSection.test.jsx` asserts the caption is absent rather than simply
  dropping the old assertion — same reasoning as the backgrounds.

- **Phase 1 light-theme bridge in `tokens.css` (2026-08-18) — temporary,
  delete at cutover.** Not a design decision; a measured accessibility
  fix, recorded here because it is a visible change to three sections.

  Phase 1's `global.css` `:root` is a single **dark** palette that never
  flips: `--text-primary` is `#f1f5f9` in both themes. Against the light
  theme's warm paper that measures **1.11:1**. Projects had been unreadable
  in light theme for as long as light theme has existed; Contact only
  looked fine because its own dark wash sat behind the text, so removing
  that wash **exposed** the bug rather than causing it. Measured before and
  after with a real contrast calculation, not eyeballed.

  ```
                     before        after
  Projects heading   1.11:1   →   15.34:1
  Contact heading    1.11:1   →   15.34:1
  Contact body       2.10:1   →   12.98:1
  About body         6.35:1   →    6.35:1   (Phase 2, never affected)
  ```

  **⚠️ The fix is scoped to `#projects, #blog, #contact` and that scope is
  the whole of its correctness.** The same tokens are read by every admin
  panel, whose surfaces are the un-flipped dark `--bg-surface`. Widening it
  to a bare `html[data-theme="light"]` block would put dark text on those
  dark panels — the identical bug, moved to `/admin`, with nothing in the
  stylesheet looking wrong. Custom properties inherit, so declaring them on
  the section elements re-scopes everything inside and nothing outside.
  Verified empirically: `/admin/login` in light theme still reports
  `--text-primary: #f1f5f9` and `--accent: #818cf8`.

  Every value maps onto a Phase 2 token rather than fresh hex, so these
  sections track the real palette until Sprint 12 replaces them. That
  includes `--accent`, which is a visible colour change: Phase 1's indigo
  `#818cf8` measures 2.44:1 on paper against `--acc`'s 6.12:1 — the same
  failure `--acc` was deepened to `#7E4800` to avoid. Guarded by five
  tests in `styles/__tests__/tokens.test.js`, including one that fails if
  the rule is ever widened; all three mutations caught.

- **About's stat labels are one token lighter in DARK theme only
  (2026-08-19, raised and explicitly approved).** A sanctioned deviation,
  not a transcription — the prototype's line 218 is
  `color:var(--muted2);font-size:10.5px` on `background:rgba(var(--srf),.5)`,
  and PF-83 transcribed it faithfully before measuring it.

  | | value | measured |
  | --- | --- | --- |
  | prototype / light theme | `--muted2` | 5.95:1 — **compliant, untouched** |
  | dark theme, before | `--muted2` #6b7891 on rgb(13,20,35) | **4.15:1 — fails AA** |
  | dark theme, now | `--muted` #93a0b8 | **7.0:1** |

  AA wants 4.5:1 for small text, and 10.5px is small text. `--muted` is one
  step lighter and already the token About's own body copy uses, so this
  moves within the existing palette rather than introducing a colour.

  These four labels — `PROJECTS BUILT`, `TECHNOLOGIES`, `GITHUB REPOS`,
  `LEARNING` — were the **only** AA failures across the whole in-scope
  surface (header, Hero, About, Skills, both themes, every text node
  measured against its composited background). After the fix: zero, both
  themes.

  Three things about the implementation are load-bearing:

  - **Scoped to dark, so light theme does not move at all.** Light was
    never failing; a change to the base rule would have shifted a
    compliant colour for no reason. Re-measured after: still 5.95:1,
    still `rgb(79,93,118)`.
  - **⚠️ It wins on SPECIFICITY, not on source order.**
    `:global(html[data-theme='dark']) .statLabel` is **(0,2,1)** against
    the base rule's (0,1,0). Two rules tying at equal specificity and
    resolving on emission order is the bug that has bitten this project
    five separate times — `.rolePill`, `.statCard`, `.card`, `.pill`, and
    the section-eyebrow extraction — so this fix deliberately does not
    add a sixth. Do not "simplify" it to a second bare `.statLabel`.
  - **It relies on dark being an EXPLICIT attribute, and it is.** The
    FOUC guard writes `data-theme="dark"` at `index.html:31` and
    `applyTheme()` at `theme.js:63`, so dark is never merely the absent
    default. Had it been, the selector would have matched nothing and
    the fix would have silently done nothing in the one theme it exists
    for. Checked before writing it, not after.

  All four cards share one `.statLabel` class — the three from the
  `CountUp` map and the static "LEARNING" card — so one rule covers all
  four. Verified in the DOM, not assumed, and guarded by a test that
  counts exactly four and asserts "LEARNING" is among them. Five
  mutations, all caught; `:global()` follows `ThemeToggle.module.css:78`,
  the one existing precedent in this build.

- ~~**Card hover transitions (2026-08-18, owner-approved)**~~ —
  **WITHDRAWN in PF-93, 2026-08-21, owner sign-off granted in advance.**
  Kept visible rather than deleted, because the reasoning is the useful
  part and the same mistake is easy to make again.

  The deviation said: the prototype declares **no** `transition` on
  About's stat card (line 216) or Skills' category card (line 253) — only
  a `style-hover` end state — so both snap instantly, while PF-81 had
  given `.statCard` a 0.25s ease. Rather than revert About, the owner
  chose to keep the eased version and extend it to Skills, since two
  sibling sections disagreeing on hover reads as a bug.

  **The first half is true of the markup and false of the rendered page,
  which is where the whole thing came apart.** Both cards are
  `data-reveal="up"`, and `hideReveals()` writes
  `transition: opacity .85s, transform 1.05s cubic-bezier(.16,1,.3,1)`
  onto every `[data-reveal]` element as an inline style that nothing
  clears. An inline declaration beats the same element's `style`-attribute
  transition — it is written into the same block. So in the prototype both
  cards **hover-ease at 1.05s**, and the About/Skills inconsistency the
  deviation existed to resolve never existed on screen.

  **Where it came from: the prototype was READ, not RUN.** `support.js` is
  deliberately absent from this repo, so it cannot be executed, and the
  claim "both snap instantly" came from its stylesheet. That is a sound
  way to read a static value and a bad way to read behaviour that a script
  block installs at runtime. **To know whether a prototype element
  animates, check its JS as well as its inline `style`** — the same lesson
  as the entry on the persistent inline reveal transition, arrived at from
  the other direction.

  **What is true now**: all four gated elements let `Reveal` own
  `transition`, which matches the prototype for the three that have a
  counterpart. The hero's role pill (line 102 — **not** line 100, as this
  entry used to say) is the sharpest case: it genuinely does declare
  `transition:border-color .25s,background .25s,transform .25s` in its
  markup and PF-80 transcribed it faithfully, but `hideReveals()`
  overwrites it before it can apply, so the repo was rendering a value the
  design never renders. `.loudCta` has no counterpart at all — it is an
  owner-requested addition (2026-08-17) — so its deletion is a consistency
  call with its three siblings, not a transcription fix.

  Full measurements in the Silent-failures entry on `transition` and
  `Reveal`. Do not re-add a hover transition to either card.
- **Splash timing and the progress bar (2026-08-17, owner-requested;
  timing corrected 2026-08-19).** Deviations from the prototype, all in
  `Splash.jsx`:
  - **`SPLASH_MS` is 4500** — `Splash.jsx:31`, read fresh on 2026-08-19.
    The prototype's own sequence is 4600, so the splash is very slightly
    SHORTER than the prototype's, not longer.
    ⚠️ This entry previously said 7000, with boot lines hardcoded at
    `850 + i*1250` and browser measurements derived from that number.
    All of it was wrong — 4500 is the owner's explicit, final call, and
    every figure below is recalculated against it rather than edited.
    The tests never agreed with the old text: `Splash.test.jsx` has
    mirrored 4500 and passed throughout.
  - **The boot lines are DERIVED, not hardcoded.** They hold the
    prototype's proportions — 560 and 820 out of 4600 — so they re-scale
    with `SPLASH_MS` instead of needing hand-tuning every time it moves:
    `BOOT_FIRST_MS = round(SPLASH_MS * 560/4600)` = **548**,
    `BOOT_STEP_MS = round(SPLASH_MS * 820/4600)` = **802**.
    That puts the four lines at **548, 1350, 2152, 2954**.
    Measured in Chromium: observed 810/800/800ms apart, against the
    derived 802. Pinned to the prototype's absolute values instead they
    finish early and the remainder reads as a stall; hand-scaled to one
    particular `SPLASH_MS` they silently rot the next time it changes.
  - **The bar is derived from the exit, not racing it.** The prototype's
    increment is random — `Math.random()*6 + 2.2` every 140ms — so it
    finished around 2.9s and then sat at 100% while the splash ran on.
    That dead gap is what the owner reported. It now counts ticks:
    `pct = ticks / BAR_TICKS`, with
    `BAR_TICKS = ceil((SPLASH_MS - BAR_START_MS - BAR_TRANSITION_MS) / BAR_TICK_MS)`
    = `ceil((4500 - 220 - 250) / 140)` = **29**.
    **Derived, so changing `SPLASH_MS` alone keeps the two in step** —
    the desync came from two independently chosen numbers, and hardcoding
    the tick count would reintroduce exactly that. The
    `BAR_TRANSITION_MS` subtraction is not incidental: `.progressFill`
    has `transition: width .25s`, so writing 100% at the exit moment
    would leave the bar visibly still growing as the splash slides away.
    Computed, then measured in Chromium (polled every 10ms, times
    relative to component mount):

    | | computed | measured |
    | --- | --- | --- |
    | first tick | 220ms | ~219ms |
    | `width:100%` written | 4140ms | ~4239ms |
    | bar visually full | 4390ms | ~4469ms |
    | exit begins | 4500ms | 4500ms |
    | unmount | 5650ms | ~5649ms |

    The ~99ms the bar runs late is **chained-timer drift, not a bug**:
    the 29 ticks each schedule the next with `setTimeout`, so per-timer
    overhead accumulates rather than cancelling. It lands the bar
    visually full ~31ms before the exit, which is the intended look.
  - **The percentage is unpadded** — not the prototype's zero-filled
    `002%` / `050%`; the `padStart(3, '0')` is gone.
    ⚠️ The first label is **3%**, not the `2%` this entry used to claim:
    with `BAR_TICKS` at 29, tick one is `round(1/29*100)` = 3. Confirmed
    on screen at ~219ms after mount.
  - The exit is still a fixed timer and still **not** triggered by the
    bar reaching 100%. Do not "simplify" it into one — the bar measures
    nothing, and letting it drive the sequence hands the length to a
    decoration.
  All of the above are guarded by
  `components/splash/__tests__/Splash.test.jsx`, which mirrors the
  constants deliberately rather than importing them.
- **Smooth scroll — sanctioned exception (PF-79, 2026-08-17).** The prototype
  uses the browser's native instant anchor-jump: zero matches for
  `scroll-behavior`, and the only `behavior:'smooth'` in its script is in
  the REPLAY INTRO handler (line 1147).

  ⚠️ **That handler is NOT "a design-tool affordance", which is what this
  entry said until PF-88.** It is fully designed chrome — a styled,
  labelled button occupying one third of the footer's bottom row — and
  PF-88 built it. The claim was made to establish that `scroll-behavior`
  is not a design value, which it still isn't; it was wrong about the
  button. Anyone inheriting the old conclusion would have deleted a real
  feature, and deleting it is not even free: the bottom bar is
  `1fr auto 1fr`, so dropping the button un-centres the copyright. Smooth scrolling
  was raised explicitly and approved, per the PF-79 ticket. This is an
  *addition*, so it sits under the "never substitute your own aesthetic
  judgement, even upward" rule rather than the reduction rule above — same
  process, different direction. Do not "correct" it back to instant.
  Two things about the implementation:
  - **It predates PF-79.** `global.css:86` has carried
    `html { scroll-behavior: smooth }` since Phase 1, so the site was already
    scrolling smoothly before the ticket that sanctioned it. PF-79 restates the
    rule in `tokens.css` because `global.css` is the Phase 1 stylesheet and gets
    trimmed at cutover; if the behaviour is only declared there it silently
    disappears. Two identical declarations, so cascade order between them is
    irrelevant — do not "de-duplicate" by deleting the `tokens.css` one.
    ⚠️ **PF-116 (2026-10-08) deleted the `global.css` half**, as planned —
    `tokens.css` now holds the ONLY declaration.
  - **CSS, not a JS `scrollTo`**, so it covers browser back/forward and a typed
    `#hash` URL, not just clicks on the navbar.
- **`--header-h` is 71px, and it is measured.** A `position: fixed` header over
  the viewport lands any anchor-jump target under itself unless something
  compensates. `tokens.css` publishes `--header-h`; **every section from PF-80
  onward carries `scroll-margin-top: var(--header-h)`.** 12px padding + 44px
  logo + 12px padding + 2px progress track + **1px bottom border** = 71, checked
  against the rendered header's `getBoundingClientRect().height` in Chromium.
  The PF-79 ticket estimated 70 by dropping the border — the classic
  wrong-by-a-little value that stays wrong silently. Guarded by
  `styles/__tests__/tokens.test.js`.
- No frontend animation libraries. CSS keyframes plus vanilla JS.
- Channel-triplet tokens stay as triplets.
- `tokens.css` imports **after** `global.css` in `main.jsx` — `global.css`
  contains both the Tailwind import and the phase-1 `:root` block.
- Tailwind `@theme` uses `var()` references to `tokens.css`, so colour utilities
  follow theme switching. Opacity modifiers (`bg-acc/50`) resolve via
  `color-mix()` at runtime. On engines without `color-mix()` (pre-2023) they
  degrade to full opacity — known and accepted. Verified against the emitted CSS
  in PF-70 Step 2.
- Fonts are deliberately **not** in `@theme` — `--font-*` collides with
  `tokens.css`'s own property names, so a `var()` reference would be
  self-referential. Typography goes through CSS Modules directly.
- ~~`body { font-family }` is deliberately NOT set until cutover, so the Phase 1
  site keeps Inter.~~ **FULFILLED by PF-116 (2026-10-08)**: `tokens.css` body is
  `font-family: var(--font-body)` (Space Grotesk, the prototype's), and Inter is
  no longer downloaded. See "PF-116" below.
- Contexts live in their own module, separate from the provider that supplies
  them. Settled in the Sprint 10 lint fix; see React conventions above.
- `SplashProvider` fails open: `SplashContext` defaults to `{ ready: true }` and
  `useSplashReady()` does not throw outside a provider, unlike `ThemeProvider`
  and `MotionProvider`. Deliberate: most routes (Admin, Blog) have no splash and
  never will, and every `Reveal`/`CountUp` usage and test that predates PF-75
  renders unwrapped and must keep working. A missing theme is a bug worth
  surfacing loudly; a missing splash is the normal case. Settled in PF-75.
- Splash read and write are **separate hooks** — `useSplashReady()` returns the
  boolean, `useSplashControls()` returns `{ ready, setReady }`. Unlike
  `useTheme()`, which bundles read and toggle because toggling is meant to be
  callable from anywhere, `setReady` should only ever be called by the splash
  itself (PF-78). Keeping it off the hook that `Reveal` and `CountUp` call stops
  every consumer of splash state from also being able to control it.
- **Mobile nav overlay (PF-79, now built)**: the ambient layer shows through —
  canvas and grain stay visible under the full-screen menu. The overlay uses a
  translucent surface tone (same move as the header's `rgba(var(--ftr),.86)` +
  blur), never a solid background. Settled when PF-79 was written: **z-index
  80** (clears grain's 70, stays under splash's 100), **breakpoint 768px**
  (this stack's Tailwind `md:` default, nothing prototype-derived), content is
  the same nav restacked — no item invented, none dropped.
  **The overlay root is itself the backdrop — one element, not a backdrop layer
  plus a panel on top of it.** Two stacked full-size layers means the upper box
  swallows every click, so a backdrop underneath receives only the clicks that
  miss the panel, which on a full-viewport panel is none. Built that way first
  and caught in a browser: backdrop-click did nothing. The surface, the
  centring and the click-to-dismiss have to be the same box, with the inner
  `<nav>` calling `stopPropagation()` so the theme toggle does not dismiss the
  menu. Guarded by two tests in `Navbar.test.jsx` — one that an outside click
  closes, one that an inside click does not.
- **Cursor-web frame budget (PF-76)**: if a real device misses budget, lower
  the 80-node web cap first — the 2600 star-density divisor is the fallback,
  not the first move. Note for whoever revisits this: the cap only bites on
  pointer-capable hardware. A touch-only phone never fires `pointermove`, so
  `mouse` sits at `(-9999,-9999)` and the near-cursor array stays empty
  regardless of the cap — the O(n²) web loop already costs ~nothing there. If
  a touch-only phone alone misses budget, the cost is the baseline star draw
  loop, and the divisor is what actually helps.
- Vocabulary deletion is hard-delete with cascade, behind an impact-count confirm.
- Cloudinary for file storage, behind a provider interface.
- Résumé is PDF only; a new upload hard-deletes the old.

### PF-111 — every media field is written by a DEDICATED route, never by a save (2026-09-23)

**Four routes own the whole lifecycle** — `PUT|DELETE /api/about/avatar`,
`PUT|DELETE /api/projects/:id/background` — each doing upload → save →
destroy-old inside one handler, mirroring `uploadResume` (PF-60), which was
already the only correct media lifecycle in the codebase.

⚠️ **THE REASON IS SECURITY, NOT PATTERN SYMMETRY, and the difference
matters if anyone reopens this.** The rejected alternative was the obvious
one and fits the existing admin flow: upload through the generic
`POST /api/upload`, get `{url, publicId}` back, PUT it with the rest of the
form, and let the controller destroy whatever publicId it previously held.
That makes a **destructive Cloudinary delete depend on a value supplied by
the client** — and combined with the `$set: req.body` writes this same
ticket had to close, a crafted save could have named any publicId in the
bucket and had the server destroy it. A dedicated multipart route means the
server derives every publicId from its own upload response and the client
never names one at all.

Two lesser reasons reinforce it and are not sufficient alone:
`findOneAndUpdate`/`findByIdAndUpdate` run **no `pre('save')` hook**, and the
upload → save → destroy ordering only holds inside a single handler.

**Consequences, all deliberate:**
- `PUT /api/about` STRIPS `avatar` and `resume` from `$set`; `PUT|POST
  /api/projects` strips `backgroundImage.src` and `.publicId` and keeps
  `opacity`, which is content. ⚠️ Opacity is written as the **dot path**
  `backgroundImage.opacity` — a nested object makes Mongoose `$set` the
  whole sub-document and wipe `src`/`publicId`.
- `POST /api/upload` therefore has **zero consumers**. Kept, and given the
  `isConfigured()` 503 guard it never had; deleting an endpoint is PF-120's
  call.
- ⚠️ **REJECTED: folding the two upload handlers into one shared helper.**
  They differ in resource type, folder, size limit, accepted formats, stored
  metadata, the document loaded and the shape returned — six parameters,
  every one a place a portrait could be destroyed with a project's
  arguments. Two readable handlers beat one clever one where the failure
  mode is deleting the wrong file.

### PF-111 — a media file is destroyed on REPLACE **and** on RECORD DELETE (owner, 2026-09-23)

Owner's answer to a direct question: deleting a project also destroys its
background image; removing the portrait or résumé destroys the file. The
2026-08-31 orphan finding only ever named *replacement*, and `deleteProject`
never touched Cloudinary at all.

⚠️ **The ROW is deleted FIRST and the file second, non-fatally.** A
Cloudinary outage must not be able to block a delete. The failure this
ordering produces is the recoverable one — a logged orphan — rather than a
project the admin cannot remove. Same reasoning as `removeResume` clearing
the slot before destroying the file.

⚠️ **`storage.destroy(publicId, 'image')` — the resourceType is
load-bearing.** `storage.js:70-77`: a wrong one returns
`{ result: 'not found' }`, an HTTP success that deletes nothing, creating the
orphan silently from inside the code written to prevent orphans. `'raw'` is
correct for the résumé and wrong for everything else. Pinned by tests.

### PF-111 — uploaded images are PNG, JPEG or WebP, checked by MAGIC BYTES (owner, 2026-09-23)

**SVG is rejected**, and that is the entry worth reading before "adding SVG
support for logos": SVG is not a picture format, it is an XML document that
may carry `<script>`, so one served from our own delivery URL is a
stored-XSS vector. It is the same reason `Project.backgroundImage.src`
already rejects `data:` URIs. GIF was offered and declined.

⚠️ **The gate is `utils/fileType.js`'s `MEDIA_IMAGE_MIME`, which is NARROWER
than `middleware/upload.js`'s `ALLOWED_IMAGE_MIME`** — the latter also lists
`image/avif`, because `POST /api/upload` accepts it. That is not drift: the
multer list screens the CLAIMED mimetype for every upload route, and the
handler's list is what actually decides. A test pins AVIF → 415 on the
portrait route specifically. ⚠️ Do NOT "unify" the two lists; they answer
different questions.

⚠️ **SVG returns `null` from the sniffer rather than being recognised and
named**, unlike GIF/BMP/TIFF which are detected purely to produce a precise
415. SVG has no magic number — it is XML, optionally preceded by whitespace,
a BOM or an `<?xml?>` declaration — so any rule loose enough to catch every
real SVG is loose enough to mislabel other XML. Unrecognised-therefore-
rejected is the correct outcome.
- Blog content is `sections[]`, not a flat string.

### PF-97 — the admin Blog editor is a SECTIONS editor, not a markdown box (2026-09-04)

**Owner-requested, and it is a deliberate deviation from a frozen design
file.** `docs/design/Admin.dc.html:478-481` shows the blog editor as one
`required` textarea labelled *"Content \* (Markdown supported)"*. The
shipped panel no longer has that field at all. It has a repeatable
sections editor: per section a heading, a paragraph list and a bullet
list, with add / remove / reorder.

⚠️ **Do NOT "restore" the textarea to match the export.** That is what a
fidelity pass will want to do, and it re-breaks the panel completely.

**Why the prototype loses here, when it normally wins.** The prototype's
admin form is not a design decision that Phase 2 overrode — it is
*older than the schema*. `Admin.dc.html` was exported against Phase 1,
where a post's body genuinely was one Markdown string. PF-59 replaced
that with `sections[]` and the design file, frozen since 2026-08-22, was
never re-exported. So the textarea is not the design's judgement about
how a post should be authored; it is a field that no longer exists.
Transcribing it faithfully produced an editor bound to a dead column,
which is exactly the state PF-97 found and repaired.

This is narrower than it sounds and does not loosen the rule. The
prototype still wins on every value it actually expresses — the form's
other fields, their labels, their order, the copy, the checkbox
wording. What it cannot be the authority on is the shape of data it
predates.

**Considered and rejected: keep the single textarea and translate.**
Serialise `sections[]` down to `## heading` / paragraphs / `- bullets`
on open, parse it back on save. It was the recommended option precisely
because it needed no deviation — the form would have looked identical
to the export. Rejected by the owner in favour of editing the real
structure. Worth recording *why it was tempting*: it is the only option
that keeps a frozen design file honest without an entry like this one.
The cost that made it lose is that a Markdown box labelled "Markdown
supported" would not have supported Markdown — anything outside the
three transcribed forms (numbered lists, code blocks, sub-headings)
would silently flatten into a paragraph, and a lossy translation sitting
between the author and the database is a bug generator.

**Sanctioned scope, so this does not sprawl:**
- The **tag chip picker** in the same prototype form (click to add, `×`
  to remove, `+ ADD TAG`) was deferred to Sprint 14 and then **REVERSED
  THE SAME DAY — it is BUILT in PF-97.** ⚠️ The deferral was made on my
  mischaracterisation of it as "a look-and-feel improvement"; it is not.
  The `×` performs a **cascading delete across every blog post**, which
  is why the backend ships a dedicated impact-count endpoint and why the
  entry below on vocabulary deletion exists at all. The owner spotted the
  gap from the design and asked. **The comma-separated input STAYS
  alongside it** — it is how a one-off tag gets typed; the picker is how
  the shared pool gets used. Both, not either.
- The **`tech` chip picker for the Projects panel** remains deferred —
  same `Vocabulary` API, different form, different ticket.

⚠️ **The `/blog` filter-chip row is driven by the tag pool, but only its
IN-USE half (owner decision, 2026-09-04).**

A chip appears on `/blog` when a vocabulary tag is carried by **at least one
PUBLISHED post**. `GET /api/vocabulary/tag?inUse=true` is that list; PF-98
consumes it and prepends `'All'` client-side (`utils/blogQuery.js`'s
`buildMatch` already treats `'All'` as no filter).

**Two alternatives were considered and rejected:**

- **The whole pool as the chip row** — the literal reading of the request,
  and zero backend work. Rejected because a pool value with no published
  post behind it renders a chip returning *"no posts found"*, and that is
  trivial to produce: add a tag then cancel the post, tag only a draft, or
  delete the last post using a tag (the cascade runs one way only, so the
  row survives). A filter guaranteed to fail is worse than an absent one —
  a visitor cannot tell a stale pool entry from a broken site.
- **Deriving the row from the posts, as the design does**
  (`Blog.dc.html:327`, `ALL_TAGS = ['All', ...new Set(POSTS.flatMap(p =>
  p.tags))]`). Rejected because the admin panel would then have no influence
  on the public row, which is the thing that was asked for. ⚠️ It is also no
  longer *possible* the way the design does it: PF-96 made `?q=`/`?tag=`
  server-side, so the list response is already filtered and chips derived
  from it would shrink as you filter. The row needs a source independent of
  the current filter.

⚠️ **`?inUse=true` and the impact count must NOT share a filter.** `impact`
counts **every** document including drafts, because the delete cascade
really does strip drafts and the confirm must not understate the damage.
`?inUse=true` counts **published only**, because a draft-only tag must never
become a public chip. They look like duplicated logic that ought to be
unified; unifying them breaks one or the other.

⚠️ **Omitting the param must keep returning the full pool.** The admin
picker depends on it — a tag has to be pickable *before* anything uses it,
or a newly created tag could never reach a first post. Guarded by a test.

**Not built, decided:** a vocabulary row is NOT removed when its last post
is deleted. Keeping the tag is useful for the next post, and `?inUse=true`
already stops it reaching the public page.
- PF-97 changed the panel's **function and structure only**. `/admin`'s
  palette, its light theme, `global.css`'s `:root` deletion and the font
  cutover remain **one** Sprint 14 job. The new editor deliberately
  reuses `AdminAboutPanel`'s existing bio-paragraph idiom (glass card,
  mono uppercase labels, numbered gutter, `×` remove, `+ Add` outline
  button) rather than inventing a look, so that restyle stays one job
  and not two.

⚠️ **Section order is meaningful, which is why reorder exists.** The
reading view numbers sections 01·02·03 in array order, so without ↑/↓ a
mis-ordered post could only be fixed by retyping it. The arrows are not
decoration.

### PF-98 — the `/blog` index (2026-09-05)

Four deviations from `docs/design/Blog.dc.html`, all raised and agreed before
building. **Do not "restore" any of them to match the export.**

- **⚠️ The filters live in the URL** — `/blog?q=…&tag=…` (owner-approved
  2026-09-05). The prototype keeps `query` and `tag` in component state
  (`Blog.dc.html:330`), so a refresh clears them and the back button leaves
  the page. In the shipped site a filtered view is bookmarkable and
  shareable, the back button undoes a filter, and PF-99's reading view can
  link a tag straight back into a filtered index.

  ⚠️ **Search writes with `replace`; a tag chip PUSHES.** Deliberate and
  measured: six typed characters add **zero** history entries, one chip click
  adds **one**. A half-typed search term is not a place you were; a filter
  is. Both halves are guarded in `e2e/blog.spec.js` — an earlier version of
  that test asserted "one Back returns to /blog" and was wrong about its own
  subject, because `replace` overwrites the entry it would have returned to.

- **⚠️ There are TWO empty states, where the prototype has one**
  (owner-approved 2026-09-05). The design's copy — `Nothing filed under
  that` / `Try another keyword or clear the filters.` / `RESET FILTERS` —
  ships **verbatim** and is used when a filter matched nothing. A second
  state, `Nothing filed yet` / `The first field note is still being
  written.` with **no reset button**, covers a blog with no published posts,
  where the design's copy would tell a visitor to clear filters they never
  set.

  ⚠️ **The discriminator is the UNFILTERED TOTAL, not the rendered list's
  length.** Zero posts anywhere is a different fact from zero matches, and
  only the second list can tell them apart.

- **The post cards are `<Link to={/blog/:slug}>`, not `<button>`.** Forced by
  the port, not a preference: the prototype opens an in-page overlay because
  a single-file export has no router.

- **The chips carry `aria-pressed` and the search input has an `aria-label`.**
  The prototype signals the active chip with colour alone and leaves the
  field unnamed (its only label content is a decorative `/`). Both are
  invisible on screen, so implementation choices rather than design changes.

**⚠️ `/blog`'s tag pills are a FIFTH and SIXTH variant. Do NOT compose
BlogSection's.** Verified against both prototypes, and this is the most
likely fidelity mistake on the page because the wrong one renders *almost*
right:

| | teaser (`Portfolio…:436`) | `/blog` featured (`Blog:170`) | `/blog` card (`Blog:188`) |
| --- | --- | --- | --- |
| `font-size` | 10.5px | **11px** | 10.5px |
| `padding` | 5px 10px | **6px 12px** | **5px 11px** |
| `letter-spacing` | .06em | **none** | **none** |
| transition/hover | yes | **none** | **none** |

⚠️ **The GRID pill is the dangerous one** — identical `font-size` to the
teaser's and one pixel of padding apart on a single axis. Pinned in
`BlogPage.test.jsx` as *exactly two* differing properties, cross-parsed from
`BlogSection.module.css`, so a later edit that collapses the two shapes fails
rather than passing quietly. The `.badge` differs too: `5px 11px` here,
`5px 10px` in the teaser.

**Carried forward from existing locked decisions, applied to this page:**

- **The featured card's ghost `01` is REMOVED** — the 2026-08-22 owner
  decision says in as many words that the `/blog` index inherits it.
  `.sweep` **stays** (a different absolute child), and the grid's
  `02/03/04` numerals **stay**. Guarded three ways and mutation-tested: both
  putting the numeral back and sweeping `.sweep` up with it fail.
- **PF-91's `--muted2` → `--muted` in DARK only on a tinted surface**, applied
  to `.cardMeta`. Re-measured on this card rather than assumed: `--muted2`
  gives **4.15** at 10.5px against the composited card ground, below the 4.5
  AA needs; `--muted` gives **7.00**. Light passes at **5.95** with `--muted2`
  and is untouched. Wins on specificity (0,2,1), never emission order.
- **PF-91's separator alpha**: `.cardMetaSep` is `var(--acc)` at **`.9`**,
  where `Blog.dc.html:182` declares `.65`. Same separator, same size, same
  surface class as the two PF-91 already unified.

**The count pill is suppressed at zero rather than reading `0 POSTS`** —
BlogSection's precedent, for the same reason: during a cold load or after a
failed fetch, zero is wrong rather than merely absent.

**The grid numerals are POSITIONAL** (`String(i + 2).padStart(2, '0')`). The
prototype authors a `no` per post; the schema has no such field, so they
renumber as you filter. Accepted.

**⚠️ The header section KEEPS its radial gradient.** The site-wide section-wash
removal (2026-08-18) took decorative gradients off the home page's sections
and explicitly kept card and panel surfaces. This is the Blog screen's own
page-header treatment, declared on the section because there is no card to
move it onto. Not an oversight.


## PF-99 — the reading view and the view counter (2026-09-06)

- **`GET /api/blog/:slug` returns `index` and `total` alongside
  `{ post, prev, next }`.** Zero-based position in the ordered published
  list, and the published count. ⚠️ **Both were ALREADY COMPUTED** in
  `getPostBySlug` to build the neighbours and were being discarded —
  returning them is two lines. **Rejected: letting the client fetch the
  list and find the position itself.** That is a second expression of an
  ordering `backend/src/utils/blogQuery.js` owns — precisely the drift
  PF-96 collapsed into one shared sort spec — and it costs an extra round
  trip on a cold-loaded shared link.

  ⚠️ Zero-based because it is a POSITION, not a label. The reading view
  adds 1 and pads, as `BlogPage.jsx` already does for card numerals.
  Padding server-side would push a presentation decision into the API.

- **⚠️ THE VIEW COUNTER IS A SANCTIONED ADDITION WITH NO PROTOTYPE
  SOURCE** (owner-requested 2026-09-06). Neither `Blog.dc.html` nor
  `Portfolio Revolution.dc.html` shows a view count anywhere. Same
  footing as `BrandIcons.jsx`, which is also wholly a deviation — a
  fidelity pass diffing against the frozen export WILL flag every call
  site.

  ⚠️ **Almost none of it was new code**, and that is the part worth
  remembering: `Blog.views`, the `$inc` endpoint (PF-64), its 30/min
  limiter, and `views` in every list payload (both list endpoints use an
  EXCLUSION projection, `{ content: 0 }`) all already existed, and
  `AdminBlogPanel.jsx` already printed the number. Every count read 0
  for exactly one reason: **nothing had ever called the endpoint.** No
  backend change was made for this half. Do not add an endpoint, a
  projection or an aggregation to "expose views" — grep first.

- **A post with fewer than one view renders NO counter at all**
  (owner's decision, 2026-09-06). ⚠️ **Stated cost, accepted rather than
  discovered later:** a missing counter and a broken one look identical
  on screen, and card heights vary by data. Mitigated by pairing every
  test — `views: 12` renders it, `views: 0` renders nothing — so the
  absence has a guard behind it. The layout consequence is handled by
  making the CTA the FIRST child of a `space-between` row, so a card with
  no counter puts its CTA exactly where a card with one does.

- **Placement, per surface, and the row is deliberately different:**
  bottom-right on `/blog`'s two card shapes and the home teaser's
  featured card; **appended to the META LINE** on the teaser's three
  compact rows, after the reading time. A row is a numeral, a text block
  and a chevron — its only right-hand corner already belongs to the
  chevron. ⚠️ The `·` separator before it is CONDITIONAL, or an unread
  post's meta line ends `1 MIN READ · `, which reads as data that failed
  to load.

- **The admin panel's count is a stat chip beside the Published/Draft
  badge, and the old `· {post.views} views` meta-line fragment is
  DELETED.** Leaving both would print the same number twice per row —
  invisible in review, because both copies are correct. A test pins the
  absence.

- **`← ALL POSTS` becomes `← BACK TO RESULTS` when the reader arrived
  from a filtered index**, and returns to that filtered view
  (owner-requested 2026-09-06). A copy deviation from `Blog.dc.html:72`.
  The filter travels as **router state**, not in the post's URL.
  ⚠️ **Rejected: `/blog/docker-compose?tag=Docker`.** It survives a
  refresh, and it also puts filter params the post does not use into
  every shared link. State is lost on a hard refresh instead, and the
  fallback is plain `/blog` under the honest `← ALL POSTS` label.
  ⚠️ Prev/next re-pass the same state, or the context evaporates after
  one hop and the label changes mid-read.

- **An unknown or unpublished slug renders an INLINE not-found panel,
  keeping the URL** — not a redirect to `NotFoundPage` (owner's decision,
  2026-09-06). `NotFoundPage` is still the **Phase 1 layout** until
  PF-100, so a mistyped blog link would otherwise drop the reader into
  the old palette entirely. ⚠️ Its link reads **`BROWSE FIELD NOTES →`**,
  NOT `← ALL POSTS` — the article's back link is on screen at the same
  time, and two links with the same accessible name going to the same
  place announce identically. Caught by Playwright strict mode, pinned in
  both suites.

- **The reading view uses NO `Reveal`, and that is transcription.** The
  prototype's reader (`Blog.dc.html:69-121`) carries no `data-reveal` at
  all — it animates the whole `<article>` once with `riseIn .8s` and
  leaves the body static. ⚠️ **Consequence: PF-93's "never declare a
  transition on a Reveal-wrapped element" is VACUOUS on this screen**, so
  `.tagPill`'s own transition is correct and the other hover states snap,
  which is also the export's behaviour. Do not "fix" either one.

- **The reading view's tag pill is DUPLICATED from `/blog`'s
  `.featuredTagPill`, not composed — deliberately.** ⚠️ The two are
  byte-identical today (11px / 6px 12px / `rgba(252,163,17,.08)` / `.22`
  border / `var(--text)`), the reader's adding only a `transition`. They
  come from two different prototype lines (`:83` and `:170`) that happen
  to agree, not from one shared intent, and `docs/design/` has been
  frozen since 2026-08-22 — so they will drift apart under any future
  owner instruction rather than together. Composing one from the other
  would silently couple them. (⚠️ The PF-99 ticket claimed they differed
  in fill and border. They do not; the file won.)

- **PF-91 Group A extended to two new rules** — `--muted2` → `--muted`,
  **dark only**, on `BlogPage.module.css`'s `.cardViews` and
  `BlogSection.module.css`'s `.views`. Measured in Chromium against the
  real composited card: `--muted2` at 10.5px gave **4.15 on the grid card
  (FAILS AA in the default theme)** and 4.55 on the featured card; after,
  **7.00 and 7.68**. Light was 5.45 / 5.95 and is untouched.
  ⚠️ **Both took the override, not only the failing one** — 4.55 is not
  survivable headroom on the owner's own precedent, the footer copyright
  having gone 4.97 → 4.28 purely from a surface tint that touched none of
  its own colours. Wins on SPECIFICITY (0,2,1), never emission order.

- **The view counter's hidden label is singular at one — "1 view".**
  Trivial-looking and recorded because of HOW it was found: the label is
  visually hidden, so "1 views" was invisible on screen and only a probe
  reading `textContent` caught it — and it is the MOST common state, not
  an edge case, since every post passes through exactly 1 the first time
  anyone reads it.

### Follow-up, 2026-09-07 — the reading view's second back control

- **⚠️ THE READING VIEW HAS TWO `← ALL POSTS` CONTROLS, one at the top of
  the article and one after the prev/next cards** (owner-requested
  2026-09-07). No prototype source — `Blog.dc.html:69-121` has one, at the
  top. Finishing a post otherwise left only PREVIOUS / NEXT in reach, both
  of which move sideways to other posts, so leaving for the index meant
  scrolling the whole article back up. The footer is not an escape either:
  its "Field Notes" entry resolves to `/?nosplash=1#blog`, the home page's
  teaser, not `/blog`.

  ⚠️ **Both read the SAME `backTo`/`backLabel`**, deliberately not derived
  twice — that is what stops the two ends of one page disagreeing about
  where "back" is. Both relabel to `← BACK TO RESULTS` together.

  ⚠️ **The bottom one is gated on a LOADED POST and is OUTSIDE the
  `(prev || next)` guard.** Absent while loading and on the not-found panel
  (neither scrolls, and the panel has its own exit); present for a single
  post, which is the one case with no other navigation at all.

- **⚠️ TWO LINKS SHARING ONE ACCESSIBLE NAME IS CORRECT HERE, and it was a
  DEFECT one day earlier — the distinction is worth keeping straight.**
  PF-99's recheck renamed the not-found panel's link because it and the
  back link were **visible together in one region serving one purpose**.
  Top-and-bottom repetition of a single control across a long article is
  the ordinary pagination pattern and is fine. **Do not "fix" it by
  renaming one**; the cost is paid in test locators instead —
  `e2e/blog.spec.js` names which end it means with `.first()`/`.last()` and
  pins `toHaveCount(2)`, while the not-found test pins `toHaveCount(1)`.

- **`.pillLink` is the ONE declaration of the reading view's pill shape**,
  composed by `.backLink`, `.backLinkBottom` and `.notFoundLink`. Extracted
  when the third consumer landed. ⚠️ **This does NOT reopen the rejection of
  `composes: pill from patterns.module.css`**, which stands: patterns'
  `.pill` declares `color` and would tie with the composing class at
  (0,1,0), resolving on bundle emission order. `.pillLink` is local and
  carries the shape only, so nothing is declared twice and there is no tie.
  A test pins that the composing classes may add `margin-bottom` and
  nothing the shape already owns.

- **`/blog` scrolls to the top on a PUSH arrival, never on a POP**
  (2026-09-07). ⚠️ **Not a preference — it fixes a defect the bottom control
  created.** React Router carries scroll position across a navigation, and
  the bottom control sits ~900px down a post; a shorter filtered index then
  clamped to its own bottom. Measured `scrollY 912` against `maxScroll 911`,
  which put the cards on screen and the search box, chips and CLEAR ALL
  above the fold — exactly the controls the owner wanted reachable after a
  read.

  ⚠️ **Three things make it correct, and removing any one breaks it:**
  skipping `POP` so Back and Forward still RESTORE the reader's place in the
  grid; a **once-per-mount ref**, because this page rewrites its URL on every
  keystroke (REPLACE) and every chip click (PUSH) and would otherwise yank
  to the top mid-filter; and `'instant'` rather than `'smooth'`, which is
  what page arrival does and which sidesteps the fact that a JS `scrollTo`
  with an explicit behavior ignores `motion.css`'s reduced-motion override.


## PF-100 — the 404, and the first screen with no prototype source (2026-09-07)

**⚠️ `docs/design/` HAS NO 404 AND NEVER DID.** Measured, not assumed:
zero matches for `404` or "not found" across all three `.dc.html` files,
and `github.md`'s screen map lists ten screens, none an error page. So
this is the first Phase 2 surface built with nothing to transcribe from.

**The rule that made it safe: recompose, don't invent.** The ARRANGEMENT
is new and owner-approved; every VALUE in it is transcribed verbatim from
an existing prototype element, and each names its source in the module.

| element | value | transcribed from |
| --- | --- | --- |
| headline | Anton, `clamp(34px,5vw,64px)`, `.95`, uppercase | `Portfolio Revolution.dc.html:210` — the "WHO I AM" heading |
| eyebrow | mono, `12px`, `.24em`, `var(--acc)` | the five numbered section eyebrows (195, 247, 312, 417, 493) |
| body | `15px` / `1.75` / `var(--muted)` | `BlogPostPage.module.css`'s `.notFoundBody` |
| pills | `999px`, `16px 26px`, mono `12.5px`, `.1em`, filled 700 / outlined 500 | `Portfolio Revolution.dc.html:118-119` — the hero CTA pair |
| entrance | `riseIn`, `.8s`, `cubic-bezier(.16,1,.3,1)`, `both` | `BlogPostPage.module.css:53-57` |

**No new keyframe**, so `keyframes.test.js`'s pinned count is untouched.

### ⚠️ THE GHOST `404` WAS APPROVED AND THEN WITHDRAWN — SAME SESSION

A giant translucent `404` behind the headline was the owner's first
choice on 2026-09-07. It was **withdrawn once it was pointed out that it
reinstates the treatment removed on 2026-08-22** — the featured card's
ghost `01`, gone from the home teaser with "/blog inherits the removal".

**Both halves recorded because the reversal is the useful part:**
- The design was chosen from a preview, without the removal in view. A
  visual choice can conflict with a locked decision without anyone
  noticing, and the preview is exactly where that is invisible.
- The counter-argument was real and was still not taken: the removed one
  was clipped in a card corner by `overflow: hidden`, this would have
  been centred on an open page, and the more recent owner decision wins
  by this project's own rule. The owner chose consistency anyway.

⚠️ **So the 404 carries NO decorative numeral, and that is DECIDED, not
overlooked.** Guarded as an absence in `NotFoundPage.test.jsx` — the
third such guard, after `BlogSection` and `BlogPage`. Mutation-tested:
adding an `aria-hidden` numeral back fails it.

⚠️ The guard is **scoped to the `<section>`, not the container** —
`CursorGlow` and `GrainOverlay` each render a legitimate `aria-hidden`
div inside `PageShell`, so a container-wide count would assert the
ambient layer is missing, under a name pointing somewhere else.

### The pill pair is a SECOND transcription of the hero's, deliberately

`NotFoundPage.module.css` re-declares the hero CTA pair rather than
sharing `HeroSection.module.css:275-317`. Composing across would make a
section module a library; extracting to `patterns.module.css` would
couple two screens that are free to diverge, and `docs/design/` is frozen
so the next instruction moves one and not the other. **Same call, same
reason, as `BlogPostPage`'s byte-identical tag pill.**

### What this page does NOT have, each stated rather than omitted

- **No `Reveal`** — one `riseIn` on the container, `BlogPostPage`'s
  precedent. ⚠️ PF-93's transition rule is therefore VACUOUS here, which
  is why the pills correctly declare their own.
- **No `ErrorBoundary`** — the other two Phase 2 pages wrap content that
  FETCHES; this markup is static and has nothing to catch.
- **No `.section-hero`** — noted because it looks like the obvious thing
  to compose. It is an orphan with **zero consumers**, and its padding
  was transcribed for the hero specifically.

### Accessible name: sentence case in the DOM, uppercase in CSS

The prototype's own idiom (the hero writes "Parindra", not "PARINDRA").
⚠️ **Consequence the two suites do not share:** the accessible name is
`Page not found`. testing-library matches names in FULL and
case-SENSITIVELY; Playwright matches by SUBSTRING and
case-INSENSITIVELY. Both specs name the DOM string, and the E2E one
passes `exact: true`. Asserting `PAGE NOT FOUND` would fail in one suite
and pass in the other for the wrong reason.

### ⚠️ `FIELD NOTES →` collides with the Footer under Playwright strict mode

The Footer carries its own `Field Notes` link on every route, so a
page-level locator for the new pill resolves two elements and throws —
which reads as the feature being gone. The E2E locator is scoped to
`main`. Built in deliberately, not discovered.


## PF-101 — the two missing states, and the sweep (2026-09-07)

### `/blog`'s ERROR state is an ADDITION with no prototype source

`Blog.dc.html` has an empty state (`:196-202`) and **no error state**. Before
PF-101 a failed fetch rendered *nothing*: `showGrid = !isError` killed the
featured block and the grid, and `isEmpty` excluded `isError` so neither
empty branch fired. The page went blank under a still-rendered search
header, recorded only by a `console.error`.

**Owner-approved 2026-09-07, on the explicit condition that it invents no
new visual language.** It reuses the `.empty` surface PF-98 already shipped
— same dashed `rgba(252,163,17,.34)` border, same `rgba(252,163,17,.04)`
wash, same `clamp(22px,3vw,34px)` heading — with error copy and a retry in
place of `RESET FILTERS`.

⚠️ **NOT folded into `isEmpty`.** "No posts match" and "the API failed" are
different sentences, and PF-104's `notFoundMessage` names the search term —
meaningless when nothing was fetched.

⚠️ **`role="alert"`, where the filtered-empty panel is `role="status"`.**
That one is deliberately polite because live search fires it on nearly
every keystroke; this one is not keystroke-driven and is a real failure, so
it interrupts. **Both directions are pinned by tests** — the two panels
could otherwise silently converge on one role.

⚠️ `type="button"` on the retry, even though it sits outside the search
`<form>`. PF-97 shipped the opposite and a confirm dialog silently saved
the form.

Measured, composited, one clean load per theme: heading **19.48** dark /
**15.01** light, body **7.38 / 6.21**, retry **8.62 / 5.74**.

### The home teaser's EMPTY state

`hasData = !isLoading && !!featured` is false for a *successful* fetch of an
empty blog, so both branches fell to their loading placeholders and nothing
ever flipped them back — `aria-hidden` grey blocks, permanently, with no
copy. The new branch mirrors `BlogPage`'s zero-posts panel **word for word**
so the two surfaces agree about what an empty blog looks like.

⚠️ The values are transcribed into `BlogSection.module.css` rather than
shared with `BlogPage.module.css`. Same call, same reason, as
`BlogPostPage`'s byte-identical tag pill: `docs/design/` is frozen, so the
next owner instruction moves one and not the other.

⚠️ **BROWSE ALL WRITING stays.** The empty panel replaces the featured slot
and the rows render `null`; the link is a fixed child of the column with no
dependency on the query, exactly as it already survives the loading state.

### `sweep` now animates `background-position`

One line in `base.css:136`, matching both prototypes byte-for-byte. All
three consumers already carried the correct `background-size`, so **no
consumer changed** and `animations.css` did not either.

⚠️ **The sheen is subtle at the design's own values** — effective source
alpha **0.0635** at the band's peak, about **+16 R / +10 G / +1 B** through
`mix-blend-mode: screen`. It is clearest in motion. **That is the
prototype's number; amplifying it is a design change and needs asking.**

⚠️ `AboutSection`'s `.portraitSweep` is on the **home page**, outside this
ticket's blog scope, and changed anyway — batching all three was the whole
reason the fix was parked in PF-101.

### Titles wrap rather than clip

`.featuredTitle` (`/blog`) and `.title` (`/blog/:slug`) take
`overflow-wrap: anywhere`, matching `.emptyTerm`'s existing precedent.
⚠️ Not a narrow-viewport fix: an unbroken 85-character token exceeded the
box at **1280px** as well as 320. The teaser's rows and the reading view's
nav cards were measured and need no guard — `.rowBody`'s `min-width: 0`
already covers the first.


## The blog teaser's featured card fills its cell (2026-09-07)

**Owner-requested, and a DEVIATION — not a repair.** `Portfolio
Revolution.dc.html:421` declares `align-items: start` on the teaser's outer
grid and its featured card carries no `height` or `min-height`;
`BlogSection.module.css` matched it value for value. The transcription was
faithful. The owner asked for the change after seeing the result.

**What it looked like.** Measured live, both themes: featured card **394px**
against a right column of **631px**, leaving **238px** of page background
under the card.

**The change, and why it is scoped the way it is:**

| element | declaration | why |
| --- | --- | --- |
| `.featuredCard` | `align-self: stretch` | fills the cell |
| `.featuredFooter` | `margin-top: auto` | spends the reclaimed height on the CTA alone |
| `.featuredPlaceholder` | `align-self: stretch` | keeps the load from jumping |
| `.grid` | **unchanged — `align-items: start`** | see below |

⚠️ **The grid is deliberately NOT changed.** `align-items: stretch` there
would also stretch the right column, which is the case PF-86 was right to
prevent: with few rows the column becomes the shorter item and its 12px
gaps spread to fill. That never happens at three rows — the column is the
taller one — so PF-86's reasoning was sound about a case that does not
ship. **Both halves are true; they apply to different post counts.** The
deviation is one property on one element.

⚠️ **`justify-content: space-between` on the card was tried and REJECTED.**
It redistributes all six children, floating the `LATEST POST` badge alone
and pulling the title off its excerpt — it overrides the card's transcribed
`gap: 16px`. `margin-top: auto` moves only the CTA and leaves every other
spacing intact. Pinned as an absence so it cannot return as a tidy-up.

⚠️ **`margin-top: auto` REPLACES the prototype's `margin-top: 6px`; it is
not a floor on top of it.** `auto` resolves to **0** where there is no free
space, so in the single-column layout the gap above the CTA is the card's
own 16px rather than 22px. Six pixels, at widths where the card is
full-bleed. Measured and accepted, recorded so it is not later filed as a
regression.

⚠️ **The placeholder pairing is load-bearing, not tidiness.**
`min-height: 394px` was measured by PF-86 to match the real card so the
grid does not shift when data lands. Stretching the card without it would
have reintroduced that shift. Measured after: placeholder **629px** →
card **631px**, a **2px** jump; unpaired it would have been **237px**.

⚠️ **`.empty` does NOT stretch, deliberately.** When the blog is empty the
rows render `null`, so the column is just `.browseAll` and the panel is
already the taller item — stretching would inflate a short message to full
height if the column ever grew.

**Accepted consequence, stated rather than discovered later:** the card is
**38%** empty inside at 1440/1280, **47%** at 1024 and **54%** at 768. At
the mid widths the two tracks are only ~340px each, so the rows wrap and
the column balloons — that emptiness exists today as bare background under
a short card, and this change relocates it inside the card rather than
creating it. Owner reviewed the 768px case specifically and chose to keep
one behaviour at all widths. **The mid-width strain of this two-column
layout is a separate, pre-existing weakness, not this change's to fix.**


## The blog teaser's featured card carries a FIXED BACKDROP PHOTOGRAPH — one per theme (2026-09-07)

**Owner-requested, an ADDITION with no prototype source.** The prototype's
featured card has its gradient and `.sweep` and no image. **Fixed**
backdrops, deliberately not per-post — `Blog.coverImage` exists in the
schema (`Blog.js:113`) with no consumer and is **not** wired to this.

Implemented as `.featuredCard::before` — pure CSS, no JSX change.

### ⚠️ THIS SUPERSEDES AN ALWAYS-DARK CARD DECIDED THE SAME DAY

For part of 2026-09-07 the card was **dark in both themes**, with the light
theme restoring `tokens.css`'s `:root` palette on `.featuredCard` so
descendants inherited dark values. **That decision was sound** — the navy
photograph could not carry the light theme's dark ink, and PF-91's terminal
panel is the precedent ("the SURFACE decides, not the colour").

It was replaced only because the owner then supplied a **light-appropriate
photograph**, which removes the constraint that forced it. Both halves are
recorded so the reversal is legible rather than looking like drift.

⚠️ **Do not re-add the light token block.** A test asserts its absence.
Layered on top of the current design it would leave a dark card wearing a
light photograph.

### Two photographs, two crops

| | dark | light |
| --- | --- | --- |
| asset | `blog_section_first_card.jpg` (299,131 b) | `blog_section_first_card_Light_Mode.jpg` (349,837 b) |
| crop | `left center` | **`center`** |
| scrim (`--gnd` alphas) | .88 → .56 | **.84 / .84 / .80 / .34 / .16** |

⚠️ **The crops differ on purpose and normalising them breaks one.** The
light photograph contains the WORD "BLOG" in Scrabble tiles; rendered at
all three positions, `left center` **slices the G**. The dark photograph's
objects sit in its left third and want `left center`. Vertical has no slack
to tune — `cover` yields exactly 631px — so the word cannot be moved out of
the text's way; its upper half is scrimmed.

⚠️ **The light scrim is a legibility requirement, not a look.** 19.7% of
that photograph's pixels are dark (wood between tiles, black letters); its
5th-percentile backdrop luminance gives **1.07** against `--strong`.
Measured as the top alpha rose:

| top alpha | excerpt | meta | |
| --- | --- | --- | --- |
| .62 | 2.64 | 3.60 | fail |
| .72 | 3.90 | 4.50 | fail |
| .80 | 4.64 | 5.08 | pass, 0.14 margin |
| **.84** | **5.08** | **5.45** | **shipped** |
| .88 | 5.54 | 5.82 | pass, visibly more washed |

⚠️ **The two stops BELOW the text were then opened up separately** — 74%
`.52 → .34` and 100% `.40 → .16`, on the owner's note that the card read
too "glowy". That band carries no text, so the text-band alphas
(0/34/56%) were left alone and **excerpt and meta did not move** (5.08 /
5.45). Only the footer changed, 8.89 → **7.02**, still well clear.
**This is the lever to reach for if the wash is ever too heavy again** —
lightening the text band instead costs legibility directly.

⚠️ **A first estimate of ~.50 was wrong in an instructive way**: it eased
the wash off across 34–56%, exactly the band the excerpt occupies. The top
alpha is not the whole story — **the 56% stop matters as much.**

### ⚠️ `::before` paints ABOVE the element's own background

The card's transcribed gradient sits **under** this layer and does **not**
attenuate the photograph. An early attempt assumed gradient-over-image and
measured as safe; it was not. The scrim lives **inside** `::before`.

⚠️ `position: absolute` is load-bearing beyond placement: `.featuredCard`
is `display: flex`, so a `::before` is a **flex item** in flow and pushes
every child down.

### ⚠️ First theme-scoped image in the repo

Only the **active** theme's file is fetched — CSS requests a background
lazily and only for a rule matching a rendered element — so this costs one
image per visit, not two. The consequence is that a **theme toggle fetches
the other one at that moment and can pop.** Not preloaded, deliberately:
preloading would make every visitor pay for both.

### Contrast, measured against a validated control

| node | light control | light | dark |
| --- | --- | --- | --- |
| title | 14.84 | **14.49** | **17.41** |
| excerpt | 6.47 | **5.08** | **5.80** |
| meta | 5.92 | **5.45** | **5.80** |
| footer | 13.82 | **7.02** | **14.42** |

⚠️ **THREE MEASUREMENT INSTRUMENTS FAILED BEFORE ONE WORKED.** Full account
in `silent-failures.md`. The control — measure with the image removed and
require the known numbers back — is the only thing that separated them.

### The assets

Both arrived at full camera resolution and were resampled before
committing, with `sips -Z 1600 --setProperty formatOptions 75`:

| | supplied | shipped |
| --- | --- | --- |
| dark | 6016×4016 / 3,849,085 b | 1600×1068 / **299,131 b** (−92.2%) |
| light | 6000×4000 / 4,137,524 b | 1600×1066 / **349,837 b** (−91.5%) |

They load on the home page; do not replace either with an unresampled
original.


## The About portrait's sweep is removed (2026-09-07)

**Owner-requested.** `.portraitSweep` — the amber sheen travelling down the
About photograph — is gone, **element and rule**, not merely its animation.

⚠️ **PF-101 IS WHY IT WAS VISIBLE, and the two are hours apart.** Until
that commit, `base.css`'s `sweep` animated `transform` where both
prototypes declare `background-position`, so the gradient's band sat
outside the paint area for the whole cycle and **the sheen had never
painted on any consumer**. PF-101 corrected the keyframe, the owner saw
this animation for the first time, and asked for it gone. Recorded together
or the removal reads as unrelated to the fix that caused it.

⚠️ **The prototype STILL CARRIES IT** at `Portfolio Revolution.dc.html:204`
and `docs/design/` is frozen, so a fidelity pass will see the gap. The
module preserves the full declaration block in prose beside the note.

⚠️ **`.portraitFade` STAYS** — a different absolute child, the soft bottom
edge, predating the sweep. **This is the second time that sibling has been
at risk in this file**; it nearly went with the caption in 2026-08. Its
survival is asserted in the same tests as the removal, deliberately.

⚠️ **`kf-sweep` is NOT dead.** Two consumers remain —
`BlogSection.module.css` and `BlogPage.module.css` — so the carrier in
`animations.css` stays. Verified live: the blog card still reports one
running `sweep` after the removal, and the portrait frame reports **zero**
running animations across **two** children (img + fade), both themes.

⚠️ **`AboutSection.module.css` now declares NO animation at all**, and its
header comment asserted the opposite. Corrected rather than left — a reader
asking "which animation does About run" would otherwise get a stale answer.

### ⚠️ A guard that was vacuous on first write

The absence test pairs "the sweep is gone" with "`.portraitFade` is still
declared". The survivor half was first written
`expect(stripped).toContain('.portraitFade')` — **vacuous**: renaming the
rule to `.portraitFadeX` still contains that substring, and a mutation
doing exactly that **passed all 28 tests**. Same family as `pill`/`pillRow`
and `card`/`cardPlaceholder`. Now anchored on the opening brace,
`/\.portraitFade\s*\{/`, and that mutation fails as it should.


---

## PF-107 — the admin shell (2026-09-12)

Three decisions, all owner-approved before building except where marked as
this ticket's own judgment call in a place the prototype is silent.

### The admin header REUSES the site's theme toggle — owner decision

`Admin.dc.html:128-133` gives the admin header its own control: a 30×15 track
with a 10px knob, bordered in `var(--acc2)`, carrying a `LIGHT MODE` /
`DARK MODE` caption. **It is not built.** The admin header mounts the same
`components/layout/ThemeToggle` the site header uses — the 44×44 sun/moon icon
button.

**Asked and approved on 2026-09-12.** The reasoning is the 2026-08-22 rework's:
that switch was already replaced everywhere else on the site by owner decision,
so transcribing it here would have made `/admin` the only surface carrying a
*different* toggle from every other page. One control, one behaviour, no second
implementation to keep in step.

⚠️ **Consequence, accepted and load-bearing: the admin header is 67px, not the
prototype's 63px.** The prototype's number is `11 + 40 + 11 + 1` — padding,
logo, padding, border. Ours is `11 + 44 + 11 + 1`, because the reused toggle is
44px and is therefore the tallest child, not the 40px logo.
`AdminLayout.module.css` exposes this as `--admin-header-h` and the sidebar's
sticky offset reads it. **Measured, not assumed** —
`getBoundingClientRect().height` returned exactly 67 — for the same reason
`--header-h` is 71 and not the 70 its ticket estimated by dropping the border.
Re-measure before changing any header padding.

⚠️ **This does NOT revive `--acc2` / `--acc2rgb`.** The prototype's pill is
their last notional consumer, and declining to build it means admin does not
claim them either. They now have zero consumers and no remaining
justification — logged to Outstanding work. `tokens.css`'s stale
"theme toggle only" comment was corrected in this ticket; the tokens themselves
were deliberately **not** deleted.

### The admin footer DOES take the prototype's gradient — keep this straight

`AdminFooter.module.css` uses
`linear-gradient(180deg, rgba(var(--srf),.4), rgba(var(--ftr),.94))`,
transcribed from `Admin.dc.html:572`.

⚠️ **This is not a contradiction of the 2026-08-27 footer decision.** That
decision — the footer takes the navbar's surface, and *"the prototype's own
footer gradient is still omitted"* — is about the **public site's** footer in
`Portfolio Revolution.dc.html`. This is a different element, in a different
prototype, and nothing has overridden it.

**Keep the two straight in both directions.** "Restoring" the site footer's
gradient to match this one re-breaks the owner's decision; stripping this one
to match the site footer breaks a faithful transcription.

### Below 900px the sidebar becomes a horizontal strip — PF-107's own call

⚠️ **This one was NOT approved in advance, because there is nothing to deviate
from.** The prototype has no mobile admin treatment at any width — the same
position PF-79 was in when it built the site's mobile nav overlay from scratch,
and the same licence: filling a gap the export is silent on, not overriding a
value it states.

Below 899px the sidebar stops being a sidebar. `position: static`,
`flex-direction: row`, `overflow-x: auto`; `MANAGE`, the `SESSION` card and the
count badges are hidden; nav items take a 44px minimum height and lose the
`translateX(3px)` hover.

**What it replaced was worse than nothing.** `AdminLayout` carried a `mobile`
state that `setMobile(false)` was the only writer of — nothing anywhere set it
`true`, and no hamburger existed — while an inline `<style>` tag translated the
sidebar off-screen below 768px. **`/admin` had no navigation at all on a
phone.**

**Deliberately CSS-only.** A drawer needs a trigger, a focus trap, an Escape
handler and a scroll lock — four mechanisms that each fail silently — to solve
a problem a `grid-template-columns` change solves outright. PF-117 audits it
and may reopen it with evidence.

⚠️ **The header must WRAP at this breakpoint, and that was measured, not
foreseen.** At 500px the single header row needed 534px against 492px: the
email and divider were crushed to width 0 and the theme toggle started at
x=490 — off the right edge and unreachable. `flex-wrap: wrap` plus hiding
`.spacer` / `.email` / `.divider` fixes it. The spacer must be hidden
specifically: its `flex: 1` would claim every leftover pixel on the first
wrapped row and force a break behind it.

⚠️ **`document.scrollWidth === clientWidth` reported the page as FINE
throughout**, because the overflow was inside the header's own flex row. Third
entry in the same family as the splash gate and `toBeVisible()`: a
page-level or position-based check cannot see a problem confined to a
descendant's layout. It was found by looking at a screenshot and then
measuring each header child's rectangle individually.

### PF-91's contrast substitution APPLIED, not re-decided

Six shell elements failed AA in dark and zero in light — ADMIN PANEL and the
email at 4.29 (`--muted2`), MANAGE at 3.36 and the footer copyright at 3.56
(`--faint`), the nav icon and count badge at 4.30 (`--muted2`).

That asymmetry, and those two tokens, are **exactly** what PF-91's
owner-approved rule covers: `--muted2` → `--muted` in **dark only** on tinted
surfaces, and `--faint` → `--muted`. Applying it here is following a locked
decision, not making a new aesthetic call, and it is recorded as such.

After: 7.23 / 7.23 / 7.25 / 7.25 / 7.25 / 7.68. **Zero AA failures in either
theme.** Light was re-measured afterwards as the control and was unchanged —
which is the point of scoping to dark: light was never failing.

⚠️ The overrides win on **specificity**, `(0,2,1)` against the base rules'
`(0,1,0)`, never on emission order.

## PF-108 — the session model (2026-09-16)

The design this ticket was approved with on 2026-09-13 was an httpOnly cookie
delivered through a `vercel.json` rewrite tunnel. It was **measured dead** on
2026-09-16 and replaced the same day, with the owner delegating the choice:
*"decide what is the best approach to fulfil my requirements … with industry
standards."* The requirements: one admin (the owner), two doors — email +
password with a real change-password flow (PF-124), and Google sign-in bound
to `pcgallege@gmail.com` (PF-119).

### Cookies are OFF THE TABLE until a custom domain exists — measured, not argued

Two independent facts, either sufficient:

- **A Vercel external rewrite does not forward the destination's
  `Set-Cookie`.** Test B, owner's browser, 2026-09-16: `/tunnelprobe` →
  postman-echo answered `302` with `Set-Cookie: pf_tunnel_probe=ok; Path=/`
  (confirmed by curl direct), the redirect came back through the tunnel, and
  `document.cookie` on the frontend host was `""`. The Next.js team's own
  tracker records the same behaviour (vercel/next.js#29488). The three
  earlier "negatives" were instrument failures and are in silent-failures.
- **`vercel.app` is on the Public Suffix List** (Vercel KB: "it is not
  possible to set a cookie at the level of `vercel.app`"). The frontend and
  backend are therefore different *sites*, not two subdomains of one, so a
  direct cross-site cookie is a third-party cookie — Safari blocks it
  outright, and `SameSite=None; Partitioned` is browser-dependent.

**Consequence: `frontend/vercel.json` is back to the SPA catch-all only.** The
`/api/:path*` rewrite was removed WITH the probe rule — it routes but forwards
no cookie, and nothing reads it (`.env.production` still targets the backend's
own origin). A proxy hop with no reader is dead code. Do not re-add it "for
same-origin" without a reader.

**What flips this:** a custom domain with the API on a subdomain
(`api.<domain>` and `<domain>` are one site). The owner intends one, not now.
When it lands, ONLY the refresh token's transport changes — from localStorage
to an httpOnly cookie. The `Session` collection, the rotation, the family
reuse-detection and `issueSession` carry over unchanged. The full cookie
write-up (CSRF guard, `trust proxy` depth, `cookie-parser`, Vite-proxy
parity) is preserved in the PF-108 report so it is not re-derived.

**Rejected alternatives, and why:** a first-party proxy *function* in the
frontend Vercel project (a new platform experiment on a ticket that had spent
four days measuring Vercel; two functions per admin call; a prod-only path
with no local equivalent; a possible 4 MB edge body cap under PF-111's
uploads); waiting for the domain (blocks a Highest-priority ticket on a
purchase); `SameSite=None` cookies (Safari).

### The model: short access JWT in memory + rotating opaque refresh token, server-side `Session` rows

- **Access token:** JWT, `ACCESS_TOKEN_TTL` default **15m**, payload
  `{ id, fam }`. Held in a module variable in `services/session.js`, never
  written to storage; a reload starts with none and the interceptor renews
  silently.
- **Refresh token:** 32 random bytes, base64url, in `localStorage` under
  `portfolio_refresh` (+ `portfolio_refresh_expires`). Only its SHA-256 is
  stored server-side (`Session.tokenHash`, unique). `REFRESH_TOKEN_TTL_DAYS`
  default **7**, sliding — each rotation issues a fresh 7 days.
- **Rotation on every use.** `POST /api/auth/refresh` revokes the presented
  row and creates a successor in the same `family`. Presenting an
  already-rotated (or logged-out) token is **reuse** and revokes the whole
  family — attacker and owner both signed out; the owner notices.
- **The JWT names the FAMILY, not the row.** ⚠️ First cut used the row id;
  that killed an access token the instant its refresh rotated, so a request
  in flight during a rotation 401'd and triggered a second rotation.
  `protect` checks `Session.exists({ family, revokedAt: null })`: rotation is
  invisible to access tokens; logout / reuse / `revokeAllForUser` kill them at
  once, inside the 15-minute window.
- **A token with no `fam` is refused** — the pre-PF-108 7-day shape cannot
  outlive the deploy. Ten backend suites that signed `{ id }` directly now
  mint through `issueSession`.
- **`refreshLimiter` is 60 / 15 min, its own limiter.** Not `authLimiter`
  (10) — a working session would lock itself out of its own silent refreshes.
- **`JWT_EXPIRES_IN` is retired.** Removed from every committed file; the
  owner removes it from the private `.env`s and Vercel.
- **Not built, recorded:** no absolute session lifetime (idle-only); the
  multi-tab refresh race resolves conservatively (the loser is treated as
  reuse, both tabs re-login); `protect` does two lookups per request.

### One `issueSession(user)` for every door

Password login calls it today. PF-119's Google callback calls it after the
allowlist check. PF-124's password change calls `revokeAllForUser(userId)`.
Nothing else in the codebase signs a JWT — `signToken` in `authController.js`
is gone. ⚠️ For PF-119: with Bearer transport a backend OAuth callback cannot
place the session in the browser directly; it needs Google's ID-token (GIS)
flow posted from the SPA, or a one-time-code handoff. Decided there, flagged
here.

### The frontend contract

- `api.js` never touches `window.location`. On a 401 (not from
  `/auth/login|refresh|logout`) it refreshes ONCE behind a **single-flight
  promise** and replays; a failed refresh clears the store and writes **`null`**
  into `['auth','me']` — null, not `removeQueries`, because removal makes an
  active `useMe` refetch, 401, and loop. Mutation-proven on both halves.
- `ProtectedRoute` reads `useMe` only (PF-107's rule stands): pending → gate
  skeleton; **401 or `data === null` → one router navigate to `/admin/login`
  with `state.from`**; **any other error → inline RETRY panel**. ⚠️ The last
  branch is load-bearing: with a refresh token still stored, a network
  failure would otherwise bounce login ↔ /admin forever, because login
  forwards anyone holding a token.
- `authService.getToken` / `isLoggedIn` are **deleted** — an in-memory access
  token makes both lie after a reload. `AdminLoginPage` forwards on
  `session.hasRefreshToken()` during render, not in an effect.
- `queryClient` lives in `lib/queryClient.js`; `ME_KEY` is DEFINED in
  `services/session.js` and re-exported by `useMe` (`useMe → authService →
  api` would be a cycle).
- The expiry banner (`SessionExpiryBanner`) reads the store via
  `useSyncExternalStore`, wakes itself at the warn instant with a timer, and
  is the IDLE-tab case only — an active panel rotates long before. It is not
  routed through `useAdminFlash` (one message, owned by panel saves). Its
  STAY SIGNED IN goes through the same exported `refreshSession` as the
  interceptor, so it shares the lock and the failure path.

## PF-109 — the login page and the admin background (2026-09-16)

Four owner decisions taken while the ticket was being written, before any
code. The sprint plan's PF-109 section (`new mds/E9/PF-107-121-sprint-14-plan.md`)
describes "two aurora orbs and a scanline sweep" and an acceptance line that
"both aurora orbs measurably animate" — that section is superseded by these,
not by an implementation choice.

### The login and the admin shell share the MAIN PAGE's background — the prototype's stage is not built

**Decided 2026-09-16.** Asked first about the scanline alone (the sweep at
`Admin.dc.html:50` is a soft 12%-tall orange band drifting down over 7s; the
splash's two travelling lines had been removed on 2026-08-17 for reading as
lines scrolling down the screen). The owner's answer went wider than the
question: *"dont need the scan line animation for login page keep it simple
and build according to the theme and the login page background seems to be
different than the main page background in the prototype. dont build like
that the main page, admin page and the login page background should be same
with same attributes and animations and etc."*

Confirmed in a follow-up: **starfield only, no orbs** (the aurora pair at
`:48-49` goes with the stage), and **the admin shell gets the same layer in
PF-109** rather than a separate ticket. So both `/admin/login` and the
`/admin` shell mount `StarfieldCanvas` + `CursorGlow` + `GrainOverlay`,
exactly `HomePage`'s three, in the same order and z-tiers (0 / 1 / 70).

**Consequences, each deliberate:**

- **DESIGN.md §6.2's "denser node lattice with brighter cursor strands" is
  REJECTED, not deferred.** PF-107 deferred it as "roughly the size of
  StarfieldCanvas"; the owner's answer is that there is nothing to build —
  admin's canvas IS the site's. The PF-107 report's §4.5 is the deferral;
  this entry is what closed it.
- **`auroraA` / `auroraB` stay in the keyframe library** (`keyframes.test.js`
  pins the design's set by name), corrected to the export's bodies in the
  same ticket, with no carrier and no consumer. A fidelity pass will find two
  defined-and-unused keyframes and no orbs on the login — both are this
  decision.
- **`.shell` paints no background.** The opaque `var(--bg)` PF-107 gave it
  would hide the canvas. `body` already paints `--bg` (`tokens.css:151`).
  Guarded in `AdminLayout.test.jsx` as a parsed absence.
- **The ambient components are SIBLINGS of `.shell`**, mounted in a fragment,
  not children. The shell's `kf-fadeIn` animates opacity, and an element with
  an in-progress opacity animation is a stacking context — the fixed canvases
  would be trapped at the shell's level for the fade's duration. `.shell`
  itself takes `position: relative; z-index: 2` (the prototype's own value on
  the panel wrapper, `Admin.dc.html:108`) so its in-flow content paints above
  the z-0 canvas. Grain at 70 sits above every admin surface including
  modals, the same relationship it has to the public header.
- **`--acc2` / `--acc2rgb` stay at zero consumers.** auroraB's
  `rgba(var(--acc2rgb),.22)` would have been their first; PF-107's note that
  their justification has expired still stands.

### The login's theme toggle is the site's `ThemeToggle` — PF-107's decision, applied

Not re-asked. `Admin.dc.html:92-98` renders the `--acc2` pill switch with a
"LIGHT MODE" caption in the login's foot row; PF-107 already had the owner's
answer for the header ("reuse the site's ThemeToggle"), and the reasoning —
admin was the last screen that would have carried a different toggle — is
the same on this page. The foot row keeps the export's layout (`← BACK TO
PORTFOLIO` left, toggle right, `space-between`, wraps).

### `riseIn` is a per-screen keyframe — the 14px it replaced matched no prototype

**Decided 2026-09-16, "Split into per-screen variants now" chosen over "login
uses base 14px; log the finding".** The three prototypes define `riseIn` at
**16px** (Portfolio, line 37), **22px** (Blog) and **18px** (Admin, line 29);
`base.css` carried a single copy at **14px**, and `keyframes.test.js`'s
"exact magnitudes" assertion never pinned it. Same situation `flt` / `drift`
/ `sheen` were given explicit variants for in PF-69, missed for this one.

`riseIn-portfolio`, `riseIn-blog`, `riseIn-admin` now live in the screen
files; `base.css` has no `riseIn`; `.kf-riseIn` is replaced by three
carriers. **The four existing consumers changed visibly** — Splash's name
and role lines, ScrollToTop's button and NotFoundPage's panel now travel
16px (they are Portfolio-screen elements; the 404 is composed from Portfolio
elements and carries the Portfolio ambient layer), BlogPostPage's article
22px. That is the export's own value arriving, not a re-tune, and it is why
the split was done in one pass rather than adding `riseIn-admin` beside a
wrong base. `keyframes.test.js` pins all three magnitudes, asserts no bare
`riseIn` is defined, and asserts no `riseIn*` body carries 14px.

The design's count in that test is **34 names, not 32** — the same 32
distinct keyframes with `riseIn` counted once per screen, the way `flt`
already was. `dot-ok` stays the only addition.

### Six admin-only keyframe bodies corrected — and `scanline` deliberately not

Not a decision the owner took; a correction under "the prototype wins",
recorded here because a later reader will find `git blame` changing six
keyframes in a login ticket. Compared line-by-line against
`Admin.dc.html:27-38`: `typeIn` 6px → **14px**; `floatY` -10px → **-9px**;
`ringPulse` a box-shadow expansion → **`scale(1)/opacity .5` ↔
`scale(1.12)/opacity 1`** (a different mechanism — the test table had been
pinning `box-shadow`, i.e. the wrong property, since PF-101 wrote it from the
repo file); `sheen-admin` `-30% skewX(-20deg) → 130%` → **`0% -120%;
55%,100% 220%`**, no skew; `auroraA` / `auroraB` px offsets → the export's
**% offsets and 1 / 1.16 / 1.1 / 1 scales**. All six had zero consumers.

**`scanline` is left wrong on purpose.** It differs per screen (Portfolio
`-120% → 1200%`, Admin `-10% → 1100%`; base has `-100% → 100vh`) and BOTH
screens' consumers are removed by owner decision, so there is nothing to
render and nothing to verify against. Logged to Outstanding work with the
instruction to split it per screen if a consumer ever appears.

### What the login does NOT transcribe, and why

- **`Admin.dc.html:100`, the "DESIGN PREVIEW — try the old demo address /
  Admin@1234!" line.** Design-tool furniture, and it names the credential
  CI's `credential-scan` job greps for outside `seed.js` / `admin.spec.js` /
  `postman/`. A test asserts the page body never contains `DESIGN PREVIEW`
  or `Admin@`.
- **A spinner.** The Phase 1 page had one, driven by an injected
  `<style>@keyframes spin</style>`. The export's busy state is
  `loginLabel: st.loggingIn ? 'SIGNING IN…' : 'SIGN IN →'` (line 1062) and
  nothing else — no spinner, no dimming, no cursor change. `disabled` is kept
  on the button for double-submit protection and changes nothing visible; the
  hover lift is cancelled with `:not(:disabled)` because `:hover` still
  matches a disabled button.
- **`overflow: hidden` on the stage.** It existed to clip the orbs.
- **`outline: none` on the inputs.** The export's focus treatment (accent
  border + `0 0 0 3px rgba(252,163,17,.14)` halo) is kept on `:focus`; the
  outline is the repo's transparent-outline idiom on `:focus-visible` so
  forced-colors mode restores a ring.

### Dark-theme contrast — PF-91's substitution applied, not re-decided

Measured composited over the card (`rgba(--srf,.62)` over `--bg`), one clean
load per theme. **Dark:** `--muted2` on the card **4.02** (the 10.5px field
labels and the 10px `PORTFOLIO CMS`), `--faint` on the input **2.98** (the
placeholder). **Light:** 6.07 and 5.73 — passes, the control. Every other
ink 5.27–17.9 in both. The same asymmetry PF-91 found site-wide and PF-107
found on the shell, fixed the same way: `--muted2 → --muted` on
`.brandSub` / `.fieldLabel` and `--faint → --muted` on `.input::placeholder`,
scoped `:global(html[data-theme='dark'])` at (0,2,1) so it wins on
specificity. Dark after: **6.79 / 6.43**. Light untouched.


## PF-110 — the dashboard stats endpoint and the Overview panel (2026-09-16)

### The seven-field response

`GET /api/dashboard/stats` returns `{ projects, skills, posts, published,
drafts, messages, unread }`. The sprint plan (`new mds/E9/PF-107-121-sprint-14-plan.md`)
listed five — no `posts`, no `messages`. The two totals were added because the
shell's blog badge shows total posts and its meta line reads
`N UNREAD · M TOTAL`; without them the shell keeps one list hook and the
ticket's own claim — one request feeding the cards, the badges and the footer
— is false. Rejected: having the client sum `published + drafts` for `posts`
(fine) but there is no such sum for `messages`, so the field had to come from
the server anyway, and one shape is simpler than one-and-a-half.

⚠️ **`unread` is `read: { $ne: true }` and `drafts` is `total − published`.**
Not `read: false`, not `published: false`. A document that never had the
field — one inserted below the schema, or an older row — has always counted
as unread/draft on the client (`!m.read`, `!p.published`), and the endpoint
that replaces those filters must agree. A raw `collection.insertOne` test
pins each; the `read: false` mutant fails it.

### Invalidation is explicit, per hook — not a global MutationCache hook

Ten mutations name `DASHBOARD_KEY` in their own `onSuccess`: create/delete on
projects and skills; create/update/togglePublish/delete on posts;
markRead/delete on messages. Two deliberately do not, and are pinned as
negatives: `useUpdateProject` (an edit cannot change a count) and
`useRecordView` (PF-99's locked "invalidates NOTHING"). Vocabulary and About
mutations change no document count and are untouched.

A `MutationCache({ onSuccess })` in `main.jsx` would have been one line and
would have covered every future mutation automatically. Rejected: it couples
the app root to an admin cache key, fires on public mutations (contact
submit, record-view) where it is a no-op only because nothing observes the
key, and hides the invalidation from anyone reading a mutation hook — every
hook in this codebase lists its own keys, and that legibility is the
convention. If a future ticket adds a count-changing mutation and forgets the
line, the badge goes stale for `staleTime` (5 min); `useDashboardStats.test.jsx`
is where the new case goes.

### Loading paints nothing count-shaped

While `useDashboardStats()` has no data: no sidebar badge, no numeric meta
line, no footer counts line, and a shimmer bar in each card's value slot.
The two static meta labels (`DASHBOARD`, `PROFILE`) show regardless. PF-107
defaulted every list to `[]` and painted `0` for the first ~100ms of every
visit; a number that is not the number is the defect, not a placeholder.
Guarded in both the shell and the panel — a `0` default fails a test in each.
The prototype has no loading state at all; this is an implementation
addition with no visible difference once the request has landed.

### `+ NEW POST` opens the editor; the other three are tab switches

`Admin.dc.html:1093-1098`: NEW PROJECT resets the project form, NEW POST sets
`blogView: 'edit'`, NEW SKILL and EDIT PROFILE only change the tab. In the
shipped panels, Projects and Skills mount with their create form already
showing, so the tab is the whole action; Blog mounts in list view, so
`AdminPage` carries a `compose` flag beside the tab and passes
`initialView="edit"` to `AdminBlogPanel` — a one-line, default-`'list'` prop.
`AdminBlogPanel.test.jsx` stays green with no edits. ⚠️ A sidebar click while
already on Blog does not close an open editor; the prototype's
`setState({ tab: 'blog' })` leaves `blogView` alone too.

### Dark-theme contrast — PF-91's substitution applied, not re-decided

Measured composited over the stat card (`rgba(--srf,.5)` over the page
ground → rgb 13,20,35), one clean load per theme. **Dark:** the 10.5px stat
label at `--muted2` **4.15** — the same failure PF-107 (3.36–4.30) and PF-109
(4.02) found on the same shape of small mono label. **Light:** 5.95, passes,
the control; value 16.77, icon 6.68, actions title 6.68, action ink 13.75,
eyebrow 6.12, lede 6.35. Fixed the same way as both predecessors: `--muted2 →
--muted` on `.statLabel`, scoped `:global(html[data-theme='dark'])` at (0,2,1).
Dark after: **7.00**. Light untouched.

### Transcribed as the export has it, and deliberately so

- **"Parindra" is a literal** (`Admin.dc.html:173`), not read from the About
  document's `name`. The prototype hardcodes it; so does the panel.
- **The stat values are printed, not counted up.** The public About section
  uses `CountUp` because the Portfolio prototype animates its stats; the Admin
  prototype's cards do not (`{{ stat.value }}`, no keyframe, no script).
- **The action pill is its own class**, not `admin.module.css`'s `.chip` —
  7px/12px padding, 12.5px, border-only hover there; 11px/16px, 11.5px,
  accent-fill hover here. Same silhouette, different values, used once.
- **`◈ { } ✎ ✉`**, the export's glyphs; the Phase 1 `📝` emoji is gone, for
  the reason PF-107 gave when it made the same swap on the sidebar.

## Fix batch 2026-09-16 — availability drives the public site; the unread dot

### `About.availableForWork` is read by the public site — two states

The admin About panel's toggle has flipped `availableForWork` since Phase
1, and until this fix **nothing public read it**: the hero's OPEN TO
OPPORTUNITIES badge, the About section's "…Open to Work ✔" line and the
footer's AVAILABLE FOR WORK row were PF-81's transcribed literals. PF-81's
own comment called that "a content-source regression … needs its own
ticket". The owner reported it as "the toggle is not working".

**Source of truth is `useAbout().availableForWork`**, shared with
ContactSection's existing query — zero extra requests. The owner's pasted
spec asked for a `const isAvailable = true` constant; declined, because a
constant is exactly why the toggle did nothing. `?? true` while the query
is in flight: on a first load the splash holds every reveal ~4.5s, so the
answer is in before anything paints; on `?nosplash` navigations the cache
is warm.

| Spot | ON (unchanged, the prototype's) | OFF (owner copy, no design source) |
| --- | --- | --- |
| Hero badge | OPEN TO OPPORTUNITIES, accent, glowpulse + dot | CURRENTLY BUILDING, `--muted` dot, no animation, neutral tint |
| Footer row | AVAILABLE FOR WORK, `--ok` + `[data-ok]` | CURRENTLY BUILDING, `--muted`, no `[data-ok]`, no animation |
| About line | the panel's `availabilityNote`, falling back to the transcribed sentence | **hidden** — a sentence, not a badge |

⚠️ **The OFF variants compose NO carrier.** `.badge` composes
`kf-glowpulse` and `.badgeDot` composes `kf-dot`; `.badgeOff` /
`.badgeDotOff` (and the footer pair) compose nothing, so the animation
STOPS rather than pauses — measured `animation-name: none` and
`getAnimations()` on the dot `[]`. Neutral pair is the admin layer's
`rgba(var(--gnd),.4)` + `rgba(var(--ln),.18)`; ink `var(--muted)`.
Measured OFF: **7.68 dark / 6.72 light** on both labels. No `transition`
on any variant — all three spots are Reveal-wrapped.

⚠️ **The ON-state visuals are untouched.** The owner's spec said "the dot
remains green (`var(--green)`)" and named `animate-pulse-glow` — Phase 1
names. The shipped hero badge is the prototype's ORANGE; it stays orange.

⚠️ **Vitest never resolves `composes`**, so "the OFF badge carries no
`kf-` class" passes vacuously against the DOM. The guard is the PARSED
sheet: the OFF rules declare no `composes`, `animation-*` or
`transition`, and the ON rules still do (the control). Mutation-proven.

**NOT changed:** the footer marquee `OPEN TO OPPORTUNITIES ✦ LET'S BUILD
SOMETHING LOUD ✦` — the band, not a badge. Flagged to the owner; one
word makes it state-driven.

**About's line now shows the panel's note** — on the live data that is
"Currently seeking Software Engineering Internship opportunities", not
the transcribed sentence. First field of the About section to read the
API; the rest is still hardcoded (PF-118).

### The unread-message dot is GREEN, not the prototype's orange

`Admin.dc.html:545`: `top:17px; right:17px`, 8px, `var(--acc)`, glowdot,
header row `padding-right:20px`. The shipped Phase 1 panel had it in
indigo `--accent` at `1rem` with no row padding, so the date ran under it.
**Owner decision 2026-09-16: `var(--ok)` green**, same geometry as the
export, pulsing on the GLOBAL `kf-glowdot` carrier with inline longhand
timing (the keyframe name cannot be written inline any more than in a
module, and the shorthand would reset it). The unread card's border
follows: `rgba(52,211,153,.35)`. Measured: 18px from the card's top-right,
`glowdot: running`, date clear of the dot. PF-115 transcribes the rest of
the card around this and keeps the green.

### PF-112 — the admin About panel is a STAGED FORM; nothing is public until SAVE (owner, 2026-09-25)

Owner's words: *"when i upload a new resume then it will upload but until i
press the save changes it should [not] appear on the main page — that's how
usually happen in the admin portals isn't it?"*

**Every control in the panel stages. `SAVE PROFILE` commits.** Basic info, bio
and social go in `PUT /api/about`; a picked portrait or résumé is held in the
browser and sent to its own route on save.

⚠️ **This is a STANDING requirement, not an About detail.** It governs PF-113's
background upload and opacity slider, and PF-114/PF-115.

⚠️ **It SUPERSEDES PF-111 §3.4**, which deferred only the portrait and left the
résumé uploading on pick. My own recommendation that evening was to keep the
résumé immediate *because it has its own routes and its own REMOVE* — that
reasoning was about the backend's shape and answered the wrong question. Which
route a change travels on has nothing to do with when a visitor sees it.

**Three consequences, each non-obvious:**

- **REMOVE stages too.** A REMOVE that fired its `DELETE` immediately would make
  the file vanish from the live site *before* SAVE — breaking the same rule the
  upload deferral exists to keep. It stages `'remove'`; SAVE performs the
  delete; `UNDO` discards it.
- **The availability TOGGLE stages**, because it drives the hero badge, the
  footer row and the About line live. `availableForWork` moved onto the profile
  PUT and gained a `body('availableForWork').optional().isBoolean()` rule.
  ⚠️ `.optional()` skips only `undefined`, so `false` IS validated — the case
  that matters, since anything conflating "absent" with "false" would silently
  never mark the owner unavailable.
- **`useToggleAvailability` and `aboutService.toggleAvailability` were DELETED** —
  zero consumers the moment the panel changed, and left in place their own
  coverage would have kept reporting them alive. ⚠️ The **backend** `PATCH
  /api/about/availability` route STAYS: it has three passing tests and is a
  reasonable affordance. It now has no client, joining `POST /api/upload` on
  PF-120's list.

**What deferring costs, and how it is paid.** The 415 / 413 / 503 errors now
arrive on SAVE rather than at pick time. Type and size are both readable from
the `File`, so a wrong pick is refused instantly with the server's own wording,
and only the genuinely server-side answers wait.
⚠️ **That client check is a COURTESY, NEVER A GATE.** A `.jpg` renamed `.pdf`
passes every browser-side test and is refused by the magic-byte check on save.
Anyone "trusting the client check to skip the server's" removes the actual
security control.

**Rejected: `Promise.all` for the commit.** Sequential, profile first — the
profile PUT is the only call that cannot fail for environmental reasons, so a
storage outage still lets a text edit land, and two concurrent failures make the
banner ambiguous about which file was refused.
⚠️ **A partial failure must not flash "Profile saved."** It reports what landed
and what did not, and the failed item stays staged so SAVE can be pressed again.

### PF-112 — two new badge states, and the résumé picker is PDF-only (2026-09-25)

- **`PENDING SAVE` and `REMOVE ON SAVE`** join the prototype's `LIVE` /
  `MISSING` (`Admin.dc.html:1175`), which cannot express "picked but not
  committed". Both use the accent `a.badge` that already sits beside
  `a.badgeOk` (green = LIVE) and `a.badgeMuted` — no new colour, no new class.
- **The prototype's toggle flash copy is DROPPED.** `Marked as open to work` /
  `Marked as not available` (`:1158`) announce a save that has not happened.
- **`accept=".pdf"`, and the caption reads `PDF ONLY · MAX 5 MB`.** The export
  offers `.pdf,.doc,.docx` and captions it so, but *"résumé is PDF only"* is
  locked and `uploadResume` 415s anything whose magic bytes are not `%PDF-`.
  Offering DOCX promises a file the server refuses.
- **The portrait caption reads `MAX 2 MB`, not 5.** `MAX_IMAGE_BYTES` is
  `2 * 1024 * 1024` (`middleware/upload.js:10`) while multer's cap is 5 MB — so
  a 3 MB portrait passes multer and is rejected by the handler at 413.

### PF-112 — the portrait card has NO prototype source, and mirrors the résumé card (owner, 2026-09-25)

`Admin.dc.html`'s About panel has no portrait card and DESIGN.md §6.3 does not
list one. Owner chose to **mirror the résumé card** — same chrome, badge,
62×80 tile footprint, REPLACE/REMOVE — as its own card **after Basic info,
before Bio paragraphs**, so the addition stays in the design's own vocabulary.

⚠️ **The two cards are deliberately NOT one parameterised component.** They
differ in accepted formats, size cap, preview rendering and route, and the
failure mode of confusing them is destroying the wrong file — the same reasoning
PF-111 used to reject folding its two handlers into a six-parameter helper.

**Also PF-112, and both are corrections rather than preferences:**
- **`AboutSection`'s portrait alt text follows the SOURCE.** The bundled
  photograph's description names the green Mini in it; reusing that sentence for
  an arbitrary upload describes a picture that is not there — worse than a
  generic alt, because a screen-reader user cannot tell it is wrong. An uploaded
  portrait gets `Portrait of Parindra Gallage`, matching the hero's.
- **The file input is CLIPPED, not `display: none`.** The prototype's pill is a
  `<label>` wrapping a `display:none` input, which is unreachable and
  inoperable by keyboard. Clipped-but-focusable keeps the look, and the label
  draws the focus ring with `:focus-within` — no `border-radius` in that rule,
  or it squares off the 999px pill while focused.

### PF-112 batch 2 — the panel drives the public site (owner, 2026-09-25)

Four requests after the owner reviewed batch 1 in a browser and found that
**editing the panel still changed nothing on the site.** Root cause: the panel
and the site were transcribed separately, so the panel edited fields nobody
rendered while the site rendered literals nobody could edit. Measured: only
**four** of nine `About` fields reached the public site — `availableForWork`,
`availabilityNote`, `avatar`, `hasResume`.

**1. The sidebar order is Overview · About · Skills · Projects · Blog · Messages.**
⚠️ A **sanctioned deviation from the frozen export** — `Admin.dc.html:991+` has
Projects and Skills before About. `AdminLayout.test.jsx`'s assertion was renamed
from *"in the prototype order"* to *"in the owner-requested order"*, because the
old name would have made a later fidelity pass "restore" it.

**2. `name` and `title` are REMOVED from the panel; `location`, `email` and
`availabilityNote` now drive the site.**
⚠️ **The premise needed correcting and the correction is the useful part:** name
and title are NOT absent from the site. The hero prints the name as a two-line
styled heading, the footer and splash print it again, and the job title appears
in the splash, the footer and a hero role pill — **six hardcoded literals**. They
only looked pointless because editing them changed nothing. Owner's rule settles
it: location, email and the availability note change with a career, a name does
not. So the schema and the literals stay and the two fields leave the form.
⚠️ Omitting them from the payload is safe **because `updateAbout` does
`$set: safe`** — it writes only the keys given, so an omitted field keeps its
value. A `name: ''` slipping through would blank a required field.

**3. SAVE is dim until dirty, with a REVERT beside it.** See Standing product
requirements in `CLAUDE.md` — it binds every panel, not just About.

**4. Social links are real.** Blank URL → the row is not rendered at all.
⚠️ **This was specified in `About.js` in August and never built.** A `+ ADD LINK`
control adds custom named rows (`socialExtra[]`), rendered with a generic link
glyph.
- ⚠️ **The `×` means two different things, deliberately.** On one of the five
  fixed platforms it **clears the URL** — the key is a schema field with a
  default and cannot cease to exist, and clearing is what hides the icon. On a
  custom row it **removes the whole row**. Both are staged; REVERT undoes either.
- ⚠️ **No confirm modal**, and that is a deliberate contrast with the Vocabulary
  chip `×`, which *does* carry an impact-count confirm because it hard-deletes a
  tag across every post with no undo. Here staging **is** the undo.
- ⚠️ Custom keys are namespaced `extra:<label>` so a custom link named "github"
  cannot take the GitHub brand mark.
- ⚠️ **Contact stays GitHub + LinkedIn only**, the prototype's own two-link row.
  The FOOTER is the complete list. A test pins that Contact renders no custom
  links — do not "unify" them.

**Also PF-112 batch 2:**
- **`TwitterIcon` (the X mark, labelled "Twitter") and `LinkIcon` are new.**
  ⚠️ There was **no Twitter icon in the repo at all**, which is why
  `social.twitter` has been fillable since PF-60 and never renderable — adding
  the schema key without the glyph is what made that invisible. The glyph is X's
  and the label and field name stay "Twitter": renaming both to match the rebrand
  would touch the schema, seed, form and three tests to change nothing visible.
- **`About.location`'s default gained its missing space** — it was
  `'Galle,Sri Lanka'` while `seed.js` had `'Galle, Sri Lanka'`, so a
  default-created document rendered differently from a seeded one, and it reads
  as a CSS bug rather than a data one.
- ⚠️ **`· UTC+5:30` stays a literal** on both location lines — it is a timezone,
  not part of the field, so a move abroad leaves it wrong. Flagged deliberately
  rather than silently coupled.
- **The About portrait's alt text follows the source** (batch 1) and **the email
  fallbacks are deliberately the old literals** — so a failed fetch degrades to
  what the page has always shown rather than to a blank `mailto:`.

---

## The About section reads the About document — bio and stat cards (2026-09-25)

**Owner-reported defect, fixed the same day. Continues PF-112's scope.**

Owner's words: *"in the admin panel about section when i edit and hit the save
button it wont appear in the home page… i change the paragrapgh and hit the save
and it didnt change only working thing is status toggled is working."*

**The save was never broken** — `updatedAt` on the live document read
`2026-09-25T16:20:11Z`, i.e. that day's edits. The defect was on the READING
side: `AboutSection.jsx` rendered two hardcoded `<p>` elements and a hardcoded
`STATS` const.

### What is now wired, and what deliberately is not

| Field | Public consumer |
| --- | --- |
| `bio[]` | About section — **NEW** |
| `stats[]` | About section — **NEW**, and newly editable in the panel |
| `location` | Contact, Footer status line, `/blog` byline (already wired, PF-112) |
| `email` | About CTA, Contact, Footer |
| `availabilityNote` / `availableForWork` | About, Hero badge, Footer |
| `avatar` / `resume` | About portrait, Hero + Contact CV buttons |
| `social` / `socialExtra` | Footer, Contact |
| `name`, `title` | **NOTHING — deliberate**, owner 2026-09-25 |

⚠️ **`location` was ALREADY wired and was reported as broken.** It is simply not
rendered anywhere in the About *section* — the prototype has no location there
and none was added. A future report of "location doesn't change" should check
Contact and the Footer before looking for a bug.

### The bio's THREE copies, and why they must stay identical

The same two paragraphs live in three places, in two packages that cannot import
from each other:

1. `backend/src/migrations/008-about-bio-from-site.js` → `SITE_BIO`
2. `backend/src/seed.js` → `bio`
3. `frontend/src/components/sections/AboutSection.jsx` → `BIO_FALLBACK`

⚠️ A drift between 1 and 2 shows up only as *"the wording is different on the
server"*; a drift with 3 shows up only while the API is DOWN, which is exactly
when nobody is comparing paragraphs. Neither has a natural moment of discovery,
so `008-about-bio-from-site.test.js` pins all three against each other by
parsing the two source files.

### Migration 008 matches TWO defaults, not one

⚠️ `About.create({})` (what `getAbout` does on an empty collection) writes the
**schema's** bio; `npm run seed` writes **seed.js's** longer one. They differ.
Matching only one leaves half the environments unmigrated. The guard is an
EXACT match, never a length or emptiness check — the owner may legitimately have
typed two paragraphs, and *"looks like the default"* is a different question from
*"is the default"*.

### Fallbacks key on `Array.isArray`, never `?.length`

⚠️ They differ on exactly one case and it is the one that matters. An emptied
bio or stats list is `[]`, and `?.length` would hand the built-in copy straight
back — **text the owner just deleted, reappearing**, which is indistinguishable
from the panel refusing to save. `undefined` (query in flight, or a document
predating the field) still takes the fallback.

### A stat counts or prints, decided by the DATA

`utils/aboutStats.js`'s `parseStatValue` anchors on a leading digit: `'5+'`
counts, `'Continuous'` renders as the static word card at 26px rather than 38px.
That split already existed as three counters plus a hand-written fourth; only the
basis changed, from POSITION to VALUE. ⚠️ `decimals` is derived from the digits
typed — `CountUp` renders `to.toFixed(decimals)`, so a fixed `0` counts `'4.5+'`
up to a visible `'5+'`.

### ⚠️ The stat card delays were WRONG and are corrected

The deleted `STATS` const said `delay: 50` on all three counters and `350` on the
static fourth. `docs/design/Portfolio Revolution.dc.html:215,219,223,227` says
**200 / 250 / 300 / 350** — a 50ms stagger. `50` is the STEP between the export's
values, not any one of them. The first three cards had been landing together.
Corrected in `aboutStats.js`; the prototype wins, and this is a correction to the
export's own value rather than a re-tune — same category as PF-109's `riseIn`.
**It is a visible change** and was flagged as one.

### `.statLabel` gains `text-transform: uppercase`

Changes nothing on screen — the labels were hardcoded capitals and the stored
ones are title case (`Projects Built`). ⚠️ In CSS rather than `.toUpperCase()`,
following `.statNumberStatic`'s own note, so the accessible name stays the text
the owner typed.

### NOT changed

- **The Footer's bio blurb stays a literal.** It is a *different, shorter*
  sentence from `About.bio`, not a stale copy. Merging them would put a
  three-paragraph bio in the footer.
- **`UTC+5:30`** stays beside the location — a timezone, not a location field.

---

## `/admin`'s sidebar rail runs the FULL panel depth, and the sticky moved (2026-09-25)

**Owner-requested.** Owner's words: *"the left side bar in the admin panel should
render to bottom according to the panel depth… in the about section in the admin
panel the left side bar is end in the middle of the scrolling in to the bottom."*

### Two separate defects behind one symptom

1. **`position: sticky` was completely inert** — see the Silent-failures entry
   on `overflow-x: hidden`. The admin HEADER was broken the same way and nobody
   had noticed.
2. **`.body` declared `align-items: start`**, which sizes a grid column to its
   CONTENT rather than the row. The `<aside>` carrying the background and
   `border-right` was 885px inside a 1946px row.

### The shape that fixes both

⚠️ **One element cannot be the full-height rail AND the sticky box** — stretch it
and there is no room to travel; size it to its content and the rail is short. So:

- **`.sidebar`** — the RAIL. Surface + divider, grid-default `stretch`. Keeps
  `min-height: calc(100vh - var(--admin-header-h))` as a FLOOR so a short panel
  (Overview) does not leave a stub of divider hanging.
- **`.sidebarInner`** — NEW, carries `position: sticky` and the flex column.

⚠️ **The 899px block must reset BOTH.** Resetting only `.sidebar` leaves a sticky
column inside a ~60px strip.

### ⚠️ The sticky column is CONTENT HEIGHT — the prototype's min-height is DROPPED

`Admin.dc.html:137` puts `min-height: calc(100vh - 63px)` plus a `flex:1` spacer
on this box, hanging the SESSION card at the bottom of the viewport. **Dropped
deliberately, and measured.** A sticky box travels only inside its containing
block, and the grid row ends where the FOOTER starts, not the viewport: at the
bottom of the About panel the viewport-tall column sat at `top: -170px`, with
MANAGE, Overview, About and Skills all scrolled out of reach. The nav is what a
sidebar is FOR. Content height keeps the whole nav visible at every scroll
position (re-measured, `top: 67`), and the full-height SURFACE the min-height
implied now comes from the rail.

⚠️ **The prototype's `<span style="flex:1">` spacer went with it** — dead markup
in a content-height column. `.spacer` the CLASS stays; the header needs it.

⚠️ **The prototype has this defect too** — same single-`<aside>` shape — and it
never showed because a design-tool preview's panels are short. The owner's
instruction overrides the export here.

---

## Admin panels refuse an invalid save — the shared guard (2026-09-25)

**Owner requirement. Built for About and Blog; binds every panel after it.
The rule itself is in `CLAUDE.md`'s Standing product requirements — this is
what was rejected on the way to it.**

### `shake` is the 34th keyframe, and the SECOND with no prototype source

After `dot-ok`. Registered in `keyframes.test.js`'s `ADDITIONS` budget and in
its `ANIMATES` table as `['transform']` only.

⚠️ **Transform only, deliberately.** Shaking a button's colour or opacity as
well reads as an error STATE rather than as a refusal, and the colour is
already carried by the field markers. ⚠️ Small and decaying (6 → 4 → 2px over
400ms) — a refusal that throws the button across the screen reads as breakage,
and it fires on a control the owner is looking straight at.

⚠️ **No reduced-motion guard, and none is needed.** `motion.css` forces
`animation-duration: 0.01ms !important` globally, and because that is
NEAR-ZERO rather than `none`, `animationend` still fires — so the JS that
removes the class keeps working. `none` would strand the class forever. That
near-zero choice was made for a different reason years earlier and is what
makes this free.

### The invalid state keys on `aria-invalid`, NOT on a class

Rejected: an `.inputInvalid` class alongside `aria-invalid`. Two things to
remember, and the ARIA half is the one that gets forgotten — producing a field
that looks wrong and announces fine. One attribute means the visual and
semantic states cannot disagree.

⚠️ The rule is declared AFTER `.input:focus` on purpose. Both are (0,2,0), so
it resolves on emission order, and the error has to survive focusing the field
— the guard focuses the first invalid input, so the focus ring would otherwise
paint over the very thing it just pointed at. Raising the specificity instead
would also beat `:disabled`.

### SAVE is disabled by DIRTINESS, never by validity

⚠️ This does **not** reopen the 2026-09-25 "SAVE is dim until dirty" decision.
Dirty still gates the button. What changed is that an INVALID form is dirty —
it has to be, or SAVE cannot be pressed and the panel has no way to say what
is wrong. Disabling on invalidity is precisely the behaviour the owner
reported as broken.

### `shakeKey` is STATE, not a ref

Rejected: `useRef` + reading `.current` during render. It fails
`react-hooks`'s "Cannot access refs during render" at `--max-warnings=0`, and
the rule is right — a value read during render must be one React can see
change, or a concurrent re-render paints a stale key and skips the remount
that restarts the animation. Cost one lint cycle.

### The banner counts; the fields carry the detail

Rejected: the previous Blog behaviour of listing every sentence at the top.
It duplicates each message and leaves two places to read, one of which cannot
say which input it means. ⚠️ Blog's old banner was also `#f87171` /
`rgba(239,68,68,…)` in a JSX `style={{}}` object — Phase 1 literals that do not
flip with the theme AND are invisible to `adminFoundation.test.js`, which
parses stylesheets. Exactly the shape that blocked PF-116 until PF-112.

### Server failures are a SEPARATE channel from validation

`AdminBlogPanel` keeps `serverErrors` beside the guard. A rejected request, a
dead backend and a failed delete have no field to mark; routing them through
the guard would print "Cannot reach the server" under the title input and count
it as a field needing attention. `utils/loginError.js` exists because this repo
once collapsed exactly these two categories into one sentence.

### `clearField` clears, and never re-validates

Rejected: re-running the validator on every keystroke. It marks a URL invalid
halfway through typing it. And it is per FIELD, never the whole list — clearing
everything on the first keystroke wipes marks off fields that are still wrong
while the banner's count disagrees with the screen.

### What is deliberately NOT an error in the About form

`email` blank (the site falls back), any fixed `social.*` blank (the icon
hides), `bio` empty (no paragraphs render), `stats` empty (the four built-in
cards render). Each is a state the public site handles on purpose. The owner
chose the blank-email exemption explicitly when the rule was agreed.

### ⚠️ `.rowHint` was DELETED, not kept alongside

`AdminAboutPanel.module.css`'s proactive accent-coloured nudge existed only
because SAVE went dim on an incomplete row — the owner could see something was
wrong and had no control to press. With SAVE pressable and refusing with a
reason, it became a second mechanism saying the same thing in a different
colour. Removed in the same ticket rather than left "in case".

## PF-113 — the Projects panel (2026-10-03)

### Projects have DRAFTS; a draft needs only a title (owner, 2026-10-03)

Owner's words: *"when i create a new project or a new blog post suddenly i have
to close it and go, there should be an option called save as a draft… when i am
editing an existing project or a blog… there is an option called revert changes
like the about section."* Asked for my feedback: drafts are the staging rule
("nothing public until SAVE") applied to a whole record. Agreed.

- **`Project.published`, `default: true`.** Default true keeps every existing
  document and any API caller that omits it live.
- **The public filter is `{ published: { $ne: false } }`, NOT `published: true`.**
  Every project written before PF-113 has no field; `published: true` would hide
  the whole portfolio until a migration ran. `$ne: false` reads absent as
  published, so **no migration** — the dashboard's `read: { $ne: true }` shape.
  Applied to `GET /api/projects`, `GET /api/projects/:id` (a draft is a 404, not
  a 403 — "exists but hidden" is information) and the `tech` vocabulary's
  `?inUse=true` filter. `GET /api/projects/admin/all` (protected) returns drafts.
- **A DRAFT requires only `title`.** `description`, `githubUrl` and `tech` are
  required only while `published !== false` (function-form `required`, `this`
  being the document). Publishing then demands everything.
- **⚠️ `updateProject` is `findById` + `set` + `save()`, and must stay so.** The
  condition reads `this`; under `findByIdAndUpdate`'s update validators `this` is
  the Query, so a body of `{ published: true }` alone publishes an EMPTY draft
  with a 200. Mutation-tested. `sanitiseProjectBody`'s dot path still works:
  `doc.set()` accepts `backgroundImage.opacity`.
- **Dashboard counts include drafts** — it is the admin's count of projects.
- **The panel's buttons:** new → `ADD PROJECT` + `SAVE AS DRAFT`; editing a
  draft → `PUBLISH` + `SAVE DRAFT`; editing a live one → `SAVE CHANGES` only.
  ⚠️ **PUBLISH is LIT on an untouched draft** — the one exception to "SAVE is dim
  until dirty", because publishing IS the change; dimming it would make a
  finished draft unpublishable without a pointless edit.
- **Not built, deliberately:** an UNPUBLISH for a live project (no ask; DELETE
  exists). **The Blog half is PF-115** — SAVE AS DRAFT on a new post (Blog has
  server-side drafts already, but its required fields would need the same
  relaxing) and REVERT CHANGES when editing a post.

### The card background is UPLOAD ONLY — no URL box (owner, 2026-10-03)

`Admin.dc.html:255` has a `https://image-url.jpg (or upload →)` input. **Not
built.** PF-111 made `backgroundImage.src` writable only by
`PUT /api/projects/:id/background`, which takes the URL and publicId from
Cloudinary's own response so a destructive delete can never be aimed by the
client; `PUT|POST /api/projects` STRIP `src`. A pasted URL would be accepted by
the form and silently discarded on save. A fidelity pass will want to "restore"
the box — that re-opens PF-111's security decision, not a transcription gap.

### CANCEL EDIT leaves edit mode; REVERT CHANGES restores the saved values

The prototype's `cancelProject` (Admin.dc.html:1111) and the old panel both set
the form to EMPTY — the behaviour the owner objected to. Now: **REVERT CHANGES**
(beside SAVE, while dirty) restores the last SAVED state and discards a staged
image; **CANCEL EDIT** (the prototype's, in the card head) closes the editor for a
blank "Add new project", the saved record untouched in the list. After a
successful save the panel returns to "Add new project", as the prototype does.

### The background block carries PF-112's badge and caption

`PENDING SAVE` / `REMOVE ON SAVE` / `LIVE` / `NONE` and `PNG, JPEG OR WEBP · MAX
2 MB` — neither is in the prototype's block, which never staged. `NONE` not
`MISSING`: a project without a background is not missing anything. `CLEAR`
stages a removal of a stored image (or drops a staged pick); undoing that is
REVERT's job. The slider is the prototype's 10–100 step 5, clamped to the
schema's 0.1–1.0 on the way out.

### Project URLs must be http(s) — server-side, not only in the form

`githubUrl` and `liveUrl` render as public `href`s and had no format check, so
`javascript:alert(1)` would have been stored and served. Added a model validator
(blank allowed) with the frontend's `isUsableUrl` pattern, so the panel's
courtesy check has a gate behind it. Invisible on screen; an implementation
improvement, not a design change.

### ONE confirm dialog and ONE vocabulary picker, shared

`components/admin/ConfirmDialog.jsx` (Admin.dc.html:605-615) replaces the
project-only modal, Blog's Delete-Post modal and PF-97's tag-only modal.
`components/admin/VocabularyPicker.jsx` is PF-97's `TagPicker` extracted and
parameterised by `type: 'tag' | 'tech'`. ⚠️ Both dialog buttons stay
`type="button"` — the picker renders the dialog inside the record's `<form>`.
⚠️ The dialog focuses **CANCEL** on open, not the destructive button. Button
copy follows the prototype's casing (`YES, DELETE`, `CANCEL`, `YES, REMOVE`), so
two strings changed in `AdminBlogPanel.test.jsx` — wording only. Messages adopts
the dialog in PF-115.

## PF-113 batch 2 — uploads: 4 MB, browser resize, delivery optimisation (owner, 2026-10-03)

### Every upload is capped at 4 MB — and NEVER above it

Images 2 → 4 MB, the résumé 5 → **4 MB**. One constant pair in
`backend/src/middleware/upload.js`, imported everywhere else (the résumé's own
`5 * 1024 * 1024` in `aboutController.js` is gone — a second copy is how they
drifted). Client: `utils/mediaFile.js`'s `MAX_UPLOAD_MB`.

⚠️ **The ceiling is Vercel's, not ours: 4.5 MB per request body, every plan**
(`413 FUNCTION_PAYLOAD_TOO_LARGE`, before our code runs). Above 4.5 MB an upload
works on localhost — no Vercel in front of it — and fails ONLY in production,
with Vercel's message. The old 5 MB résumé cap was exactly that hole for any
4.5–5 MB PDF.

- **Owner asked "keep 5 MB or raise to 10 MB for the CV"** — answered: not
  possible on the current route. **Storing the PDF in Atlas was raised by the
  owner and is REJECTED**: the upload still crosses Vercel, downloads would too
  (Vercel caps responses at 4.5 MB; today `/api/resume` 302-redirects to
  Cloudinary so downloads never touch Vercel), and Atlas M0 has 512 MB in all.
- **Direct browser → Cloudinary signed upload (the 10 MB route) was offered and
  DECLINED** ("4 MB, no ticket"). Do not re-propose without a new reason. If it
  is ever built it touches PF-111's "server derives every publicId" rule and
  needs PF-120-level review.

### Large photos are RESIZED in the browser, not refused

`utils/resizeImage.js` — native canvas, no library (locked). Long edge ≤ **2400
px**, WebP 0.86 (one retry at 0.72), JPEG fallback when the browser cannot
encode WebP, PNG fallback for a TRANSPARENT image (JPEG would paint it black).
EXIF orientation via `createImageBitmap(..., { imageOrientation: 'from-image' })`.
Untouched when already ≤ 4 MB and ≤ 2400 px. An undecodable file (HEIC in
Chrome) passes if small (server decides by bytes), is refused with "export it as
JPEG or PNG" if oversized. `utils/mediaFile.js`'s `prepareFile()` is the ONE path
for the pill AND a drop — a drop bypasses the picker's `accept`.

### Image delivery URLs carry `f_auto,q_auto`; nothing is passed at upload

See Silent failures, "upload-time quality INFLATED the stored file". Images
only — a PDF is served as the bytes uploaded. Applies to NEW uploads; the two
existing project backgrounds keep their old address until re-uploaded.

### Pick errors are shown INSIDE the card; drag-and-drop on all three slots

The owner never saw the size error because it went to a banner at the top of
the form, off-screen at the image block. Now a `role="alert"` line in each card
(portrait, résumé, project background); the top banner carries SERVER failures
only. `components/admin/DropZone.jsx` (dashed accent outline + "DROP TO STAGE",
one file at a time, a depth counter so crossing a child doesn't flicker it off);
`AdminLayout` swallows stray FILE drops so a near-miss cannot navigate away and
discard staged work. The pill stays the keyboard route.

### The home-page FEATURED tag is the admin `★ FEATURED` pill (owner)

Big AND small cards, replacing the prototype's solid orange box
(`ProjectsSection.module.css` `.featuredBadge` / `.featuredBadgeSm`). Values
restated from `admin.module.css` `.badge`, not composed (public site must not
depend on the admin layer). Position unchanged: top-left on the big card,
beside the numeral on small cards.

⚠️ **In DARK theme the pill has a SOLID `rgb(var(--srf))` fill** (owner, after
measurement). The admin tint is 90% see-through; over the live card photo the
9.5px orange text MEASURED 2.35:1 worst / 2.61 mean (per-pixel composite:
photo × 0.65 + scrim + tint) against AA's 4.5. Solid navy: **7.9:1** on any
photo. Light theme measured 4.71 / 5.74 and keeps the tint. Do not "unify" the
two themes back to the tint — a postcss-parsed test pins the dark fill.

## PF-114 — the Skills panel, sections and skill level (owner, 2026-10-05)

### Skills have NO drafts
A skill is a name, a section and a level — nothing long to hold back — so ADD
publishes. The one admin panel the "new records SAVE AS DRAFT" rule does not
reach, **by owner decision, not omission**. Do not add a draft state.

### Skill LEVEL is shown on the home page — three dots + a legend (NO prototype source)
Owner: the level was required in the admin and "useless" because nothing public
read it. Each pill carries ●○○ / ●●○ / ●●● plus visually-hidden ", intermediate";
a legend line sits between "The Toolkit" and the grid (`aria-hidden` — each pill
already says its level). Unknown level → no dots, no spoken text.
- ⚠️ Dots are the ACCENT (`--acc`; #FCA311 dark, #7E4800 light) — owner's
  choice, after a first currentColor build. On pill HOVER they switch to
  `currentColor` (`--accInk`), or they vanish into the accent-filled pill.
- ⚠️ Empty ring opacity is **.8, measured**, not .55: at .55 the legend's ring
  failed 3:1 (2.95 dark / 2.43 light). Lowest now 4.02 (light legend ring).
- Legend font **12px** (owner: "slightly increase"; was 10.5). The heading's
  transcribed `margin: 0 0 44px` is untouched — the legend takes its own 18px
  gap to the grid.
- ⚠️ Seeded levels (11 beginner / 15 intermediate / 0 advanced) were NOT changed;
  the owner re-grades from the panel.

### Skill SECTIONS are owner-managed — `SkillCategory`, not an enum
Owner: "when i want to add a new skill section like soft skill… the admin panel
should have the ability to create a new skill category." `Skill.category` stores
a section KEY; `SkillCategory { key, label, order }` holds the list.
- ⚠️ `key` is a slug set ONCE at create; a RENAME changes only `label`, so no
  skill is ever rewritten. The six defaults reuse the old enum values exactly.
- ⚠️ The defaults are created LAZILY on first read of an EMPTY collection
  (`ensureDefaults`, the `getAbout()` pattern) — no migration. Safe ONLY because
  deleting the LAST section is refused, so "empty" can only mean "never set up".
  Do not remove that refusal.
- Existence is checked in `skillController` on every API write (400 "Choose a
  section that exists"), NOT by an async schema validator — that would also run
  on every test fixture and seed insert.
- Names unique CASE-INSENSITIVELY, both sides.
- **All sections are equal** — the original five can be renamed, moved, deleted.
- **"Other" stays**, and is now an ordinary section.

### The home page hides EMPTY sections — REVERSES PF-82
PF-82 rendered a fixed five and kept an empty card so a data change could not
reflow the grid. With owner-created sections there is no fixed list, and the
owner chose (2026-10-05): a box appears only once its section holds a skill. A
section being set up never shows visitors an empty box. The admin DOES show
empty sections (they are drop targets), labelled "not shown on the home page".

### Deleting a section with skills — THREE choices (owner)
CANCEL (focused) · MOVE & DELETE (pick a destination; defaults to Other; moved
skills go to the END of it) · DELETE SECTION + N SKILLS (the only red button —
the only one that loses data). Server: `DELETE /:id` refuses (409) a non-empty
section unless the body says `{ moveTo }` or `{ deleteSkills: true }` —
⚠️ `=== true`, a truthy string is NOT a delete. Skills first, section last.

### Reordering — ◀ ▶ AND drag-and-drop, one staged layout
◀ ▶ in the edit card (keyboard / touch path) and native HTML5 drag-and-drop of
any pill, **within a box or into another** (owner chose cross-box). Both write
ONE staged layout (`utils/skillForm.js`), nothing is sent until SAVE (CHANGES /
ORDER). SAVE sends cross-box MOVES first (server appends), then one full-box
`PUT /api/skills/reorder` per changed box.
- ⚠️ Reorder REUSES a box's own `order` values (they are globally unique), so it
  never disturbs another box. Renumbering 1..n would collide.
- ⚠️ Drag is OFF while a skill is open in the edit card, and chips cannot be
  opened while an order is unsaved (opening resets the layout) — one staging path
  at a time.
- No library (locked: no frontend animation libraries).

### New skills land at the END of their box
`order` defaulted to 0 while the seed numbers 1–26, so every new skill appeared
FIRST. Now global max + 1 on create, and on a section change.

### One `ConfirmDialog` grew three optional props
`confirmTone: 'neutral'`, `extra` (a control slot), `secondary` (a second danger
action). Defaults are byte-for-byte the old dialog. Skill deletes now confirm
too — the prototype deletes instantly; the admin rule is one confirm for every
delete.

### Shared admin `.label` is `--muted` in DARK (PF-91, applied not re-decided)
Measured 4.15 on every admin form in dark; now 7.00. Light (5.95) untouched.

## The gate is FAST locally, all SEVEN on CI (owner, 2026-10-05)

Owner: the ~20-minute local gate was "way more time consuming" than industry
practice; they want the industry loop, taught. **Supersedes** "run all SEVEN
locally, in order" (2026-09-08).

- **Enabler:** the backend suite runs on an IN-MEMORY MongoDB
  (`mongodb-memory-server` 10.4.3, MongoDB 7.0.14 — CI's major), one database per
  parallel worker. Measured: **~10 min → 63 s** (585/585); coverage 64 s; frontend
  `npm run check` 15 s.
- **Local, before every hand-off:** `frontend npm run check` (lint + coverage +
  build) and `backend npm run test:coverage` — six of the seven.
- **CI after every push:** all seven; `all-checks-pass` is the protected check.
- **Local E2E** only when a ticket touches what E2E covers, or CI's E2E is red.
- ⚠️ **Why the old rule existed, and why this keeps it honest:** a "full" local
  gate was twice green while CI was red — `npm test` never chained to E2E, and
  `test:coverage` was missing while CI ran it in both packages. Coverage now runs
  locally in BOTH packages; E2E is not skipped, it runs in CI by default.
- ⚠️ **Do not "simplify" the in-memory setup back to a shared database.**
  `setup/perWorkerDatabase.js` rewrites `MONGO_URI` itself (not a helper
  variable) because three readers — the test helper, `connectDB()`, and the
  migration tests' child processes — must agree on the worker's database.
- ⚠️ **Reaching a real server is explicit only:** `npm run test:atlas` or
  `TEST_MONGO_URI`. `run-jest.js`'s rewrite to `portfolio_test` stays as the
  guard for that path. CI's backend job now uses the in-memory server too (its
  `mongo:7` service is still used by E2E); the binary downloads once per CI run.

## The automation project — GitHub bots and branching (owner, 2026-10-05)

Owner: "i want the industry standard way nothing else." **No Jira ticket** (owner decision, 2026-10-05) — the record lives here, in CLAUDE.md, the sprint log, memory, and the owner's handbook PDF.

### Bots wake by SMALL PRs to master, never by merging the sprint
Bots read the default branch only. Merging the whole sprint early would have put
Sprint 14 live before PF-120's security review, so bot files reached `master`
through PRs #8 (bots), #19 (policy), #22 (remove Claude), #23 (build tools).

### The auto-merge policy is "industry-typical" (owner chose it over "strict" and "everything but majors")
| | patch | minor | major |
| --- | --- | --- | --- |
| dev tools + GitHub Actions | auto | auto | owner |
| live-site packages | auto | **owner** | owner |
| build tools (vite, @vitejs/*) | auto | **owner** | owner |
| indirect (transitive) deps, unknown groups | owner | owner | owner |
"auto" = `gh pr merge --auto --squash`; the merge still waits for All Checks Pass.
- ⚠️ The decision reads the **Dependabot group name**, and the groups are split so
  that one PR never mixes kinds. `fetch-metadata` reports the HIGHEST update in a
  group, so a dev-tools group with one minor is judged "minor". Adding a group
  without adding it to the workflow's `case` makes it REFUSED — the safe default.
- ⚠️ **Build tools are live-site** (owner, 2026-10-05): vite builds the shipped
  bundle. "Dev tools never reach visitors" was wrong for them; their groups sit
  ABOVE `frontend-dev-tools` because Dependabot uses the FIRST matching group.
- ⚠️ `pull_request_target` is deliberate and safe ONLY because the workflow never
  checks out PR code. Never add an `actions/checkout` of the PR head to it.

### Health bot checks the `database` field hourly, read-only
Reuses `backend/scripts/smoke-test.js` (carried to master in #8). Not "200 OK" —
the past outage answered 200 throughout.

### The Claude GitHub bot was REMOVED (owner, PR #22)
"there are so many bots doing their jobs." Re-add with `/install-github-app`
(subscription token `CLAUDE_CODE_OAUTH_TOKEN`; owner-only trigger). Not a
rejection of the idea — a "not now".

### GitHub Flow from Sprint 15 (owner chose over "start now" and "keep sprint branches")
One short-lived branch per ticket, squash-merged, auto-deleted; `master` the only
permanent branch; hotfix = the same flow. Git Flow (develop/release/hotfix
branches, as ClearDrive.lk used) rejected as the older model for scheduled
releases. Sprint 14 finishes on its branch.

### Repo settings (owner-flipped 2026-10-05)
Allow auto-merge ON; Dependabot alerts + security updates ON; delete head
branches ON; owner's notifications: Dependabot alerts weekly digest, Actions
failures only, repo watch "Participating and @mentions".

## PF-115 — Blog + Messages panels (owner decisions 2026-10-07)

### Blog DRAFTS need only a title — on EVERY path, enforced by the MODEL
Owner rule of 2026-10-03, Blog half. `models/Blog.js`: excerpt, section heading
and section "paragraph or bullet" apply only when `published === true`
(`=== true`, not Project's `!== false` — Blog's default has always been false,
so every stored row carries the field). "A published post needs a body" MOVED
INTO THE SCHEMA as a `sections` path validator: it used to live only in
`blogRules`, and `togglePublish` never runs `blogRules`, so a list-row PUBLISH
would have put an empty draft live with a 200. `blogRules` keeps a copy keyed on
`req.body.published === true` for the early 400; the model is the gate.
⚠️ The conditions read `this` — document path only (create / load→set→save()).
Never move `updatePost` or `togglePublish` to `findByIdAndUpdate`.
⚠️ `togglePublish` maps ValidationError → 400. errorHandler has NO global
mapping, so without it a refused publish reads as a server crash (500).

### The "Publish immediately" CHECKBOX is REMOVED — buttons decide (sanctioned deviation)
`Admin.dc.html:500-503` has it; with SAVE AS DRAFT beside the publish button the
two could disagree. Projects' button set: new → `CREATE POST` + `SAVE AS DRAFT`;
draft → `PUBLISH` (lit untouched) + `SAVE DRAFT`; live → `SAVE CHANGES`.
UNPUBLISH stays on the list row. A fidelity pass that "restores" the checkbox
re-opens this. Tests pin its absence.

### A list-row PUBLISH on an INCOMPLETE draft sends NOTHING
It opens that post in the editor with the fields marked and the CHECK THE
CHANGES AGAIN banner — the editor's own refusal, reached from the list. A
complete draft publishes from the row as before. UNPUBLISH is never checked.

### Blog REVERT, dirty and copy
Form DERIVED from the stored record (`draft ?? postToForm(saved)`), so REVERT is
`setDraft(null)` and can only land on the saved state. `isPostDirty` compares the
FORM, not the payload — a payload comparison cannot see "+ ADD SECTION" (the
payload drops empty sections), the owner's 2026-09-25 "+ ADD STAT" report in a
new place. Copy is the prototype's casing: `New post` / `Edit post`, `● PUBLISHED`
/ `○ DRAFT`, `UNPUBLISH`/`PUBLISH`/`EDIT`/`DELETE`, `← BACK TO LIST`, `CANCEL`.
The sections editor's own controls (`+ ADD SECTION/PARAGRAPH/BULLET`) took the
admin mono casing; it has no prototype source.

### Messages: STAR, SEARCH, ALL · UNREAD · STARRED (owner additions, no prototype source)
Owner: *"special messages can be put a star… it goes to star section but it see
in the all messages section too… i could be able to search any term in the
message and that message should come up."*
- `Contact.starred`, `PATCH /api/contact/:id/star` with an EXPLICIT boolean —
  never a flip, so a retried request cannot land opposite. Immediate, not
  staged: the staging rule is about the PUBLIC site; a star is admin-only like
  MARK READ. `submitContact` copies fields BY NAME, so a visitor cannot star
  their own message (pinned).
- Search is CLIENT-SIDE over the loaded list (`utils/messageSearch.js`): words
  ANDed, substring, case-insensitive, name + email + text; NO RegExp from user
  input; hits wrapped in `<mark>` as TEXT. A per-keystroke API call was
  rejected: rate-limit budget and latency for data already in hand.
- Filters are aria-pressed toggle buttons (the /blog chip semantics), NOT a
  tablist — that role promises arrow-key roving and a tabpanel. Counts are the
  filter totals before the search, so they do not jump while typing.
- Card border priority: unread GREEN over starred accent (unread needs action).
- `useStarMessage` invalidates the list ONLY — a star changes no dashboard count.
- The old `N unread · N total` line is gone: the filter counts carry it, and the
  shell header already prints both.

### Messages DELETE asks first — `ConfirmDialog`, prototype copy (Admin.dc.html:1227)

### SESSION card copy reworded (owner: "if you think that need to be changed go ahead")
"Every change here is written straight to the live site." → "Changes go live
when you press SAVE. Drafts stay hidden." The old line stopped being true with
PF-112's staging.

### PF-91's substitution applied to the TAG PICKER caption (dark only)
`VocabularyPicker.module.css` `.hint` 10px `--muted2` measured 4.30 in dark on
the Blog editor → `--muted` 7.25; light 6.05 untouched. Also covers Projects.

## PF-116 — the Phase 1 cutover (owner decisions 2026-10-08)

### Body keeps `line-height: 1.6` — a kept deviation, NOT the prototype's
All three `.dc.html` body rules set NO line-height (`normal`, ≈1.3 for Space
Grotesk). Phase 1's `global.css` body set 1.6, and every element without its own
line-height has rendered with it all along. Deleting it would have dropped to
Tailwind preflight's **1.5**, not the prototype's value — so "just delete it"
was never "match the prototype". Owner chose to keep 1.6, moved into
`tokens.css`'s body rule. ⚠️ Changing it re-spaces every inheriting paragraph at
once (measured inheritors: section bodies, excerpts, the reading view, footer,
many admin notes). `cutover.test.js` pins it.

### Body font is Space Grotesk — the cutover itself
`font-family: var(--font-body)` on body, from the prototype's own body rule.
Measured: Inter had been rendering on real text on EVERY route (home 23
elements, a post 20, admin About 30…), 0 after. Inter dropped from the Google
Fonts request. ⚠️ Do NOT re-add Inter "for a fallback" — the stack is
`'Space Grotesk', system-ui, -apple-system, sans-serif`.

### `--acc2` / `--acc2rgb` are DELETED
Owner decision. The prototype's second accent fed only its theme-toggle pill,
which the site (2026-08-22), the admin shell (PF-107) and the login (PF-109) all
replaced with the 44×44 sun/moon button. Zero consumers for six weeks. ⚠️ A
fidelity pass will find `--acc2` in all three prototypes and not in
`tokens.css` — that gap is deliberate. `tokens.test.js` asserts the absence.

### Page title is `Parindra Gallage — Full-Stack Developer`
Owner decision; was Phase 1's `Parindra Chameekara — …`. Matches the hero's
name. The prototype has no `<title>`. E2E pins the exact string.

### `global.css` is Tailwind's entry point ONLY
Import, `@source not`, `@theme`, `-webkit-text-size-adjust`, the html/body
overflow split. ⚠️ No visual value goes back in here — tokens.css loads AFTER it
and wins every tie, so a value added here is dead code the day it is written.
`cutover.test.js` refuses a `:root`, a custom property outside `--color-*`, a
`@keyframes`, or any of the deleted class names.

### ErrorBoundary reuses `/blog`'s error panel
No prototype source for a crashed section. Values COPIED from
`BlogPage.module.css` (`.empty`, `.emptyHeading`, `.emptyBody`, `.resetButton`)
into `ErrorBoundary.module.css`, not composed — composing would tie every
section's crash state to one page's stylesheet. Heading inked `--danger` (this
reports a failure; /blog's reports an absence). Measured dark/light: heading
7.05/5.26, detail 7.39/6.21, button 9.64/5.98.



## PF-117 — admin responsive + state audit (owner decisions 2026-10-11)

- **Light theme: bugs now, the restoration AFTER LAUNCH.** Owner's plan: deploy
  (custom domain) first, then restore light as a post-launch upgrade —
  deliberately, to practise maintaining a live product. PF-117 fixes light BUGS;
  an UPGRADE (a value that passes but reads poorly) is proposed with numbers and
  built only on approval. Why it is safe: `DEFAULT_THEME = 'dark'` and the OS
  preference is ignored, so light is opt-in. Measured: light has ZERO AA
  failures on the admin; dark had eleven groups. Suggested first ticket of the
  restoration: Playwright `toHaveScreenshot` baselines in both themes.
- **A disabled primary button has NO glow** (`.btnPrimary:disabled
  { box-shadow: none }`). Reverses PF-107's transcription of the prototype,
  which left the glow on: a dim SAVE that glowed read as "press me" on every
  panel's clean form. Opacity stays 0.72.
- **Tap targets: AA (24px) via an INVISIBLE hit area; 36–42px buttons stay.**
  `.btnIcon::before { inset: -6px }` gives the 12×15 `×` a 24×27 tap area with
  no visual change. Growing every admin button to AAA's 44px was offered and
  declined — it is a visible change on all six panels.
- **A failed load shows `LoadError`, never the empty state and never a form.**
  Wording (owner-revised from a mockup): `COULDN'T LOAD YOUR <THING>` + RETRY;
  `RETRYING…` while in flight; after a retry that fails again: `STILL CAN'T
  REACH THE SERVER — TRY AGAIN IN A MINUTE.` On a phone (≤560px) RETRY sits on
  its OWN line under the text (owner: beside a two-line message it looked
  broken). List panels keep their ADD form; About renders NO form at all.
  Shown only when `isError && data === undefined` — a failed background
  refetch keeps good data on screen. "Retried" is local state set in the click
  handler, not the query's error count (which survives a remount).
- **The mobile strip stays (PF-107's CSS-only call) — with one fix.** It did not
  bring the active section into view when a panel changed without a tap on it
  (`+ NEW POST`); an `AdminLayout` effect now nudges `scrollLeft`. No drawer.
- **The dark `--muted2` → `--muted` substitution (PF-91) was APPLIED, not
  re-decided,** to eight more classes. Two selectors carry `:not(:hover)` /
  `:not(.chipOn)` on purpose — a bare dark override at (0,2,1) beats
  `.btnIcon:hover` and the picked chip's `--accInk`.


---

## PF-118 — parity wiring (owner decisions 2026-10-12)

- **One field drives EVERY render site.** Owner's words: "when i change the time zone in
  contact section it should change in footer status panel time zone." `About.timezone` is
  read by Contact's location line AND the footer status line; never re-split it into two
  literals or two fields.
- **The footer band follows `availableForWork`**: `OPEN TO OPPORTUNITIES ✦ …` /
  `CURRENTLY BUILDING ✦ …` — the hero badge's own two phrases. TWO `<Marquee>` call sites,
  70.7s and **67.1s**, because the strings differ in width (392.9 vs 373.1px) and the locked
  contract is equal SPEED (50 px/s). Never one computed duration — `Marquee.test.jsx` reads
  the literals out of the source.
- **Contact's intro leads with `availabilityNote`** (full stop added if missing) and drops
  that sentence while unavailable — the PF-112 About-line rule. The rest of the paragraph
  stays literal. ⚠️ Visible copy change, approved: the live note is shorter than the old
  sentence.
- **`heroIntro` and `footerBio`** are panel fields ("Site copy" card). Blank → the
  component's literal (never an empty paragraph). **Blank `timezone` → hidden**, `·` too
  (`??` not `||`: a missing field falls back, a blank one is the owner's choice).
- New fields default to the literals they replaced, so deploying moves nothing.
- **Fresh About defaults = the site**: `bio` = `BIO_FALLBACK`/seed/`SITE_BIO`; `stats` =
  seed's four. A stored `[]` stays empty (owner deleted every card).
- **Dates: three-letter months everywhere** (`SEP`, not en-GB's `SEPT`) — owner, blog cards
  included. Trim the month token; keep the `en-GB` argument.
- **`publishedAt` gets NO panel control** (owner: leave it). Name/title stay literal.
- Every count-changing mutation calls **`refreshDashboard(qc)`** (cancel → invalidate),
  never a bare `invalidateQueries({ queryKey: DASHBOARD_KEY })`.

### PF-118 batch 2 (owner decisions 2026-10-12)

- **Timezone stores an IANA PLACE** (`Asia/Colombo`), chosen from a dropdown (420
  places, grouped by region, "None — hide" first). The site prints its offset NOW
  (`UTC+5:30`), so daylight saving is right (`Europe/London` UTC+0 ↔ +1). Rejected:
  a fixed list of 38 offsets — simpler, but wrong half the year for a DST country.
  Batch 1's free-text `'UTC+5:30'` default is superseded; a legacy value renders
  verbatim, shows as "(old value — pick a place)" and SAVE refuses it.
- Validity = SHAPE regex AND ICU accepts it (`utils/timeZone.js` ×2, mirrored). ⚠️
  Never drop the shape check: current Chrome (and newer Node) accept OFFSET strings
  (`+05:30`) as time zones; Node 20 does not, so a plain test cannot see it — the
  stubbed-Intl test does.
- **The unsaved-changes guard** — see `product-requirements.md`. Both halves of the
  reversal: 2026-09-25 "UNSAVED CHANGES is a marker, not a blocker or a
  beforeunload dialog" → 2026-10-12 owner asked for exactly that guard.
  Dialog = the admin's ONE `ConfirmDialog` (gained `cancelLabel`, `confirmTone:
  'primary'`, `onConfirm: null`), so it shares focus/Escape/backdrop behaviour.
- **The router is a DATA router** (`createBrowserRouter`, one catch-all route around
  the unchanged three-`<Routes>` layout) — owner chose it so Back/Forward is guarded
  (`useBlocker` throws under `<BrowserRouter>`). Do not "modernise" the three
  `<Routes>` blocks into route objects as a side quest.
- Known limits, accepted: Back that crosses DOCUMENTS (you arrived by typing a URL)
  gets the browser's native prompt, not ours; a session that expires mid-edit is not
  specially handled (its redirect is held by the same dialog).

## PF-119 — Google sign-in and the owner's addresses (owner decisions 2026-10-12)

- **Flow: server redirect, authorization code + PKCE, code exchanged on the
  backend; a 60 s one-time handoff in the URL FRAGMENT** trades for the SAME
  session password login issues (`issueSession`). Rejected: Google's GIS popup
  (Google's script on the page, Google's fixed button, third-party-cookie /
  FedCM dependence). No Google script runs on the site.
- **`CONTINUE WITH GOOGLE` + `— OR —` ABOVE the unchanged password form**,
  site-styled (outlined pill, the submit's geometry and mono label), the "G" in
  Google's four colours in both themes. The prototype has NO Google door — this
  is an approved design change, not a transcription.
- **One admin, two login addresses, one password** (linked identities):
  `User.email = pcgallege@gmail.com` (primary), `loginEmails =
  [parindrachameekara@gmail.com]`. Both doors resolve through
  `User.findByLoginEmail`. Rejected: two admin Users (two passwords, two
  PF-124 flows, two identities for one person).
- **Google binds an ADDRESS to the first `sub` that proves it**
  (`googleIdentities`); a different Google account presenting a bound address
  is refused. Never creates a User — the User collection is the allowlist.
- **The site's ONLY address is `pcgallege@gmail.com`; the old demo address is
  gone everywhere.** `parindrachameekara@gmail.com` is the owner's account on
  the SERVICES (Atlas, Vercel, Cloudinary, GitHub) and a second admin login —
  never shown on the site. ⚠️ REVERSES the earlier entry that kept the admin
  login separate from the public address and gave PF-122 the swap: **PF-122 is
  ABSORBED into PF-119**. Seed addresses are fixed (`SEED_ADMIN_EMAIL` removed).
- **The prototype is stale** (owner: ~2 months, "we are far beyond" it) — it
  gave the idea and the design. `docs/design/` stays untouched and its email
  strings are NOT targets. The design-authority rules still govern visual
  values nothing has overridden.
- `googleLimiter` 30 / 15 min (three requests per sign-in). Fails CLOSED:
  missing Google config → `#google_error=unavailable`; password always works.
- **Follow-up 2026-10-13 (owner): the panel shows the address you SIGNED IN
  WITH**, not the primary — header AND footer. `Session.signedInAs` is set by
  each login (stored spelling, never the raw input), copied forward by every
  rotation; `/auth/me` adds `signedInAs` (falls back to `email` when absent or
  no longer one of the account's addresses), `email` stays the primary.
  REVERSES "two doors, one label".
- **Follow-up 2026-10-13 (owner): counts stay live.** `useDashboardStats` polls
  every 60 s (paused in a hidden tab) and refetches on focus — THIS query only;
  the app default stays off. 60 s, not faster: `globalLimiter` is 100 / 15 min
  for the whole panel (60 s = 15 of them). The message LIST follows the stats'
  `messages` total instead of polling too. No websockets/SSE (Vercel serverless).

## PF-120 — security review (owner decisions 2026-10-13)

- **The SPA ships a CSP from `frontend/vercel.json`.** Inline scripts allowed ONLY
  by sha256 hash (never `'unsafe-inline'` for scripts); `style-src 'unsafe-inline'`
  stays because React `style` props are inline styles. `frame-ancestors 'none'` +
  XFO DENY. Any new external origin (image host, API domain) is added here
  deliberately — the guard test pins the hash and the API origin.
- **The seed's demo password is allowed only on throwaway DATABASE NAMES**
  (`…_dev`, `…_test[_N]`, `…_e2e`, `…_ci`) — never keyed on `NODE_ENV`.
- **`npm run admin:password` is the break-glass reset** and stays after Sprint 15's
  email flows exist: terminal only, DB name typed back, `save()`, revoke all.
- **Deleted, owner's call:** `POST /api/upload`, `PATCH /api/about/availability`,
  the `/uploads` static mount. Do not re-add without a consumer.
- **`contactLimiter` 5 stored messages / hour / IP**, failures not counted.
- **Accepted risks (recorded, not fixed):** no route reads `User.role` — single
  operator, the User collection is the allowlist, Google never creates a User;
  OAuth `code`/`state` in morgan's access log (single-use, PKCE-bound, needs the
  secret); login timing difference (both addresses are public); in-memory
  rate-limit store is per serverless instance (a Mongo store = a write per request
  on M0; bcrypt cost 12 + password + Google bound brute force) — **RESOLVED by PF-141
  (2026-10-27): every limiter counts in MongoDB**; `publicId` in
  public responses (derivable from the delivery URL); blog raw-body writes
  (owner-only); `/api/health` shows `env` + DB name (health-check.yml asserts it).
- **Password change / reset / forgot → Sprint 15** (see product-requirements):
  password + emailed code; Gmail SMTP now, Resend after the domain; addresses
  stay fixed; PF-123/124/125 rewritten after PF-121, no new numbers.

## Sprint 14 leftovers — owner decisions (2026-10-14)

Raised and approved in the session that cleared the leftovers before the sprint
PR. Each is a deliberate addition beyond the prototype.

- **The hero cut-out is uploadable** — About panel card `Hero image`, its own
  routes (`/api/about/hero-image`), folder `/hero`, delete-on-replace AND on
  remove, staged until SAVE like every media field. Empty = the bundled cut-out.
  The prototype's "true background-removed cutout drops into the same slot"
  (DESIGN.md:234) is now the owner's to do. The card says a transparent PNG
  works best; nothing ENFORCES transparency (an opaque photo is allowed and the
  oval mask still fades its edges). Portrait and hero share ONE model shape
  (`imageSlot`) and ONE handler factory — do not fork them back.
- **The bundled hero is WebP**, not the design's PNG — performance (1.48 MB →
  124 KB), measured visually identical (42.4 dB, alpha exact). The design copy
  stays PNG in `docs/design/assets/`.
- **Messages: `↺ MARK UNREAD`** on read messages (plain row button, NOT the green
  success hover MARK READ uses). Explicit value on the wire, never a flip.
- **Projects: row `PUBLISH` / `UNPUBLISH`**, Blog's rule exactly — instant,
  admin-only, incomplete draft opens the editor marked.
- **Backend `GET /`** answers a small JSON welcome (no DB call).
- **Link previews:** `og:type/site_name/title/description` + `twitter:card
  summary`, mirroring `<title>` and the meta description (guarded). `og:url` /
  `og:image` are added WITH the custom domain, never with a vercel.app address.
- **KEPT:** the PF-113 background block's status badge + `MAX 4 MB` caption.
- **KEPT:** blog dates in the READER's local timezone (`formatDate`, no
  `timeZone`) — a reader abroad may see a different day near midnight; accepted.
- **Docker `nginx.conf` sends vercel.json's headers** (connect-src differs:
  `localhost:5050`), pinned by `securityHeaders.test.js`.

## PF-128 — API region and public-data caching (owner decisions 2026-10-19)

- **The API runs in `bom1` (Mumbai)** because Atlas is AWS Mumbai (ap-south-1).
  If the cluster ever moves, the region moves with it (`cache.test.js` pins it).
- **A SAVE shows on the public site straight away** (owner chose "instant" over
  "within about a minute"). Mechanism: every public GET is CDN-cached under one
  tag, `public-data`; every successful signed-in write DELETES that tag. Not
  "invalidate" — an invalidated copy is served once more, so the first visitor
  after a SAVE would see the old site. The 1 h `s-maxage` is only the safety net
  for a failed purge (logged, never fails the save).
- **One tag for all public data** — per-record tags are not worth it at this
  traffic; a SAVE refetches eight small URLs.
- **The browser never caches API data** (`Cache-Control: max-age=0`); only Vercel's CDN does,
  through `Vercel-CDN-Cache-Control` (never sent to the browser). `Cache-Control` must
  NEVER gain `public`, `must-revalidate` or `s-maxage` — RFC 9111 §3.5 lets any shared
  cache reuse a signed-in answer with those, and the admin reads these URLs (owner asked
  for fully standard, 2026-10-19).
- **Everything is `no-store` unless a route opts in** — tokens, admin data,
  health, errors.
- **Visitor writes never purge** (blog views, contact) — the purge keys on
  `req.user`, so a reader counting a view cannot wipe the cache. Consequence,
  accepted: a cached post's view count can lag until the next SAVE or the hour.

## PF-129 — an uploaded hero image gets the bundled image's oval (owner 2026-10-20)

- **The bundled `hero-ai.webp` must not change** — owner: "its perfect". Its soft
  oval is baked into its ALPHA (made in Claude Design), not drawn by CSS.
- **Only an upload gets `.portraitImgUploaded`** (`HeroPortrait`): a first mask
  layer that cuts the SAME oval, then PF-80's two layers verbatim. Bundled image
  keeps `.portraitImg` alone → unchanged by construction.
- **The oval is MEASURED from hero-ai.webp's alpha**, not eyeballed: centred
  50/50; opaque 20–80% of height and 15–85% of width, linear ramp to 0 at the
  edges → `ellipse 52% 50% at 50% 50%, #000 64%, transparent 100%`. 52% is over
  PF-80's 50% pin on purpose: PF-80's radial still takes the side edges to 0.
- **No background removal, no image processing** — any photo works (rejected:
  "remove the background first" tip; owner wants uploads to just blend). The
  admin tip now says so. Same rule in dark and light.

## PF-130 — loading screens appear only when a wait is real (owner 2026-10-20)

**Owner, in their words:** show the loading banner only when loading takes longer
than usual; never create extra time to show it; keep the time natural, otherwise
the website gets boring.
- **Delay, never minimum:** `LOADING_DELAY_MS = 300`, a JS timer (motion.css zeroes
  `animation-delay` under reduced motion, so a CSS delay would flash it). No minimum
  display time — the screen leaves the moment the content is ready.
- **Where:** session check (`Signing you in…`), lazy page code (`Loading…`), blog
  post data (`Loading post…`, inline). NOT the admin panel skeletons, the public
  placeholder cards, button busy text or the splash — owner kept those.
- **Look:** sketch approved 2026-10-20 — the sign-in card's brand mark (logo, ring,
  float) over the site's ambient layer, mono `--muted` label. No prototype source.
  Not a spinner (the "no spinner" rule stands).
- **Hand-off:** a screen that replaces a visible one starts visible — never
  mark → blank → mark.

## PF-123 — the contact email is a background notification (2026-10-20)

Plan approved by the owner in chat, 2026-10-20.
- **Background, never awaited:** `waitUntil()` — the visitor's 201 never waits on
  Gmail (1–3 s), and a failed send can never turn into a failed submission.
- **Recipient = the Gmail account itself** (`GMAIL_USER`, pcgallege — the only site
  address, PF-119). No `MAIL_TO` until Resend needs one.
- **Text + HTML (multipart); every visitor value HTML-ESCAPED** (`escapeHtml`) — the
  owner asked for a red reminder, which only HTML can show (2026-10-20; the first build
  was text-only). Reply-To = the visitor; subject name whitespace-collapsed.
- **Owner's layout (2026-10-20):** Name / Email / `Date: YYYY/MM/DD` / `Time: h:mm AM|PM
  (zone)` on separate lines — 12-HOUR (owner first said 24, then 12; 12 wins); zone =
  About `timezone` (blank → Asia/Colombo); message; ONE SOLID line (not dashed); "This
  message is saved in the Messages section of the admin panel."; "Please reply within
  24 hours!!" in red `#d32f2f`.
- **No retry queue:** `notifiedAt: null` + an error log line answer "did it go out".
- **Blank env = mail OFF**, the form still works (the Google sign-in rule).
- **Success line reads the address back** (owner-approved visible change, 2026-10-20):
  `✓ Message sent — I'll reply to <address> within 24 hours.` The form checks an
  address's SHAPE only; this is the visitor's chance to catch a typo. A confirmation
  email TO the visitor was rejected — anyone could make the site email a stranger.
- **Sender's location** (owner, 2026-10-20): `Contact.location` = "City, Region,
  Country" from Vercel's `x-vercel-ip-*` headers (`utils/requestLocation.js`) — read
  ONLY when `process.env.VERCEL` is set (off Vercel a client could send them), never
  from the body, 100 chars per part. Shown as "(approx.)" in the email (`From:`) and on
  the card (`FROM`); absent when null. Disclosed by one `--muted` line under SEND
  (owner chose it): "Your approximate location is shared with your message. (Owner shortened it, 2026-10-21.)"
- **Messages card = the email copy** (owner, 2026-10-20): a `<dl>` row DATE · TIME (zone)
  · FROM replaces the header's short date; time zone = About `timezone` via `useAbout`
  (card and email always agree; `utils/messageTime.js` mirrors the backend
  `formatSent`); the red (`--danger`) "Please reply within 24 hours!!" below one solid
  line on UNREAD messages only (owner chose it) — MARK READ is "handled". The email's
  "saved in the admin panel" note is not repeated on the panel.
- **Tests and E2E never see the real password:** run-jest deletes the vars;
  `.env.e2e` sets them blank.

## PF-125 — forgot password follows OWASP + NIST (2026-10-26)

Owner asked for "the industry standard"; plan approved in chat 2026-10-26.
- **Six-digit emailed code**, 10 min, single use, max 5 guesses, only an HMAC (keyed
  `JWT_SECRET`) stored; a new code cancels the old; 60 s resend cooldown per account.
- **Same answer AND same timing for any address** — all account work runs after the
  response (`waitUntil`). One message for every code failure.
- **No account lockout** — both admin addresses are public, a lockout would let anyone
  lock the owner out. Per-IP limiters (forgot 5, reset 10 per 15 min) + per-code cap.
- **A reset signs out every session and signs nobody in**; "password changed" email.
- **New-password rule (owner): at least 15 characters** (NIST 800-63B-4, password-only
  sign-in), max 64 / 72 bytes, no composition rules — `utils/passwordPolicy.js`, used by
  reset, `admin:password`, and PF-124. `User.minlength` stays 8 (DB floor; the current
  password keeps working).
- **Leaked-password check (owner): Have I Been Pwned range API**, k-anonymity, fails
  OPEN, runs only after a correct code.
- **Sign-in costs the same for an unknown address** (gap 3, owner 2026-10-26): no user →
  bcrypt compare against a cost-12 dummy hash. Keep it — removing it reopens a 223 ms
  enumeration gap (measured).
- **Security emails use ONE template, `services/alertEmail.js` `renderAlert`** (owner,
  2026-10-27): branded, coloured by tone; PF-124/133/140 alerts must use it. The
  CONTACT email deliberately keeps its own plain layout (owner).
- **"Password changed" goes to the MAIN address + the address used** (owner, 2026-10-27,
  superseding "every address" the same day): a reset through the second address always
  copies the main inbox; a reset through the main address does NOT copy the second.
  Subject names the address used. One password for both addresses.
- **Step 2 reads the typed address back in bold** (owner, 2026-10-27).
- **"Having trouble?" after 3 consecutive wrong passwords (401 only)**; `Forgot password?`
  always visible; never a hint. The page is the sign-in card (owner approved "the login
  card's look"); success banner is `.error`'s shape in `--ok`.

## PF-131 — Settings: its own nav group, one real card per ticket (owner 2026-10-27)

The prototype has no Settings, so the layout was proposed in chat and chosen by the
owner before it was built.

- **Nav:** a second group label **ACCOUNT** under MANAGE's six content sections, with
  **Settings** (`⚙︎`, U+2699 + U+FE0E) beneath it — About = what the site SAYS,
  Settings = the account. Chosen over "a seventh item under MANAGE". On the ≤899px
  strip both labels hide (as MANAGE always did) and Settings is the seventh item.
  Meta line `ACCOUNT`, no count badge.
- **Contents:** ONE read-only **Account** card (signed in as · login addresses with
  PRIMARY / GOOGLE LINKED · sign-in methods). Chosen over greyed-out "coming soon"
  cards: nothing on screen claims a feature that does not exist. PF-124 (password),
  PF-132 (sessions), PF-133 (history), PF-134 (branding), PF-135 (backup) each add
  THEIR card when built.
- **Signed in with** (owner, same day): the card also names HOW this session signed in —
  `Session.signInMethod` ('password' | 'google'), set by each door, copied forward by every
  rotation like `signedInAs`; `/auth/me` → `signedInWith` (null for older sessions → no
  line, never a guess). "Sign-in methods" stays the list of what the ACCOUNT can use.
- **Methods are derived, not listed:** `Password` always; `Google` once any address
  has a bound Google account. A Google `sub` never leaves the server — `/auth/me`
  sends a boolean per address.
- **Not a URL route** — a tab in `AdminPage` state like every other panel.
- **No unsaved-changes registration / LoadError yet** — nothing to lose, and a failed
  `/auth/me` ends the session. The first card with a form or its own query brings both.

## PF-124 — Change password: proved twice, this device stays (owner 2026-10-27)

Plan approved in chat; the owner asked whether it is the industry's way, and each step
was matched to a standard before building.

- **Two steps, one card.** Step 1 takes current + new + repeat and sends the code; step 2
  takes the code. New password BEFORE the code (Microsoft's order, not Amazon's), so a
  short / leaked / unchanged password is refused before anyone waits on an inbox. The
  server keeps nothing between steps but the code — step 2 re-checks every field.
- **Current password first** (OWASP: re-authenticate before a password change). **New ≠
  current** (added after the industry check). `passwordProblem` + `isBreached` as PF-125.
- **Code to `signedInAs`** — the inbox THIS login used, not "either address".
- **400, never 401, for every refusal** — `api.js` treats a 401 as the end of the session.
  Mail off = 503 (says to use `admin:password`), cooldown = 429, failed send = 502 and no
  cooldown. Signed-in routes hide nothing: each refusal says exactly what is wrong.
- **THIS device stays signed in; every other session is revoked** (OWASP; Google and GitHub
  do the same) — `revokeAllForUser(id, { except: family })`. No new tokens are issued.
- **Alert** = `renderAlert` warning to the main address + `signedInAs` (the reset's pair).
- **Own collection `PasswordChange`** (same schema as `PasswordReset`), NOT a `purpose`
  field on one collection (the approved plan said `purpose`; changed while building): the
  forgot form is public and `PasswordReset.user` is unique, so a shared row would let a
  stranger delete a pending change code and hold its cooldown. Also no migration.
- **Not a staged panel** — nothing public, no REVERT. It joins the unsaved-changes guard
  with NO save (Keep / Discard): saving a half-typed password change means nothing.
- **Two eyes** (current; new + repeat together, the forgot page's pairing) — the plan said
  one; a single eye inside the first field toggling all three reads as a bug.
- **Eye CSS lives in `admin.module.css`**; the login module composes it (third user).
- **The card FOLDS** (owner, same day — the owner's idea, agreed in chat): one line `Password ·
  CHANGE PASSWORD ▾` slides the form open. Disclosure button + `inert` body; focus to
  Current password on open, back to the button on fold; a dirty fold asks (Keep /
  Discard); success folds. CSS grid-rows 0fr → 1fr, no library. The submit is
  `SAVE NEW PASSWORD` so the two labels never collide.

### PF-124 follow-up — speed, strength, reuse, code life (owner 2026-10-27)
The owner raised three points before committing; each was answered against a standard.
- **No forced character mix.** NIST SP 800-63B-4 says verifiers SHALL NOT impose
  composition rules (they breed `Password1!`); OWASP and the UK NCSC agree. Owner chose,
  over "strength + forced mix" and "forced mix only": length ≥15 + leak check +
  **zxcvbn score 4 of 4** + a live meter.
- **Context words are their OWN rule**, not just zxcvbn `userInputs`: measured, zxcvbn
  multiplies guesses per piece, so "gallage parindra 1" scored 4. NIST's blocklist names
  "the name of the service, the username" — and Microsoft's rules refuse the account name
  and full-name parts — so: no owner-name word, address name part or `portfolio`, with
  look-alikes undone (`p4rindr@`). Words < 4 letters dropped.
- **Score 4, not 3** (the plan said 3): at 3, "password password" and "parindra portfolio"
  pass; every ordinary 15+ passphrase measured scored 4.
- **No reuse of the last 5** (owner chose over 10 / 24): current + 4 previous
  (`User.passwordHistory`, bcrypt hashes only, `select: false`). PCI DSS v4.0 §8.3.7 asks
  for 4. `User.setPassword` is the ONLY writer and THROWS on a document loaded without
  `+password +passwordHistory` (it would wipe the history silently).
- **One `newPasswordProblem` for all three doors** (change, reset, `admin:password`): strength
  → reuse → leak, reuse and leak in parallel. In RESET it runs only AFTER a right code —
  the words and the history belong to a real account, so an earlier refusal is an oracle.
- **Speed: do less, not faster.** Measured: bcrypt 200 ms per run, leak check 160 ms, Gmail
  connect+TLS 1.1 s, all serial. Native `bcrypt` was planned and REJECTED after measuring:
  the same 200 ms per run, and its only gain (thread-pool parallelism) is nothing on Vercel's
  1 vCPU. Instead: the email AND the new password's hash go in the background (`waitUntil`;
  REVERSES the same-day "awaited send, 502"); "new = current" compares TEXT (just proved);
  the leak check overlaps bcrypt; step 2 takes **only the code** — step 1 parks the new
  password's bcrypt hash on the code row (pending-change pattern), bound to the session
  family. Measured SEND CODE: 0.67 s with no history, 1.15 s with a full history (was
  ≈2.1 s + Gmail); step 2: ~30 ms. What remains is bcrypt per remembered password —
  the cost of "last 5" at cost 12, kept rather than weakening storage.
- **Any password change voids every pending code** (`dropAllCodes`), by every door.
- **Codes stay valid 10 minutes.** Owner asked "isn't it too long? sites use 2–3" — NIST
  SP 800-63B-4 sets 10 minutes as the MAXIMUM for an emailed code; 2–3 is bank-SMS; the
  5-guess cap, not the clock, stops guessing. Owner chose to keep 10. ("Resend" in Sprint
  16 is the email provider, not the RESEND CODE button, which already exists.)
- **Forgot page = the same rules** (owner asked): all enforced in `resetPassword`; its meter
  knows only the TYPED address (signed out), and the owner's name + password history are
  checked only after a right code — earlier would reveal whether an address is real (OWASP
  Forgot Password). **NO hint text on the forgot page** (owner, 2026-10-27) — the meter's
  own line is the only guidance there; the Settings card keeps its hint.
- **zxcvbn's dictionaries are lazy chunks** (~830 KB gz) fetched on the first keystroke in a
  new-password field; home and login never load them (build + browser measured).

## PF-141 — every rate limiter counts in MongoDB (owner 2026-10-27)

Owner chose all 9 limiters (the recommended option) and MongoDB over Upstash (2026-10-26,
free and already ours). Reverses PF-120's accepted risk "in-memory store is per instance".

- **One store, `middleware/mongoRateLimitStore.js`, one INSTANCE per limiter** with its own
  prefix (`global`, `auth`, `refresh`, `google`, `contact`, `forgot`, `reset`, `change`,
  `view`). Never share an instance (express-rate-limit refuses it), never drop the prefix.
- **One atomic upsert per counted request**, window by the DB clock (`$$NOW`). Never a
  read-then-write (two instances would both write count + 1).
- **`globalLimiter` fails OPEN** (`passOnStoreError`) — `/api/health` must answer during an
  outage. **Route limiters fail CLOSED** — their routes need the database anyway.
- **The store calls `connectDB()` itself** — `globalLimiter` runs before the connectDB
  middleware. Do not move `globalLimiter` after it (health would lose its limit).
- **Caps, windows and messages unchanged.** No dependency added (`rate-limit-mongo` brings
  its own `mongodb` driver). A new limiter gets `store: new MongoStore('<name>')` AND a
  row in the fail-closed `it.each` in `mongoRateLimitStore.test.js`.

## PF-132 — Sessions card: see every device, sign any out WITH the password (owner 2026-10-29)

Owner chose (2026-10-29) the password re-check over a plain confirm — OWASP ASVS 5.0
V7.5.2 ("view and, having authenticated again, terminate any or all active sessions");
Google/GitHub mostly skip it. Every admin has a password (Google is an extra door), so a
Google sign-in confirms with it too.

- **A session = a FAMILY; its LIVE row is the device.** `listSessions` = rows with
  `revokedAt: null` and `expiresAt > now`, newest first (`_id` breaks a same-millisecond
  tie). "Last active" = that row's `createdAt` = the last refresh → ±15 min, so the card
  never claims finer than "ACTIVE IN THE LAST 15 MIN". THIS device says "ACTIVE NOW".
- **`device`, `location`, `startedAt` on `Session`, set at sign-in, COPIED by every
  rotation** (like `signedInAs`) — the family's first row is GC'd 7 days after login while
  the family lives on. A pre-PF-132 row takes `startedAt` from its first rotation since.
  Optional fields → no migration; missing facts are left OUT, never guessed.
- **Only a short label is stored** ("Chrome on macOS", `utils/deviceLabel.js`), never the
  raw User-Agent (data minimisation). Hand-written; `ua-parser-js` v2 is AGPL. Order in its
  lists is the logic (Edge/Opera say Chrome; iPhone says Mac OS X; Android says Linux).
  iPadOS sends a Mac UA → reads as macOS, accepted.
- **`issueSession(user, { family, signedInAs, signInMethod, device, location, startedAt })`**
  — an options object replaced the positional args (PF-108/119/131 kept appending).
- **Routes:** `GET /auth/sessions` (protect; `id` = family, already in the client's JWT),
  `POST /auth/sessions/revoke {id,password}`, `POST /auth/sessions/revoke-others {password}`
  — both `protect` → `sessionsLimiter` (10/15 min, shared, fails closed) → rules → validate.
  Wrong password **400, never 401** (PF-124 rule); THIS family → 400 (use SIGN OUT, which
  also clears the browser's tokens); unknown/other user's family → 404 (`revokeFamily`
  scopes by user IN the query).
- **Frontend:** `SettingsSessionsCard` under Password; THIS device first, badge, no button;
  `ConfirmDialog` + password field (`initialFocusRef`, new prop: focus the field, not
  CANCEL); immediate, not staged, not in the unsaved-changes guard; refetch on SETTLED (a
  404'd device leaves the list); `LoadError` on a failed load.
- **PF-133's sign-in history goes INSIDE this card** as a second part (owner 2026-10-29) —
  no placeholder until it is built.
- **The card FOLDS like Password** (owner 2026-10-29): one line `Sessions` + `MANAGE SESSIONS ▾`,
  the SAME `.disclosure` / `.collapse` classes (never a copy); list fetched on mount so the
  slide never jumps; focus stays on the toggle; the dialog sits OUTSIDE the inert fold.
- **Every `ConfirmDialog`'s two buttons are SMALLER than the prototype** (owner 2026-10-29,
  "really big — reduce the size a bit", chose EVERY dialog over the sign-out one only):
  Admin.dc.html:612's 12px 20px / 11.5px → the row buttons' 8px 14px / 11px, 36 px tall
  (still in PF-117's 36–42 px floor). Rules sit under `.actions` (0,2,0). Do not "restore" it.

## PF-133 — Sign-in history, new-device alerts, daily digest, leak check (owner 2026-10-29)

- **History** lives INSIDE the Sessions card as RECENT ACTIVITY (PF-132 decision): every
  sign-in success AND failure (unknown addresses too, `user: null`), reset requests, resets,
  changes (OWASP Logging Cheat Sheet / ASVS 5.0 V16). Kept **90 days** (TTL; GitHub's security
  log). Card shows **10**, SHOW MORE +10 up to the **50** sent, SHOW LESS → 10. Never a password,
  never the raw User-Agent.
- **Alert email on a NEW device only** (owner chose over every sign-in): same device label AND
  place not seen in an OK sign-in in the last **30 days** (owner: 90 too long). To the MAIN
  address + the one used. Background; a failed send never touches the sign-in.
- **Daily digest** of FAILED events only, one email to the main address, nothing on a quiet
  day — never one email per attempt (public addresses → flooding, Gmail quota, alert fatigue).
  Vercel Cron 02:30 UTC; Bearer `CRON_SECRET` (timing-safe; blank = route off); rows claimed
  by run id → exactly once; a failed send gives them back.
- **Leak check at sign-in** (NIST SP 800-63B-4: change on EVIDENCE, no rotation): HIBP in the
  background after a password sign-in, fails open; `passwordLeakedAt` set only while the hash
  that signed in is current; cleared by `setPassword`. Shown as a **banner on every admin page**
  (owner chose over the Password card only) with CHANGE PASSWORD → Settings. Never blocks.
- **"Last changed"** under the Password card's title, visible while folded.
- **"NOT YOU? DO THIS NOW"** (owner): numbered steps + OPEN ADMIN button in BOTH emails
  (`renderAlert` `steps`/`action`, http(s) links only); a one-line "Don't recognise a line?"
  under the history list.
- `recordEvent` is AWAITED (reliable log; same one insert on every path, so no timing oracle);
  the email + leak check are background.

## PF-142 — Mobile pass (owner 2026-10-29/30) — SANCTIONED DEVIATIONS, phones ≤560px only

- Hero + contact CTAs **44px** tall (were 49–54); hero pair side by side from 360px.
- Public footer **centred** on phones (identity, pill, link pair as a group, status card);
  tablet keeps the stacked left-hug. Copyright drops "· DESIGNED & BUILT FROM SCRATCH"
  (prototype line 600's tail) — now "© 2026 PARINDRA GALLAGE · ALL RIGHTS RESERVED".
- Phone menu = **card list** (brand + ×, numbered rows with arrows, current section marked,
  full-width CONTACT, theme + ADMIN, availability line), hover/tap effects, × turns accent with
  a quarter turn, hamburger lines turn accent. Replaces PF-79's centred 20px words. "No active-link
  highlighting" (PF-79 fidelity note) is REVERSED for the phone menu only.
- Admin on phones: header one row (CMS pill hidden; HOME / SIGN OUT 40px icons, names unchanged);
  strip pills 40px; overview stats 2×2; panel padding 16px; big buttons exactly 44px; admin footer
  centred, buttons share the row.
- Every phone @media block sits LAST in its sheet — `mediaOrder.test.js` enforces it site-wide.

## PF-134 — The site logo is Orbit PG in the site's sky, shipped as files (owner 2026-10-30)

**⚠️ The logo and tab icon were REVERSED by the owner in PF-146 (2026-11-04), see that entry. Kept here for the reasoning.**

- **No upload** (owner: "a logo rarely changes") — REVERSES the Sprint 15 plan's upload ticket.
  Changing it = swap `src/assets/logo-{dark,light}.svg` + the three `public/` favicon files.
- **The mark** (owner picked concept D, Rubik Dirt, from five): "PG" as Rubik Dirt OUTLINES, P in
  text colour + G in accent, orbit behind-then-in-front, moon; in the night sky (dark) / paper sky
  (light). The logo CHANGES with the theme — on purpose, like the background.
- **The photo logo is retired** (AI image: blurs at 16px, not ownable, face already on the site).
- **No text/slogan inside the mark** (owner asked; unreadable at 44/16px — "Full-Stack Developer"
  beside the name is the tagline).
- **Fonts must allow logo use:** Velric (personal use only) rejected; Rubik Dirt is SIL OFL.
- **Frames unchanged:** every spot keeps its amber ring + glow and size; the site files carry no rim,
  the favicon does. One `useLogo()` hook is the only import of the files (guarded).
- **The tab icon follows the SITE's toggle, not the OS** (owner): `applyTheme()` swaps the SVG
  icon link; the head script is NOT touched (its CSP hash).

## PF-135 — Backup download + restore, to the standard for restores (owner 2026-10-30)

Plans approved in chat (plain words). First built as download only; the owner then asked
"a download with no restore has no purpose" → restore added IN THE SAME TICKET (option 1),
"fully professional, industry standard, no mistakes". Owner's choices are marked (owner).

- **Password before every hand-out or replace (owner):** download, safety-copy download and
  restore re-check the password (OWASP ASVS 5.0 V7.5). Refusal 400 never 401. POST only (the
  password never in a URL). `utils/passwordCheck.js` shared with PF-132's sign-out.
- **All-or-nothing (owner: "follow the standard rules"):** a restore is pg_restore
  --single-transaction / mongorestore semantics, NOT an import wizard. One bad row → nothing
  changes, the reasons listed (max 20, "List N (“title”): field — message"). Skip/fix-per-row
  was offered and rejected as the IMPORT pattern (a half-restored site never existed).
  Two guards keep the owner's own files restorable: (1) every DOWNLOAD runs the restore check
  on its own file (JSON round-trip) and returns `problems`; the card still saves the file and
  says what to fix; (2) `UPGRADES` (version n → n+1) + `VERSION`, guard test VERSION =
  UPGRADES + 1 — a ticket that tightens a content rule adds a step. Damaged files: the 3-2-1
  rule (3 safety copies + downloads + a copy elsewhere), said on the card.
- **Validate → preview → confirm → execute:** `/restore/check` writes nothing (no password —
  it only reads back the caller's file); `/restore` checks AGAIN, never trusts the preview.
- **One transaction** (`session.withTransaction`, retried on transient conflicts): safety copy
  → content replaced → messages merged; any failure rolls back everything, the copy too.
  Inside it reads run ONE AT A TIME (Mongo refuses parallel ops on a transaction session).
  No transactions (standalone Mongo) → 503 "Nothing was changed".
- **Messages MERGE (owner):** every current message stays untouched (read/star kept); backup
  messages missing now come back; nothing deleted. Content (About, projects, skills, sections,
  blog, vocabulary) is REPLACED.
- **Safety copies on the server, newest 3 (owner):** `BackupSnapshot` (`data` = the file as a
  JSON STRING — no key can act as an operator), on the never-list. Card lists them (date +
  counts, no content); DOWNLOAD needs the password. Undo = download it, restore it (one path).
- **Email on restore (owner):** `renderAlert`, to the primary + the address used
  (`signedInAddress`, moved to sessionService), background `waitUntil`, never fails the restore.
- **Audit:** `SignInEvent.kind` + `backup-download` / `backup-restore` (ok / failed = wrong
  password) — Recent activity labels; the digest names refused backup attempts in their own
  sentence ("someone signed in to your admin tried it") without changing the other counts.
- **Every file is untrusted:** strict models (unknown fields dropped), real ObjectIds, unique
  ids, `$`-keys / `__proto__` / `constructor` / `prototype` refused anywhere, counts must match,
  ≤ 5000 rows per list, newer migrations refused (`schema.migrations` ⊆ applied; older OK),
  in-file unique checks (skill name, section key, slug, type+value), skill → existing section,
  **media** = empty or https `res.cloudinary.com/<our cloud>/…` naming a publicId inside
  `CLOUDINARY_FOLDER` (keeps "never a client-supplied publicId": a later REPLACE destroys by id).
- **Rows are written EXACTLY as checked:** `new Model(raw).validate()` (all problems) → fresh
  `new Model(raw).toObject(STORED)` (strict) → `Model.hydrate(...).validate()` → DRIVER
  `collection.insertMany`. ⚠️ `new Model` or Mongoose `insertMany` makes Blog's pre('validate')
  regenerate the SLUG (title "modified") — a renamed post would move URL; `hydrate` is not
  strict on its own (unknown fields kept) — hence the three steps. `STORED` has
  `virtuals: false` (About's toObject virtuals would be written as fields); `__v: 0` added.
- **File:** `format`, `version: 1`, `createdAt`, `schema.migrations`, `counts`, about + 6 lists,
  every field incl. `_id` + dates, lists sorted by `_id` (same site → same file). Round trip
  proven value-identical; key ORDER inside a row follows the schema after a restore
  (meaningless in JSON). Media are links. 4 MB multipart upload (`uploadBackup`, JSON courtesy
  filter; the real gate is parse + validate).
- **Card:** folds like Password/Sessions (BACKUP & RESTORE ▾), both buttons `btnOutline` (red
  is in the restore dialog), clipped file input with the button as the control, dialog
  OUTSIDE the fold (inert). `PasswordConfirmForm` shared with Sessions.
- **Settings on phones (owner, 2026-10-30):** EVERY card folds to one line — Account too
  (VIEW DETAILS ▾, folded it shows SIGNED IN AS …; hidden when open, no repeat). ≤560px:
  COMPACT buttons in Settings (`.actions > button`, `.session > button` 36px, 11px;
  toggles 30px) — the owner asked for small buttons; this REPLACES PF-142's 44px for the
  Settings cards only (still ≥ WCAG 2.2 2.5.8's 24px; a toggle's ::after makes its whole
  header row the target). Row buttons stay beside their text (`.sessionText` basis 170px).
- **Accepted:** a signed-in POST triggers `purgeOnWrite` (one CDN MISS) — wanted after a
  restore; images deleted from Cloudinary since a backup restore as dead links; a restore
  never deletes Cloudinary files (the safety copy may need them) → possible orphans.

## PF-143 — Education + Certificates (owner 2026-10-30) — NEW SURFACES, not in the prototype

Plan approved in chat; the layout was CHOSEN by the owner from samples (AskUserQuestion previews).
- **Home row, TEXT ONLY (owner):** under the About photo + buttons, two columns (auto-fit, stack
  below 2×360px): Education as a TIMELINE (1px line, glowing accent dot per entry) left,
  Certificates as ROWS (✓ title / ISSUER · YEAR / VERIFY ↗) right. Pictures only on /certificates.
  An empty column renders nothing; a failed load = empty on the public page.
- **≤ 6 certificates on home, VIEW ALL ALWAYS shown (owner)** — it is the way to the pictures,
  verify buttons and links; a button that appears at 7 would be inconsistent.
- **/certificates = picture cards (owner: "like supun's"):** picture (`contain`, never cropped),
  VIEW CERTIFICATE label, title, ISSUER · date; issuer filter when ≥ 2 issuers (`?issuer=`).
  Beats the reference (owner agreed): a URL per certificate, Back closes, ← → Esc, preloaded pictures.
- **No "in progress" status (owner).** No section number on the new headings (02 is SKILLS).
- **Every visible word editable (owner):** 7 About fields edited in each panel's "Section text"
  card; blank → the built-in wording (one `SECTION_TEXT`, pinned equal to the schema defaults).
- **Education = LinkedIn's form (owner):** school, degree, field, start, end (or expected — a future
  end shows "(EXPECTED)"), grade, activities, description, skills, proof file/link. Dates are CHOSEN
  (month optional + year selects), stored "YYYY" / "YYYY-MM" text — never a Date (no zone shift).
- **PDF proof → its first page is the picture (owner: test first):** measured — free tier refuses
  `.pdf` delivery (401) but serves `pg_1` as an image (200). So a PDF is uploaded as an IMAGE
  resource; nobody can download the PDF itself (accepted; verify link is the proof).
- **Order decides the home page:** ↑↓ + drag, STAGED until SAVE ORDER (stage-until-save rule);
  reorder must send exactly the stored set. A certificate's slug is FROZEN once published (shared
  links); remade on rename only while a draft.
- **One shared panel (`EntryListPanel`) for both lists** — same life, so composed, not copied
  (unlike portrait/résumé, whose rules differ). Dashboard stats now NINE fields.
- **Backup VERSION 2** — the first real `UPGRADES` step (v1 → empty Education/Certificates).

### PF-143 polish (owner, 2026-10-31) — supersedes the Education bullets above where they differ
- **No skills, no proof (link or file), no Section text card for Education** — heading fixed
  "Education" ("education is education"). Certificates keep their card and verify link.
- **School logo = UPLOAD only** (owner chose over search: free lists lack Sri Lankan schools/logos).
  Round LIGHT disc beside the name in BOTH themes ("most logos sit on light"), a thin accent ring
  with a SOFT glow ("a bit glowing border", not a halo). Timeline dot SMALLER (7px). Images only.
- **School website** link (optional, https): name + logo open it in a new tab.
- **Dates are TYPED** (with a dropdown of suggestions), never select-only; a wrong value → red
  message under the box. Education dates take an optional DAY ("04/5/2008" → `04 MAY 2008`); leap
  years respected. This REVERSES "a fixed set of answers is CHOSEN, never typed" for dates only.
- **Education: school, start, end required on every save (drafts too); degree optional.**
  Required = `*` + "* Indicates required"; skipped box says "This field is required."; the banner
  names the fields.
- **Newest on top:** a new entry is placed by date; the order stays editable (drag / ↑↓).

### PF-143 polish 2 (owner, 2026-11-02) — supersedes the bullets above where they differ
- **Every word on Education AND Certificates is FIXED** — no Section text card anywhere. REVERSES
  2026-10-30 "every visible word editable" (owner: "I don't need to change visible texts").
- **One tag per certificate, required; ONE public pill at a time.** Owner: "one certificate can't
  have two pills… if a visitor chooses GitHub, a GitHub certificate can't get into LinkedIn".
  Picked again / ALL / a tap on the page background = all. Tags are behind the scenes — never
  printed on a card or in the big view. Certificate tags are their OWN vocabulary (`cert`). A
  search comes only "if the certificate list gets bigger".
- **Pins:** the admin's 📌 ("looks so cool") at a card's TOP-LEFT, small; never on home.
- **Order: pinned always first, then the owner's drag order** (owner chose this over "fully free"
  and "pin moves it once"); a new certificate goes in by issue date, never above a pin.
  (Same day, before this: "pinned then newest, automatic" — withdrawn by the owner.)
- **Card:** picture edge to edge on top, details below; label "VIEW" (was VIEW CERTIFICATE).
- **Certificate form:** title + issuer + issue date required on every save (drafts too);
  optional day; optional description shown in the big view.
- **Hero: the three role pills are GONE** — the roles TYPE out under the name (`TypingRoles`:
  Full-Stack Web Developer, Cloud & DevOps Enthusiast, Continuous Learner, Tech Explorer, Problem
  Solver), white in dark / dark blue (`--navy`) in light, thick caret; LOUD button on its own row
  under it. REVERSES PF-80's "the pills are the real content, not building a typewriter" and the
  sanctioned "fourth pill item" (the LOUD CTA left the pill row).
- **Light theme: the paper is whiter** (`--bg #F5F2EC`, was `#EDE8DF`) — an owner-requested
  UPGRADE before launch, an explicit exception to "light upgrades post-launch" (2026-10-11).
- **Demo education/certificates never reach a real database** (seed writes them on throwaway DBs
  only); the owner adds the real ones on production after the merge.

## PF-145 — visitor counter + privacy page (owner, 2026-11-04)

- **Our own counter, no third party.** REPLACES September's "Both" in `new mds/E9/analytics-panel-plan.md`.
- **Daily totals only** (`VisitTotal`, flat rows `{day, dim, key, count}`, kept with no end date). One
  dimension per row, so nothing can rebuild one visit. Per view: views, path, hour. Once per visitor per
  day: visitors, country, city, device, browser, referrer. Per click: email, cv, github, live.
- **Telling visitors apart:** HMAC of address + User-Agent with a random per-day salt stored in its own
  row. Codes and salts expire at 48 h. Deleting the salt is what makes old codes unrecoverable, which is
  why it is a stored row, not derived from a config secret.
- **Sri Lanka time, fixed** (`Asia/Colombo`), decided at write time: a UTC hour could never be moved onto
  a +5:30 clock afterwards. Deliberately not `About.timezone`: one extra read per count, and changing it
  would split the history.
- **Left out:** bots (a bare 204, no writes), `/admin*`, automated browsers, Do Not Track and Global
  Privacy Control, and any browser the owner has signed in on.
- **The owner's mark is `pg-owner-device`,** written by `session.set()` and kept by `session.clear()`.
  NOT `hasRefreshToken()`: that stops working when PF-147 moves the token to a cookie.
- **`globalLimiter` skips `POST /api/visits`;** `visitLimiter` (120 per 15 min) keys on a SCRAMBLED source
  without the User-Agent, so its stored row holds no address and a script changing its header stays in
  one bucket.
- **"IP addresses are never stored" was narrowed:** true of the counter, false of the site (other rate
  limits hold an address up to 1 h, hosting logs, outside services). /privacy says so.
- **Paths and referrers are client text:** route list + slug shape, else `(other)`; hostname only; 1,000
  rows a day, then only existing rows go up.
- **Not in the Settings backup** (`NEVER_BACKED_UP`): codes and salts must die within 2 days, and a restore
  puts the site back without rewinding the totals. Consequence, accepted for now: totals have no backup
  of their own — revisit in PF-149.
- **Footer:** `PRIVACY` on its own centred line UNDER the copyright (owner, 2026-11-04, changed from "after
  ALL RIGHTS RESERVED" during the build). `/privacy` gets the sub-page `← GO BACK` nav. No prototype exists
  for the page.
- **/privacy's words are promises, owner-approved, not admin-editable.** Services line changed by PF-148, owner-approved 2026-11-05. Owner's Questions line, same day: "Send an email to: … · Or send a message", with "Last updated" on its own line.

## PF-148 — email through Resend (owner, 2026-11-05)

Plan approved in chat; full explanation in the Deployment handbook sources, chapter "PF-148".
- **Resend, not SendGrid:** the owner asked. Resend has a lasting free plan (100 a day, 3,000 a month, checked 11-05); SendGrid is a 60-day trial, then from $19.95 a month.
- **SMTP through `nodemailer`, not Resend's web API:** no new package; only `mailer.js` and settings change.
- **Sender subdomain `mail.parindragallage.com`, REPLACES the sprint plan's `@parindragallage.com`:** Resend's recommendation, owner agreed. Addresses are constants in `mailer.js`, not settings.
- **Security is the DEFAULT sender;** only the contact email passes `sender: 'contact'`. Security mail has no Reply-To.
- **Contact recipient = the account's main address** (`User.findOne().sort({ createdAt: 1 })`, digestController's lookup). This replaces PF-123's "the sender is the inbox"; no `MAIL_TO` setting was needed after all.
- **`Auto-Submitted: auto-generated` on every email** (RFC 3834).
- **`RESEND_API_KEY` lives in Vercel only,** sending-only and limited to the domain. Never on the owner's computer, so local runs and tests cannot send.
- **DMARC reports go to Cloudflare's DMARC Management:** not the owner's full inbox, and RFC 9990 makes receivers ignore a report address on another domain unless that domain agrees. Starts at `p=none`.
- **Tokyo region:** closest of the four to the API in Mumbai. Changing it means deleting and re-adding the domain.
- **Accepted risk:** the 100-a-day allowance is shared, so a contact flood from many addresses could delay password codes that day. Messages still save, and `admin:password` needs no email.
- **Google's rule, corrected:** SPF or DKIM for all senders; all three only at 5,000+ a day. We chose all three, Gmail doesn't force us.


# Moved verbatim from CLAUDE.md on 2026-10-08 — Locked decisions, design authority, working agreement

CLAUDE.md had regrown to 164,716 chars (the load warning fires at 40k). These
sections were moved here word-for-word, headings demoted one level; CLAUDE.md
now keeps a one-line rule per entry. Where an entry above says the same thing,
this copy is the newer wording.

### Locked decisions — do not reopen

**Full reasoning, measurements and revision history for every entry:
`.claude/locked-decisions.md`.** This list is what is decided; that file is
why. Read the full entry before changing anything here — several of these
reverse an earlier decision, and both halves are recorded there so a
settled question does not get re-derived from scratch.

Every deviation below was **raised and approved before shipping**. That is
the process, and it is not optional: see "Where you can exceed the
prototype" above.

#### ⚠️ `docs/design/` is FROZEN as of 2026-08-22

Nothing is written there. Re-exporting from Claude Design was considered and
**rejected finally** — a re-export regenerates the whole file, and an
unrequested token change would arrive carrying design authority while every
test stayed green.

**Consequence, accepted: the prototype no longer shows the site's real
header.** Anyone diffing live against the `.dc.html` files WILL see
differences. The sanctioned-deviation entries are the only record that they
are intentional — a fidelity pass that cannot find them will "restore" the
prototype's switch, its loud ADMIN pill and its inboard logo.

#### Sanctioned deviations from the prototype

Each is owner-requested. **Do not "restore" any of them to match the
export** — the mismatch is deliberate and is exactly what a fidelity check
flags as a bug.

**Reductions** — the only three:
- **Cursor web toned down twice** — `WEB_LINK_PX` 150 → **105**,
  `WEB_ALPHA` 0.14 → **0.065**. The cursor→star spray is a *separate* line
  family, still at the prototype's 0.3, and is the next lever if needed.
- **The splash's two travelling scan lines removed** (elements, not just
  their animation). ⚠️ `.scanTexture` is a different element and **stays**.
  Splash is **12** animated elements, not 14.
- **The hero marquee band slimmed** — font and padding together; 84px → 52px.

**Removals** — each is the element, not just its paint, and each has a
sibling that must NOT be swept up with it:
| Removed | Keep |
| --- | --- |
| Contact's accent glow layer | `overflow: hidden` — the prototype's own |
| Blog featured card's ghost `01` | `.sweep`, and the 02/03/04 numerals — ⚠️ which sit at `top: -2px` since PF-103, NOT the export's `-18px`; `.card`'s `overflow: hidden` STAYS |
| About portrait's caption | `.portraitFade` |
| About portrait's **sweep** (2026-09-07) — ⚠️ only ever visible because PF-101 fixed the keyframe hours earlier | `.portraitFade` again, and the blog cards' `.sweep` ×2 |
| Blog reading view's "GOT A QUESTION" block (decision only, unbuilt) | — |
| REPLAY INTRO + SCROLL BACK UP from the footer | — |
| All section washes, site-wide | card and panel surfaces |

⚠️ The section-wash removal was **narrowed on 2026-08-27**: the footer now
takes the navbar's surface (`rgba(var(--ftr),.86)` + blur). Chrome vs
section is the distinction. The prototype's own footer *gradient* is still
omitted — keep the two straight.

**Additions and overrides:**
- **The blog teaser's featured card carries a FIXED backdrop photograph —
  ONE PER THEME** (2026-09-07) — `.featuredCard::before`, pure CSS.
  ⚠️ **Supersedes an always-dark card decided the same day**; that decision
  was sound (PF-91's terminal-panel precedent) and was replaced only
  because a light-appropriate photo arrived. Do not re-add the light token
  block — a test asserts its absence.
  ⚠️ **The two crops differ on purpose**: the light photo contains the word
  "BLOG" and `left center` **slices the G**, while the dark photo's objects
  need `left center`. Normalising them breaks one.
  ⚠️ The light scrim (`--gnd` .84 / .84 / .80 / .34 / .16) is a
  **legibility requirement** —
  19.7% of that image is dark and its p5 backdrop gives **1.07**; a ~.50
  estimate put the excerpt at 2.64 because it eased off across the
  excerpt's own band.
  ⚠️ `::before` paints **above** the element's background, so the card's
  gradient does not attenuate it; `position: absolute` is load-bearing
  (the card is `display: flex`).
  ⚠️ **First theme-scoped image in the repo** — only the active theme's
  file downloads, so a toggle fetches the other and can pop. Not preloaded,
  deliberately. ⚠️ NOT wired to `Blog.coverImage`, which exists unused.
  Both assets resampled from ~4MB originals to 299KB / 350KB.
- **The blog teaser's featured card FILLS its grid cell** (2026-09-07) —
  `align-self: stretch` on `.featuredCard` plus `margin-top: auto` on
  `.featuredFooter`. The prototype declares `align-items: start` (line 421)
  and the transcription was faithful; the card ended **238px** above the
  column's bottom (394 vs 631) and showed background beneath it.
  ⚠️ **The GRID keeps `align-items: start`** — stretching it would also
  stretch the right column, which is the case PF-86 was right to prevent
  (it only arises at a *lower* post count). ⚠️ `.featuredPlaceholder`
  stretches too, or the load jumps 237px instead of 2px.
  ⚠️ `justify-content: space-between` was tried and **rejected** — it
  overrides the card's transcribed `gap: 16px`.
- **Hero**: a fourth pill-row item (the LOUD CTA), **ten** floating chips
  not eight, a two-layer `mask-image` on the portrait (both radii **50%**,
  both `mask-composite` spellings required), `.blobC` at **z-index 2** not
  the prototype's 4.
- **Nine links carry brand icons** the prototype has no icon for; all
  `aria-hidden`, trailing `→`/`↗` retained. ⚠️ `public/icons.svg` is
  unusable — hardcoded fills, zero consumers.
- **LIVE SITE carries a pulsing green dot** — added `@keyframes dot-ok`,
  the 33rd and the only one with no prototype source.
- **Marquee `copies` exceeds the prototype's 2** — hero **8**, footer
  **18**. The requirement is `copies ≥ 2 × band / copy`, **not**
  `copy ≥ band`. Counts must stay **EVEN**.
- **Both bands run at 50 px/s** — hero 84s, footer 70.7s. Equal **SPEED**
  is the contract; equal duration is the bug. Durations are un-round
  because they encode one speed over two distances.
- **`STAR_DRIFT = 0.35`**, 3.89× the prototype. ⚠️ No design source — an
  owner call, not "what Admin does". Guarded as *direction*, not an exact
  number, so re-tuning by eye does not turn the suite red.
- **The About portrait is a different photograph.** ⚠️ Never point an
  import at the `.heic` — only Safari decodes it and Vite emits it without
  complaint.
- **Smooth scroll**, which the prototype does not use. CSS, not a JS
  `scrollTo`, so it covers back/forward and typed hashes.
- **`data-terminal` attached** to the terminal panel, activating a
  `tokens.css` rule that had never matched an element.

#### Chrome (the 2026-08-22 navbar rework)

- **The header is FULL-BLEED** — no `max-width`. ⚠️ This *reversed* a
  same-day decision that added one. **Accepted consequence: above ~1320px
  the header no longer aligns with section content.** Restoring the cap to
  "fix" that is the thing that was rejected.
- **ADMIN is isolated as chrome** — outline, not fill; **`--muted`, not the
  requested `--muted2`**, which fails AA in dark here. Isolation comes from
  FORM, not darker ink. ⚠️ `.adminDivider` was built and **removed**;
  `.divider` (the prototype's, on the toggle's LEFT) **stays**. ⚠️ The
  requested `margin-left: auto` is a **silent no-op** in this layout — do
  not add it back.
- **The theme toggle is a 44×44 sun/moon icon button**, not the prototype's
  switch. ⚠️ 44 is chosen to **equal the logo** — it is what keeps
  `--header-h` at 71px, which every section's `scroll-margin-top` reads.
  The icon shows the **destination**. Glow is **theme-scoped** and uses
  `drop-shadow`, never `box-shadow`.
- **The navbar is route-aware** — bare hashes on `/` (e2e depends on it),
  absolute `/?nosplash=1#…` elsewhere. ⚠️ **`/blog*` is NO LONGER the
  prototype's nav (PF-103, 2026-09-05)**: it is **ABOUT · SKILLS ·
  PROJECTS · CONTACT · `← GO BACK`** · divider · toggle · ADMIN. No BLOG
  link. `Blog.dc.html:50-61`'s PROJECTS · ABOUT · `← PORTFOLIO` is the
  frozen export — restoring it re-breaks an owner decision. Mobile
  overlay focusables on `/blog` are **8**, not 6. `.contactPill` keeps
  its name while carrying GO BACK, deliberately.
- **`ScrollToHash` is gated on splash readiness and passes NO `behavior`
  argument**, so it inherits the root's `scroll-behavior` and the
  reduced-motion override reaches it. It is mounted **inside
  `SplashProvider` in `HomePage`**, not `App.jsx` — an App-level mount
  compiles, renders, and silently skips the gate.
- **`--header-h` is 71px, and it is measured** — 12 + 44 + 12 + 2 + **1px
  border**. The ticket's estimate of 70 dropped the border.

#### Motion and accessibility

- **Hover lifts are UNGATED under `prefers-reduced-motion`** — transitions
  are already collapsed, so a lift is an instant state change, same
  category as the `border-color` beside it. `.reveal`'s opacity stays
  unconditional; only the transform half is `:not(:hover)`.
- **The card hover-transition deviation was WITHDRAWN** (PF-93). Both cards
  let `Reveal` own `transition`. Do not re-add one.
- **PF-91 contrast pass** — five groups, all approved, all deviations from
  prototype values: `--muted2` → `--muted` in **dark only** on tinted
  surfaces; `--faint` → `--muted`; the terminal panel's ink becomes
  **literal**; `--ok` light `#0E7A55` → **`#0B6446`**; both Blog separators
  unified on `var(--acc)` at `.9`. Result: **zero AA failures** across the
  Phase 2 surface, both themes.
  - ⚠️ **The SURFACE decides, not the colour.** `#34d399` stays literal on
    the terminal (deliberately dark in both themes) and becomes `var(--ok)`
    on the form. Three files apart this looks like an oversight;
    "unifying" it reintroduces a 2.82:1 line while reading as a cleanup.
- **PF-91 exemptions, decided not omitted**: the six decorative numerals
  (all `aria-hidden`) and the 17 control borders (every one on a control
  whose *label* passes) stay as they are.
- **`main[tabindex="-1"]:focus { outline: none }` is the repo's ONLY
  `outline: none`.** ⚠️ The scoping is the entire justification —
  discriminator is whether a keyboard can **OPERATE** the element, not
  whether it can receive focus. Never quote it to excuse an unscoped one;
  Contact's fields resolve the same question the *opposite* way.
- **About's stat labels are one token lighter in DARK only.** Wins on
  **specificity** (0,2,1), never emission order.
- **The splash plays ONCE PER DOCUMENT LOAD** (PF-106) — first open and
  refresh play it; Back from `/blog` and every nav link do not. A
  module-scoped `shownThisDocument` in `utils/splash.js`, set from
  `Splash.jsx`'s `finish()`. ⚠️ The old "no module-scoped flag" warning is
  **narrowed**: the mount TIME was the problem, and `finish()` is ~4.5s
  past StrictMode's remount. ⚠️ `HomePage` now **strips `?nosplash` from
  the address bar** on mount — load-bearing, or refresh would replay on `/`
  but not on the URL the nav produces. `sessionStorage` and `location.key`
  were both measured and rejected.
- **Splash timing**: `SPLASH_MS` **4500** (slightly *shorter* than the
  prototype's 4600). Boot lines and `BAR_TICKS` are **DERIVED** from it, so
  changing it keeps everything in step. The exit is a fixed timer and must
  **not** be driven by the bar reaching 100%.
- **Mobile nav overlay**: the ambient layer shows through; z-index 80;
  breakpoint 768px; **the overlay root IS the backdrop** (one element).

#### Architecture

- **No frontend animation libraries.** CSS keyframes plus vanilla JS. Not
  reopened by an argument that some library is better architecture.
- **Channel-triplet tokens stay triplets.**
- **`tokens.css` imports AFTER `global.css`** in `main.jsx`; `motion.css`
  is LAST. The order is load-bearing and breaks silently.
- **Tailwind `@theme` uses `var()` references** to `tokens.css`, so colour
  utilities follow the theme. Opacity modifiers degrade to full opacity on
  pre-2023 engines — known and accepted.
- **Fonts are deliberately NOT in `@theme`** — `--font-*` collides with
  `tokens.css`'s own names, so the reference would be self-referential.
- **Body is `font-family: var(--font-body)` + `line-height: 1.6`** (PF-116,
  2026-10-08). The font is the prototype's; **the 1.6 is NOT** (the prototype
  sets none) — owner kept Phase 1's value so inheriting text did not re-space,
  and deleting it would give Tailwind's 1.5, not the prototype's `normal`.
  Inter is no longer downloaded.
- **A context lives in its own module**, separate from its provider —
  `react-refresh/only-export-components` fails CI otherwise. This has cost
  a lint cycle three times.
- **`SplashProvider` fails open** (`{ ready: true }` default, no throw
  outside a provider), unlike Theme and Motion. A missing theme is a bug
  worth surfacing; a missing splash is the normal case.
- **Splash read and write are separate hooks** — `useSplashReady()` and
  `useSplashControls()` — so every consumer of splash state is not also
  able to control it.
- **Projects: the big card is chosen by `order`, the badge by `featured`.**
  ⚠️ An unfeatured first project renders **nothing** in that slot, never a
  `01`. Reordering is an admin-panel edit, not a code change.
  ⚠️ **Since 2026-09-16 EVERY featured project shows the badge** — small
  cards too, beside their numeral in a `.cardHead` row. ⚠️ **Since
  2026-10-03 it is the admin list's `★ FEATURED` pill**, not the prototype's
  solid orange box (owner, PF-113 batch 2). NOT `position:
  absolute`: the `.card > *` layering rule at (0,3,0) overrides it silently.
- **`About.availableForWork` drives the hero badge, the footer row and the
  About line** (2026-09-16) — OFF is `CURRENTLY BUILDING`, `--muted`,
  neutral tint, and the OFF classes compose NO carrier so the animation
  stops. ON is untouched (the hero badge stays ORANGE, not the Phase 1
  green a pasted spec named). About's line shows the panel's
  `availabilityNote`; hidden when OFF. The footer MARQUEE is still a
  literal, flagged. `?? true` while loading. Never a constant.
- **The admin unread-message dot is `--ok` GREEN**, not the prototype's
  orange (2026-09-16) — prototype geometry (17/17px, row padded 20px),
  global `kf-glowdot` carrier with inline longhands. PF-115 keeps it.
- **ClearDrive keeps 10 tech pills**; the prototype's 9 is stale. The API
  wins here — opposite resolution to PF-82's skill-order finding, and
  deliberately so.
- **CORS allows a localhost dev-port range in NON-PRODUCTION only.**
  Production stays exact-match.
- **Cursor-web frame budget**: lower the 80-node web cap first; the 2600
  star-density divisor is the fallback.
- **Vocabulary deletion is hard-delete with cascade**, behind an
  impact-count confirm.
- **Cloudinary for file storage**, behind a provider interface.
- **Résumé is PDF only; a new upload hard-deletes the old.**
- **Every media field is written by a DEDICATED route, never by a save**
  (PF-111) — `PUT|DELETE /api/about/avatar` and
  `PUT|DELETE /api/projects/:id/background`, each doing upload → save →
  destroy-old in one handler. ⚠️ **The reason is SECURITY, not symmetry:**
  the rejected generic-upload-then-diff design makes a destructive Cloudinary
  delete depend on a **client-supplied publicId**. So `PUT /api/about` strips
  `avatar`/`resume` and `PUT|POST /api/projects` strips
  `backgroundImage.src`/`.publicId`, keeping `opacity` — written as the **dot
  path** `backgroundImage.opacity`, because a nested object makes Mongoose
  `$set` the whole sub-document and wipe `src`/`publicId`. ⚠️ `POST
  /api/upload` now has ZERO consumers; kept + given its missing 503 guard,
  deletion is PF-120's call. ⚠️ Folding the two handlers into one helper was
  REJECTED — six parameters, each a place to destroy the wrong file.
- **A media file is destroyed on REPLACE *and* on RECORD DELETE** (PF-111,
  owner 2026-09-23). ⚠️ The **row goes first**, the file second, non-fatally:
  an outage must not block a delete. ⚠️ `storage.destroy(id, 'image')` — a
  wrong `resourceType` returns `{ result: 'not found' }`, an HTTP success that
  deletes nothing and orphans silently. `'raw'` is the résumé's alone.
- **Uploaded images are PNG / JPEG / WebP, by MAGIC BYTES** (PF-111, owner).
  SVG rejected — XML that can carry `<script>`, same reason `backgroundImage.
  src` rejects `data:`. GIF offered and declined. ⚠️ `utils/fileType.js`'s
  `MEDIA_IMAGE_MIME` is deliberately NARROWER than `middleware/upload.js`'s
  `ALLOWED_IMAGE_MIME` (which has `avif`) — multer screens the *claimed* type,
  the handler's list *decides*. Do not unify them.
- **Blog content is `sections[]`**, not a flat string.
- **`readingTimeMinutes` is DERIVED, one writer, client value IGNORED**
  (PF-103). The author's pin is a **separate** field,
  `readingTimeOverride` (`default: null`, `min: 1`); null means compute
  at 200 wpm over headings + body + bullets. ⚠️ The seeded 6/7/4/5 were
  **fiction** — the real bodies are 158/123/89/64 words, so every post
  is **1 MIN READ**, and that disagrees with `docs/design/Blog.dc.html`
  on purpose. Migration **006** clears it from a live database; **005 is
  frozen, it ran in production**. ⚠️ Do NOT re-add a
  `readingTimeMinutes` literal to `seed.js`.
- **The admin Blog editor is a STRUCTURED SECTIONS EDITOR, not the
  prototype's markdown textarea** (PF-97, owner-approved 2026-09-04).
  ⚠️ `Admin.dc.html:478-481` still shows the single "Content * (Markdown
  supported)" box — it predates PF-59's schema change. **Restoring it to
  match the export re-breaks the panel completely.**
- **The admin Blog form has the design's TAG CHIP PICKER**, backed by the
  `Vocabulary` API that PF-61/PF-62 built and nothing consumed until
  PF-97. The comma-separated text input **stays alongside it** — one is
  for a one-off tag, the other for the shared pool. ⚠️ The `×` is a
  **cascading delete across every post**, behind an impact-count confirm.
- **`?q=` searches the WHOLE POST since PF-104** — title, excerpt, tags
  AND `sections.heading` / `.body` / `.bullets`. ⚠️ Reverses PF-96, which
  restricted it to the design's own three fields; `blog.query.test.js`'s
  `does not match section body text` tripwire is now inverted. The
  deprecated `content` is still NOT searched, and a test pins that. No
  index backs this — a collection scan, fine at four posts.
- **`publishedAt` is STAMPED at publish time (PF-104)** — one line in
  `applyDerivedFields`, `== null` guarded so seed/migration dates survive.
  Unpublishing does not clear it. ⚠️ `blogQuery.js` used to record this as
  rejected; that note is rewritten — the `$ifNull` fallback STAYS too.
- **Card dates are FULL dates and the helper is `formatDate`, not
  `formatMonth`** (PF-104) — `14 JUL 2026`, `day: '2-digit'`, both
  consumers including the home teaser.
- **`/blog` filters by SEVERAL tags, ANDed** (PF-105) — `?tag=a&tag=b`,
  `$and` of one anchored regex each (NOT `$all`, whose regex behaviour
  varies by version). ⚠️ OR was recommended first and rejected: measured,
  it returns 3 of 4 posts for a pair, so it barely filters.
  ⚠️ A chip that would return zero is **disabled**, derived from
  `everyPost` — never from `list`, which is already filtered. This NARROWS
  PF-98's "chips must not shrink"; they stay present and readable.
  ⚠️ `!isSelected(label)` in that rule looks redundant and is not — it is
  the only thing making `?tag=Docker&tag=Java` escapable chip by chip.
- **CLEAR ALL is `var(--danger)`** (PF-105) — the only sanctioned red,
  7.32 dark / 5.38 light. Hover keeps the red, thickening the underline.
  ⚠️ Never the admin panel's `#dc2626` / `rgba(239,68,68,…)`: Phase 1
  literals that do not flip with the theme.
- **`/blog`'s search row is a `<form role="search">`** (PF-104), so every
  chip's `type="button"` is load-bearing, not merely tidy. Three clearing
  affordances: the field's `×`, the active chip toggling off, and an
  always-visible CLEAR ALL. The empty state NAMES the term, inline with
  `role="status"` — deliberately not a modal, because live search hits
  zero results mid-word.
- **`/blog`'s chip row = pool tags carried by at least one PUBLISHED
  post** — `GET /api/vocabulary/tag?inUse=true`, PF-98 prepends `'All'`.
  ⚠️ Not the whole pool (dead chips) and NOT derived from the fetched
  posts (PF-96 filters server-side, so they would shrink as you filter).
- **`impact` and `?inUse=true` use DIFFERENT filters on purpose** — impact
  counts every post including drafts, inUse counts published only.
  Unifying them breaks one or the other.
- **`GET /api/blog/:slug` returns `index` + `total`** (PF-99) alongside
  `{ post, prev, next }` — the reading view's `01 ·` numeral. ⚠️ Both were
  ALREADY computed to build the neighbours; rejected letting the client
  fetch the list and find the position, which re-expresses an ordering
  `blogQuery.js` owns.
- **The VIEW COUNTER is an ADDITION with no prototype source** (PF-99,
  owner-requested). ⚠️ Almost none of it was new code — the field, the
  `$inc` endpoint, its limiter and `views` in every list payload all
  already existed with **no caller**. Do not add an endpoint or projection
  to "expose views"; grep first. **Nothing renders below one view**, and
  the CTA is the FIRST child of a `space-between` row so an absent counter
  moves nothing.
- **`← ALL POSTS` becomes `← BACK TO RESULTS`** when the reader arrived
  from a filtered index, and returns to it (PF-99). The filter travels as
  **router state**, never in the post's URL. ⚠️ The not-found panel's link
  is `BROWSE FIELD NOTES →`, NOT a second `← ALL POSTS` — two links with
  one accessible name to one destination.
- **A bad slug renders an INLINE not-found panel, keeping the URL** (PF-99)
  — not `NotFoundPage`. ⚠️ The original reason (`NotFoundPage` was Phase 1's
  layout) EXPIRED with PF-100, but the decision stands on its other half:
  keeping the URL visible so a mistyped link can be seen.
- **The reading view uses NO `Reveal`** (PF-99) — transcription, not an
  omission. ⚠️ So PF-93's transition rule is VACUOUS there and `.tagPill`'s
  own transition is correct.
- **The reading view has TWO `← ALL POSTS` controls** (2026-09-07) — top and
  after prev/next. Both read the same `backTo`/`backLabel`. ⚠️ **Two links
  sharing one accessible name is CORRECT here and was a DEFECT one day
  earlier** (the not-found panel's, renamed in PF-99): those two were visible
  together in one region; this is ordinary top-and-bottom repetition. E2E
  names which end it means with `.first()`/`.last()`.
- **`/blog` scrolls to top on a PUSH arrival, never on a POP** (2026-09-07)
  — the bottom back control otherwise landed readers at the *bottom* of a
  shorter filtered index (measured `scrollY 912` vs `maxScroll 911`), with
  the search box and chips above the fold. ⚠️ Once per mount via a ref, or
  every keystroke would yank the page upward mid-filter.
- **`.pillLink` is the reading view's one pill-shape declaration**, composed
  by three classes. ⚠️ Does NOT reopen the rejection of `composes: pill from
  patterns.module.css` — that pattern declares `color` and would tie at
  (0,1,0); a local shape-only class does not.
- **The `tech` chip picker for Projects is BUILT (PF-113)** — PF-97's picker,
  extracted to `components/admin/VocabularyPicker.jsx` and parameterised by
  `type`. ⚠️ `useDeleteVocabulary('tech')` invalidates `PROJECTS_KEY`, never the
  blog keys; a test pins both halves.
- **Projects have DRAFTS (PF-113, owner 2026-10-03)** — `published` default
  true, public filter `{ published: { $ne: false } }` (NOT `published: true`:
  pre-PF-113 rows have no field), a draft needs only a title, `GET
  /api/projects/admin/all` for the panel. ⚠️ `updateProject` is `findById` +
  `save()` because the conditional `required` reads `this` — see Silent
  failures. PUBLISH is lit on an untouched draft. Blog's half: PF-115 (built).
- **Skills (PF-114, owner 2026-10-05)** — NO drafts; level shown on the home page
  as ACCENT dots + a 12px legend (hover → `currentColor`; empty ring `.8`,
  measured); sections are owner-managed `SkillCategory` rows (key never changes
  on rename; all six equal; Other stays); EMPTY sections are HIDDEN on the home
  page (reverses PF-82); section delete = CANCEL / MOVE & DELETE / DELETE SECTION
  + N SKILLS (`deleteSkills === true`); ◀ ▶ + drag-and-drop write ONE staged
  layout, cross-box allowed, drag off while editing; new skills go LAST. Full
  entries: `locked-decisions.md` "PF-114".
- **Blog + Messages (PF-115, owner 2026-10-07)** — Blog drafts need only a
  title, enforced in the MODEL on every path (incl. `togglePublish`, now a 400
  not a 500); the "Publish immediately" checkbox is REPLACED by Projects'
  buttons (sanctioned deviation); a list-row PUBLISH on an incomplete draft
  opens the editor marked and sends nothing; `isPostDirty` compares the FORM.
  Messages: `Contact.starred` via `PATCH /:id/star` (explicit value, immediate,
  not staged); CLIENT-SIDE search, words ANDed, no RegExp from input, `<mark>`
  as text; filters are aria-pressed toggles, not a tablist; unread green beats
  the starred tint. SESSION card reworded. Full entries: `locked-decisions.md`
  "PF-115".
- **The Projects card background is UPLOAD ONLY** (PF-113, owner) — the
  prototype's URL box is NOT built: PF-111 strips `backgroundImage.src` from
  every save, so a pasted URL would vanish silently.
- **One `ConfirmDialog` for every admin delete** (PF-113) — project, post and
  vocabulary chip; Messages joined in PF-115. Focus lands on CANCEL. Both
  buttons `type="button"`.
- **The owner's address is `pcgallege@gmail.com`** (PF-122, owner decision
  2026-09-12) — public contact address AND the admin login account, which was
  the old demo address, the demo address printed in `seed.js`. ⚠️ **`docs/
  design/`'s three `.dc.html` files still carry the OLD address and are
  FROZEN** — the mismatch is deliberate, and a fidelity pass that "fixes" it
  is editing a frozen export. ⚠️ `.claude/sprint-log.md`'s historical mentions
  also keep the old address: they record what was true when written.
  ⚠️ The git commit identity is the owner's personal identity and is **not**
  part of this swap.
- **The admin header REUSES the site's 44×44 sun/moon `ThemeToggle`** (PF-107,
  owner-approved 2026-09-12) — NOT `Admin.dc.html:128-133`'s `--acc2` pill
  switch with its LIGHT MODE caption. ⚠️ **Consequence: the admin header is
  67px, not the prototype's 63px** — the 44px toggle is the tallest child, not
  the 40px logo. Exposed as `--admin-header-h`, read by the sidebar's sticky
  offset, and **measured**. ⚠️ Declining the pill means `--acc2`/`--acc2rgb`
  lose their last notional consumer.
- **The admin footer DOES take the prototype's gradient** (PF-107) —
  `Admin.dc.html:572`. ⚠️ **Not a contradiction of the 2026-08-27 footer
  decision**, which is about the PUBLIC site's footer in a different
  prototype. Keep the two straight in BOTH directions.
- **Below 899px `/admin`'s sidebar becomes a horizontal scrolling strip**
  (PF-107) — CSS only, no drawer, no hamburger, no focus trap. ⚠️ **This
  ticket's own judgment call**, licensed because the prototype has no mobile
  admin treatment at any width — same position as PF-79's mobile overlay. It
  replaced a sidebar that was **unreachable**: a `mobile` state nothing set
  `true` plus a media query sliding it off-screen. ⚠️ The header must
  `flex-wrap: wrap` there and `.spacer`/`.email`/`.divider` must be hidden, or
  the theme toggle lands off-screen. PF-117 may reopen it with evidence.
- **PF-91's contrast substitution was APPLIED, not re-decided, on the admin
  shell** (PF-107) — six dark-only failures, zero in light, fixed by
  `--muted2` → `--muted` and `--faint` → `--muted` scoped to dark, winning on
  specificity (0,2,1). 3.36–4.30 → 7.23–7.68.
- **The session model is a 15-min access JWT IN MEMORY + a rotating opaque
  refresh token in `localStorage`, backed by a `Session` collection** (PF-108,
  owner-delegated 2026-09-16). ⚠️ **NOT an httpOnly cookie — measured dead**:
  a Vercel external rewrite does not forward `Set-Cookie`, and `vercel.app` is
  on the Public Suffix List so frontend/backend are cross-SITE. Deferred, not
  rejected: a custom domain flips it, and then only the refresh token's
  transport changes. `frontend/vercel.json` is the SPA catch-all ONLY — do
  not re-add the `/api/*` rewrite without a reader.
  ⚠️ The JWT names the session **family** (`fam`), not the row, so rotation
  never kills an in-flight access token; logout / reuse / `revokeAllForUser`
  do. A token with no `fam` is refused. **One `issueSession(user)` for every
  door** — PF-119 calls it; nothing else signs a JWT. ⚠️ PF-119: a backend
  OAuth callback cannot place a Bearer session in the browser — GIS ID-token
  POST or a one-time-code handoff.
  ⚠️ `api.js` never touches `window.location`; a failed refresh writes
  **`null`** into `['auth','me']` (not `removeQueries` — that loops).
  `ProtectedRoute`: 401/null → login with `state.from`; **any other error →
  inline RETRY**, or a network blip bounces login ↔ /admin forever.
  `refreshLimiter` is 60/15 min, its own — never `authLimiter`.
  `JWT_EXPIRES_IN` is retired; `ACCESS_TOKEN_TTL` (15m) and
  `REFRESH_TOKEN_TTL_DAYS` (7) replace it.
- **`/admin/login` and `/admin` share the MAIN PAGE's background** (PF-109,
  owner decision 2026-09-16) — `StarfieldCanvas` + `CursorGlow` +
  `GrainOverlay`, exactly what `HomePage` mounts. ⚠️ **The prototype's login
  stage is NOT built**: `Admin.dc.html:48-50`'s two aurora orbs and the
  12%-tall scanline sweep are omitted (the scanline also extends the
  2026-08-17 splash decision). ⚠️ **DESIGN.md §6.2's denser node-lattice
  canvas is REJECTED**, not deferred — PF-107 deferred it; the owner's
  answer was "the same as the main page", so there is nothing left to
  build. `auroraA`/`auroraB` stay in the library, corrected and unconsumed.
  Owner's words: *"the main page, admin page and the login page background
  should be same with same attributes and animations."*
- **The login's theme toggle is the site's 44×44 sun/moon `ThemeToggle`**
  (PF-109) — PF-107's decision applied to the last screen that would have
  carried `Admin.dc.html:92-98`'s `--acc2` pill. Consequence: `--acc2` /
  `--acc2rgb` stayed at ZERO consumers, and PF-116 deleted them.
- **`riseIn` is a PER-SCREEN keyframe** (PF-109, owner decision
  2026-09-16) — `riseIn-portfolio` 16px, `riseIn-blog` 22px, `riseIn-admin`
  18px, the `flt`/`drift`/`sheen` treatment. ⚠️ The single 14px body it
  replaced matched **none** of the three prototypes, so all four existing
  consumers (Splash ×2, ScrollToTop, NotFoundPage → portfolio;
  BlogPostPage → blog) changed their entrance travel — a correction to the
  export's own value, not a re-tune. No bare `riseIn` exists; a "unify
  them" edit fails `keyframes.test.js`.
- **The login prints NO "DESIGN PREVIEW" credential line** (PF-109) —
  `Admin.dc.html:100` is design-tool furniture and names `Admin@1234!`,
  which CI's credential scan greps for. **No spinner either**: the export's
  busy state is the label becoming `SIGNING IN…`, and that is all it does.
- **The login's dark-theme labels and placeholder are one token lighter**
  (PF-109) — PF-91's substitution applied, not re-decided: `--muted2` →
  `--muted` on `.brandSub`/`.fieldLabel` and `--faint` → `--muted` on the
  placeholder, dark-scoped at (0,2,1). Measured 4.02 / 2.98 → 6.79 / 6.43;
  light was already 6.07 / 5.73 and is untouched.
- **`GET /api/dashboard/stats` returns SEVEN fields** (PF-110) —
  `{ projects, skills, posts, published, drafts, messages, unread }`, not
  the sprint plan's five; the shell's `N TOTAL` and blog badge need the two
  totals. ⚠️ `unread` is `read: { $ne: true }` and `drafts` is
  `total − published` — a row with no field counts, matching the `!m.read`
  client filters it replaced. **Invalidation is explicit per hook**, ten
  mutations; NOT `useUpdateProject`, NOT `useRecordView` (both pinned as
  negatives). A global `MutationCache` hook was rejected.
- **The admin shell paints NOTHING count-shaped while stats load** (PF-110)
  — no badge, no `0 ITEMS`, no footer counts; the panel's cards show a
  shimmer in the value slot. A `0` default fails a test in both.
- **`+ NEW POST` opens the blog editor; the other three quick actions are
  tab switches** (PF-110) — `AdminPage` carries `{ tab, compose }`,
  `AdminBlogPanel` takes `initialView`. The Overview's "Parindra" is the
  export's literal, the stat values are printed not counted up, and the
  action pill is its own class, not `.chip`.
- **The Overview's stat label is one token lighter in DARK** (PF-110) —
  PF-91's substitution again: `--muted2` 4.15 → `--muted` 7.00 on the card;
  light 5.95, untouched.
- **The admin About panel is a STAGED FORM** (PF-112, owner 2026-09-25) — see
  Standing product requirements above; it is a site-wide rule, not a panel
  detail. ⚠️ **Supersedes PF-111 §3.4's résumé half.** `availableForWork` rides
  `PUT /api/about` (new `isBoolean()` rule — ⚠️ `.optional()` validates `false`,
  the case that matters), and `useToggleAvailability` +
  `aboutService.toggleAvailability` are **DELETED**; the backend PATCH route
  stays with no client, for PF-120. SAVE is **sequential, profile first** — not
  `Promise.all` — so a storage outage still lets a text edit land and the banner
  can name which file was refused. ⚠️ **A partial failure never flashes "Profile
  saved."**
- **Two NEW badge states, `PENDING SAVE` and `REMOVE ON SAVE`** (PF-112) — the
  prototype's `LIVE`/`MISSING` cannot express "picked but not committed". Both
  on the existing accent `a.badge`; no new colour. ⚠️ The prototype's toggle
  flash copy is **dropped** — it announces a save that has not happened.
- **The résumé picker is `accept=".pdf"`** (PF-112) — the export offers
  `.doc,.docx` and `uploadResume` 415s them. ⚠️ **Every upload limit is 4 MB
  since PF-113 batch 2** (was 2 MB images / 5 MB PDF); captions say `MAX 4 MB`.
  Large photos are RESIZED in the browser (`utils/resizeImage.js`, long edge
  2400 px, WebP) before staging; a PDF never is. Pick errors render INSIDE the
  card; all three slots take drag-and-drop (`DropZone`). A 10 MB direct-to-
  Cloudinary route and storing PDFs in Atlas were both REJECTED — see
  locked-decisions.md "PF-113 batch 2".
- **The About portrait card has NO prototype source and mirrors the résumé
  card** (PF-112, owner) — nothing in `Admin.dc.html` or DESIGN.md §6.3.
  ⚠️ The two cards are deliberately **NOT** one parameterised component: four
  differing axes, and the failure mode of confusing them is destroying the wrong
  file — PF-111's reasoning, reapplied.
- **The portrait's ALT TEXT follows the source** (PF-112) — the bundled photo's
  alt names the green Mini in it, so an upload gets `Portrait of Parindra
  Gallage` instead. Reusing the specific sentence would describe a picture that
  is not there, which a screen-reader user cannot detect.
- **The upload input is CLIPPED, not `display: none`** (PF-112) — the
  prototype's `<label>` + `display:none` pill cannot be reached or operated by a
  keyboard. The label draws the ring with `:focus-within`, and carries no
  `border-radius` there.

### The design is the authority

`docs/design/` holds the Claude Design prototype this project is rebuilding
toward. **These files are the source of truth for every visual decision.**

```
docs/design/
  Portfolio Revolution.dc.html   main page — splash, hero, about, skills,
                                 projects, blog teaser, contact, footer
  Blog.dc.html                   Field Notes — index, search, reading view
  Admin.dc.html                  CMS — login plus six panels
  DESIGN.md                      design system spec
  github.md                      sync log and screen map
  assets/                        9 source images, full resolution
```

#### ⚠️ The design is the baseline, NOT the ceiling — restated 2026-09-02

Owner's words: the design files are to be followed, **but the implementation
already differs and will differ more** — things added, things removed, on
their recommendation and their requirements. From here on there is work to
do *beyond* the design, not only transcription of it.

**Both halves are true at once, and neither cancels the other:**

- **Transcribe faithfully by default.** Where the prototype has a value and
  nothing overrides it, that value ships exactly — `scale(1.022)`, not
  `scale(1.02)`. That has not loosened.
- **The shipped site is deliberately not the prototype.** The header, the
  theme toggle, the section washes, the marquee bands, the hero chips, the
  splash scan lines, the footer, the star drift, the About portrait — all
  diverge on owner instruction, and every one is recorded in
  `.claude/locked-decisions.md`.

**So the authority is layered:** the prototype, *plus* the sanctioned
deviations, *plus* whatever the owner directs next. **Where they conflict,
the most recent owner decision wins** — and the prototype is only the
authority for what nothing has overridden.

⚠️ **The practical consequence: a value that looks wrong against
`docs/design/` is not evidence of a bug.** Grep
`.claude/locked-decisions.md` before "fixing" it. `docs/design/` has been
**frozen since 2026-08-22**, so it will drift further from the live site by
design, and that gap is expected to widen — not a sync failure to repair.

⚠️ **What has NOT changed: I still do not get to decide a visual deviation
alone.** "More than the design" means the owner adds and removes; it does
not license my own aesthetic judgement, in either direction. Raise it, get
agreement, then build — and record it. That process is the reason every
divergence above is legible today instead of looking like a transcription
error.

#### `docs/screenshots/` — DELETED (2026-12-18)

It held one image of the **Phase 1 UI** (the old slate/indigo, Inter site) and
was never a visual target. Removed in the CodeQL fix's clean-up: nothing
referenced it. The README's screenshots live in `docs/readme/`.

#### Working with the prototype

**Read the relevant file before implementing any visual work.** Grep for the
exact value rather than reasoning from a description:

```bash
grep -n "keyframes glowdot" docs/design/*.dc.html
grep -n "data-screen-label" "docs/design/Portfolio Revolution.dc.html"
```

**If a ticket and the prototype disagree, the prototype wins.** Say so, then
implement what the prototype says. This has happened repeatedly — tickets have
carried wrong keyframe values, a wrong test directory, a wrong import order,
and a wrong z-index (grain guessed at a low single digit; the prototype has it
at 70, above the header). The prototype has never been wrong.

**Transcribe exactly. Never round.** `scale(1.022)` is not `scale(1.02)`.
`translateY(-14px)` is not `-12px`. These carry the design's feel; rounding
produces something that looks approximately right and feels wrong, in a way
that is very hard to diagnose later.

**Three keyframes differ per screen** — `flt`, `drift`, `sheen`. Check which
screen you are building before copying a value. They live under explicit
variant names (`flt-portfolio`, `flt-blog`, `flt-admin`) in
`frontend/src/styles/keyframes/`.

#### Where you can exceed the prototype, and where you can't

"The prototype wins" governs visual and UX values — colours, spacing, timing,
easing curves, copy, layout, which features exist. Those transcribe exactly.
Nothing above or below this section changes that.

Everything else — architecture, robustness, test coverage, performance
safeguards not visible to the user, accessibility, code organisation — has no
floor at the prototype's own implementation. The `.dc.html` files are a design
tool's export: a single class component driving a live preview, not a
production React app. Treating its JS *structure* as a second source of truth
alongside its visual values is a mistake this project doesn't need to make.
Improve it freely, no need to ask first. Scope: work on `sprint-N-*` branches,
`master` excluded.

⚠️ This grant used to be worded as inheriting the sprint-branch *commit*
authorization. That authorization was revoked on 2026-08-17 (see the Working
agreement) and the cross-reference was removed then. The two are independent
and always were: this one is about making implementation decisions without
asking first, and it still stands. It has never implied permission to commit,
and now explicitly does not — improve freely, then hand the work over.

One limit on "freely", and it already exists elsewhere in this file: **Locked
decisions still bind.** "No frontend animation libraries" is not reopened by an
argument that some library is better architecture, and the same holds for every
other entry there.

Already-sanctioned examples, for calibration:

- **The `visibilitychange` pause (PF-76)** — zero visual difference, pure
  resource efficiency for a hidden tab. Confirmed absent from the prototype
  (zero matches for `visibilitychange`, `document.hidden`, `visibilityState`).
  The cleanest case: nothing to compare on screen, so nothing to raise.
- **`useSplashReady()`/`SplashProvider` (PF-75)** — note the prototype does
  gate reveals on the splash; it calls `hideReveals()` at mount (line 892) and
  defers `startReveals()` until `finishSplash()` (line 945). What it doesn't
  need is a *propagated* flag, because it arms every reveal in one imperative
  sweep over `document.querySelectorAll('[data-reveal]')` — deferring a single
  call is the entire gate. A React port where each `Reveal` mounts and arms its
  own observer has no such single call, so the state has to travel. The
  improvement is in porting the concept, not inventing one.
- **`SplashProvider`'s `initialReady` prop (PF-78)** — fixes a race the
  prototype is not exposed to. Not because it isn't React: it is
  (`class Component extends DCLogic`, `React.createRef()`, `this.setState()`).
  It dodges the race because reveals are armed by that one imperative DOM
  sweep rather than by per-element effects reading state, so there is no
  effect that can arm under a stale value while a `setState` is still pending.

Those three share a shape worth naming: each is a place where the prototype's
*structure* doesn't carry over, not a place where its *judgement* was wrong.
Read that way, "improve freely" almost never conflicts with fidelity.

**The one rule that doesn't bend: never reduce, and never substitute your own
aesthetic judgement for the design's, even upward.** A colour that reads as
more harmonious, a curve that feels smoother, a layout that seems more
balanced — all real improvements they might be, and all still need to be
raised and agreed to first, not decided alone. The reduced cursor-web density
is the model for how this should go: proposed explicitly, reasoned about
explicitly (which parameters, by how much, why), executed only after being
asked for, and then recorded in this file as a sanctioned exception — not
decided unilaterally and presented as already correct.

**The test**: if a person comparing the live site to the prototype side by side
would notice a difference — in what's visible, audible, interactive, worded, or
how a specific transition feels — that's a design change. Raise it first,
regardless of how it's motivated or how minor it seems. If the only difference
is in code nobody sees without opening dev tools, it's an implementation
choice. Go ahead.

#### PF-153 — trustworthy numbers, and the messages inbox (owner, 2026-11-07)

- **A read is 6 seconds with the post showing** (owner set 6; I suggested 10). Time with the tab hidden does not count. One per person, per post, per day, decided on the SERVER by a scrambled `VisitorDay` row; the browser's `pg-viewed-*` mark only saves a request.
- **Every reader is a visit** (owner, accepted my suggestion, then widened it: "every one who read somthing on my website should count as a visit"). A read marks the visit engaged even when that post's read was already claimed this session. Otherwise someone leaving at 7 s is a read with no visit.
- **All reads reset to 0** (owner) by migration 015, guarded: any `read` row means real reads exist, so it does nothing. `Blog.views` and the dated `read` row are written together from then on; the panel's posts list reads `read`, the box and cards read `Blog.views`. `pages` stays page openings.
- **A renamed post's address follows its title** (owner chose this over freezing it, REJECTED my recommendation). Its totals move (`services/visitTotals.js`) and **old links forward** (owner, after I said they would break): `Blog.oldSlugs`, `GET /api/blog/:slug` answers at an old address, `BlogPostPage` replaces the URL, marked `forwarded` so `VisitTracker` does not count one page twice. A post holding the address today wins; the address belongs to the post that used it last; only a post that has been public gets one. Never in public answers; a client cannot write it. Forward is client-side, so it is a weaker SEO signal than a 301 (Deployment handbook, SEO).
- **Fake visits:** no `Origin` = silent 204 (`ignoreOutsiders`); 20 new visitors per network per day (`source` on `VisitorDay` visitor rows, deleted within 2 days, /privacy says so). A perfect copy of a browser from many networks cannot be stopped; a human check was REJECTED (third party, friction, against the short privacy promise).
- **Messages:** cards are 3-line previews with no REPLY / MARK READ / DELETE (owner asked for a big view like Certificates; moving the buttons was my decision, stated in the plan). `MessageView` opens by `?message=<id>`, so Back closes it. **Opening does NOT mark read**: MARK READ means "handled" (PF-123). Bulk (`POST /api/contact/bulk`, delete or read, 200 ids a batch) acts on selected ∩ on-screen only, so a search can never hide a deletion. `EMAIL NOT SENT` when `notifiedAt` is null, older than 5 minutes, sent after PF-123 went live (2026-10-21).
- **REPLY from the panel** (owner chose it 2026-11-05, into this ticket 2026-11-07; REPLACES the mailto link): `POST /api/contact/:id/reply`, `Parindra Gallage <contact@mail.parindragallage.com>`, Reply-To the account's main address so an answer reaches the real inbox, today, with no new DNS. Not marked `Auto-Submitted`: a person wrote it (RFC 3834). Sent before the response, because the owner is waiting to know. Answering makes the message read. Kept in `Contact.replies`, shown in the view, `REPLIED` on the card. 3,000 characters (9 kB at worst, inside the body limit). A failed send is a 503, the one 5xx whose words `friendlyError` keeps. Cloudflare Email Routing for a domain inbox stays optional, not built.
- **SEO** (owner, 2026-11-07): each page has its own title, description and canonical, edited into index.html's tags; unknown pages `noindex`; `Person` on home, `BlogPosting` on posts; `lastmod` on records only, because a wrong date is worse than none. REJECTED React 19's hoisted `<title>`: index.html's first one would win. Prerendering is not built: raised with the owner, since it changes how every page is delivered.
- **Contrast** (owner: fix what the scan found): `.rowNumeral` from the prototype's `rgba(252,163,17,.3)` to `--acc` at 68%, visibly stronger, 3:1 in both themes. `.navLabel` `--muted` in dark, PF-91's substitution.
- **Unread dot:** `UnreadDot` on the Overview card and the sidebar's Messages row while unread > 0, nothing while the count is unknown.
- **Owner on the Password card's glow:** "no password glows in the production". Closed, nothing changed.
- **/privacy rewritten from the visitor's side** (owner: "you" means the visitor, professional, industry standard): the site is the subject, sections follow what GDPR Articles 13–14 expect a notice to answer. The words stay promises.
- **Keyframes deleted:** `scanline`, `flt-admin`, `drift-admin`, `auroraA`, `auroraB` had no consumer. The design's count of 34 no longer applies. Do not restore them from the export.
- **Won't do, closed:** `admin.module.css` emitted ×6 (a build detail with no visible cost), the Vite Docker proxy (harmless, only Docker uses it), `Vocabulary.order` (no owner need) and `hasAvatar` (in use).


## Working agreement

#### ⚠️ Ticket authoring — CHANGED 2026-09-02, applies from PF-96 onward

**The owner states the plan. I write the ticket. The owner approves it. Then
I implement.** Direct instruction, and it inverts how every ticket up to and
including PF-95 was run.

| | up to PF-95 | **from PF-96** |
| --- | --- | --- |
| who writes the ticket | the owner, as a `.md` pasted into chat | **me**, from the owner's stated plan |
| what it was to me | the source of truth, to follow | **a proposal, to be approved** |
| approval | implicit — it arrived written | **explicit, and required before any code** |
| implementation | after reading the doc | **only after the owner approves the ticket** |
| commit | the owner's | **the owner's — unchanged** |

**The sequence, and do not collapse it:**

1. The owner describes what they want, in their own words.
2. **I write the ticket** — scope, the files it touches, the approach, the
   verification, and what is explicitly out of scope. Grounded in what the
   code actually does today (trace first, per Engineering discipline) and in
   what the companion files already record about the area.
3. **I stop and wait for approval.** No implementation before it, and no
   treating a "yes, that sounds right" about the *plan* as approval of the
   *ticket*.
4. **Implement.**
5. **Test.**
6. **Recheck, re-test, fix what surfaces** — an explicit second pass, not a
   re-run of the first. This is where mutation testing, the live/browser
   checks, the fast gate (`npm run check` + backend `test:coverage`) and —
   when the ticket touches what it covers — local E2E belong. CI runs all
   seven after the push.
7. **Write the ticket report as a `.md` FILE** (below). Not a chat summary —
   a file, every time.
8. **Write the commit message and stop.** The owner reviews and commits by
   hand.

#### ⚠️ The ticket report — a required deliverable after EVERY ticket

Added 2026-09-02 by direct instruction. **Its purpose is the owner's own
learning**, so it is written to teach, not to summarise. A report that
proves the work happened but leaves the owner unable to explain the change
to someone else has failed, however accurate it is.

**Where:** OUTSIDE this repo, in the owner's own notes tree, one folder
per Jira epic:

```
/Users/chami02/Documents/Personal/Projects/Portfolio/new mds/E<N>/PF-NN-short-description.md
```

**Sprint 14 is Epic 9, so `new mds/E9/`** — confirmed by the owner
2026-09-08. (Sprint 13 was Epic 8, `new mds/E8/`.) Say where it was written when
handing over.

⚠️ **This said `docs/tickets/PF-NN.md` until 2026-09-02 and that was
wrong** — corrected by the owner during PF-96. `docs/tickets/` has never
existed; PF-95's report was in `new mds/E8/` all along
(`PF-95-blog-publish-dates-and-reading-time.md`, the template to follow
for depth). Do not create `docs/tickets/`.

**It must answer three questions, in this order and separately:**

| | |
| --- | --- |
| **WHAT** | what changed — every file, every code block |
| **HOW** | the mechanism — how the change actually works, walked through |
| **WHY** | why this way — what was rejected, and what breaks without it |

**Every single change gets its code shown, with its file path.** Added,
deleted, updated, upgraded, downgraded, moved, renamed — no exceptions and
no summarising a diff in prose. For each:

- the **full path** (`backend/src/models/Blog.js`), and whether the file is
  **new**, **modified** or **deleted**
- the code **before** and **after** for a modification; the code itself for
  an addition; what was there for a deletion
- **why that change**, at that place — the mechanism, not the intent alone

**Also required:**

- **The trace** — what the code did *before*, established by reading it, and
  where the defect actually lived. This is usually the most educational part
  and is the thing a diff cannot show.
- **What was rejected and why.** The alternative that looked right and
  wasn't is worth more than the fix, because it is what stops the same wrong
  turn next time.
- **Test results, real numbers**, from steps 5 and 6 — counts, not
  "passing". Both passes, including anything that failed in between and what
  it turned out to be.
- **Bugs found during recheck**, with their cause. A ticket where the second
  pass found nothing should say so explicitly.
- **Anything found but deliberately NOT fixed**, and why — these go to
  Outstanding work in `sprint-log.md` too.
- **The commit message**, at the end.

⚠️ **Write it for someone who does not have the conversation.** No "as
discussed", no "the fix we talked about" — the file is the record, and it is
read later without the session that produced it.

⚠️ **The report does not replace updating `.claude/`.** Findings still go to
`sprint-log.md`, `silent-failures.md` or `locked-decisions.md` as they
always have. The report teaches the ticket; those files carry the standing
rules. Doing one and not the other loses either the lesson or the rule.

⚠️ **A ticket I authored has NO independent authority.** A pasted ticket was
the owner's instruction; one I wrote is my own reasoning, so it cannot be
cited back as justification — "the ticket said so" is now circular. If
implementation shows the ticket was wrong, say so and re-plan rather than
building to a plan I know to be wrong. The whole point of the approval step
is that the owner has seen it; changing it afterwards needs them again.

⚠️ **This raises the stakes on the prototype rule, not lowers them.** With
the owner writing tickets, a scope error surfaced in their own words. Now it
surfaces in mine — so "the prototype wins", "trace before you write" and "no
speculative surface" are what keep an authored ticket honest.

**Historical note:** older entries in this file say a pasted `.md` is the
source of truth for its ticket, and describe correcting tickets that were
wrong about paths or mechanisms. That was accurate through PF-95 and is why
those corrections are recorded. It no longer describes how tickets arrive.

**Never run `git commit`. Committing is the user's, on every branch.**

⚠️ **Per-PR exceptions granted 2026-10-05, NOT standing:** the owner said "do it by
yourself now" for PR #22 (remove Claude bot) and yes to PR #23 (build-tools
policy) — commit, push, open, squash-merge. Each was explicit and scoped; the rule
above is unchanged. Ask again for any future PR.

⚠️ **The owner wants HANDS-ON learning (2026-10-05, interview prep):** for git,
GitHub and ops steps, give the COMMAND and explain each part (and the interview
angle) for them to run, rather than running it silently.

⚠️ **How the owner commits a ticket (2026-10-03):** stage ONE logical section
(`git add <paths>`), show the staged stat, give that section's commit message,
and WAIT for "committed" before staging the next, until every file is in. Check
each section is self-contained (everything it imports is committed or staged).
**Commit messages go in CHAT as PLAIN TEXT** (not a code block, which the owner
cannot select; no message files), short, and **with NO `Co-Authored-By:`
trailer, ever**, whatever the harness's attribution reminder says.

Stated directly by the user on **2026-08-17**, during PF-79, after four
commits had gone in under the previous authorization: *"dont commit by your
self keep it to me as my part."* No sprint-branch exception, no
"as work completes" — Claude prepares the work and hands it over, the user
authors the commit.

This is a standing instruction, not a per-session mood. Do not infer that a
`sprint-N-*` branch, a green test run, or an explicit "go ahead" on a *ticket*
re-opens it — "go ahead" authorizes the work, never the commit. Only the user
saying so in as many words does.

**Handing off instead.** Do the full verification (tests, lint, browser
checks) and report it, stage nothing unless asked, and make
`git status --short` plus `git diff --cached --stat` the **last** thing run
before handing back — see the staging-drift note below for why the timing is
load-bearing. Say plainly what changed, what is staged, what is not, and why.
Writing a suggested commit message into chat is useful and welcome; running
`git commit` is not.

Pushing was already the user's and stays that way. When asked whether a push
landed, offer the check — `git ls-remote --heads origin <branch>` must match
local `HEAD`, compared rather than assumed.

History of this permission, since it has moved several times and the reasoning
matters more than the verdict:

- Granted in `dfe813e` (2026-08-16), scoped to sprint branches.
- Revoked ~2 hours later inside `9ad74c0`, the PF-77 *feature* commit, with no
  mention in that commit's message.
- Restored on 2026-08-16 after that revocation's stated evidence was checked
  and did not hold up: it cited PF-61 (2026-08-08), but this file did not exist
  then — created 2026-08-13 in `5be0e66` — so nothing said during PF-61 could
  countermand a permission granted eight days later. That left one instance,
  not a pattern.
- **Revoked for good on 2026-08-17 by direct instruction**, quoted above. This
  one needs no inference and rests on no disputed evidence, which the earlier
  two did. It supersedes `dfe813e` entirely.

If it is ever restored, it takes an unambiguous statement from the user, and
the restoring commit's message must say so.

**Stage exactly the files the ticket touches** — `git add <paths>`, never
`git add -A` or `git add .` — and run the full verification (tests, lint,
browser checks) before committing, reporting it. When handing off *without*
committing, show `git status --short` and `git diff --cached --stat` as the
**last** thing before doing so, and say plainly what is staged, what is not,
and why. Either way the index moves on its own here, so the check is the last
thing run, never merely an earlier one.

VS Code's Git extension has staged things nobody asked it to **four** times now.
The first two were unintended files appearing in the index. The third, during
PF-76's follow-up just before `22cf50c`, is why the timing above is spelled
out: `.claude/CLAUDE.md` was checked and confirmed *unstaged* — deliberately
held back for its own commit — then showed up staged a few minutes later, with
no command run against it in between. The earlier clean check proved nothing
about the index by the time the commit came.

The fourth was PF-77: the same file, again deliberately held back and again
confirmed unstaged right after `git add` of the six code files, was staged by
the time the ticket was reported done. Nothing ran against it in between. So
the check binds at both moments — immediately before a commit, and immediately
before a hand-off — because a drift nobody re-checks lands silently either way:
the commit succeeds regardless and its message says nothing about docs. That is
exactly how `9ad74c0` came to carry a Working-agreement rewrite under a feature
message.

The mechanism differs from the first two: staging *drift* on an already-tracked
file, not new files appearing. `git status --short` catches both, but only as
the last thing run before handing off. Check content as well as the file list —
confirm the staged diffstat still matches what was actually reviewed.

**Never paste a credential into chat — not a connection string, not a
`.env` line, not a token.** Read the value's *shape* if you must
(`does MONGO_URI end in a database path?`), or have the tool print only
what is being asked about; never the whole line. A conversation is not a
secure channel, and the only remedy afterwards is rotation.

Written down on **2026-08-31**, after the third incident, because it had
been a habit rather than a rule and habits do not survive a session that
is busy with something else:

- **PF-49 (2026-07-19)**, found 2026-08-07 — real Atlas password and JWT
  secret committed to `backend/.env.example` in a **public** repo. Both
  rotated, the file restored to placeholders, `.env` added to
  `.gitignore`, GitHub's secret-scanning alert closed as *Revoked*.
  History was never rewritten; the dead credential is still visible in
  `88c9e2c` and is inert.
- A second occurrence, remediated the same way.
- **2026-08-31**, during the database restructure — the full
  `mongodb+srv://` string, password included, pasted while working out
  which database was production. `portfolio_admin`'s password rotated in
  Atlas and propagated to `backend/.env`, `backend/.env.e2e` and
  Vercel's `MONGO_URI`, each **re-verified live** rather than assumed
  from the edit.
- **2026-10-14**, during the PF-120 production steps: the owner had line 23 of
  `backend/.env` SELECTED in VS Code, and Claude Code sends an editor selection
  with the next message, so `GOOGLE_CLIENT_SECRET` reached the chat with nothing
  pasted. The owner rotated it the same day (new secret added in Google Cloud
  Console, put in `backend/.env` and Vercel Production, old one disabled and
  deleted). New mechanism: **deselect before sending while a `.env` is open**.
- **2026-10-14, incidents #5 and #6**, during PF-121. (5) A long terminal
  scroll-back pasted into chat still held that morning's commands, including the
  full production `mongodb+srv://` URI. (6) While rotating, the NEW password
  reached chat through an editor selection of a `backend/.env` line. Rotated
  again; every consumer re-verified live: `backend/.env` → `portfolio_dev`,
  `.env.e2e` → `portfolio_e2e`, Vercel `MONGO_URI` (redeployed, health says
  `portfolio_prod`), GitHub secret `MONGO_URI_PROD` (proven by the pipeline's
  Plan job). New mechanisms: **paste only the last lines of terminal output**,
  and **close `.env` files before sending** — the selection rule alone did not
  hold the same day.

⚠️ The rotation is the cheap part. What makes this worth a standing rule
is that the *third* one happened while doing careful, well-verified work
— the leak was incidental to a task that was otherwise going well, which
is exactly when nobody is watching for it.

**Never document something as existing until it does.** This file is read as
fact by every session. A pointer to a file that was never written, or a hook
described as "ready to build with" before its ticket ships, sends the next
session chasing something that isn't there — and it declines to look in the
place that does have the answer. Both have already happened here. If it is
planned, say which ticket builds it.

**Flag concerns before executing, not after.**

**Ticket file paths are sometimes wrong for this repo.** When a ticket's path
conflicts with the actual convention, the convention wins — note it as a correct
deviation, not a defect.

Prefer verifying against generated output or a real browser over reasoning from
description — grepping built CSS and driving Playwright have both caught things
a visual check would have missed.

Explain **why**, not just what. When something breaks, give the causal
mechanism.


## PF-144 — Projects rebuild (owner 2026-11-03) — REVERSES the PF-52/85/113 card design

Owner: a card with its text over a background picture "user can't read". Picture ON TOP, words below
(pubuduishan.com as an idea only); each project its own page; VIEW ALL → `/projects` with search.

- **REVERSED: the picture behind the card (PF-52/85) and its "Image visibility" slider (PF-113).**
  `backgroundImage.src` is now the picture at the top of the card and on the page; `opacity` is no
  longer read (CONTRACT later). The upload stays upload-only on its dedicated route (PF-111 unchanged).
- **REVERSED: the decorative `02·03·04` numerals** (the "six decorative numerals stay" entry no longer
  covers Projects — there is no room on a picture card).
- **MOVED: VIEW ON GITHUB / LIVE SITE (+ the 2026-08-29 mark and green dot) from the cards to the
  project page**, values unchanged. Tech pills moved there too (Tech Stack section).
- **KEPT: big first card by `order` + the terminal beside it; ★ FEATURED on every featured card**
  (now a SOLID pill on the picture, both themes — the 2026-10-03 legibility reason).
- **Home shows at most 4** (`HOME_PROJECTS`); `VIEW ALL PROJECTS →` always shown.
- **ONE link per card** (the title, stretched over the card); VIEW PROJECT is `aria-hidden`.
- **Slug = Certificate's rule, not Blog's:** unique by suffix, frozen once published (a shared link
  must survive a rename); a client can never write it.
- **Page = Blog's free sections** (owner chose over 3 fixed parts); a new project starts with
  Description / Key Features / Outcome & Impact; `description` stays the 2-line card summary.
- **Category: ONE optional label** from its own `category` vocabulary; deleting one strips it (not
  refused like `cert`). Dates "FEB 2024 – PRESENT" (both ends carry their year); role · client.
- **/projects mirrors /blog** (URL state, 300 ms debounce, in-use chips, disabled-when-empty, CLEAR ALL,
  BACK TO RESULTS); two chip rows: CATEGORY (one) + TECH (ANDed). Styles COMPOSED from BlogPage /
  BlogPostPage sheets — one search page, one reading view.
- **The Projects panel follows the 2026-10-31 common-forms rule** (`*`, "This field is required.",
  banner names fields in screen order).

### PF-144 part 2 (owner 2026-11-03) — section pictures, smaller pills, forgiving search
- **Section pictures, PROJECTS only:** ≤4 per section, optional caption (≤120, also the alt text),
  shown UNCROPPED under the heading, above the text (1 full width, 2–4 two columns, one column on
  phones). A picture counts as content (a heading + pictures section publishes). Blog: none.
- **⚠️ The `media` LEDGER rule (security):** a section names a picture only by a `publicId` in the
  project's own `media` list, written ONLY by `POST /api/projects/:id/images` from Cloudinary's
  answer; url/size are rebuilt from the ledger; an unknown id → 400; `media` and `media.*` stripped
  from every body. A forged entry would make the sweep DELETE a client-named file — mutation-tested.
- **Sweep:** after each successful save, ledger files no section uses are destroyed (non-fatal);
  deleting a project destroys cover + ledger. Ledger capped at 60, checked before upload AND in the
  atomic `$push` filter.
- **Save order:** staged in the browser → upload into the ledger (not public) → ONE save names them;
  a NEW project with pictures is created as a DRAFT first and published only by that final save.
- **Big view:** `ImageViewer` = Certificates' big view (look composed from its sheet), no route;
  closes on ×, Esc, or a click on the backdrop (overlay root = backdrop, `target === currentTarget`);
  ← → / PREV NEXT + "N / M" within the section; focus trapped and returned.
- **Filter pills one size site-wide:** /blog + /projects (shared `.chip`) and /certificates →
  10.5px, `6px 12px` (≈28px); phones 36px. Search × / magnifier 36px on phones (were 16px).
- **Search is forgiving (both /blog and /projects, `utils/searchTerms.js`):** words in any order, all
  required; separators (space - _ . /) optional ("full stack" = "full-stack" = "fullstack");
  escaped; ≤100 chars / 8 words. No typo tolerance (needs Atlas Search).
- **Project page errors:** only a 404 says "not here"; 429 / 5xx / network → "not loading — TRY AGAIN".
- **Phones: filter chips are ONE swipeable line** (/projects + /blog) with a right-edge fade; the
  chip group needs `min-width: 0` or the line cannot be swiped to its end.
- **VIEW ALL buttons glow (owner, 2026-11-03):** `rgba(252,163,17,.07)` fill + `0 0 22px` orange glow
  at rest, `.14` / `30px` on hover; LITERAL accent so light theme keeps an orange glow.
- Public project reads exclude the `media` ledger.
- **Project page: ← ALL PROJECTS (both, and BACK TO RESULTS), VIEW ON GITHUB + LIVE SITE carry the same
  glow** (owner, 2026-11-03), at (0,2,0) over BlogPostPage's `.pillLink`.
- **Blog post page: only a 404 says "not here"** (ProjectPage's rule). **Terminal panel: 14 static lines**
  (was 8 — fills beside the taller picture card). **Playwright `video: 'on-first-retry'`.**
- **Light theme: those glowing buttons use the DARK accent** (owner, 2026-11-03: orange too faint on paper):
  text `var(--acc)` (#7E4800), border `rgba(126,72,0,.55)`, tint `.08`, glow `0 0 20px rgba(126,72,0,.22)`.
- **Phones (≤560px): one size SMALLER than the laptop** (owner, 2026-11-03) — REVISES PF-142's 44px on
  these surfaces: project cards (title 18 / big 26, pills 9px, summary 13.5), filter chips 10px /
  32px (/projects, /blog, /certificates), project-page buttons 10.5px / 36px, tech pills 10px,
  VIEW ALL ×2 10.5px / 40px. Every tap target stays ≥ 32px (WCAG 2.5.8 asks 24).

## Plain error messages, site-wide (owner 2026-11-03, PF-144)
"Use user friendly error messages for each and every error … no difficult technical terms."
- **Every message says what happened + what to do, in everyday words.** Never a status code, a
  field path, or `JARGON` (friendlyError.js: HTTP, IP, ID, token, server, backend, database,
  format, configured, JSON…; backend guard adds array/string/document/schema/"log in").
- **ONE translator, `utils/friendlyError.js`** — every caught error on every screen goes through it.
  A 5xx NEVER shows the server's text; a 503 / 4xx / 429 shows it only when `isPlain`.
- **The crash screen never shows the raw error** (console only). A redirect to sign-in says
  "Please sign in to continue." Only a 404 says "not here".
- **REVERSED (PF-85's silent section): a home section whose data fails SAYS so** — Projects, Skills,
  Blog teaser, Education & Certificates show `SectionLoadError` ("The projects didn't load. This is
  usually temporary." + TRY AGAIN, "still…" after a failed retry), `role="status"`, calm card in the
  section's own space. Education & Certificates no longer treats a failure as "empty" (`data = []`
  trap). About / Hero / Contact keep their built-in fallback text.
- **A failed section stays failed while it retries** (`utils/queryState.js` `loadFailed`) — or its
  "still didn't load" never shows. Footer ELSEWHERE falls back to the fixed site email.
- **A failing DOWNLOAD CV lands on the site's own `/cv-unavailable` page** (303 from `/api/resume`
  for a browser; JSON for an API client; a plain inline page only if FRONTEND_URL is unset).
- **Guards fail the build on jargon:** `plainMessages.test.js` (backend source) and
  `friendlyError.test.js` (frontend literals in error calls). Add a message → keep it plain.
- **ONE error card for every full-page and page-level error** (owner 2026-11-03: "same look and
  feel … smaller, like an error message"): `components/common/ErrorCard.jsx` — red `!` mark
  (`--danger`, never the accent), small mono label, 20px title, 14.5px body, 10.5px buttons
  (9px 15px). `ErrorPage` = ambient layer + the card (404, `/cv-unavailable`); ProjectPage,
  BlogPostPage, ProjectsPage, BlogPage, CertificatesPage use the card in place. Phones ≤560:
  card near the TOP (96px), 18px title, buttons a full-width 36px stack. `SectionLoadError`
  carries the same red `!`. The 404's 64px display heading is GONE on purpose.

## (continued) Companion-files intro, engineering discipline, styling, React conventions — moved verbatim 2026-10-08

### ⚠️ Companion files — this file is a SUMMARY, and you must go read them

Split out on 2026-09-02. CLAUDE.md was 8,767 lines and consumed most of a
context window before any work started; the record now lives beside it.

| File | Lines | What is in it |
| --- | --- | --- |
| `.claude/sprint-log.md` | 5,017 | every `PF-NN` ticket, sprint gates, the owner-requested revision passes, and **Outstanding work** |
| `.claude/silent-failures.md` | 1,570 | the full entry for each trap — mechanism, measurements, build output, mutation records |
| `.claude/locked-decisions.md` | 1,594 | the full reasoning behind each decision, including both halves of every reversal |

**Nothing was deleted — it was moved.** The compact lists below name every
trap and every decision, and they are authoritative for **what** the rule
is. They are NOT sufficient for **why**, for measurements, or for what a
past ticket already tried.

#### When to read them — not optional

**Grep, don't scroll.** Every entry carries its own key, so a targeted grep
costs one tool call and a few hundred tokens:

```bash
grep -n "BlogSection\|PF-86" .claude/sprint-log.md        # before touching a file
grep -n "backdrop-filter" .claude/silent-failures.md      # before trusting a probe
grep -n "marquee\|Marquee" .claude/locked-decisions.md    # before changing a value
```

Read the relevant entry **before**:

- **touching a file a ticket already worked on** — grep the filename in
  `sprint-log.md`. Nearly every file in `frontend/src` has a ticket behind
  it, and that entry usually records something measured that is not
  visible in the code.
- **changing any transcribed value** — colour, timing, spacing, copy,
  count. Grep `locked-decisions.md` first; a surprising number of
  "obviously wrong" values are owner-approved deviations, and reverting one
  looks exactly like fixing a bug.
- **concluding a documented trap does not apply.** The compact entry tells
  you the trap exists; the full entry is what tells you whether your case
  is the exception. This project's traps have all fired at least once on
  someone who had read the summary.
- **reporting something as a new bug or a regression** — check Outstanding
  work in `sprint-log.md`. A long list of known, deliberately-deferred
  defects lives there, several of which look like fresh regressions.
- **any verification claim.** "Verified" is worth nothing next session
  without its numbers, and the numbers are in the companion file.

⚠️ **The known cost of this split: serendipity.** With the whole record
inline, a session could stumble on a relevant past finding it was not
looking for. Grep only finds what you think to search for. So when work
touches an area with history, skim that entry properly rather than grepping
one keyword and moving on — and when something surprises you, search the
companion files *before* deriving an explanation from scratch. This project
has re-derived a wrong answer to an already-settled question more than
once, and that was true even when the file was fully loaded.

### Engineering discipline: the real fix, not a plausible one

Added 2026-09-01, after PF-95's Step 0 turned up two different-shaped
mistakes worth naming so they don't recur.

**Trace before you write.** A ticket's proposed diff is a hypothesis about
what the code does, not a fact. PF-95 proposed a second `pre('validate')`
hook on `Blog.js` because it assumed the schema had one gate; the schema
actually has two (`pre('validate')` and `pre('insertMany')`, sharing
`applyDerivedFields()`), and a second hook bolted on next to the real one
would have left both in place, fighting — with the *existing* hook still
winning. The correct fix turned out to be two lines inside the function
that already existed, not a new one beside it. Before adding a hook,
function, file, or config knob: find out what the real file does today. If
a ticket's assumption is wrong, the file wins and the diff gets rewritten
against it, not layered on top of it.

**No speculative surface.** Don't create a function, hook, file, or
abstraction because it might be needed, because a pattern elsewhere
suggests it, or because reconciling with what exists is more work than
writing something parallel. PF-95 also proposed a new
`frontend/src/utils/blog.js` for a date formatter that already existed,
two lines away, inside `BlogSection.jsx` — same mistake, smaller stakes.
If the real fix is a two-line change to an existing function, ship the
two lines.

**Delete what stops earning its place.** Code that becomes dead,
redundant, or superseded by a ticket's own work does not get left behind
"in case." Remove it in the same ticket and say so in the commit message —
the same way a Locked-decision reversal gets recorded rather than
silently swapped.

**A green test suite is not proof the mechanism is right.** Tests can pass
against a plausible-but-wrong fix if they don't exercise the real call
path. A migration test that regex-pins `seed.js`'s source text against a
`TARGET_DATA` object would pass even if the seeded value never survived a
real `insertMany()` — it never touches the database or the hook. Before
trusting a green run as verification, trace whether the test actually
goes through the code path the bug lives in, not a stand-in for it.

#### Reading `.dc.html` files

They use a custom DSL compiled by the Claude Design runtime: `<x-dc>` root,
`<sc-if>` conditionals, `{{ handler }}` bindings, `ref="{{ x }}"`, and a
`<script type="text/x-dc" data-dc-script>` logic block.

Styling is almost entirely **inline `style` attributes** — no class names to
map. Read the inline value and re-express it.

`support.js` is the Claude Design runtime. It is deliberately **not** in this
repo and must never be added.

`Admin.dc.html` contains hardcoded demo credentials in its logic block. That is
expected for design reference, and CI's credential scan skips `.html`
deliberately. Do not strip them; do not copy them into application code.

### Stack

React 19 · Vite · Tailwind v4 · CSS Modules · React Router v7 · TanStack Query v5
Express · MongoDB Atlas · Mongoose · JWT · Cloudinary
Vitest · Jest · Supertest · Playwright · GitHub Actions

### Styling approach

**CSS Modules** (`*.module.css`) for anything copied from the prototype —
gradients, shadows, keyframe applications, layered backgrounds, transforms.
Paste the value verbatim; no translation, no drift.

**Tailwind utilities** for simple layout only — `flex`, `gap-4`, `items-center`.

Rationale: translating `radial-gradient(120% 90% at 78% 18%, rgba(var(--srf),.62)…)`
into a Tailwind arbitrary value needs underscore-escaping, and a mistake **fails
silently** — no error, the element just renders without a background.

Shared structural patterns live in `frontend/src/styles/patterns.module.css`
and are pulled in with `composes:`. Do not generalise a value used once.

**Animations are the one thing a CSS Module cannot express directly.** A
keyframe name written in a `*.module.css` gets scoped and silently resolves to
nothing. Pull the name in with `composes: kf-<name> from global` and keep the
timing values in the module as longhands:

```css
.ringOuter {
  composes: kf-pulsering from global;   /* must be the first declaration */
  animation-duration: 6s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
```

Full reasoning in Silent failures; carriers in `styles/animations.css`.

### React conventions

CI runs ESLint with `--max-warnings=0`, and React 19's hooks plugin enforces two
rules that shape how components here are written. Both cost a full CI cycle at
the end of Sprint 10. Sprint 11 writes far more effects than Sprint 10 did —
two canvases, a splash sequence, scroll and pointer handlers — so read these
before the first `useEffect`.

**Never call `setState` in an effect body** (`react-hooks/set-state-in-effect`).
Derive the value during render instead. This is not a style preference: the
effect version renders once with the wrong value and then re-renders, so the
user sees the wrong frame first. In Sprint 10 that meant `Reveal` painting one
frame of its *hidden* state for reduced-motion users, and `ThemeProvider`
flashing the wrong theme whenever the FOUC guard hadn't run — a FOUC inside the
component built to prevent FOUC. `setState` inside a callback the effect
registers (an `IntersectionObserver` callback, a `requestAnimationFrame` step,
an event listener) is fine and is what effects are for; only the synchronous
body is the problem. The rule reports one violation per effect, so fixing the
first can uncover a second in the same hook.

**A provider file exports components and nothing else**
(`react-refresh/only-export-components`). Contexts live in their own module —
`providers/ThemeContext.js`, `providers/MotionContext.js` — and the provider
imports from there. A context exported alongside its provider forces a full page
reload on every edit instead of a hot swap. `providers/SplashContext.js`
follows the same split, added in PF-75. Any future provider must too, or it
lands on a red CI for the identical reason.


## PF-138 (owner, 2026-11-03)
- **Search forgives ONE mistake** in a word of 5–12 letters (swap, missing, extra, wrong letter), on
  /projects and /blog, built from regexes (`utils/searchTerms.js`) — NOT Atlas Search: free on any
  MongoDB and testable in the in-memory test DB. Short words stay exact ("css" must not match half the
  site). ⚠️ Every separator gap must FOLLOW a required letter and the "wrong letter" excludes
  separators — the alternative is ReDoS (measured cubic). Guarded by a timing test.
- **Section pictures reorder** by drag + ← → over the picture, STAGED until SAVE (owner rule).
- **`backgroundImage.opacity` removed** (migration 014, contract of PF-144). No client-writable part
  of `backgroundImage` remains; `sanitiseProjectBody` strips it whole.
- **Overview JUMP BACK IN gains `+ NEW CERTIFICATE` only** (owner: the others are rarely used — no
  Education button).
- **The home Projects terminal stays until Sprint 16**, then becomes a PUBLIC analytics box built with
  the private Analytics dashboard: totals only (visitors rounded, countries reached + top 5 with a
  5-visitor minimum, top 3 most viewed, blog reads, LIVE/last updated). Replacing it removes the
  `data-terminal` decision — record it then.
- **Phones (≤560px): every search pill is 40px tall** (/blog, /projects, admin Messages), its
  buttons 30px (owner, 2026-11-04). Desktop unchanged.
- **Phones (≤768px): a theme toggle in the header, left of the hamburger; the menu keeps its own**
  (owner, 2026-11-04). Both 44px — `--header-h` stays 71px.

## PF-146 — own web address, site name, slogan, logo (owner, 2026-11-04)

**Status 2026-11-04: LIVE. Releases #84, #85, #86 deployed.**

**The address**
- `parindragallage.com` is the main name; `www` forwards to it (308, set in Vercel); the API is
  `api.parindragallage.com`. Vercel recommends `www` as main; the owner approved the shorter name.
- **Registrar: Cloudflare, not Porkbun** (owner's choice, at-cost price, $11.17/yr, auto-renew on,
  expires 2027-11-04). Cloudflare Registrar REQUIRES Cloudflare nameservers, so DNS lives there.
- **Every DNS line is DNS only (GREY), never Proxied.** Vercel must see the real visitor:
  `requestLocation.js` reads Vercel's headers and `trust proxy` is 1, so orange would break visitor
  locations, per-visitor limits and the PF-145 counter. Orange is possible later as its own ticket
  (real-IP headers, blocking direct `vercel.app` access, cache rules). Ignore Cloudflare's "proxying
  is required" banner. Vercel issues the certificates (Let's Encrypt, TLS 1.3, renewed automatically).
- **Expand, switch, contract:** release 1 (PR #84) allowed both addresses; release 2 switches and
  forwards the old address (`vercel.json` `redirects`, `/(.*)` + `$1`, exact host only, so previews still work; `/:path*` missed the home page, #86);
  a later release (PF-153) removes the old address from CORS, `connect-src` and Google's list.
  The forward stays. The old API address stays up.
- **Sitemap comes from the API** (`GET /api/sitemap.xml`, cached, published only), reached at
  `/sitemap.xml` through a rewrite, because a static file would miss new posts.
- **Not done, on purpose:** HSTS preload list (very hard to undo); per-page preview cards (a
  single-page app shows one card for every link).

**Name, slogan, logo: all owner, all override the prototype and earlier decisions**
- **Name:** `PARINDRA GALLAGE` with `GALLAGE` in the accent colour, everywhere `PARINDRA.DEV` was.
  Reason: the owner does not hold `parindra.dev`, so it looked like an address that reaches nothing.
- **Slogan:** `LET'S MAKE IT REAL` under the name in the public header and phone menu. Admin and
  sign-in pages keep `ADMIN PANEL` / `PORTFOLIO CMS`.
- **Slogan replaces the job title** on the splash, footer, `<title>`, `og:title`. The description no
  longer says "Full-Stack Developer". **Kept by owner:** the hero's typing role `Full-Stack Web
  Developer`. Kept because a slogan cannot replace words in a sentence: hero intro, About text,
  project descriptions. Trade-off told to the owner: weaker for searches on the job title.
- **Logo: the PHOTO is back, REVERSING PF-134's Orbit PG** (both halves stay in this file). PF-134
  retired it as an AI image that blurs at 16px, is not ownable and repeats the face on the site;
  the owner, shown those trade-offs, prefers it. Cropped from `docs/design/assets/logo.png`: centre
  (144,160), side 272 of 320, chosen by eye with the owner ("too much zoomed" at 232).
- **Tab icon is the same photo** (owner), with an amber rim. One image, so the icon no longer follows
  the theme: `applyTheme()` swap and the SVG favicons are deleted. `favicon.ico` holds 16/32/48,
  plus `favicon-96.png` and `apple-touch-icon.png`.
- **Preview card** (`public/og-image.png`, owner approved after two rounds): real hero image in a gold
  orbit on a starfield, logo + address, name, `— LET'S MAKE IT REAL —`. No job title on the image.
- **Header below 860px:** tighter link spacing, and the nav pill never wraps. Without this the longer
  name overflowed by 31px at 769, and `← GO BACK` wrapped to make the `/blog` header 86px, not the
  locked 71 (that wrap already existed up to about 880px).

## PF-147 — the refresh token moves into a cookie; temporary failures stop signing out (owner approved 2026-11-05)

Explained from zero first, at the owner's request: `new mds/Sprint 16/PF-147-sign-in-cookie-explained.pdf`.
PF-108 said this would follow a custom domain, and that only the token's transport changes. That held:
`Session`, rotation, families and `issueSession` carry over. The access token stays in memory and Bearer.

**The cookie.** `__Host-Http-pg_refresh=…; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=<7 days>`, no
`Domain`, set by one helper, `sendSession`, at every door (login, refresh, Google exchange), so PF-140
inherits it. Settings from RFC 10017 §6.1.3.2. Local http uses plain `pg_refresh` with no `Secure`, chosen by
`req.secure` (already proven in production by `pf_oauth`). The token is in NO response body. A token in a
request body is ignored.

- **`__Host-Http-` + `Path=/`, not `__Secure-` + `Path=/api/auth`.** The first draft had that wrong, thinking
  `Path=/` put the cookie on every public read. Public reads carry no credentials, and the visit beacon uses
  `credentials: 'omit'`. It travels on the four calls that ask (`WITH_COOKIE`) and links the browser opens itself
  (résumé, Google start), from a browser the admin signed in on. OWASP asks for both a narrow path and
  `__Host-`, which conflict; MDN says Path "is not a security boundary"; the prefix also stops cookie tossing.
- **`withCredentials` per call, never on the axios instance:** public reads and PF-128's caching stay untouched.

**`fromOurSite` on refresh and logout only.** `Origin` must be present and exactly on the allow-list, and
`Sec-Fetch-Site`, when sent, must be `same-site` or `same-origin`; else 403. Corrected from "refuse cross-site":
OWASP's CSRF sheet makes the Origin fallback mandatory and says a missing header is not evidence of safety.
Every other route stays Bearer. No CSRF token: two routes, neither shows the requester anything.
Postman (PF-152) must send an allowed `Origin` to call these two.

**Only a 401 from refresh ends a session.** Network, timeout, 429, 403 and 5xx keep it. The interceptor then
rejects with the REFRESH error, never the original 401: that 401 would read "signed out" in `ProtectedRoute`
while login reads "probably signed in", and the two would bounce. Refresh gets a 30 s timeout (others 12 s).

**A repeat within 60 s is not theft** (`REPEAT_WINDOW_MS`; top of Okta's 0–60 s range, default 30; Auth0's
equivalent is off by default). RFC 9700 §4.14.2 describes no window; this is a reliability trade the owner
accepted: a key stolen and used inside 60 s is not caught at that moment. `rotateSession` writes `revokedAt` and
a pre-made `replacedBy` in ONE atomic update, so a revoked row says whether it was rotated or signed out:

| Row | Answer |
| --- | --- |
| no `replacedBy` (signed out) | 401, never revived |
| rotated over 60 s ago | theft: family ends, one log line with no token |
| in window, successor live | revoke it, issue a new one, re-link: still ONE live row (PF-132) |
| in window, successor not created yet | 503, nothing changes |
| in window, successor revoked | family ends |

The atomic claim's loser takes the same table instead of ending the family. Accepted: a crash between the claim
and creating the successor reads as "not created yet" for 60 s, then as theft.

**Tabs take turns with Web Locks** (`navigator.locks`, Baseline since March 2022), around the refresh POST only.
The browser sends whichever cookie it holds now, so the tab that waited sends the newest. No locks: runs without one.

**Scripts can't see the cookie, so:** `getRefreshToken` / `hasRefreshToken` are gone. `refreshSession` always asks,
because storage can be blocked while cookies work. `portfolio_refresh_expires` stays: the banner needs it, and
`probablySignedIn()` reads it for the login page. A stale hint can't loop: a real 401 clears it.
`portfolio_refresh` is deleted on load; that line can go a release later.

**A failed SIGN OUT stays signed in and says so** (the ticket's only visual change, flagged to the owner at hand-off;
existing `bannerError`, only on failure). This REVERSES PF-108's "a failed network call still signs the browser
out": page code can't delete the cookie, so that would show the login page over a key that still works. The
provider's `leavingRef` comes back off when `proceed` resolves `false`, or the unsaved-work guard stays off.

**Rejected:** cookie-only server sessions (every admin route would need CSRF protection, and reads without Bearer
could hit PF-128's cached answers; too much risk in the last sprint); a BFF (a hop on every admin call, built for
third-party tokens); `SameSite=None` / Partitioned (Safari, and no longer needed); `Lax` (nothing needs it: the page's
own call to the API is same-site even after arriving through an outside link).

**The owner's extra sign-ins stay UNCONFIRMED as to cause.** The bugs are real, but nothing ties them to the reports.
The log line exists so a later sign-out by the alarm is visible in Vercel's logs.

## PF-140 — passkeys (owner approved the chapter and the build, 2026-11-05)

Explained first in `new mds/Sprint 16/Authentication-and-Security-Handbook-sources.md`, "PF-140: Passkeys, explained from zero".

**What the owner chose.**
- **Fingerprint wording, no face wording.** "no need a face i think Fingerprint is fine". A website can't choose the unlock method: it asks the device to verify the person and learns only yes or no. So a Face ID-only iPhone still uses face and a device with neither uses its PIN. Told to the owner; no code tries to restrict it.
- **Password and Google stay.** A passkey doesn't remove the password's phishing risk while that door is open; the chapter says so (section 11). Passkey-only would be a later decision and needs tested recovery first.
- **Button under Google's, above OR, same pill.** A visible addition to the design. Offered as my suggestion; the owner said to start building without objecting. Easy to move.
- **Smaller buttons (owner, 2026-11-05: "small buttons and user friendly", "reduce the size of the google sign in button and the passkey button ... in lap top view a bit").** Both door pills 52 → 44 px on every screen, text 12.5 → 12 px, so they no longer match SIGN IN's size: REVERSES PF-119's "same geometry as `.submit`". SIGN IN stays 52 on laptop and drops to PF-142's 44 at ≤560 px, my reading of "small buttons" on phones. One line even at 320 px. `+ ADD A PASSKEY` keeps its own width on a phone (`.actionsCompact`).
- **The privacy note stays not admin-editable** (owner asked, 2026-11-05; PF-145's decision, unchanged). Passkeys change nothing there: visitors still get no cookies.

**Settings, and why.**
- `userVerification: 'required'`, enforced on the server. OWASP's MFA sheet says passkey MFA should require it and check the flag. Chrome's guide and NIST's syncable appendix suggest `preferred` for general sites; this door is an admin account and stands alone. Cost: a device with no screen lock can't use it.
- `residentKey: 'required'`, empty allow-list: nobody types an address, so nothing to probe (WebAuthn §14.6.2).
- `attestationType: 'none'`: no list of approved devices. Security keys would work if the owner ever bought one.
- Synced and single-device both accepted. NIST SP 800-63B-4 allows syncable up to AAL2. The site doesn't choose.
- **Challenge life 10 minutes, not the 5 first planned.** WebAuthn §13.4.3 asks for "similar to the upper limit" of the ceremony range, which §15 gives as 5–10 minutes. The prompt's own timeout is the 5-minute default.
- **Single use, spent right or wrong.** Sign-in rows are bound to the browser by httpOnly `pf_passkey` (SHA-256 stored, `Strict`, path `/api/auth/passkey/login`, same shape as `pf_oauth`); add rows to user + session family.
- `rpID` and origin from `FRONTEND_URL`, never the request; unset means 503. Production's value confirmed from the live sitemap. Passkeys tie to `parindragallage.com`, so losing the domain loses them.
- Cap of 10. Label = the adding device's `deviceLabel`; rename is out of scope. `signedInAs` = the main address, since none is typed.
- **Add and remove need the password** (400, never 401) and email the main address + the one used. Wrong passwords are logged and appear in the digest.
- **A password reset or change leaves passkeys alone.** They're a separate way in; the "not you?" steps gained "Remove any passkey you don't recognise".
- A failed sign-in row has `user: null`: an answer that failed proves nothing about whose passkey it was.
- A removed passkey ends no session. Sessions is where a device gets signed out; the chapter's lost-device table says both.

**Frontend.**
- **Static import, not the planned `import()` at the press.** `services/passkeyService.js` is imported only by lazy admin pages, so public pages still pay nothing (bundle checked: its own chunk, none of it in `index-*.js`), and no download sits between the press and the prompt.
- **Adding takes two presses** (password, then CREATE PASSKEY), so the prompt follows a fresh press. Sign-in is one press with one request before the prompt; sources on Safari disagree, so it's checked live. A workaround gets added only if measured.
- Closing the prompt is a NOTICE, not an error, and the server never hears of it.

**Rejected:** authenticator apps (OWASP: susceptible to phishing), SMS (OWASP: not for high-value), email links (only as safe as the mailbox), buying security keys (free-tiers rule). **Out of scope:** passkeys in the email box's autofill; renaming.

## Long-post saves — 256 kb, signed in only (owner approved 2026-11-06)

The 10 kb JSON limit stands for every route a stranger can reach. POST and PUT of `/api/blog` and `/api/projects` parse at 256 kb (about 40,000 words), and only AFTER `protect`, so a stranger's big body is never read and gets the same 401 as a small one. **Rejected:** raising the global limit (widens what strangers can send); mounting a bigger parser before the routes (reads the body before checking who sent it); editing the post through the database (leaves the bug for the next long post). Other panels keep 10 kb until one really needs more. Shipped in PF-149's PR at the owner's request, not a PR of its own.


## PF-149 — the private Analytics panel (owner approved 2026-11-06, built in two parts)

**Part 1. The panel.** Owner: "full page ... graphs pie charts ... day by day week by week month by month year by year ... live checks and live monitoring ... most reached components ... country wise charts lists bar charts ... fully colored according to the theme".
- **Pie charts are the owner's choice.** I proposed sorted bars on chart-theory grounds and the owner overruled it. Shares are pies (with a hole), rankings are bars. Do not "improve" them away.
- **No chart library:** hand-drawn SVG and CSS (sprint plan). No prototype exists for this panel.
- **Chart colours are new tokens,** `--chart-1…6`, one set per theme, validated for colour blindness on each theme's panel surface. The ORDER is part of the result: cyan beside pink fails. The amber is darker than `--acc` because `--acc` is too bright for the check.
- **Ranges:** 7, 30, 90 days and this year, each against the period before (this year against the same dates last year; 29 Feb against 28 Feb). Growth: DAY, WEEK (Monday to Sunday), MONTH, YEAR, drawn over the newest 30, 26, 24 and all.
- **`NEW`, never an invented percentage.** Visit numbers compare only when the counter saw the WHOLE earlier period (`comparable`). Messages always compare: their dates predate the counter. Growth's arrows use the newest FINISHED bucket; the running one is marked SO FAR.
- **"100% accurate" was answered honestly, and the panel says so:** every number is exactly what was stored, but visitors stay approximate (one per day, per device; VPNs; Do Not Track, bots and the owner left out). `HOW ACCURATE ARE THESE NUMBERS?` is on the page. `CV CLICKS`, not "CV DOWNLOADS": the counter sees the click.
- **New counting, /privacy changed in the same ticket, words owner-approved:** `section` totals, and `LiveVisitor` (the day's scrambled code, about 5 minutes, count with `expiresAt > now` because the TTL sweep runs late). `NEVER_BACKED_UP`.
- **Live = 30 s, this query only,** paused while the tab is hidden: 30 of `globalLimiter`'s 100 per 15 min, on top of the shell's 15. A failed refresh says `PAUSED` with its age and reason; an old number is never shown as live. An answer at all is the health check: there is no separate `database` field to lie.
- **Addresses say `audience`, never `analytics`; no browser-fetched file is named `analytics.js`.** Measured: the owner's ad blocker refused the file and the whole admin page went with it. Guarded.
- **PF-145's backup question is settled:** a DOWNLOAD CSV button. Totals stay out of the Settings backup (a restore must not rewind them, and the file has a 4 MB limit). CSV = all totals + messages per day and country + sign-ins per day, method and result. Counts only, never words, names or addresses. Cells that could run in Excel are neutralised (OWASP CSV Injection). It cannot be loaded back.

**Part 2. After the owner looked at it, same day.**
- **Long lists SCROLL inside their card, on laptop AND phone (owner's choice).** I proposed SHOW ALL with a phone exception (a scroll box can trap a thumb); owner: "scrolling ... matches to the mobile as well". REVERSES nothing, but do not reopen it. `MOST_VIEWED`'s cap of 10 went with it.
- **The date buttons sit above the totals,** not at the top of the page: they control only what is below them.
- **Sign-ins always list Password, Google and Passkey,** even at 0. Word: Passkey here (owner), though the sign-in button says fingerprint.
- **Sections go as ONE request** when the visitor leaves or switches away (`{ type: 'section', sections: [...] }`): up to 7 requests per page opened became 2. Accepted cost: a browser that dies before sending counts no sections. The Hobby plan's limits are the reason (1M invocations, 4 CPU-hours a month).

**Admin shell, every panel (owner, 2026-11-06: "left menu side bar should not move ... the footer hit and fetch to the left side bar").** The footer moved into the right-hand column beside the rail (≥900px). **A visible change from `Admin.dc.html`,** on the owner's word. Under the whole grid it ended the rail's row and pushed the sticky menu up at the end of every long panel. The menu scrolls inside itself on a short screen. ≤899px is unchanged.

**Phones ≤560px, sign-in and whole admin (owner, 2026-11-06: "reduce the size").** Fields 40px, text boxes 72px (still draggable), buttons 36px / 11px, cards 12px. **REPLACES PF-142's 44px admin buttons and 16px panel padding.** Home and public pages untouched. **Field text is 16px, on purpose, and larger than before:** iOS Safari zooms the page into any field with smaller text. That zoom is my best guess at the owner's "hiding dots"; not reproduced on a real iPhone. Tap targets stay ≥ 32px (WCAG 2.2 2.5.8 asks 24). Guarded by `adminPhoneSizes.test.js`.

**Errors (owner, 2026-11-06: "real error messages ... full industry standard").** `LoadError` adds the REASON from `friendlyError` under its line; this extends the owner's 2026-10-11 wording, and "STILL NOT LOADING" stays. The router has its own `errorElement` (`pages/RouteError.jsx`, imported up front, never lazy). Each panel has its own `ErrorBoundary`, keyed by tab, so a crash keeps the menu. Audit: every failed save, delete and upload already went through `friendlyError`; `adminErrors.test.js` keeps it so.

**Google's result (owner, 2026-11-06).** `WebSite` JSON-LD in `index.html` with `name` "Parindra Gallage" and the domain as the last `alternateName`, as Search Central advises. No icon change: all checks pass, and Google says a refresh takes days to weeks. The CSP guard now skips exactly `type="application/ld+json"`: a data block never runs, so there is nothing to hash. No static `<link rel="canonical">`: the SPA serves one `index.html` for every route, so it would call every page a copy of the home page.

## An engaged visit — only someone who stays is counted (owner, 2026-11-06)

Owner, after seeing 39 of 69 visitors from US data-centre towns on the first live day: "count should start when visitor came in and spend bareable time in the site ... use the industry standard". **Google Analytics' "engaged session":** longer than 10 seconds, OR a key event (here a click on a counted link), OR a second page.
- **Nothing is sent before that.** Views, sections and clicks wait in `utils/visits.js`; a visitor gone sooner counts nothing, on purpose. So bounces are invisible, and totals are lower than a raw count.
- **Only visible time counts:** a tab opened behind others is not a visit.
- **A filter, not proof.** An automated browser that waits 10 seconds or clicks still counts. The panel's note and /privacy say so plainly. REJECTED: lists of data-centre addresses (a paid or stale list, and it would mean judging by address).
- **Not kept across a full reload:** a reload starts the 10 seconds again, because remembering it would mean storing something on the visitor's device, which /privacy says we avoid. Accepted small undercount.
- **"On the site now" moves 10 seconds late,** for the same reason.
- **/privacy's new sentence, shown to the owner before commit:** "A visit is only counted once you have stayed about 10 seconds, opened a second page or clicked one of those links."

## PF-150 — the terminal becomes the public numbers box (owner approved 2026-11-06)

**REVERSES** `data-terminal` (2026-08-19), PF-85/PF-91's terminal colour rules and PF-144's 14 terminal lines: the panel, its literal colours and `[data-terminal]` in `tokens.css` are deleted. The history in the older entries stays true for its time. A fidelity pass must not restore the terminal from `docs/design/`.

- **Shows:** VISITS, COUNTRIES, BLOG READS; up to 5 top countries (names only); top 3 projects and top 3 posts (titles that link). No per-item counts.
- **Real numbers from day one** (owner's choice over a "just opened" state and over keeping the terminal until 100 visits). `0 VISITS` is allowed. Exact below 1,000, then rounded DOWN (1.2k).
- **VISITS, not visitors** (owner's choice): the counter counts a person once a day, so someone back on 3 days is 3.
- **The country rule is 5 VISITS, and `/privacy` says visits.** The sprint plan said "5+ visitors", but the daily code cannot tell one person on 5 days from 5 people, and the words must not promise what the counter cannot do. Raised in the hand-off; a real "5 different people" would need following people across days, which `/privacy` rules out.
- **`countriesReached` counts every known country,** including those under 5, because a total names nobody. `(unknown)` is not a country.
- **No word LIVE and no pulsing dot:** the copy can be an hour old, or up to a day on a quiet site. A still green dot and `Updated N minutes ago`.
- **No link to `/privacy` in the box** (owner, after the draft).
- **More colour (owner, after the draft):** one hue per subject, shared by its number and its list: visits `--acc`, countries `--chart-5`, projects `--chart-2`, posts and reads `--chart-3`. Small text mixes the hue with `--strong`. Soft glows on the card's gradient. No literal colour, guarded.
- **Separate answer:** `GET /api/site-numbers`, written field by field, shares nothing with `audienceController.js`. A new field is a new public promise and means changing `/privacy`.
- **Blog reads come from `Blog.views`** (what each post page shows), so the box and the post pages agree. They stay through the owner's clearing of the visit totals. The panel's most viewed posts use page-view totals, so its order can differ.
- **The names avoid "analytics" and "stats"** (ad blockers).

## PF-151 — seasonal effects (owner, 2026-11-06)

**REPLACES** the sprint plan's four seasons (Christmas, New Year sparkles, Sinhala & Tamil New Year, Vesak), which were my suggestions. The owner wants two.

- **Dates, both days included:** snow 1 December → 1 January; Halloween 31 October → 2 November. Fixed in code, every year. Each visitor's own calendar, as every date on the site.
- **Halloween = leaves + a few bats** (owner's choice over leaves only and spooky only). One bat at a time, 8–18 s apart.
- **The switch applies to EVERY visitor** (owner's choice over a browser-only preview), so OFF really stops it. The card always states what is showing, and reminds while not on AUTOMATIC.
- **In FRONT of the content** (owner's choice over behind, which cards would hide). `z-index: 65`, `pointer-events: none`: over the header (60), under grain (70), phone menu (80), dialogs (90), splash (100).
- **~~Public pages only~~ — REVERSED the same day, see below.** Not under reduced motion (no still frame, unlike the star field). Waits for the splash, so the home page mounts its own inside `SplashProvider`.
- **Stored on About as `seasonalEffect`**, so it rides `PUT /api/about`, the CDN purge and backups. Staged like every toggle; its leave dialog offers no Save (that Save never publishes).
- **Own lazy chunk:** a visitor outside a season downloads none of it. A failed download paints nothing (`SilentBoundary`), never the shared `ErrorBoundary`'s TRY AGAIN panel.
- **Colours:** ~~snow white in dark, `#8FA6C4` in light; counts 70 snow / 24 leaves~~ — replaced below. Half at ≤560 px. Speeds per SECOND, so a 120 Hz screen falls at the same speed.

### PF-151 — the owner's changes after the first look (2026-11-06)

**REVERSES "public pages only".** The owner saw it and asked for more, with two photos as the reference:

- **~~The admin panel shows it too~~ — narrowed below to a strip.** Mounted INSIDE `.shell`, whose z-index makes a stacking context holding the dialogs: mounted beside the shell it would draw over them. The sign-in pages still show none (the owner named the panel).
- **Snowflakes are six-armed crystals with feathered branches**, like the owner's photo: icy `#E4F4F7` in dark, `#7E9CC4` in light; half-widths ~~6 / 10 / 16~~ 5 / 8 / 12 px.
- **Leaves are five-lobed maples**, shaded base to tip, with veins and a stem, in gold, orange, red, yellow and tan like the owner's photo; half-widths ~~10 / 15 / 21~~ 9 / 13 / 18 px.
- **Drawn in code, NOT the photos** (my call, said to the owner): a photo cut-out blurs at these sizes, and its rights are unknown. Still no image files.
- **More:** snow 110 (55 on phones), leaves 40 (20), up to 4 bats at once (2), 2–6 s apart.

### PF-151 — the owner's second round (2026-11-06)

- **The admin panel shows a STRIP on the right, not the full fall** (REVERSES the full fall there, same day): "i want that strip to know whether effects applyied or not". ~~96 px, 56 px at ≤560, 20 flakes or 12 leaves~~ (third round below), no bats (a bat crossing the strip would only hang there). Left edge fades through a mask.
- **Smaller:** ~~leaves 9 / 13 / 18 px half-width, snowflakes 5 / 8 / 12~~ (third round below).
- **Pumpkins fall among the leaves, at random:** each piece rolls again on re-entering, 12% chance, so the number on screen varies. Carved faces, half-widths ~~9 / 13~~ 8 / 11. They rock rather than tumble, or the face would be lost.

### PF-151 — the owner's third round (2026-11-06): superseded by the phone round below

- **Strip 140 px wide, 72 px at ≤560; 28 flakes or 16 leaves.** The owner wants a wider AREA, with pieces the same size as the home page's: one set of sizes everywhere.
- **Half-widths:** snowflakes 4 / 6 / 10, leaves 7 / 11 / 15, pumpkins 8 / 11.

### PF-151 — the phone round (2026-11-06): the CURRENT values

- **Snow:** 50 on a computer, 20 on a phone (the owner set these two in the code), 22 in the strip, 11 in the strip on a phone. **Half-widths** 4 / 5 / 8.
- **Leaves:** 40, 14, 16, 8. **Half-widths** 6 / 9 / 13. **Pumpkins** 7 / 10. **Bats** up to 4, 2 on a phone, none in the strip.
- **Strip** 140 px, 72 px at ≤560. Phone counts keep about the desktop's density; half the pieces on a quarter of the area read as twice as crowded.
- **Phones draw at most 1.5× sharp** (computers 2×): a 3× screen spends real battery on detail no one sees.
- **A slow device sheds pieces instead of stuttering:** averaged over 60 frames, above 40 ms sheds 25%, never below 40% of the pieces. 40 ms on purpose: low-power mode's steady 30 Hz (33 ms) is not struggling.
- **Height is `100lvh`:** a phone's address bar moving no longer wipes and reallocates the surface on scroll.
- **The seasonal card's SAVE has no glow** (owner): `.collapseInner` clips it at 6–8 px into a square orange corner.

### PF-151 — a hand-picked choice runs out (fix, owner 2026-12-10)

**Why:** snow did not start on 1 December 2026. The owner's live test on 10 Dec proved AUTOMATIC works, and the live bundle's date rule matched the repo. So the stored switch was not `auto` on 2 Dec (most likely left from the November SNOW NOW test), and a manual choice overrode the dates FOREVER.
- **A hand-picked SNOW / HALLOWEEN / OFF lasts until the next season edge** (local midnight on 31 Oct, 3 Nov, 1 Dec, 2 Jan), then AUTOMATIC takes over by itself. Like "Do Not Disturb until…". Owner agreed; a fix on PF-151, no new ticket number.
- **`About.seasonalEffectSetAt`** is stamped by the SERVER on every save that carries `seasonalEffect` (only the Settings card sends it, so a profile save never extends a choice). A client-sent stamp is dropped. Re-picking a choice that ran out starts it again.
- **No stamp = the old behaviour** (lasts until changed), so no migration. The backup carries the field (it copies About as stored).
- **The card shows the choice IN FORCE:** a run-out choice reads AUTOMATIC, the way visitors get it. A stamped choice says `… until 1 January. Then it goes back to Automatic.` (the last day shown is edge − 1, as AUTOMATIC's own "until 1 January"). The "set this back" reminder shows only for an unstamped choice; the lede adds one sentence.
- Rule in `utils/seasonalEffect.js` (`effectiveMode`, `nextEdge`), the visitor's own calendar like the dates.

## PF-154 — launch, the share card, and SENT (owner, 2026-11-07)

- **Share card** (owner, from a WhatsApp card): title `Parindra Gallage | Portfolio website`; line `I design, build and ship web applications from first idea to live site.` — **no stack named** (the owner builds with more than MERN). `og:title`/`og:description` mirror `<title>`/`description` (`shareTags.test.js` pins the words and "no MERN").
- **Every page title uses `|`** (`pageTitle()`: `Blog | Parindra Gallage`), the same mark as the home page. Owner chose it over keeping `—` on sub-pages.
- **SENT is its own record** (`SentReply`, collection `sentreplies`), like a mail client's Sent folder: deleting an inbox message **keeps** what was sent to it (owner: "keep them in sent"). Each row copies who, subject, words AND the message it answered, so it reads alone. Rejected: keeping replies inside `Contact` (a delete took them with it).
- **A reply is recorded only AFTER the email service accepts it.** A failed send records nothing. Sent-but-not-recorded answers **200 with `recorded: false`** and the panel says "REPLY SENT, but it couldn't be saved to SENT. Don't send it again." — never "not sent" (the owner would send twice).
- **One source:** the inbox's `replies` come from SENT (`contactController.withReplies`); a row's PF-153 `replies` copy is dropped on read. Migration 016 copied them (EXPAND); unsetting `contacts.replies` is the CONTRACT step, a release later.
- **Deleting SENT is permanent, behind the shared `ConfirmDialog`** (owner: "I want to delete them in my site"; industry: explicit, irreversible confirm). No Trash folder — every other admin delete is permanent behind a confirm. The confirm says the email received **can't be unsent**. Bulk = on-screen ticks only (PF-153's rule). The inbox's delete confirm adds "Your replies stay in SENT." when there are any.
- **INBOX | SENT is in the address** (`?box=sent`, `&sent=<id>` for the big view); a reload on it opens Messages; leaving Messages clears it (`AdminPage`).
- **Backup v4** carries `sentReplies`; restore MERGES them like messages, keyed by message + sent time (so an upgraded v3 file's replies, given fresh ids, don't double migration 016's). The 3→4 step turns a v3 file's `messages[].replies` into SENT rows.
- **Messages panel dot 7 px** ("a tiny bit" smaller; `panels/messageDot.js`); the sidebar and Overview keep `UnreadDot`'s 8 px. The glow keyframe is shared site-wide and unchanged.
- **/privacy changed with the behaviour:** a reply's copy is kept with the visitor's name, address and the message it answers, until deleted, separately from the message.
- **Version 1.0.0** (`frontend/package.json`; backend already 1.0.0), `CHANGELOG.md` (Keep a Changelog), `docs/RUNBOOK.md` in the repo beside the code. The owner creates the `v1.0.0` tag.
- **/certificates holds its grid while loading** (owner 2026-11-07: "do it in proper way" → industry standard): three `aria-hidden` placeholder cards built from the real card's classes (`.card` + `.frame` + `.cardBody`, body `min-height: 100px`), as /projects and /blog. Layout shift 0.928 → 0.073, measured locally with real throttling. The remaining 0.07 is the count + tag row appearing in the header (same as /projects); left.
- **The splash is NOT changed.** The first Lighthouse run's 45 on the phone home page was a one-off; repeat runs scored 92 and 97 (TBT 30–50 ms). Rule from this: judge Lighthouse by several runs and the median, never one.
- **`ProjectCard` `titleAs`** (default `h3`; `/projects` passes `h2`): headings follow the page's order (Lighthouse heading-order, WCAG 1.3.1). No visual change: styling is by class.

## PF-152 — API documentation (owner, 2026-12-18)

- **Swagger UI, read-only** at `/api/docs` (owner chose it over Redoc: the best-known page; `swagger-ui-dist`). "Try it out" OFF (`supportedSubmitMethods: []`) — sending requests is Postman's job. Self-hosted files (helmet CSP `script-src 'self'`), never a CDN; only the 3 files the page needs are served.
- **ALL routes documented, admin ones with a padlock** (owner chose it over public-only): the repo is public, so the route list is no secret; security never relies on hiding addresses.
- **Postman collection GENERATED** from the spec (owner) by our own `scripts/build-postman.js`, committed, and a test fails when it is stale. Postman's converter (`openapi-to-postmanv2`) was rejected: 4 high audit advisories would fail CI. The old hand-made folder is gone.
- **Design-first, hand-written `openapi.yaml`** is the single source of truth: express-validator can't generate a spec. Every change to a route changes the spec in the same commit.
- **One path name per position:** Blog/Projects `GET /{id}` takes the slug, writes take the id — OpenAPI forbids `/{slug}` and `/{id}` at the same place; the op's description says so. Never "fix" it into two paths.
- **Public ops declare `security: []`** explicitly; `bearerAuth` exactly where `protect` runs (guarded both ways).
- Spec examples: `example.com` addresses and fake ids only (guarded).
- **Routers: mounted BY NAME in `app.js`, one line each — REVERSES PF-152's loop** (owner, 2026-12-18). PF-152 put every router in `routes/index.js` `MOUNTS` and had `app.js` loop over it, so the docs guard and the server read ONE list. **Why it was reversed:** CodeQL cannot follow `for (const [path, router] of MOUNTS) app.use(path, router)` back to `app.use(globalLimiter)`, and raised 120 high `js/missing-rate-limiting` alerts on routes that were limited all along (live `ratelimit-policy: 100;w=900`). **Now:** `MOUNTS` stays as the guard's list; a router lives in TWO places, and `openapi.test.js` fails unless app.js mounts exactly those routers, at the same paths, in the same order (mutants: wrong path, swapped order, extra router, dropped line — all caught). Never "simplify" app.js back into a loop.
