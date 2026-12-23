# Sprint log — Portfolio Revolution, Phase 2

Split out of `.claude/CLAUDE.md` on 2026-09-02 so the always-loaded
instructions stay scannable. This is the ticket-by-ticket record: what each
`PF-NN` built, the sprint gate results, the re-pointing pass, and the
owner-requested revision passes. Read on demand.

CLAUDE.md keeps a compact **Project state** summary; the detail is here.

Cross-references written inside these entries — "see Silent failures", "see
Locked decisions", "the PF-88 entry above" — now resolve to:
- `.claude/silent-failures.md`
- `.claude/locked-decisions.md`
- elsewhere in *this* file, for `PF-NN` entries

## Index

**Fastest lookup is grep, not scrolling** — every ticket entry contains its
own key:

```bash
grep -n "PF-86" .claude/sprint-log.md          # one ticket, everywhere it is mentioned
grep -n "BlogSection" .claude/sprint-log.md    # every ticket that touched a file
grep -n "^### \|^\*\*Built by" .claude/sprint-log.md   # all entry headings
```

| Ticket | What it built | Section |
| --- | --- | --- |
| PF-75 | page shell, ambient scaffold, splash gate | Built by PF-75 |
| PF-78 | splash + the readiness gate going live | Built by PF-78 |
| PF-79 | navbar, scroll progress, mobile nav, `--header-h` | Built by PF-79 |
| PF-80 | hero + marquee strip | Built by PF-80 |
| PF-81 | About — parallax, stats, outline type | Built by PF-81 |
| PF-82 | Skills, API-wired + migration 004 | Built by PF-82 |
| PF-83 | reduced-motion + a11y pass, SkipLink | Built by PF-83 |
| PF-85 | Projects + the card-background bridge, CORS | Built by PF-85 |
| PF-86 | Blog teaser | Built by PF-86 |
| PF-87 | Contact + the résumé subsystem's first frontend | Built by PF-87 |
| PF-88 | Footer (+ the 2026-08-25 revisions that undid much of it) | Built by PF-88 / PF-88 revisions |
| PF-89 | Phase 1 cutover — three modules deleted | Built by PF-89 |
| PF-90 | responsive + state audit; the `backdrop-filter` defect | Built by PF-90 |
| PF-92 | Sprint 12 gate — first unproxied production verification | PF-92 — the Sprint 12 gate |
| PF-93 | Reveal entrance regression — all deletions | Built by PF-93 |
| PF-94 | `ScrollToHash` quiescence poll | Built by PF-94 |
| PF-95 | `publishedAt`, real reading times, migration 005 | Sprint 13 |
| PF-107 → PF-121 | Admin panel rebuild — shell, login, six panels, media pipeline, session + Google auth, `:root` deletion, parity audit, security | Sprint 14 |

**⚠️ SPRINT 13 IS CLOSED AND MERGED** — PR #7, 2026-09-07T18:06Z, `9b2a1ad`.
All twelve tickets (PF-95 → PF-106) shipped; `sprint-13-blog` has zero
unmerged commits.

**⚠️ SPRINT 14 IS CLOSED AND MERGED** — PR #29, 2026-10-14T18:35Z, merge
commit `d243464`. PF-107 → PF-122 all shipped (PF-122 absorbed into PF-119);
Jira sprint completed by the owner 2026-10-15. Close entry: **Sprint 14 closed —
PF-121** (end of the ticket entries). The plan is in **Sprint 14 → The plan** and
`new mds/E9/PF-107-121-sprint-14-plan.md`. **Next: Sprint 15** (planned, not
started); GitHub Flow from here on.

**⚠️ SPRINT 15 IS CLOSED** — owner, 2026-11-04. PF-123 → PF-125 and PF-127 → PF-144 shipped
(PF-139 = the owner's epic, PF-140 passkeys → Sprint 16 after the domain). Last PR #81 (PF-138),
merge commit `a5acdb0`. Close entry: **Sprint 15 closed — PF-138** (end of the file).
**Next: Sprint 16, the FINAL sprint** (plan: `new mds/Sprint 15/PF-123-138-sprint-15-plan.md`,
"Sprint 16").

| Ticket | Pts | Inherits |
| --- | --- | --- |
| PF-96 | 8 | the `insertMany` ordering bug + `updatePost`'s middleware bypass |
| PF-97 | 5 | `POST /api/blog` still requiring Phase 1's `content` field |
| ~~PF-98~~ | 10 | ✅ **BUILT 2026-09-05.** `/blog` has a route. ⚠️ The "fourth pill variant" warning was about the TEASER's pill — `/blog` needed a fifth and sixth |
| ~~PF-99~~ | 8 | the EMAIL ME removal — ✅ **BUILT 2026-09-06** |
| ~~PF-100~~ | 3 | three measured contrast failures, raised in PF-91 — ✅ **BUILT 2026-09-07**. ⚠️ The inherited framing ("Phase 1 token work") was WRONG; see the plan entry |
| ~~PF-101~~ | 6 | the `sweep` keyframe, parked here by owner decision — ✅ **BUILT 2026-09-07**. ⚠️ Its written scope named neither the reading view nor the 404, and missed TWO pre-existing defects it had to fix |
| ~~PF-102~~ | 8 | the five-command gate — ✅ **BUILT 2026-09-07**. ⚠️ It is SIX commands: the documented gate omits `test:coverage` and CI runs it |

Non-ticket sections worth knowing exist:

| Section | Why you would want it |
| --- | --- |
| **Outstanding work** | everything deferred deliberately — read before assuming something is a new bug |
| **Infrastructure** | the four databases, credential rotation, the Cloudinary production gap |
| Mobile pass · Footer revisions · Link icons | owner-requested work no ticket number leads to |
| Re-pointing (PF-84) | the Jira-vs-reality estimate table |

---

## Project state

Phase 1 (PF-1 → PF-51) complete. Sprint 9 (PF-52, PF-59 → PF-65) complete and
merged — the API serves every field Phase 2 requires.

**Sprint 10 — Epic E6 Design System Foundations (PF-66 → PF-74) is complete**,
branch `sprint-10-design-system`, PR #4 into `master`, CI green. Everything
Sprint 11 needs is in this file — the ticket table below, the Sprint 11 section,
and the "what's ready to build with" list. There is no separate retrospective
document; do not link to one.

| Ticket | Work | Status |
| --- | --- | --- |
| PF-66 | E2E database isolation | ✅ |
| PF-67 | Design token stylesheet | ✅ |
| PF-68 | Font pipeline | ✅ |
| PF-69 | Keyframe library | ✅ |
| PF-70 | Tailwind theme wiring | ✅ |
| PF-71 | FOUC guard | ✅ |
| PF-72 | ThemeProvider | ✅ |
| PF-73 | MotionProvider | ✅ |
| PF-74 | Motion primitives | ✅ |
| PF-75 | Page shell + ambient scaffold + splash gate | ✅ |
| PF-76 | GalaxyCanvas — star field + cursor web | ✅ |
| PF-77 | Grain overlay + cursor glow | ✅ |
| PF-78 | Splash | ✅ |
| PF-79 | Navbar, scroll progress, mobile nav | ✅ |
| PF-80 | Hero + marquee strip | ✅ |
| PF-81 | About — parallax, stats, outline type | ✅ |
| PF-82 | Skills — wired to the API | ✅ |
| PF-83 | Reduced-motion + a11y pass | ✅ |
| PF-84 | Sprint 11 gate, PR, close | ✅ |

Numbering note: six Jira epics were created after PF-52, consuming keys
PF-53–PF-58. The jump from PF-52 to PF-59 is intentional.

**⚠️ Before cutting any sprint branch, confirm the previous sprint's PR
actually merged** — `gh pr view <N> --json state,mergedAt`. Branch too
early and none of the previous sprint's primitives exist on the new
branch, and the first import fails. This was written for Sprint 11
against PR #4, and it still applies: **Sprint 12 branches from `master`
at `b8cef24`**, the PR #5 merge, which is verified below. Check, don't
assume.

### Sprint 11 — Epic E7, Main Page Rebuild (`PF-55`)

Branch `sprint-11-main-page`. First sprint where the site visibly becomes the
Phase 2 design rather than just having the vocabulary to build it with.
**Scoped to chrome + Hero → Skills only** — Projects, Blog, Contact, Footer,
and the full responsive audit are Sprint 12. Splitting here, at the hero
marquee, keeps the riskiest work (two canvases, a splash sequence) from
competing for attention with straightforward section transcription.

| Order | Ticket | Title | Points | Depends on | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | PF-75 | Page shell + ambient layer scaffold | 5 | — | ✅ |
| 2 | PF-76 | GalaxyCanvas — star field + cursor web | 8 | PF-75 | ✅ |
| 3 | PF-77 | Grain overlay + cursor glow | 3 | PF-75 | ✅ |
| 4 | PF-78 | Splash | 4 | PF-74, PF-75 | ✅ |
| 5 | PF-79 | Navbar, scroll progress, mobile nav | 5 | PF-75 | ✅ |
| 6 | PF-80 | Hero + marquee strip | 8 | PF-74, PF-78 | ✅ |
| 7 | PF-81 | About — parallax, stats, outline type | 5 | PF-74, PF-80 | ✅ |
| 8 | PF-82 | Skills | 3 | PF-81 | ✅ |
| 9 | PF-83 | Reduced-motion + a11y pass | 3 | all | ✅ |
| 10 | PF-84 | Sprint gate, PR, close | 2 | all | ✅ |

46 points. PF-75 carries 5, not 3 — it now includes the splash-readiness gate
(see the silent-failure entry below), pulled forward from PF-78 so the primitive
change lands in a low-stakes ticket instead of the same one building the splash
animation. PF-78 drops from 5 to 4 accordingly: it only has to call `setReady()`
at the right two moments, not build the plumbing.

That last sentence turned out to understate PF-78. It called `setReady()` once,
not twice — the `setReady(false)` half moved into `SplashProvider`'s new
`initialReady` prop, because calling it from the splash's own mount effect is a
render too late (see the race in `providers/SplashProvider.jsx`'s doc comment).
Full markup transcription plus timer choreography plus that provider change put
it closer to 7 points than 4. The table above still reads 4, which is what Jira
has; re-point it there if you want the two to agree.

**Sprint 11 — Epic E7 Main Page Rebuild (PF-75 → PF-84) is COMPLETE and
MERGED.** PR **#5**, merged into `master` on **2026-08-19**, merge commit
**`b8cef24`**. The site visibly is the Phase 2 design from the header
through Skills.

`sprint-11-main-page` has been **deleted on the remote**, matching Sprint
10's pattern — `origin` now carries `master` plus the archived
`sprint-2` … `sprint-8` branches and nothing else. Local copies of
`sprint-9`, `sprint-10` and `sprint-11` still exist with `[gone]`
upstreams; deleting them is housekeeping, not state anyone depends on.

**Sprint 12 branches from `master` at `b8cef24` or later.** Everything in
this file's "ready to build with" lists is on `master` now, so a Sprint 12
branch cut from it inherits all of PF-66 → PF-84. There is no equivalent
of Sprint 10's "confirm PR #4 merged first" warning to repeat here — PR #5
is merged and verified above.

**The PF-84 gate, run fresh on 2026-08-19** — not aggregated from the
individual ticket reports, per the ticket's own instruction:

| Check | Result |
| --- | --- |
| Frontend suite (`vitest --run`) | **403 passed / 403**, 35 files |
| Backend suite (`npm test`) | **211 passed / 211**, 21 suites |
| Lint (`eslint src --max-warnings=0`) | **exit 0**, zero errors, zero warnings ⚠️ |
| Production build (`vite build`) | **succeeds**, 214 modules, 47.13 kB CSS / 412.99 kB JS |
| E2E (`npm run test:e2e`) | **22 passed / 22** — after the fix below; it was **4 failed / 20** |
| Re-run on `master` post-merge (b8cef24) | 403 · 211 · lint 0 · build ok · E2E **21 passed + 1 flaky** ⚠️ |
| Commits on the branch | **25** ahead of `origin/master` |
| Diff vs `origin/master` | 67 files, +9821 / −873 |
| Working tree | clean |

The one non-clean line in any of that is Jest's post-teardown
`ReferenceError` from `health.test.js`. It prints *after* "21 passed" and
is the known open-handle artifact, not a failure — the suite exits 0.

⚠️ **The lint row is accurate about what was run and misleading about what
it proved.** `eslint src` never touched the frontend's root config files,
and `vite.config.js` carried a live `no-undef` throughout — found
2026-08-21. Nothing above is wrong; the scope was just narrower than "exit
0, zero errors" reads. **CI was equally blind** — it runs `npm run lint`,
which was that same command — so this did not show up as a CI failure and
could not have. Fixed in PF-93; full account in Silent failures, including
why the gate should name the script rather than a path from now on.

**⚠️ The gate as the PF-84 ticket specifies it MISSES the E2E suite, and CI
runs it.** The ticket's Step 1 lists four commands — frontend `vitest`,
lint, `vite build`, backend `npm test`. None of them is `npm run test:e2e`,
and `npm test` does not chain to it (`frontend/package.json` has `test:e2e`
as its own script). So the first PF-84 gate came back fully green and CI
then failed with **4 E2E failures**. Run all five, not the ticket's four.

**What the four were: Phase 1 assertions against the Phase 2 page**, not a
regression. PF-80 replaced the hero six days earlier and nothing updated
`e2e/`:

| Spec | Asserted | Reality after PF-80 |
| --- | --- | --- |
| `homepage.spec.js:13` | heading `/Parindra\s+Chameekara/i` | the Phase 2 H1 is **Parindra Gallage** |
| `homepage.spec.js:24` | `.animate-blink` | the typewriter is **gone** — `useTypewriter` is orphaned |
| `homepage.spec.js:28` | `$ docker compose up --build` | `TerminalWindow` is **gone**, also orphaned |
| `navigation.spec.js:40` | heading `/Parindra\s+Chameekara/i` | same H1 change |

**This is the dead-code entry below, seen from the other side, and it is
worth reading as a pair.** That entry says a green unit suite hides dead
code because the test imports the module directly. `useTypewriter`'s four
unit tests are still green *today*, for exactly that reason. The E2E specs
are the tests that could not be fooled — they drive the real page, so they
went red the moment the feature left. **Unit-green + E2E-red is the
signature of a removed feature whose tests were not cleaned up**, and it is
the opposite diagnosis from unit-red, which means broken code.

The fix, in `e2e/homepage.spec.js` and `e2e/navigation.spec.js`:

- **Both heading regexes → `/Parindra\s+Gallage/i`.** The `\s+` is
  load-bearing and not merely inherited from the old assertion: the H1 is
  two block-level spans, so `textContent` reads `"ParindraGallage"` with no
  space at all, while the **accessible name** — which is what
  `getByRole(…, { name })` matches — has one. A test written against
  `textContent` would need `/ParindraGallage/`; one written against the role
  needs `\s+`. Verified both ways in a browser.
- **The two removed-feature tests are REPLACED, not deleted** — role pills
  plus the LOUD CTA, and the marquee strip. Deleting them would have quietly
  dropped the hero's E2E coverage to a single heading assertion.
- **Two new tests cover the splash, which had none** — that it mounts on a
  plain `/` and lifts on its own, and that `?nosplash` skips it. Both were
  mutation-tested (point the first at `?nosplash`, the second at `/`); both
  fail as they should.
  ⚠️ `/Booting portfolio/i` is the only safe splash locator. The splash's
  last boot line is "● Welcome — let's build something loud!" and the hero's
  own CTA reads "Let's build something LOUD!", so `/build something loud/i`
  matches **two** elements mid-splash and a strict locator throws.
- **`homepage.spec.js`'s `beforeEach` now loads `/?nosplash`.** Without it
  every test in the file waits out the full ~5.65s splash before it can
  click anything — Playwright's actionability check will not click through
  a z-index-100 overlay, so it retries until the splash unmounts. That alone
  took the whole suite from **2.1m to 1.2m** while adding two tests.
  `navigation`, `contact` and `admin` still load a plain `/`; they were
  green and were left alone.

Note `toBeVisible()` does **not** check occlusion — an element fully covered
by the splash still reports visible, since Playwright tests bounding box and
`visibility`, not what is painted on top. That is why the heading assertions
failed with "element(s) not found" rather than a timeout, and it is the same
blind spot the splash-readiness gate exists for.

**⚠️ There was a FIFTH stale Phase 1 E2E test, and it is still in the tree.**
It did not appear in the four CI failures because it does not fail — it
passes while asserting nothing. Found on 2026-08-19 by re-running the suite
on `master` after the merge, where it surfaced as `1 flaky`:

```js
test('"Get In Touch" CTA scrolls to contact section', async ({ page }) => {
  await page.click('text=Get In Touch');
  await page.waitForTimeout(800);
  await expect(page.locator('#contact')).toBeInViewport();
});
```

Phase 1's hero had `<a href="#contact">Get In Touch</a>`. **PF-80 deleted
it**, so `text=Get In Touch` now resolves to the Contact section's own
`<h2>`. Measured, not reasoned:

| Probe | Result |
| --- | --- |
| matches for `text=Get In Touch` | 1 — an **`<h2>`**, `href=null`, not inside an `<a>` |
| `location.hash` after the "click" | **`""`** — the app never navigated |
| `scrollY` 0 → | **4786**, entirely from Playwright's actionability auto-scroll |
| same assertion with **no click at all** | **passes** |

So the test asserts that *Playwright scrolls an element into view before
clicking it*, which is Playwright's own documented behaviour and true of
every element on every page. **It cannot fail for a product reason**, and it
would keep passing if `#contact` were deleted from the hero's CTAs entirely
— which is exactly what happened.

**Why it only became flaky now.** Before PF-84, the splash blocked the click
for ~5.65s, and that incidental delay was long enough for the two large hero
images (1.4MB + 2.3MB) to finish loading and the layout to settle. `?nosplash`
removed the delay, so the auto-scroll now races image-driven layout shift and
`#contact` sometimes lands just outside the viewport. **The flake is the
symptom; the vacuous assertion is the defect**, and it predates this sprint.

Note `"View My Work"` in the test above it is **not** the same problem — the
Phase 2 hero really does render `VIEW MY WORK →` as `<a href="#projects">`,
so that one exercises a real CTA. Only the Contact one fell through.

**Not fixed here.** The fix belongs in a Sprint 12 ticket alongside the
Contact rebuild, because the honest replacement is to click a real Phase 2
CTA — `DOWNLOAD CV` or `Let's build something LOUD!`, both `href="#contact"`
— and Contact is Sprint 12's section. Left in place deliberately rather than
patched blind; it is on the Outstanding work list.

**Live spot-checks, measured in Chromium against the production build**, not
read off the stylesheets. Served from `dist/` behind a same-origin proxy to
the real backend, because `.env.production`'s API host is still the Railway
placeholder (see Outstanding work) and a plain `vite preview` would have had
every fetch fail:

| Check | Result |
| --- | --- |
| `--header-h` vs rendered header | token `71px` · measured **71px** |
| `scroll-margin-top`, all 3 sections | **71px** each — the `[id]` cascade trap has not crept back |
| EX1 cursor web | `WEB_LINK_PX` **105**, `WEB_ALPHA` **0.065** (see the ⚠️ below) |
| EX2 splash scan lines | **12** CSSAnimations in the splash, **0** named `scanline` |
| EX3 splash timing | first tick **3%** unpadded · exactly **29** ticks · bar full **~4523ms** · exit 4500ms · unmount **~5690ms** |
| EX4 smooth scroll | root `scroll-behavior: smooth` with motion allowed |
| EX5 section washes | Hero + Skills both `background-image: none`, `rgba(0,0,0,0)` |
| EX5 card surfaces survive | Skills card still `rgba(20,33,61,.52)` |
| EX6 hero parallax grid | 0 `.parallaxGrid`, 0 elements tiled at 74px, 0 `[data-para]` in the hero |
| EX7 About caption | absent; the gradient `.portraitFade` still present |
| EX8 light bridge scope | `#projects` → `--text-primary: #0b1220`, `--accent: #7e4800`; `:root` still `#f1f5f9` |
| EX8 `/admin` + `/admin/login` | both still `#f1f5f9` / `#818cf8` — **the exclusion holds** |
| EX9 stat labels | dark `rgb(147,160,184)` (`--muted`) · light **unchanged** at `rgb(79,93,118)` |
| Skills from the API | 5 category cards, **26** pills |
| Hero chips | **10**, all ten float durations distinct, **0** overlapping pairs at 1440px |
| Marquee band | `offsetHeight` **52px** (rect 82px — rotated, expected), full-bleed, no max-width |
| Ambient z-order | canvas 0 · glow 1 · header 60 · grain 70 (opacity 0.42) · splash 100 · skip link 200 |
| Splash gate | mid-splash **0/38** reveals fired; **20/38** after it lifts |
| Reduced motion | `data-motion=reduced` · root `scroll-behavior: auto` · no splash · **0** rAF in an idle second · **0** `getAnimations()` · no parallax |
| Keyboard order | skip → logo → ABOUT/SKILLS/PROJECTS/BLOG → CONTACT → toggle → ADMIN — exactly as specified |
| Focus rings | present on all 10 stops; pill radii still **999px** while focused |
| Mouse click | `:focus-visible` false, no ring |
| Skip link | parked `top: -900px` → focused `top: 16px`, `fixed`, z-200, topmost **over the splash**, `--accInk` ring, no viewport yank from mid-page |
| Mobile overlay | 8 focusables, Tab never leaks, focus blurred to `<body>` is pulled back, Escape returns focus to the hamburger |
| Headings / images | 1×H1, 5×H2, 8×H3, **0** level skips · **0** `<img>` without `alt` |
| Built bundle | 36 `@keyframes` defined, 19 referenced, **0 unresolved**; **0** `*.module.css` names a keyframe |

**⚠️ The PF-84 ticket's own inventory is stale in three places.** Recorded
because the ticket says to verify its list rather than trust it, and doing
so found these:

1. **Cursor web is 105 / 0.065, not the ticket's "130 (not 150), 0.14".**
   The ticket lists the *first* reduction; there were two, and Locked
   decisions has carried the table since 2026-08-17.
2. **"Splash duration extended to 4.5s" is backwards.** `SPLASH_MS` is
   4500 against the prototype's 4600 — very slightly **shorter**. The
   ticket's Step 0 states it correctly and its PR template does not.
3. **Its silent-failure list names two things CLAUDE.md never recorded** —
   see the two new entries at the end of Silent failures. That is exactly
   the "a fifteenth one was never written down" case the ticket warned
   about, and it turned out to be real.

### Sprint 12 — Main Page Completion, COMPLETE and MERGED

**PR #6, merged into `master` on 2026-08-30, merge commit `79835e0`.**
Verified with `gh pr view`, not assumed. Branch
`sprint-12-main-page-complete`, cut from **local** `master` at `c5669e5`.
Scope: **Projects, Blog teaser, Contact, Footer, then the Phase 1 homepage
cutover and a full responsive + a11y audit.** PF-85 → PF-92, plus PF-94.

**Sprint 13 branches from `master` at `79835e0` or later.** Confirm the
merge before cutting — `gh pr view 6 --json state,mergedAt` — for the
reason the Sprint 10 warning gives: branch too early and none of this
sprint's primitives exist on the new branch.

| Ticket | Work | Status |
| --- | --- | --- |
| PF-85 | Projects section, API-wired | ✅ |
| PF-93 | Reveal entrance regression — withdraw the hover deviation | ✅ |
| PF-86 | Blog teaser (Field Notes), API-wired | ✅ |
| PF-87 | Contact section, API-wired, résumé link | ✅ |
| PF-88 | Footer, API-free, REPLAY INTRO live | ✅ |
| PF-89 | Homepage Phase 1 cutover | ✅ |
| PF-90 | Responsive + **state** audit, both themes | ✅ |
| PF-91 | Accessibility & contrast pass | ✅ |
| PF-94 | `ScrollToHash` lands 115px low off-home — **found BY the gate** | ✅ |
| PF-92 | Sprint gate, PR, close | ✅ |
| — | **Sprint 13 prep — navbar rework + 2 removals** (2026-08-22) | ✅ |
| — | **Link icons + live dot + band slowdown + hero de-mist** (2026-08-29) | ✅ |

**Sprint 13 prep landed on this branch, unticketed and owner-directed
(2026-08-22).** It is recorded here because it is real shipped work that
no ticket number will lead anyone to. Full reasoning lives in Locked
decisions — the five entries under the frozen-design banner — and this is
only the file map.

```
frontend/src/
  utils/nav.js                          NEW  navModel(), isBlogPath(), HOME
  utils/__tests__/nav.test.js           NEW  6 tests
  utils/theme.js                        − themeModeLabel()
  utils/__tests__/theme.test.js         − its 2 tests
  components/layout/
    ScrollToHash.jsx                    NEW  react-router has no hash scroll
    Navbar.jsx  + .module.css           route-aware; ADMIN as quiet chrome
    ThemeToggle.jsx + .module.css       44×44 sun/moon icon button
    __tests__/ScrollToHash.test.jsx     NEW  9 tests
    __tests__/Navbar.test.jsx           + 12 tests
    __tests__/ThemeToggle.test.jsx      rewritten, 16 tests
  pages/HomePage.jsx                    mounts <ScrollToHash /> INSIDE SplashProvider
  pages/__tests__/HomePage.test.jsx     + MemoryRouter (see below)
  components/sections/
    BlogSection.jsx + .module.css       − the ghost numeral
    __tests__/BlogSection.test.jsx      3 absence guards replace 1 presence guard
frontend/e2e/navigation.spec.js         + 4 tests
```

**⚠️ `HomePage` now requires a Router context.** It mounts
`<ScrollToHash />`, which calls `useLocation()`. In the app it has always
been inside `App.jsx`'s `<BrowserRouter>`, so nothing changed there — but
`HomePage.test.jsx` stubs every section and therefore never needed a
router before. It now wraps in `MemoryRouter`. A test rendering `HomePage`
bare fails with "useLocation() may be used only in the context of a
<Router> component", which reads like a routing bug and is not one.

**Two passes, same day.** The owner reviewed the first live and asked
for three changes: header full-bleed (logo further left, ADMIN further
right), the divider right of the toggle removed, and the toggle to glow
like a sun in dark theme while darkening on hover in light. All three are
folded into the Locked-decisions entries above, including the two places
where the second pass **reversed** the first — the header max-width and
`.adminDivider`. Both are recorded as reversals rather than silently
swapped, because each was built for a stated reason that no longer holds.

**The gate, run fresh after the second pass:** 539 frontend / 242 backend
/ lint exit 0 / build 218 modules / **26 E2E**. Header re-measured at
**71px** after each pass. Nineteen mutations across the new guards, all
caught.

**PF-93 was inserted ahead of PF-86 deliberately.** It blocks PF-86/87/88:
all three are `Reveal`-heavy, and every one of them would have asked "how
do I give this card a hover transition?" and got the wrong answer straight
out of this file. Five edits, all deletions, plus the standing rule that
replaces the gate. Full record in Silent failures and Locked decisions.

**⚠️ The pre-flight for this sprint found the note that used to be here was
wrong in BOTH directions**, so it is corrected rather than deleted — the
claim was that "three of the four sections Sprint 12 builds (Projects,
Blog, Contact) still carry Phase 1 washes":

- **Projects never had one**, in either phase. The prototype's
  `<section id="projects">` (line 309) declares only `position` and
  `padding`, and Phase 1's declared only `padding`.
- **Blog's and Contact's were already removed** by the 2026-08-18 wash
  removal — which the Locked-decisions table in this same file records.
  Measured: `grep -n 'linear-gradient\|radial-gradient'` over
  `ProjectsSection.jsx BlogSection.jsx ContactSection.jsx` returns **zero**.

What IS true is that **the Phase 2 prototype gives Blog, Contact and the
footer a section background** — so PF-86/87/88 each have one to transcribe,
and then to leave out under the wash-removal decision. Grepped separately,
as that entry insists:

| prototype | line | background |
| --- | --- | --- |
| `#projects` | 309 | **none** |
| `#blog` | 414 | `linear-gradient(180deg,rgba(var(--gnd),.3),rgba(var(--ftr),.68) 50%,rgba(var(--gnd),.3))` |
| `#contact` | 489 | `radial-gradient(100% 80% at 50% 0%,rgba(var(--srf),.8),rgba(var(--gnd),.6) 70%)` |
| `<footer>` | 543 | `linear-gradient(180deg,rgba(var(--gnd),.4),rgba(var(--ftr),.86))` |

The separate-grep discipline still earned its keep: `background-size`
whole-file returns **7** matches, and four of them are the project cards'
`data-cardbg` layers, which a `background:` grep misses entirely. See the
PF-85 entry.

Still to triage before PF-87: the résumé subsystem's fate. The CORS
allowlist question was **decided and shipped in PF-85** (see below).

There is **no separate Sprint 11 retrospective document**, matching Sprint
10's rule. That section is the record; do not link to one.

### Sprint 14 — Epic E9, Admin Panel Rebuild. Branch `sprint-14-admin_page_rebuild`, cut from local `master` at `d5cd8bd`

PR #7 confirmed merged before planning (`gh pr list` → `MERGED`,
2026-09-07T18:06Z, `9b2a1ad`), and `sprint-13-blog` confirmed to have **zero**
unmerged commits (`git log origin/master..HEAD` empty), per the standing rule.
⚠️ **The branch was cut by the owner on 2026-09-13 as
`sprint-14-admin_page_rebuild`** — NOT the `sprint-14-admin` this plan
predicted — from `d5cd8bd`, not the predicted `9b2a1ad`. `d5cd8bd` is a later
commit on `master` (the sprint-log numbering fix), so the base is a superset
and nothing is missing. Upstream verified: reflog reads `Created from HEAD`, so
it never inherited `autoSetupMerge`, and `branch.<name>.merge` resolves to
itself. **A bare `git push` lands on the branch, not on `master`** — the PF-75
failure mode is not live here.

#### The plan — 9 Sep → 22 Sep, 15 items, 103 points · 🔒 LOCKED 2026-09-08

Authored by me from the owner's stated plan on 2026-09-08, per the ticket
workflow that applies from PF-96 onward, and **locked by the owner the same
day at full scope**.

**The ticket set with full scope, traps and acceptance for each lives in
`new mds/E9/PF-107-121-sprint-14-plan.md`.** This section is the index and the
record; that file is the sprint's authority.

> **Sprint goal.** The admin panel is a Phase 2 surface — readable in both
> themes, styled like the rest of the site, and safe to sign into and leave a
> session in — the last Phase 1 stylesheet is deleted, and every piece of
> content the public site renders, images included, is managed from it and
> provably matches what the panel shows.

| Ticket | Title | Pri | Pts | Board | Real |
| --- | --- | --- | --- | --- | --- |
| ~~PF-107~~ | Admin design foundations — shell chrome, token layer, shared patterns | Highest | 8 | To Do | ✅ **BUILT 2026-09-12** |
| ~~PF-108~~ | Session handling — validate on entry, refresh, clean expiry | Highest | 8 | To Do | ✅ **BUILT 2026-09-16** — re-decided mid-ticket, see entry |
| ~~PF-109~~ | `/admin/login` rebuilt in Phase 2 | High | 5 | To Do | ✅ **BUILT 2026-09-16** — background re-decided, see entry |
| ~~PF-110~~ | `GET /api/dashboard/stats` + Overview panel rebuild | High | 5 | To Do | ✅ **BUILT 2026-09-16** — see entry |
| ~~PF-111~~ | Media pipeline — `publicId` everywhere, hard-delete on replace | Highest | 8 | To Do | ✅ **BUILT 2026-09-23** — ⚠️ scope GREW: delete-on-record-delete too, see entry |
| ~~PF-112~~ | About panel — rebuild, portrait upload, résumé card | High | 8 | Done | ✅ **BUILT 2026-09-25** (row was stale until 2026-10-14) — see entry |
| ~~PF-113~~ | Projects panel — rebuild, background image + opacity, tech chip picker | High | 8 | To Do | ✅ **BUILT 2026-10-03** — ⚠️ scope widened: project DRAFTS + REVERT (owner), upload-only background; ~12 pts, see entry |
| PF-114 | Skills panel — rebuild + editing | Medium | 5 | Done | **BUILT 2026-10-05** — scope ~14 pts (owner): edit incl. level, level dots, owner-managed sections, drag-and-drop |
| ~~PF-115~~ | Blog + Messages panels restyled | Medium | 5 | Done | ✅ **BUILT 2026-10-07** — ⚠️ scope widened (owner): Blog DRAFTS + REVERT, Messages STAR + SEARCH + filters; ~11 pts, see entry |
| ~~PF-116~~ | Phase 1 cutover — `:root` deletion, font cutover, admin light theme | Highest | 8 | Done | ✅ **BUILT 2026-10-08** — ⚠️ scope SHRANK: PF-107→115 had already cleared every admin consumer; one site-wide Phase 1 reader left (ErrorBoundary). ~4 pts, see entry |
| ~~PF-117~~ | Admin responsive + state audit, both themes | Medium | 6 | Done | ✅ **BUILT 2026-10-11** — audit found 8 defects incl. a data-loss path (About's empty form on a failed load); new shared `LoadError`; see entry |
| ~~PF-118~~ | Admin ↔ public-site parity audit | Highest | 8 | Done | ✅ **BUILT 2026-10-12** — field matrix + owner-approved wiring (timezone, hero intro, footer blurb, band + Contact intro follow availability) + 4 leftovers; see entry |
| ~~PF-119~~ | Google sign-in for `/admin` + production-standard auth | High | 8 | Done | ✅ **BUILT 2026-10-12** — auth code + PKCE, one-time handoff, two admin login addresses; ⚠️ ABSORBED PF-122 (owner); ~9 pts, see entry |
| ~~PF-120~~ | Security review and hardening | High | 5 | Done | ✅ **BUILT 2026-10-13** — 8 findings fixed (seed guard + break-glass `admin:password`, SPA CSP/headers, contact limiter, CORS 403, dead routes deleted, JWT alg pin, contact string check, dotted media keys); 9 accepted + recorded; see entry |
| ~~PF-121~~ | Sprint gate, PR, close | Highest | 8 | Done | ✅ **MERGED 2026-10-14** — PR #29, `d243464`; first pipeline deploy shipped a frontend with no API address (rolled back, fixed 2026-10-15); see "Sprint 14 closed — PF-121" |
| ~~PF-122~~ | Owner email address consolidation → `pcgallege@gmail.com` | Medium | 3 | — | ✅ **ABSORBED into PF-119 2026-10-12** (owner) — migrations 009 + 010 |

⚠️ **NUMBERING IS CONTIGUOUS — PF-107 → PF-121, NO GAPS.** Worth recording
because it nearly went the other way. The first draft ended at PF-118 (the
gate); three tickets were added mid-session and I moved the gate to PF-122
instead of renumbering them, leaving PF-118 unused — then justified it as *"a
gap is cheaper than a gate that does not sort last"*, which framed a choice
that did not exist. Contiguous numbering **and** a last-sorting gate were both
available. **The owner closed the gap on 2026-09-08.**

⚠️ **The reason it was fixed immediately rather than tolerated is the PF-103–106
precedent**: numbering churn there became permanent because, by the time anyone
looked, unpicking *"137 references"* was not worth it. Here it cost 9 note
deletions and 108 mechanical substitutions across 5 documents, with nothing on
the board and nothing in code. **The window for cheap renumbering closes the
moment the Jira tickets are created.**

⚠️ **103 points is ~1.6× the demonstrated velocity.** Sprint 13 shipped 65
(51 planned + 14 added mid-sprint); Sprint 11 shipped 46. A split to a Sprint
15 was offered with a clean line — the rebuild at 68 here, the new-capability
work at 35 there — and the owner **declined it**, locking full scope
deliberately. The concern is recorded, not withdrawn. **Mitigation: if the
sprint runs long, a CONTENT ticket slips (PF-114, PF-115) — never PF-120 or
PF-121.** In Sprint 13 the squeeze landed on the last two tickets, and here
those are the security pass and the gate, the two least safe things to rush.

#### PF-107 — Admin design foundations · ✅ BUILT 2026-09-12

**Report: `new mds/E9/PF-107-admin-design-foundations.md`.** 12 new files,
11 modified. Frontend 1107 tests (was 1069), lint clean, coverage
91.67/87.63/85.30/93.97, build clean, admin e2e 6/6.
`AdminBlogPanel.test.jsx` green **with no edits**, 47/47 — the stated
condition for the input/label migration counting as a restyle.

**The headline: `/admin` is readable in light theme for the first time since
PF-67.** Measured composited, one clean load per theme: **zero AA failures in
both**, against 1.11:1 body ink before. The mechanism was never a colour —
admin read Phase 1 token names, and `--bg` is the ONE name `tokens.css` also
declares, so the ground flipped with the theme and the ink did not. The
rebuilt shell reads no Phase 1 name at all, so both come from one stylesheet.

⚠️ **Light theme is still MIXED and that is the spine working, not a
regression.** Header/sidebar/footer are Phase 2; panel interiors stay Phase 1
until PF-110 → PF-115, and `:root` goes last in PF-116.

**Dark needed PF-91's substitution, applied not re-decided.** Six elements
failed AA in dark and zero in light — the same asymmetry PF-91 found.
`--muted2` → `--muted` and `--faint` → `--muted`, **dark-scoped**, winning on
specificity (0,2,1): ADMIN PANEL / email 4.29 → 7.23, MANAGE / nav icon /
count badge 3.36-4.30 → 7.25, copyright 3.56 → 7.68. Light re-measured
unchanged as the control.

**Four corrections to the sprint plan's own PF-107 section** — the code wins:
the `i.activeTab` line is **124, not 127**; the INPUT constants are at `:4`,
`:15`, `:35`, not `:3`/`:16`/`:36`; only `fadeIn` and `shimmer` carriers have
consumers here (aurora/sheen are PF-109's); and ⚠️ **`flt-admin` and
`drift-admin` have NO prototype source** — `Admin.dc.html` defines no
`@keyframes flt` or `drift`, so they were transcribed by symmetry and can
never acquire a consumer.

**The `i.activeTab` line was DEAD, not broken.** `NAV_ITEMS` entries are
`{ id, label, icon }`, so the clause evaluated `undefined === activeTab` six
times and the correct lookup behind the `||` produced the right title every
time. Deleted rather than repaired. ⚠️ **Mutation-proven uncatchable**: putting
it back left all 20 shell tests green, because dead code changes no behaviour.

**Two live defects fixed.** The mobile sidebar was unreachable — a `mobile`
state nothing ever set `true`, plus a media query sliding it off-screen below
768px, so admin had **no navigation at all on a phone**. And the header showed
a hardcoded the old demo address; `authService.getMe` had been written and
tested with **no caller at any layer** and this is its first consumer.

⚠️ **A THIRD defect was introduced by this ticket and caught only in the second
pass.** At 500px the header's flex row needed 534px against 492px: the email
and divider were crushed to width 0 and the theme toggle started at x=490,
off-screen and unreachable. **`document.scrollWidth === clientWidth` reported
the page as fine** — the overflow was inside the header's own row. Found by
looking at a screenshot, then measuring each child's rect. Fixed with
`flex-wrap: wrap` and hiding the spacer/email/divider below 899px; desktop
re-verified after.

**16 `onFocus`/`onBlur` handlers and 5 `outline: none` declarations deleted.**
All five copies of the `INPUT` constant suppressed the focus ring with nothing
put back — a real keyboard-accessibility hole, not untidiness. The shared
`.input` uses the repo's transparent-outline idiom (PF-87/PF-104).

**Mutation testing: 9 of 10 caught, control green before and after.** ⚠️ The
one that mattered most was the inverse case: `admin.module.css`'s own header
comment NAMES seven banned tokens in the prose explaining the ban, so a
raw-text guard would flag its own documentation. Parsing with **postcss**
correctly ignored the comment (mutation 3 passed) while still catching the real
declaration (mutation 2 failed). Same trap as the eight known blind guards,
running forwards.

⚠️ **E2E caught a removed feature whose test was not cleaned up** —
`admin.spec.js`'s `"View Site"` link is now the header's `↗ HOME` and the
footer's `← BACK TO HOME PAGE`. The old assertion was **confirmed failing
before** the rewrite, so the diagnosis was proven rather than assumed.
`exact: true` is load-bearing in the replacement: Playwright matches by
SUBSTRING, and `HOME` is inside `BACK TO HOME PAGE`.

#### PF-108 — Session handling · ✅ BUILT 2026-09-16 (re-decided 2026-09-16)

**Report: `new mds/E9/PF-108-session-handling.md`.** Backend 374 tests (was
352): `auth` 12 (was 10), new `session` 19, new `refreshLimiter` 1. Frontend 1142 (was
1107): new `services/__tests__/session` 7 + `api` 12, `ProtectedRoute` 6,
`SessionExpiryBanner` 9, `AdminLayout` +1. Lint clean. Five mutants killed
with a green control before and after.

**The headline: the design this ticket shipped is NOT the design it was
approved with, and the switch is measured, not argued.** The approved plan
(2026-09-13) was an httpOnly cookie delivered through a `vercel.json`
rewrite tunnel. Four days of measurement produced **three false negatives
and then one real negative**: (1) the production alias serves `master`, so a
sprint-branch change is invisible there and reads as a cache bug; (2) the
probe route was also absent from the production backend, so "no header" was
about to prove nothing; (3) preview deployments sit behind Vercel SSO, which
returns its OWN `Set-Cookie` (`_vercel_sso_nonce`) — a grep for the header
name reports success; (4, the real one) **a Vercel external rewrite does not
forward the destination's `Set-Cookie` at all.** Test B, owner's browser,
2026-09-16: `/tunnelprobe` → postman-echo 302 came back, `document.cookie`
on the frontend host `""`. Matches vercel/next.js#29488. And `vercel.app` is
on the Public Suffix List, so the two hosts are different *sites* — no direct
cross-site cookie either. **Cookies are off the table until a custom domain
exists** (owner: intended, not now).

**What shipped instead — the sprint plan's own fallback recommendation.**
15-minute access JWT held **in memory only** + opaque 32-byte refresh token in
`localStorage` (`portfolio_refresh`), **rotated on every use**, backed by a
`Session` collection holding SHA-256 hashes. Reuse of a rotated token revokes
the whole **family** — attacker and owner both signed out, owner notices.
One `issueSession(user)` for every door (PF-119 Google calls it); one
`revokeAllForUser` for PF-124. The old 7-day `localStorage` JWT, the
`signToken` helper and `JWT_EXPIRES_IN` are gone.

⚠️ **The JWT names the session FAMILY, not the row.** First cut was `sid`
(the row); that made an access token die the instant its refresh token
rotated, so a request already in flight during a rotation would 401 and
trigger a second rotation. Keying `protect` on `Session.exists({ family,
revokedAt: null })` means rotation is invisible to access tokens and only
logout / reuse / revoke-all kill them. Mutation-proven: skipping the check
fails 5 tests; dropping the family revoke on reuse fails the successor test.

⚠️ **`protect` REFUSES a token with no `fam`** — a pre-PF-108 7-day token
cannot outlive the deploy. Consequence: the ten backend suites that signed
`{ id }` JWTs directly (`blog`, `contact`, `resume.routes`, `blog.query`,
`about`, `projects`, `skills`, `upload`, `vocabulary`, `auth`) now mint through
`issueSession` — the real path, which is what CLAUDE.md's "trace the call
path" asks for anyway. One line each; the dead `jwt` require went with it.

⚠️ **`ProtectedRoute` distinguishes 401 from every other error.** A network
failure with a refresh token still stored would otherwise bounce login ↔
/admin forever: the gate redirects, login forwards anyone holding a token,
the gate 401s… Non-401 renders an inline RETRY panel instead. The old
component checked "a string exists in localStorage" and had **no test**; it
has six now.

⚠️ **`api.js` no longer touches `window.location`.** On a 401 it refreshes
ONCE behind a single-flight promise and replays; a failed refresh clears the
store and writes **`null`** into `['auth','me']` — null, not `removeQueries`,
because removal makes an active `useMe` refetch, 401, and land back in the
same path. `ProtectedRoute` treats null as signed out with no request. The
mutant without the lock fails the 5-concurrent test; the mutant without the
null write fails the failed-refresh test. `queryClient` moved to
`lib/queryClient.js` so `api.js` can reach it without a cycle; `ME_KEY` is
DEFINED in `services/session.js` and re-exported by `useMe` for the same
reason (`useMe → authService → api`).

⚠️ **Backend `session.test.js` does NOT log in over HTTP.** `authLimiter`
(10 / 15 min) is deliberately live under `NODE_ENV=test`, and the first run
429'd from the seventh test. The suite mints via `issueSession`; the login
ROUTE is `auth.test.js`'s job. `refreshLimiter` (60 / 15 min — not
`authLimiter`, which would lock a working session out of its own silent
refreshes) is tested in its **own file**, because express-rate-limit keeps
the counter on the module instance and Jest caches modules per file. ⚠️
`express-rate-limit` v8 exposes **no `getOptions()`** — a "looser than
authLimiter" assertion written against `?? 60` fallbacks would have compared
two literals; deleted.

**Live, owner signed in at localhost:5173, all four passed:** storage holds
`portfolio_refresh` (43 chars) + its expiry (168.0 h), no `portfolio_token`;
reload `/admin` → `/auth/me` 401 @127ms → `/auth/refresh` 200 @151ms →
`/auth/me` 200 → panels, login page never visited; dead session on
`/admin?probe=1` → 401/401 → login form with **one** document load and
`history.state.usr.from = /admin?probe=1`; rotate → replay old → 401 →
successor 401. The idle banner was NOT verified live (needs a backend restart
with a short `REFRESH_TOKEN_TTL_DAYS`); nine fake-timer tests cover it.

**Cleanup of the tunnel experiment, all landed:** `frontend/vercel.json` back
to `master` (the `/api/:path*` rewrite routes but forwards nothing and nothing
reads it — `.env.production` still targets the backend origin); the
`cookie-probe` route deleted in `10fa40a`; `JWT_EXPIRES_IN` removed from
`docker-compose.yml`, `.env.e2e.example`, `ci.yml` ×2. **Also gone from the
private envs (2026-09-16, ticket close):** the owner deleted it from
`backend/.env` and Vercel's backend env; `backend/.env.e2e` was the third
copy and was dropped at wind-up. Unread by any code, so nothing needed a
restart or redeploy. Deployment Protection was never off;
`ALLOW_VERCEL_PREVIEWS` was never created.

**Handed to later tickets.** PF-119: with Bearer transport a backend OAuth
callback cannot place the session in the browser — use Google's ID-token
(GIS) flow posted from the SPA, or a one-time-code handoff; either ends in
`issueSession`. PF-124: `revokeAllForUser(userId)` exists; `req.auth.iat` is
exposed if `passwordChangedAt` is still wanted. Custom domain: move the
refresh token's TRANSPORT to an httpOnly cookie; the `Session` model,
rotation and family logic carry over unchanged. Not fixed, recorded: no
absolute session lifetime (7-day sliding idle only); `protect` still does two
lookups per request (family + user); multi-tab refresh race is resolved
conservatively (loser's family dies — both tabs re-login).

#### PF-109 — `/admin/login` rebuilt in Phase 2 · ✅ BUILT 2026-09-16

**Report: `new mds/E9/PF-109-admin-login-rebuild.md`.** 2 new files, 19 code
modified. Frontend **1183** tests (was 1142; +32 `AdminLoginPage.test.jsx`,
+7 keyframe guard changes, +2 shell guards), lint clean, coverage
93.23/89.06/87.16/95.43, build clean with **0 unresolved `animation-name`**
in the bundle (39 defined, 25 referenced). Backend 374 ×2 untouched. E2E
**73/73**. Ten mutants killed with a green control before and after.

**The headline: the ticket the plan described is not the ticket that
shipped, and the difference is four owner decisions taken at planning
(2026-09-16), all recorded in `locked-decisions.md`.** (1) No scanline
sweep. (2) The login's background is the SITE's ambient layer —
`StarfieldCanvas` + `CursorGlow` + `GrainOverlay` — NOT `Admin.dc.html:48-50`'s
aurora-orb stage; the orbs go with it. Owner: *"the main page, admin page and
the login page background should be same with same attributes and
animations."* (3) The admin SHELL gets the same layer in this ticket, which
turns PF-107's "lattice canvas deferred" into **rejected**. (4) `riseIn`
is split per screen. The sprint plan's acceptance line "both aurora orbs
measurably animate" is therefore superseded: what was measured instead is
the card entrance, logo float, ring pulse, sheen and bar (`getAnimations()`
filtered on `running`, against a non-animating control that read `[]`).

**The trace found six wrong keyframe bodies, not one.** PF-107 had flagged
`sheen-admin`; compared line-by-line against `Admin.dc.html:27-38`, `typeIn`
(6px vs 14px), `floatY` (-10 vs -9), `ringPulse` (a box-shadow ring vs the
export's `scale(1)→1.12` + opacity — a different **mechanism**, the
PF-101 `sweep` class of bug, and `keyframes.test.js` was pinning the wrong
property), `auroraA` and `auroraB` (px offsets, wrong scales) were all wrong
too. Every one had **zero consumers**, which is exactly how they survived
three sprints. All six corrected; `scanline` deliberately NOT (below).
⚠️ **`riseIn` was 14px in `base.css` and the three prototypes say 16 / 22 /
18** — it matched none of them. Now `riseIn-portfolio` / `-blog` / `-admin`,
the four existing consumers re-pointed (Splash ×2, ScrollToTop,
NotFoundPage → portfolio; BlogPostPage → blog), `.kf-riseIn` gone. The
design's count in `keyframes.test.js` is **34 names** (32 distinct, riseIn
thrice) + `dot-ok`; the test pins all three magnitudes and asserts the 14px
never returns under any `riseIn*` name.

**What the login itself fixes beyond styling.** The Phase 1 `<label>` had no
`htmlFor` beside an `<input>` with no `id` — visually labelled, not
associated; the export's wrapping `<label>` fixes it and the new test asserts
both fields `getByLabelText`. The error banner gains `role="alert"`. The
injected `<style>@keyframes spin</style>` and the spinner are gone: the
export's busy state is the label becoming `SIGNING IN…`, nothing more. The
"DESIGN PREVIEW — try … / Admin@1234!" line (`Admin.dc.html:100`) is not
rendered — CI's credential scan greps for it. `?nosplash=1` on the back link,
matching the shell. PF-108's `destinationFrom` / `hasRefreshToken` /
`loginErrorMessage` logic is byte-identical.

**Measured, one clean load per theme, composited over the card
(`rgba(--srf,.62)` over `--bg`).** Dark: `--muted2` 4.02 ✗ (labels, brand
sub) and `--faint` 2.98 ✗ (placeholder); everything else 6.47–17.9. Light:
zero failures (6.07 / 5.73 on the same two), the control. PF-91's
substitution applied dark-scoped at (0,2,1): 6.79 / 6.43. Live in Chrome:
`floatY`, `ringPulse`, `sheen-admin` running, `riseIn-admin` and `barGrow`
finished, control `[]`; canvas fixed at z 0 (3420px wide, dpr 2);
`elementFromPoint` on the submit returns the button through the z-70 grain;
`backdrop-filter` computes to `blur(14px)`. `/admin?probe=1` with no session
→ login with `history.state.usr.from.search === '?probe=1'`. Headless
Playwright at 400px, both themes: page 400/400, card 358/358, heading one
line. Real `emulateMedia({ reducedMotion })`, asserted taken: sheen
`display: none` (first consumer of `motion.css`'s `data-motion-decorative`
rule — frozen, it is a white stripe parked over the label), zero infinite
animations running.

**The shell over the starfield.** `.shell` painted `background: var(--bg)`,
an opaque plate that would have hidden the canvas with no error — removed
(`body` already paints `--bg`), and `.shell` takes `position: relative;
z-index: 2` so its in-flow content paints above the z-0 canvas (the
prototype's own `z-index:2` on the panel wrapper). The three ambient
components are siblings of `.shell`, not children: the shell's `fadeIn`
animates opacity and is a stacking context while it runs, which would trap
the fixed canvases at its level. `AdminLayout.test.jsx` wraps in
`MotionProvider` now (StarfieldCanvas calls `useReducedMotion`) and gains two
guards: a `<canvas>` is mounted, and `.shell` declares no `background`
(parsed). Both mutation-proven.

**Second pass found nothing to fix in the code; it found one gap in the
tests** — nothing guarded the shell's ambient mount or the removed
background, so mutants 9 and 10 were written after the eight login mutants
and both were caught only once the guards existed.

**Sprint-plan corrections, the code wins:** "use a carrier for spin" — there
is no spinner to carry; "both aurora orbs measurably animate" — superseded
by decision (2). `--acc2`/`--acc2rgb` remain at zero consumers: auroraB
(`rgba(var(--acc2rgb),.22)`) would have been the first and is not built.

#### PF-110 — `GET /api/dashboard/stats` + Overview panel rebuild · ✅ BUILT 2026-09-16

**Report: `new mds/E9/PF-110-dashboard-stats-and-overview.md`.** 10 new files,
13 modified. Backend **379** tests (was 374; +5 `dashboard.test.js`), coverage
**80.22 / 68.72 / 87.96 / 80.98** (branch was 66.66 — the new controller is 100/100/100/100). Frontend **1218** tests (was 1183; +14 `AdminOverviewPanel.test.jsx`,
+13 `useDashboardStats.test.jsx`, +4 `utils/dashboard.test.js`, +2 shell
loading guards, +2 foundation-sheet rows), lint clean, coverage
94.18/89.21/88.51/96.56, build clean with **0 unresolved `animation-name`**
(39 defined, 28 referenced). E2E **75/75** (+2 in `admin.spec.js`, driving the
REAL endpoint against `portfolio_e2e`). Six mutants killed, control green
before and after.

**The headline: `/admin` mounts on TWO requests where it took FIVE.** PF-107's
shell derived the sidebar badges, the meta line and the footer counts from
four full list fetches — projects, skills, the admin post list, messages — and
the Phase 1 Overview panel fetched three more of its own (one of them the
PUBLIC blog list, so `posts.filter(p => p.published)` was tautological and a
draft count was unobtainable). One protected `GET /api/dashboard/stats` — six
`countDocuments` in a `Promise.all` — now feeds the four cards, the six
badges and the footer from a single cache entry, `['dashboard','stats']`.
Measured on a cold load: `/auth/me` → `/auth/refresh` → `/auth/me` → stats;
nothing else.

**The response carries SEVEN fields, not the sprint plan's five.**
`{ projects, skills, posts, published, drafts, messages, unread }`. `posts`
and `messages` (totals) were added because the shell's blog badge shows total
posts and its meta line reads `N UNREAD · M TOTAL`; without them the shell
would have kept a list hook and "one request, three consumers" would have
been false. ⚠️ `unread` is `read: { $ne: true }` and `drafts` is
`total − published`, NOT `read: false` / `published: false` — a row with no
field is unread/draft, which is exactly what the `!m.read` / `!p.published`
client filters this replaces were counting. Pinned by a raw
`collection.insertOne` test; mutating to `read: false` fails it.

**Invalidation is explicit, per hook — ten mutations, eleven lines.**
create/delete on projects and skills; create/UPDATE/togglePublish/delete on
posts (update is included because the editor's published checkbox goes
through `updatePost`); markRead/delete on messages. NOT `useUpdateProject`
(cannot change a count — pinned as a negative), NOT `useRecordView` (locked:
invalidates nothing — also pinned), NOT vocabulary or about. A global
`MutationCache.onSuccess` in `main.jsx` was rejected: one line, but it hides
the invalidation from anyone reading a mutation hook, and every hook here
lists its own keys. `useDashboardStats.test.jsx` pins all twelve cases.
Measured live: create a skill → `POST /skills`, `GET /skills`, `GET stats`;
badge, meta line, card and footer all move 26 → 27 together, and back.

**Loading paints NOTHING count-shaped.** PF-107's `data = []` defaults showed
`0` beside every section and `0 ITEMS` for the first ~100ms of every visit
(Outstanding work, now closed). The shell's badges, the four numeric meta
lines and the footer's counts line are empty until the response lands; the
two static labels (`DASHBOARD`, `PROFILE`) show regardless. The panel's cards
keep their size with a shimmer bar in the value slot. Both guarded — mutating
either back to zeros fails a test.

**Quick actions.** `+ NEW PROJECT` / `+ NEW SKILL` / `EDIT PROFILE` are tab
switches (those panels mount with their create form showing). `+ NEW POST`
needs the blog editor OPEN, which that panel does not do at mount — so
`AdminPage`'s state became `{ tab, compose }`, the Overview receives
`onNavigate(tab, { compose })`, and `AdminBlogPanel` gained a one-line
`initialView = 'list'` prop. ⚠️ `AdminBlogPanel.test.jsx` is green with **no
edits** (47/47) — the PF-107 bar for "behaviour unchanged". `AdminPage` renders
the Overview and the Blog panel by name now (they take props) and the other
four through `PANELS` as before.

**Dark contrast: PF-91's substitution applied, not re-decided.** The stat
label at `--muted2` composited over the card (rgb 13,20,35) measured **4.15**
in dark — the same failure PF-107 (3.36–4.30) and PF-109 (4.02) found on the
same shape of 10.5px mono label. `--muted` → **7.00**, dark-scoped at
(0,2,1). Light: label 5.95, value 16.77, icon 6.68, actions title 6.68,
action ink 13.75, eyebrow 6.12, lede 6.35 — zero AA failures, untouched.
Recorded in `locked-decisions.md` under PF-110.

**Transcription notes.** `Admin.dc.html:168-196` verbatim — the welcome
gradient, the 7px `glowdot` eyebrow dot (composed carrier, longhand timing;
`getAnimations()` reports `glowdot` running), Anton `clamp(30px,4.4vw,52px)`
heading with `Parindra` on the site-wide `outline-text` pattern (the name is
the export's literal, not read from About), the 190px auto-fit grid, the
`-6px` hover lift with the `.28` shadow, and the 11px/16px action pills with
the accent-fill hover. The `📝` emoji is gone; the four cards use `◈ { } ✎ ✉`,
the same swap PF-107 made on the sidebar. The action pill is NOT composed from
`admin.module.css`'s `.chip` — different padding, size and hover.

**`useMessages` drops back to ONE consumer.** PF-107 extracted it for the
shell's badge; the shell no longer reads it. The extraction stays: its two
mutations belong beside the query they invalidate, and the comment now says
what is true.

**Second pass found one thing, and it was in the build check, not the code:**
the first bundle grep for `_statCard_`-style names returned 0 matches and
looked like the sheet had not shipped. Production `generateScopedName` hashes
class names fully (`.dn2fSg`), so the check was rewritten against VALUES —
the `0 24px 50px rgba(var(--shd), .28)` hover, the `html[data-theme=dark]`
`--muted` rule, the `.kf-glowdot` carrier — and all three are present. No
code change resulted.

**Mutants, control green before and after (52/52 across the three frontend
files; 5/5 backend):** drop `DASHBOARD_KEY` from `useDeleteSkill` → 1 fails;
paint `0` in the panel while loading → 1 fails; card reads `posts` instead of
`published` → 1 fails; shell defaults counts to zeros → 1 fails; `$ne: true`
→ `read: false` → 1 fails; `drafts: published` → 2 fail.

#### Fix batch — featured badge · availability toggle · unread dot · 2026-09-16 (built 2026-09-17)

**Report: `new mds/E9/fixes-2026-09-16-featured-availability-unread-dot.md`.**
Not a PF ticket. Three owner-reported items, all traced before a line was
written; three decisions taken by the owner (`locked-decisions.md`).
Frontend **1236** tests (was 1218; +2 ProjectsSection, +4 Hero, +4 Footer,
+4 About, +4 the first `AdminMessagesPanel.test.jsx`), lint clean, coverage
94.05/89.38/88.04/96.39, build clean with 0 unresolved `animation-name`,
E2E **75/75**. Backend untouched. Five mutants killed, control 155/155 before
and after.

1. **ClearDrive.lk "not featured".** Data: Personal Portfolio order 1,
   ClearDrive order 2, BOTH featured; small cards had no badge markup at
   all. Owner chose "badge on every featured card" over reversing the slot
   rule. ⚠️ First attempt as `position: absolute` was silently overridden by
   the `.card > *` layering rule at (0,3,0) — measured in flow at the card's
   left edge — so the numeral and badge share a `.cardHead` flex row.
2. **"Open to work toggle not working".** It worked; nothing public read it.
   Hero badge, About line and footer row now read `useAbout()`, two states,
   owner copy CURRENTLY BUILDING; the About line shows the panel's
   `availabilityNote`. Measured live: toggle OFF → all three swap,
   `animation-name: none`, dots `[]`; ON → restored, `glowpulse` and `dot`
   running. Contrast OFF 7.68 dark / 6.72 light.
3. **Purple dot over the date.** Phase 1 `--accent` at `1rem`, no row
   padding. Now `--ok` green, prototype geometry, global `kf-glowdot`
   carrier, row padded 20px. Verified with a probe message (created via the
   contact endpoint, deleted from the panel after): 18/18px from the corner,
   date clear.

**Items 4–6 of the same report, answered not built:** (4) "check everything"
is PF-118 — owner: *"no need to rush, keep it in mind"*; see the PF-118 note
in Outstanding work. (5) CV uploader = PF-112, project background uploader =
PF-113, both behind PF-111. (6) Analytics — see the proposed epic below.

**Second pass found two things, both in the fix's own tests:** a Hero
assertion that checked for `kf-` classes on the DOM (vacuous — Vitest does
not resolve `composes`; replaced by a parsed-sheet guard), and a zsh
word-splitting slip that made the first mutation run execute zero tests
(`$T` unsplit; `"${T[@]}"` fixed it — the tell was no `Tests` line at all).

#### PF-111 — Media pipeline: `publicId` everywhere, hard-delete on replace · ✅ BUILT 2026-09-23

**Report:** `new mds/E9/PF-111-media-pipeline.md`.

**Closes the 2026-08-31 orphan finding above, and grew past it.** That entry
named three bare-URL fields and framed the fix as "give each a publicId".
Tracing found the gap was wider in two directions nobody had written down:
`deleteProject` never touched Cloudinary at all, and **`updateAbout` /
`updateProject` were wholesale `$set: req.body` writes**, so an ordinary
profile save carrying `resume: {}` blanked the slot — publicId included —
while the real file stayed in the bucket. No attack needed; the save button
was enough.

**Schemas.** `About.avatarUrl` → `About.avatar { url, publicId, fileName,
format, bytes, width, height, uploadedAt }` + a `hasAvatar` virtual;
`Project.backgroundImage` gains `publicId`; `Project.imageUrl` and
`Blog.coverImage` DELETED (zero consumers, confirmed by a repo-wide sweep).
⚠️ **`Blog.content` was NOT deleted with them** — its own comment invites
removal ("kept for two weeks… then removed in a follow-up ticket", six weeks
ago) and it is load-bearing: `Blog.js:36` and `:205` use it as the
reading-time fallback for any post not yet on `sections[]`.

**Four new routes**, each owning upload → save → destroy-old end to end:
`PUT|DELETE /api/about/avatar` and `PUT|DELETE /api/projects/:id/background`,
`protect` before `uploadSingle` in all four.

⚠️ **THE DESIGN DECISION, and it is a security one, not a style one.** The
obvious build — upload through the generic `POST /api/upload`, then PUT the
returned `{url, publicId}` and diff against the stored one — makes a
**destructive Cloudinary delete depend on a client-supplied value**. Combined
with `$set: req.body`, a crafted save could name any publicId in the bucket
and have the server destroy it. Dedicated multipart routes mean the server
derives every publicId from its own upload result and the client never names
one. See Locked decisions.

⚠️ **`storage.destroy(id, 'image')` — the resourceType is load-bearing.**
`storage.js:70-77` documents that a wrong one returns `{ result: 'not found' }`
— an HTTP success that deletes nothing. The orphan would be created silently
by the code written to prevent orphans. Pinned by a test; mutating `'image'`
→ `'raw'` turns it red.

⚠️ **A LIVE SUB-DOCUMENT CLOBBER was found and fixed on the way past.**
`findByIdAndUpdate(id, { backgroundImage: { opacity: 0.5 } })` makes Mongoose
`$set` the WHOLE sub-document, wiping `src` and `publicId` — the image
vanishes and its file is orphaned, from an ordinary save. Zero symptom today
because nothing sends opacity; **PF-113's slider would have hit it on its
first save.** Fixed by flattening to the dot path `backgroundImage.opacity`
inside `sanitiseProjectBody()`, which also strips client `src`/`publicId`.

**Migration 007** (`007-media-public-ids.js`). ⚠️ **Goes through the RAW
DRIVER throughout**, and must: it runs AFTER the schema change, so Mongoose's
strict mode makes `doc.avatarUrl` read `undefined` on a document that plainly
has one, and a model-based script reports "nothing to do" against a database
full of work. A test pins that as a fact about Mongoose rather than a claim in
a comment. Dev run: 9 documents updated, second run `Updated: 0 Already
correct: 9`. **NOT run against production** — that is PF-121, alongside the
still-outstanding 006.

**⚠️ The recheck pass found a real bug in the migration's own dry run.** See
the new Outstanding-work entry: `--dry-run` was captured at module scope, so
importing `run()` gave a LIVE run whatever argv said. Caught only because the
test passed `--dry-run` and then checked the database was untouched — the
control, again, doing the work.

**Verified against the REAL Cloudinary account, not a mock**, because a mock
cannot prove a deletion: upload → replace → `oldDeleted: true` → Admin API
confirms file A is **gone**; remove → file B gone; upload a background →
delete the project → file C gone. Rejections against the real stack:
svg-as-png 415, pdf 415, 2.4 MB png 413.

**Gate:** frontend 1236/62 · lint clean · coverage 94.05/89.38/88.04/96.39 ·
build ok · backend **445 passed / 32 suites** · coverage 82.85/**73.61**/
88.51/83.50 · e2e 75 passed. ⚠️ **Backend BRANCH coverage 66.66% → 73.61%** —
headroom on the project's tightest margin roughly doubled. 61 new test cases
across four files; 3 mutants planted, 3 killed, both controllers verified
byte-identical to their post-edit snapshots afterwards.

#### PF-122 — Owner email address consolidation · ADDED to Sprint 14, 2026-09-12

**Owner decision.** The public site advertises the owner's personal address
in three places — Contact, About and the footer — and the owner reports that
inbox is too heavily loaded for a portfolio enquiry to surface in it.
Everything the project controls moves to **`pcgallege@gmail.com`**.

⚠️ **It is a DATA change as well as a code change, and the data half is easy
to miss.** Measured 2026-09-12: `portfolio_dev`'s `About` document holds
`email: <the owner's personal address>`. No code edit touches it — migration
**007** does (002 is absent from the sequence; 007 is genuinely next).

**Code (6):** `ContactSection.jsx:45`, `AboutSection.jsx:110`, `Footer.jsx:64`,
`AdminAboutPanel.jsx:105` (placeholder), `seed.js:333`, `About.js:42` (schema
default). **Tests pinning the old value (4 files, 7 assertions):**
`ContactSection.test.jsx` ×3, `AboutSection.test.jsx`, `Footer.test.jsx`,
`about.social.test.js` ×2 — those going red is the proof the swap was
complete, not a problem.

⚠️ **NOT changed, each deliberately:** `docs/design/`'s three `.dc.html` files
(FROZEN since 2026-08-22 — the resulting mismatch is sanctioned and recorded
in `locked-decisions.md`); this log's own historical mentions (they record
what was true); and the git commit identity, which is the owner's personal
identity rather than the project's.

⚠️ **It exposes a PF-118 parity gap rather than fixing one.** The public About
section is transcribed static (PF-81) and does **not** read `About.email` from
the API, so that field is admin-editable and rendered nowhere. PF-122 makes the
two copies agree; wiring them together is the parity audit's call.

⚠️ **Numbering note.** PF-107→PF-121 already exist in Jira, so this ticket
could only be PF-122 — which sorts *after* the gate. The 2026-09-08 decision
wanted contiguous numbering **and** a last-sorting gate; only the first was
still available. **The board order is manual — drag PF-122 above PF-121.**

---

### Sprint 15 — Auth + email. PLANNED 2026-09-12, not started

Three tickets, ~21 points, arising from two things that surfaced on
2026-09-12: a new owner requirement, and a real lockout.

| Ticket | Title | Pri | Pts |
| --- | --- | --- | --- |
| PF-123 | Contact-form email notification (**carries the mailer**) | High | 8 |
| PF-124 | Change admin email and password from the panel | High | 5 |
| PF-125 | Password reset by email ("forgot password") | High | 8 |

⚠️ **THE DEPENDENCY IS PF-123 → PF-125, and the numbers already say so.**
PF-123 builds `config/mail.js` + `services/mailer.js` because it is the
**simplest consumer** of them; PF-125 reuses that. Building the mailer in
PF-125 instead, or in a ticket of its own, is infrastructure with no consumer —
which this project's engineering rules forbid.

**Why these three and not Sprint 14:** Sprint 14 is locked at 103 points,
~1.6× demonstrated velocity, and its own mitigation names PF-120 (security)
and PF-121 (the gate) as what must be protected if it runs long. Adding 21
points was offered and **declined by the owner in favour of a Sprint 15**.

**PF-123 — the three decisions that make or break it:**
1. ⚠️ **A failed email must NOT fail the request.** The message is already
   persisted when the send is attempted; a 503 would tell the visitor their
   message was lost when it was not. The `aboutController.js:130-136` 503
   precedent **does not apply here** — log, record `notifiedAt`, return 201.
2. ⚠️ **`POST /api/contact` has NO rate limiter of its own** — only
   `globalLimiter`, which is **skipped entirely under `NODE_ENV=test`**. A
   public endpoint that triggers outbound email is a way to burn free-tier
   quota and flood the owner's inbox. Copy `uploadRoutes.js:11-17`.
3. ⚠️ **A raw mail-SDK error must never reach `errorHandler`** — in
   development it serialises the whole error object into the HTTP response
   (`errorHandler.js:14`), which for a mail SDK can include the API key.

⚠️ **`npm test` loads the developer's real `backend/.env`** via
`scripts/run-jest.js`. Once working mail credentials are there,
`isConfigured()` returns **true** during Jest and the contact tests will
attempt real sends unless mocked at the config boundary
(`storage.upload.test.js:4-12` is the pattern). **The suite must pass with no
mail account existing** — the same constraint `storage.test.js:4-5` states for
Cloudinary. `.env.e2e.example` blanks provider credentials for exactly this
reason and gets a mail block doing the same.

**PF-124** — `PATCH /api/auth/me` requiring `currentPassword` for either
change, `passwordChangedAt` invalidating older tokens, a SECURITY card on
PF-107's shared classes. ⚠️ `password` is `select: false`; ⚠️ `email` is
`unique: true` and `E11000` surfaces as a 500 unless caught; ⚠️ keep
`validate` AFTER `protect` — the order `aboutRoutes.js:16` still has backwards.

**PF-125** — reset token as 32 random bytes, emailed raw, stored **SHA-256
hashed** with a 15-minute expiry. ⚠️ Not bcrypt: it is salted per-hash, which
makes lookup-by-token impossible. ⚠️ The forgot endpoint must return an
**identical** response for known and unknown addresses, or it is an
account-enumeration oracle — including in its **timing**. ⚠️ Clearing both
reset fields on success is what makes the token single-use.

⚠️ **The board is the owner's to move.** Every row above reads To Do on both
sides today, which is the honest state at planning time.

#### ⚠️ THE DEPENDENCY SPINE IS INVERTED FROM WHAT THIS FILE USED TO IMPLY

Every earlier note here reads as though the cutover comes first. **It cannot.**
`global.css`'s `:root` can only be deleted once **nothing reads it**, and every
admin panel reads it today — so **PF-116 is the LAST styling ticket, not the
first.** Building it early fails with every admin surface unstyled and no
obvious cause.

```
PF-107 (foundations) ─┬─→ PF-109 login ──────────→ PF-119 Google sign-in
                      ├─→ PF-110 overview
                      ├─→ PF-112 about ──┐
                      ├─→ PF-113 projects┤
                      ├─→ PF-114 skills  ├─→ PF-116 cutover ─→ PF-117 audit ─┐
                      └─→ PF-115 blog/msg┘                                   │
PF-111 (media backend) ──→ PF-112, PF-113                                    │
PF-108 (session) ────────→ PF-109, PF-119                                    │
PF-118 (parity audit) ───────────────────────────────────────────────────────┤
PF-120 (security) ← needs PF-108, PF-111, PF-119 landed ─────────────────────┤
                                                                             └─→ PF-121 gate
```

**PF-118 is scheduled EARLY on purpose** — it is a diagnostic, and what it
finds should shape the panel tickets rather than arrive after them.

#### 🎯 The four the owner named for master-level care (2026-09-08)

Owner's words: *"we need to carefully implement those features like master
minds."* These are where a plausible-but-wrong implementation is most likely
and most expensive.

1. **The inverted spine above.** PF-116 last, not first.

2. **⚠️ THE FEATURED-PROJECTS MISMATCH IS A LOCKED DECISION, NOT A DEFECT.**
   Owner report: *"some featured projects don't show as featured on the main
   page but in the admin panel they seem to be featured."* Traced and
   confirmed 2026-09-08:
   - `projectController.js:8` sorts `{ order: 1, createdAt: -1 }`.
   - `ProjectsSection.jsx:203` — `const [featured, ...rest] = projects`. The
     big card slot goes to **the first project by `order`, regardless of its
     `featured` flag**.
   - `ProjectsSection.jsx:234` renders the `FEATURED` badge only when that
     project is itself featured — so **when `projects[0].featured` is false
     the slot renders no badge at all**, and a project flagged featured
     further down the order shows the badge **nowhere**.

   This is the owner decision of **2026-08-19**, already in
   `locked-decisions.md`: *"`featured` controls the BADGE and `order` controls
   the SLOT, which keeps reordering an admin action rather than a code
   change."* **PF-118 does NOT silently fix it** — it surfaces three options
   and the owner re-decides. Recommendation: make the panel *show* the rule
   (mark which row holds the big slot) so `featured` stops looking like it
   does something it does not.

   ⚠️ **This is the PF-100 lesson again.** A finding's proposed fix is a
   hypothesis; "featured projects aren't showing as featured" sounds exactly
   like a bug and is a design decision. One grep separated them.

3. **⚠️ OAUTH ACCOUNT BINDING IS THE SECURITY-CRITICAL PART OF PF-119.**
   `User.role` is `enum: ['admin'], default: 'admin'` (`models/User.js:19-23`)
   and **no route reads it** — any valid token is full admin. An
   auto-provisioning OAuth callback therefore turns **anyone with a Google
   account** into an administrator of this CMS. Bind to an existing `User` on
   a **verified** email, allowlist of one, never create. Verify `iss`, `aud`,
   `exp` and the signature against Google's JWKS; `state` and `nonce` on every
   request. **Keep password login as a second door** — an OAuth outage or a
   revoked app must not lock the owner out of their own panel.

4. **⚠️ DELETE-ON-REPLACE ACROSS EVERY MEDIA FIELD (PF-111).** Owner's
   explicit requirement: *every time an image or résumé is uploaded anywhere,
   the previous file is permanently deleted.* Four fields store a bare URL
   with no `publicId` — `Project.js:35 imageUrl`, `Project.js:52
   backgroundImage.src`, `Blog.js:113 coverImage`, `About.js:69 avatarUrl` —
   and `About.js:94 resume{url, publicId, …}` is the one correct pattern in
   the codebase. ⚠️ **Accumulated risk is zero TODAY** (all four empty in
   `portfolio_prod`, bucket holds 0 assets) **and starts accruing the first
   time the repaired feature is used — which is this sprint.**

#### Owner decisions taken at planning (2026-09-08)

- **Upload scope:** About portrait + project card backgrounds + résumé.
- **`Blog.coverImage` is DELETED.** Owner: *"Every blog post card should have
  an image — I thought it early and I rolled back that decision of mine,
  that's why some APIs are not working."* Zero consumers confirmed; the only
  other mention is a comment in `BlogSection.module.css:169`.
  **`Project.imageUrl` goes with it** — also zero consumers.
- **The blog teaser's two theme-scoped photographs stay PERMANENT** — owner:
  *"those two images in the light mode and the dark mode are permanent images
  I don't want to change."* Upholds the 2026-09-07 locked decision; **not**
  uploadable.
- **The About portrait becomes uploadable and must inherit its existing
  treatment.** ⚠️ **Satisfied by changing nothing but the `src`**:
  `.portraitImg` already declares `aspect-ratio: 3 / 4; object-fit: cover`
  (`AboutSection.module.css:108-112`). Do not add sizing CSS. Keep the bundled
  asset as fallback so the site never renders a broken portrait.
- **Project card background images** — the public render **already exists and
  already honours opacity** (`ProjectsSection.jsx:98-108`, schema 0.1–1.0
  default 0.75). Only the admin upload UI and slider are missing. ⚠️ Clamp the
  slider to the schema range or the save 400s.
- **The résumé admin UI is BUILD, not polish.** The owner believed it
  implemented; the *backend* is, completely and with tests. There is no
  `type="file"` anywhere in `frontend/src`.
- **Overview gets a real `GET /api/dashboard/stats`** — grepped first per house
  rule, zero hits across routes, controllers and `app.js`. Genuinely net-new.
  Feeds the four overview cards, the six sidebar badges and the footer counts
  from one call.
- **Auth gets full session handling (PF-108) and Google sign-in (PF-119).**
- **The full security analysis sits inside this sprint**, immediately before
  the gate. ⚠️ The owner's phrasing — *"sprint 14 quality and cut over"* —
  read two ways; placed on the first reading and movable wholesale, since
  PF-120 has no dependants except PF-121.

#### The measured starting state — taken 2026-09-08, before any work

- **~1,900 lines of admin JSX, styled entirely with inline `style={{}}`.** No
  Tailwind, no CSS modules, no `.module.css` under `components/admin/`. An
  `INPUT` constant copy-pasted into **five** files; hover and focus are dozens
  of handlers mutating `e.currentTarget.style`.
- **Phase 1 token consumption, heavier than this file previously recorded:**
  `--font-mono` ×47, `--text-muted` ×40, `--border` ×32, `--accent` ×29,
  `--text-primary` ×16, `--text-body` ×16, `.glass` ×13, `.btn-outline` ×9,
  `.btn-primary` ×6, `.skeleton` ×6, plus ~14 hardcoded `#f87171` / `#dc2626`
  reds that never flip with the theme.
- **`keyframes/admin.css` is entirely DEAD.** `flt-admin`, `drift-admin`,
  `sheen-admin`, `auroraA`, `auroraB` — **zero JSX consumers**, and
  **`animations.css` has no `.kf-*` carrier for any of them.** ⚠️ Add the
  carriers *before* an admin module names a keyframe, or it is scoped and
  silently resolves to nothing. The login screen's aurora orbs are the first
  real consumer.
- **Only ONE admin test exists** — `AdminBlogPanel.test.jsx`, 655 lines, ~45
  behavioural cases, no style or snapshot assertions. It should survive a
  restyle **unchanged**; if it goes red, the restyle changed behaviour.
  Nothing covers `AdminLayout`, `AdminPage`, `AdminLoginPage`,
  `ProtectedRoute`, or four of the six panels.
- **Finished backend with no UI:** `POST /api/upload` and both
  `/api/about/resume` routes; `PUT /api/skills/:id` (no service caller, no
  hook — **skills cannot be edited at all**); `authService.getMe`; `GET
  /api/projects/:id` + `useProject`. The `type: 'tech'` half of the Vocabulary
  API has zero consumers.
- **Two live defects found while planning.** `AdminLayout.jsx:127` matches on
  `i.activeTab`, a property no nav item carries — the clause is always
  `undefined` and only the fallback saves it. `ProtectedRoute` captures
  `state.from` which `AdminLoginPage:29` then discards.
- **`aboutRoutes.js:16` runs `aboutRules, validate, protect`** — the same
  ordering PF-97 fixed in `blogRoutes.js`. An anonymous PUT with a bad body
  gets a 400 describing the schema instead of a 401. ⚠️ PF-120 must **grep for
  the pattern**, not assume those two were the only ones.
- **`AdminOverviewPanel` fetches three full collections to render three
  integers**, and reads the **public** `GET /api/blog` — so
  `posts.filter(p => p.published)` is tautological and the draft count is
  **unobtainable**.
- **`AdminMessagesPanel` is the only panel bypassing the hooks layer** (raw
  `useQuery` with an inline `queryKey: ['messages']`), and its delete has no
  confirmation.

⚠️ **A ticket described early in a sprint describes the sprint's STARTING
state, not the state it will run against.** PF-101's scope was stale in both
directions. Re-read this section against the code before starting any ticket
here.

### Sprint 13 — Epic E8, Blog. Branch `sprint-13-blog`, cut from local `master` at `23aa76c`

PR #6 confirmed merged before cutting (`gh pr view 6` → `MERGED`,
`79835e0`), per the standing rule.

#### The plan — 31 Aug → 8 Sep, 8 items, 51 points

Transcribed from the Jira backlog board on 2026-09-02.

> **Sprint goal.** Field Notes is a real destination — every post is
> readable at its own URL, findable by tag or search, and editable from the
> admin panel — and no Phase 1 page is left in the visitor-facing site.

| Ticket | Title | Pts | Board | Real |
| --- | --- | --- | --- | --- |
| PF-95 | Migration 005 — distinct blog publish dates | 3 | Done | ✅ **built 2026-09-01** |
| PF-96 | Blog API — `publishedAt`, update-hook defects, `?q=` search + tag filter, prev/next in `GET /:slug`, one shared sort spec | 8 | Done | ✅ **built 2026-09-02** |
| PF-97 | Admin Blog panel repair — posts editable again | 5 | Done | ✅ **built 2026-09-04** (really ~8 pts) |
| PF-98 | `/blog` index — header, featured card, grid, search, tag chips, empty state | 10 | Done | ✅ **built 2026-09-05** |
| PF-99 | `/blog/:slug` reading view — sections, bullets, prev/next, EMAIL ME removed, **+ view counter** | 8 | To Do | ✅ **built 2026-09-06** (really ~11 with the counter) |
| PF-100 | 404 page — Phase 2 treatment | 3 | To Do | ✅ **built 2026-09-07** |
| PF-101 | Blog responsive + state audit, both themes | 6 | To Do | ✅ **built 2026-09-07** (really ~8) |
| PF-102 | Sprint gate, PR, close | 8 | To Do | ✅ **built 2026-09-07** — gate run fresh, PR body written, sprint closed |
| PF-103 | `/blog` polish — numeral fit, honest reading times + override, blog nav | 5 | Done | ✅ **built 2026-09-06** |
| PF-104 | `/blog` search over post bodies, search icon + clear controls, full dates, publish-date stamp, numeral 56px | 3 | Done | ✅ **built 2026-09-06** |
| PF-105 | `/blog` multi-tag AND filtering with dead-combination dimming, CLEAR ALL in red | 3 | Done | ✅ **built 2026-09-06** |
| PF-106 | Splash plays once per document load — first open and refresh only | 3 | Done | ✅ **built 2026-09-06** |

⚠️ **RECONCILED 2026-09-06 — the Board column above now matches Jira.** For
most of this sprint it did not: every built ticket sat at To Do on the board
while this file recorded it built, and that gap is exactly why the column
exists. PF-103–106 were added to the sprint by the owner on 2026-09-06.

⚠️ **The board remains the owner's to move, and the owner's to ADD TO.** Do
not infer from a green local gate that a ticket is closed, and do not invent
a `PF-NN` past the end of the plan — a major change gets a ticket only with
the owner's permission, anything else is a **fix** with no number. PF-103–106
were created that way in error and the owner put them on the board rather
than unpick 137 references.

> **Superseded note, kept for the history only — this is NOT the current
> state:** *"The board says PF-95 is To Do and it is DONE — built, verified
> and recorded below on 2026-09-01. The board is the owner's to move; this
> is noted so a session reading the screenshot does not rebuild it."*

That mismatch was the same class as migration 004, which this file asserted
"has NOT been run" for eleven days after it had been.

⚠️ **Two tickets are the second half of defects already found and recorded
here**, so their entries below are the starting point, not background
reading:

| Ticket | Already documented as |
| --- | --- |
| **PF-96** | the `insertMany` ordering entry in Outstanding work — `byRecency()` sorts on `createdAt` + an `_id` tiebreak that only engages when all four posts tie, which measurement showed happens in **2 of 5** batches. Production renders correctly by luck; dev is wrong after any re-seed, with `LATEST POST` on the third-oldest. PF-95 made `publishedAt` real so this sort can move onto it. **A `BlogSection.test.jsx` guard asserts the order is still `createdAt`-driven, so changing it is a deliberate act with a failing test attached.** |
| **PF-96** | `updatePost` uses `findByIdAndUpdate`, which runs **no document middleware** — so editing a title does not regenerate the slug and editing sections does not recompute the reading time. Confirmed in PF-95's Step 0 and left alone deliberately. |
| ~~**PF-97**~~ | **FIXED 2026-09-04.** `POST /api/blog` required Phase 1's `content` field — `blogRules` rejected a sections-only body with `400 "Blog content is required"` even though PF-59/PF-65 moved the schema to `sections[]`. Found while running PF-95's checklist; the probe had to send a placeholder to get a 201. ⚠️ **This turned out to be the smaller half of PF-97.** The admin panel's editor was bound to the same dead `content` field, so `Edit` on any post opened an empty `required` textarea the browser refused to submit — no post was editable at all. |

**PF-99's "EMAIL ME removed" is already a locked decision**, taken
2026-08-22 and never built because the reading view does not exist yet.
`Blog.dc.html:103-106` is the container plus its two children — remove all
three. ⚠️ The tail gap then goes 44px → **38px**, and that is correct: do
NOT add a margin to preserve 44, which would invent a value to hold a gap
left by a deleted element.

~~**PF-100 was raised in PF-91 and deliberately excluded**~~ — ✅ **BUILT
2026-09-07.** Raised in PF-91 and excluded there because PF-91's own pass
was Phase 2 **palette** work. Three measured failures were in Outstanding
work; the giant `404` numeral failed at **1.91 in DARK**, the default
theme, on a page any broken link reaches. ⚠️ It was **not** a pin-to-dark
candidate — it failed in the theme pinning would lock it into.

⚠️ **THIS ENTRY USED TO SAY THE FIX WAS "PHASE 1 TOKEN WORK". THAT WAS
WRONG, AND ACTING ON IT WOULD HAVE BROKEN `/admin`.** All three failing
tokens are SHARED with the Phase 1 admin surface — `--text-body` has 15
consumers across `AdminLayout` and four panels, `--border-bright` drives
the scrollbar thumb and `.btn-outline`. Re-tuning any of them to fix the
404 repaints every admin surface, which is Sprint 14's bundle and cannot
land in a 3-pointer. The correct fix is the ticket's own TITLE: stop
reading Phase 1 tokens at all. `--acc`, `--strong` and `--muted` are
dual-theme and already AA-verified by PF-91, so all three failures resolve
**by construction**, with no token value invented and no admin surface
touched. Measured after (composited, one clean load per theme):

| node | token before → after | dark before → after | light before → after |
| --- | --- | --- | --- |
| headline | `--border-bright` → `--strong` | **1.91 ✗** → **20.26 ✅** | 8.67 → 15.34 ✅ |
| eyebrow | `--accent` → `--acc` | 6.79 → 10.02 ✅ | **2.44 ✗** → **6.12 ✅** |
| body | `--text-body` → `--muted` | 7.90 → 7.68 ✅ | **2.10 ✗** → **6.35 ✅** |

Both new pills measured too: **9.79 / 16.08** dark, **7.46 / 12.98** light.

⚠️ **The generalisable lesson, and the reason this is written out rather
than just corrected:** the ticket note was a HYPOTHESIS about what the code
does, written by whoever raised the finding, and it survived three sprints
unchallenged because it sounded right. Tracing the actual consumers took
one grep. This is the same shape as PF-95's phantom second `pre('validate')`
hook.

~~**What PF-98 needs that does not exist yet:**~~ **BUILT 2026-09-05.**
`/blog` now has a route (`App.jsx`, ahead of the `*` catch-all).
⚠️ **`/blog/:slug` HAS ONE TOO as of PF-99 (2026-09-06)** — this used to
read "still does not — PF-99 — so the cards PF-98 renders point at a 404
until it lands, which is expected inside a sprint." That is resolved; the
cards reach a real page. **`BLOG_ROUTE` in `BlogSection.jsx` was NOT
narrowed by PF-98**: PF-99 owned the reading view, so it owned the links
that reach it — and **PF-99 narrowed the four POST links** to
`/blog/${slug}`. `BLOG_ROUTE` survives with exactly ONE consumer, BROWSE
ALL WRITING, which is the index and not a post. `Blog.dc.html` was the design source. **Neither `flt-blog` nor
`sheen-blog` is used by the index** — the prototype declares `flt` and never
references it, and has no `sheen` at all, so no carrier was added to
`animations.css`. **There is no `drift-blog` and there never should be.**

⚠️ **THE "FOURTH PILL VARIANT" NOTE WAS ABOUT THE WRONG PILL, and following
it would have produced the exact near-miss it warned against.** 10.5px /
`.06em` / `5px 10px` is the HOME TEASER's pill, transcribed from
`Portfolio Revolution.dc.html:436`. `/blog`'s own screen has **two more**
(`Blog.dc.html:170` and `:188`) — 11px / `6px 12px` and 10.5px / `5px 11px`,
**neither with any letter-spacing and neither with a transition**. So PF-98
declared a fifth and sixth shape. The grid pill is the dangerous one: same
`font-size` as the teaser's, one pixel of padding apart. Full table in
`.claude/locked-decisions.md`.

**Sprint 14 is where `/admin`'s light theme, `global.css`'s `:root` deletion
and the `body { font-family }` cutover land — as ONE piece of work.** PF-97
repairs the Blog panel's function, not its palette; do not pull the admin
rebuild forward into it.

**Built by PF-95 — `publishedAt`, real reading times, and a seed that
stops lying (2026-09-01):**

```
backend/src/
  models/Blog.js                       + publishedAt; pre('validate') fixed;
                                         body/bullets iteration guarded
  seed.js                              4 posts get explicit publishedAt +
                                         readingTimeMinutes; header comment
                                         corrected (it named one hook)
  migrations/005-blog-publish-dates.js NEW  idempotent, --dry-run first,
                                         prints the target database
  __tests__/005-blog-publish-dates.test.js  NEW  17 cases
  __tests__/blogReadingTime.test.js         NEW  13 cases
frontend/src/components/sections/
  BlogSection.jsx                      2 call sites → publishedAt || createdAt;
                                         both formatter doc comments corrected
  __tests__/BlogSection.test.jsx       + 8 cases  (53 → 61)
```

**Two bugs, one root cause each, and neither was a design bug.**
`publishedAt` did not exist, so the teaser rendered `createdAt` — one
batch stamp shared by all four posts. And `pre('validate')` overwrote any
explicitly-supplied `readingTimeMinutes`, so seeding the prototype's
6/7/4/5 could not have worked even if someone had tried. Full mechanism,
including the Mongoose source trace, in the corrected PF-86 entry above.

**Three places where the ticket was wrong, and the file won:**

1. **Its Step 5 bullets test is VACUOUS.** It drives `new Blog({...})`,
   which applies `sectionSchema`'s `default: []` at construction — so the
   missing-key case never reaches the guard and the test passes against
   unfixed code. Verified, not assumed. Rewritten to call the registered
   `pre('insertMany')` function directly, which is the only path where a
   raw POJO is observable; it fails correctly against the unguarded
   version.
2. **Its Step 5 recompute test asserts against correct code.** It
   validates ONE fresh document twice — but the hook's own first write
   marks `readingTimeMinutes` modified, so the second validate correctly
   declines to recompute. That is not the edit path. Rewritten with
   `Blog.hydrate()`, Mongoose's documented way to build a document as if
   loaded from the database (`modifiedPaths()` is `[]`), which is what a
   real find-then-edit-then-save looks like: 3 → 21.
3. **Its stated reason for using `.save()` in the migration is
   inverted.** It says `pre('validate')` "needs to see
   readingTimeMinutes as modified so it does NOT recompute"; in fact
   `updateOne` would not recompute either, because it runs no document
   middleware at all, and the recompute is gated on `contentChanged`,
   which is false on this path regardless. `.save()` is still the right
   call, but not for a reason that detects a broken fix — that claim was
   also wrong, and is corrected in the migration's header and here.

Also corrected: the ticket's "an explicit `6` came back as `1`" is `3`
with its own fixture. The mechanism reproduces exactly; only the
illustrative number was off.

**Verification.** Migration dry-run AND live run against `portfolio_dev`
— `Updated: 4`, then `Already correct: 4` on re-run. That confirms the
migration is idempotent, not that it detects a broken hook fix — this
migration only touches publishedAt/readingTimeMinutes, never
sections/content, so it would settle the same way under the pre-PF-95
hook too (verified). blogReadingTime.test.js's hook tests are the actual
guard against a reverted fix.

Fresh seed, then read back out of Mongo: all four carry the right
`publishedAt` and reading time. Live `GET /api/blog` returns `publishedAt` on all four
(`.select('-content')` is an exclusion projection, so nothing drops it).
`POST /api/blog` with neither field → **201**, `publishedAt: null`,
`readingTimeMinutes: 3` auto-computed, slug generated — the fallback for
genuinely new content is intact. Browser at 1280px, `?nosplash=1`: each
post paired correctly with its own month and read time.

⚠️ **The ORDER is wrong on screen and PF-95 neither caused nor fixed
it** — see the `insertMany` timestamp entry in Outstanding work.

⚠️ **`POST /api/blog` still requires Phase 1's `content` field.**
`middleware/validate.js` rejects a sections-only body with
`400 "Blog content is required"`, even though PF-59/PF-65 moved the
schema to `sections[]`. Found while running PF-95's own checklist; the
probe above had to send a placeholder `content` to get a 201. Unrelated
to anything PF-95 touches, and almost certainly part of what PF-97
("posts editable again") is pointing at. Reported, not fixed.

⚠️ **`updatePost` bypasses document middleware entirely** —
`findByIdAndUpdate` with `runValidators: true` runs schema-constraint
validators but no `pre('validate')`, so editing a title through the admin
panel does not regenerate the slug and editing sections does not
recompute the reading time. Confirmed in the ticket's Step 0 and left
alone deliberately: it is a different Mongoose middleware category from
anything here, and nothing in PF-95 helps or hurts it. PF-96's.

**The gate:** backend **272 / 272** (24 suites, 165s; the trailing
`ReferenceError` from `health.test.js` is the known post-teardown
artifact, printed after the pass line) · frontend **703 / 703** (44
files) · lint **exit 0** · build **220 modules**, 67.76 kB CSS /
416.93 kB JS.

**11 mutations, all caught**, restored from copies rather than the index
— per the documented trap where `git checkout` silently reverted a real
edit in the same file:

| mutation | caught by |
| --- | --- |
| revert the `pre('validate')` fix | 4 cases in `blogReadingTime` |
| revert the bullets guard | its `pre('insertMany')` case |
| revert the body guard | its `pre('insertMany')` case |
| delete the `publishedAt` field | 4 cases |
| seed's MERN reading time 6 → 5 | `005` test |
| seed's Docker month MAY → MAR | `005` test |
| restore the old (wrong) seed header comment | `005` test |
| featured call site back to `createdAt` | 3 frontend cases |
| compact-row call site back to `createdAt` | 2 frontend cases |
| drop the `createdAt` fallback | 4 frontend cases |
| `formatReadTime` hardcoded to 1 | 2 frontend cases |

### Built by PF-97 — the admin Blog panel edits `sections[]` (2026-09-04)

```
backend/src/
  controllers/blogController.js   blogRules: content-required → body-required
                                    (sections[] OR content)
  routes/blogRoutes.js            POST: protect moved AHEAD of blogRules/validate
  __tests__/blog.test.js          + 6 cases  (14 → 20)
frontend/src/
  utils/blogForm.js               NEW  postToForm / formToPayload / formErrors
                                    + emptyForm / emptySection factories
  utils/__tests__/blogForm.test.js            NEW  31 cases
  components/admin/panels/AdminBlogPanel.jsx  content textarea REMOVED,
                                    sections editor added, error banner,
                                    list date → publishedAt || createdAt
  components/admin/panels/__tests__/AdminBlogPanel.test.jsx  NEW  21 cases
                                    — the FIRST admin component test
```

**Two defects, one root cause: the panel and the validator both still
believed in `content`.** PF-59 moved a post's body to `sections[]` in
Sprint 9 and neither was migrated with it. `grep -c "content:"
backend/src/seed.js` returns **0** — no post has ever carried the field
this code demanded.

- **`blogRules` required `content`**, so every sections-shaped POST was
  rejected with `400 "Blog content is required"`. This was the half
  already written up for PF-97.
- **The panel's editor was bound to `content` too**, and this half was
  not recorded anywhere. `getAllPostsAdmin` projects `{ content: 0 }` and
  the field is empty regardless, so `startEdit`'s `setForm({ ...post })`
  left `form.content` as `undefined`. The textarea rendered blank, was
  `required`, and the browser refused to submit. **No post was editable
  from the admin panel at all**, and the post's real body was never shown.

⚠️ **The owner chose the structured sections editor over a
markdown-round-trip textarea**, which is a deviation from a frozen design
file — `Admin.dc.html` still shows the Phase 1 markdown box. Recorded in
`locked-decisions.md`; a fidelity pass that "restores" it re-breaks the
panel.

**Also fixed, found while tracing:**

- **`POST /api/blog` validated the body BEFORE checking auth**
  (`blogRules, validate, protect`), so an unauthenticated caller got a 400
  describing the schema instead of a 401. Reordered to match
  `projectRoutes.js` and `skillRoutes.js`. Pinned by a test.
- **`setForm({ ...post })` PUT every server-owned field back** — `slug`,
  `views`, `publishedAt`, `createdAt` and `readingTimeMinutes`.
  `postToForm` is an explicit pick instead. The `readingTimeMinutes` echo
  is the one that mattered: PF-95 made `pre('validate')` skip its
  recompute when that field is modified in the same operation, so
  returning the old figure alongside rewritten sections asks the server
  not to update it. Not sending it removes the question rather than
  answering it. Guarded by six `it.each` cases.
- **A rejected save was an unhandled promise rejection.** `handleSubmit`
  awaited `mutateAsync` with no `catch`, so the form simply sat there.
  **That is why the inherited 400 went unnoticed for two sprints — the
  server was refusing every post and the panel said nothing.** Now an
  error banner, following `AdminSkillsPanel`'s existing inline idiom, and
  distinguishing an unreachable server from a rejected post per the
  lesson in `utils/loginError.js`.
- **The panel printed `createdAt` where the site prints `publishedAt ||
  createdAt`** (PF-95). Migration 005 set publish dates months before the
  seed's insert stamp, so the same post showed two different dates
  depending on where you looked.

**Three things the ticket got right only because the code was traced
first:**

1. **No section-shape rule was added to `blogRules`.** A probe showed
   `sectionSchema`'s own `pre('validate')` already surfaces as
   `name = 'ValidationError'`, which `createPost`'s existing handler
   converts to a readable 400. A second copy of that rule in the
   controller would have been a second source of truth for it.
2. **The body rule is hung off `body('sections')`, not a bare `body()`.**
   Measured across all five shapes first: a custom validator on a *named*
   field runs even when that field is absent. A rule that only fired when
   `sections` was present would have waved through the exact request the
   ticket exists to reject.
3. **`PUT /:id` deliberately got NO rule array.** `blog.test.js:120` sends
   a partial body (`{ title: ... }`); adding `blogRules` there would have
   400'd it. PF-96 already made `save()` run full document validation on
   that path, so the model is the correct gate.

**`emptySection()` is a factory, not a constant, and that is load-bearing.**
A module-level `const EMPTY_SECTION = { body: [] }` hands the same array
instances to every section on the form, so typing a paragraph into section
3 appends it to sections 1 and 2 — a spread copies the object but not the
arrays inside it. Guarded directly.

**Second half, same day — the tag vocabulary picker.** The owner spotted
from the design that the chip picker was missing and asked whether it
belonged to this ticket. It did: it sits inside the blog edit form
(`Admin.dc.html:486-497`), no other ticket owned it (PF-98's "tag chips"
are the PUBLIC index filter), and the API behind it — `Vocabulary`, list,
create, cascading delete, impact count — was built by **PF-61/PF-62 in
Sprint 9 and had ZERO frontend consumers** ever since.

```
frontend/src/
  services/vocabularyService.js         NEW  list / impact / create / remove
  hooks/useVocabulary.js                NEW  + useVocabularyImpact
  hooks/__tests__/useVocabulary.test.jsx NEW  7 cases — the FIRST test under
                                          src/hooks/__tests__/
  utils/blogForm.js                     + tagList / hasTag / toggleTag / removeTag
  utils/__tests__/blogForm.test.js      + 14 cases  (31 → 45)
  components/admin/panels/AdminBlogPanel.jsx
                                        + TagPicker + ChipDeleteConfirm
  components/admin/panels/__tests__/AdminBlogPanel.test.jsx
                                        + 20 cases  (21 → 41)
```

⚠️ **A real bug was found by a test, and it was invisible on screen.**
`ChipDeleteConfirm` renders INSIDE the post `<form>` (it hangs off the tag
picker, which is a form field), and a `<button>` with no `type` defaults
to `type="submit"`. So confirming a tag deletion **also saved the whole
post and closed the editor**. The tag really was deleted, so the action
looked like it had worked — it just silently did something twice as large.
Caught only because a test asserted the tags field still existed
afterwards. The existing Delete-Post modal escapes this purely by being
rendered outside the form. **Fix: `type="button"` on both buttons**, with
two regression guards.

⚠️ **`useDeleteVocabulary` invalidates the BLOG caches, not just the
vocabulary list.** The delete cascades server-side (`$pull` across every
post), so invalidating only the chip list would leave the admin list and
the public site rendering tags that no longer exist in the database — a
staleness that surfaces much later and reads as "the delete didn't work".
That contract is unobservable from the component, so it is pinned in
`hooks/__tests__/useVocabulary.test.jsx`.

**Third piece — `?inUse=true`, so the tag pool can drive the public chip
row (2026-09-04).** The owner asked that a tag added in admin appear in
`Blog.dc.html`'s search-bar chip row, and a deleted one vanish from both the
posts and that row. The delete half already worked (the cascade). The add
half needed a decision, because the design does not store a chip list — it
derives one (`Blog.dc.html:327`).

```
backend/src/
  controllers/vocabularyController.js   TARGETS + publicFilter per type;
                                          getVocabulary accepts ?inUse=true
  __tests__/vocabulary.test.js          + 10 cases  (19 → 29)
```

**The rule, owner-decided:** a chip appears when a vocabulary tag is on at
least one **PUBLISHED** post. Full reasoning and both rejected alternatives
are in `locked-decisions.md`. The short version: the whole pool would render
chips that return "no posts found", and deriving from the fetched posts is
no longer possible because PF-96 made filtering server-side — the response is
already filtered, so derived chips would shrink as you filter.

⚠️ **`impact` and `?inUse=true` deliberately use DIFFERENT filters** —
impact counts every post including drafts (the cascade really does strip
drafts; the confirm must not understate it), inUse counts published only (a
draft-only tag must not become a public chip). They read like duplicated
logic. Unifying them breaks one or the other, and there is a comment in the
controller saying so.

⚠️ **Omitting the param must return the FULL pool** — the admin picker needs
to offer a tag before anything uses it, or a new tag could never reach a
first post. That is the regression most likely to bite and it has its own
test.

**4 more mutations, all caught** (control 29/29): `publicFilter` → `{}` (2
fail) · case-sensitive compare (1) · `inUse` ignored (4) · `inUse` applied
unconditionally (3).

⚠️ **A restore-from-copy mistake happened here and the CONTROL RUN caught
it.** The snapshot used for restoring between mutations was taken *before*
the `inUse` implementation, so the first restore silently reverted the
feature and every later mutation ran against code that no longer had it —
reporting failures that meant nothing. The tell was the control run failing
4 tests with the controller "restored". **Take the snapshot AFTER the edit
being tested, and treat a failing control as a broken harness, not a broken
fix.** This is the same family as the documented `git checkout` trap; the
copy discipline does not help if the copy is of the wrong state.

**Live against `portfolio_dev`**, baseline recorded first and re-verified
after:

```
BASELINE  vocab: 12 | posts: 4
0. plain / inUse          → 12 / 12
1. after adding unused tag→ 13 / 12    (plain grows, inUse must NOT)
2. tag on a DRAFT only    → 13 / 12    (inUse must STILL not count it)
3. after publishing       → 13 / 13    (now inUse counts it)
RESTORED  vocab: 12 | posts: 4 — identical to baseline, no residue
```

**⚠️ PF-98 note:** the chip row calls `GET /api/vocabulary/tag?inUse=true`
and prepends `'All'` itself. No server change is needed for `'All'` —
`buildMatch` in `utils/blogQuery.js` already treats it as no filter.

**7 more mutations, all caught** (control 93/93): case-sensitive
`toggleTag` · dropped blog-cache invalidation · `onRemoved` not stripping
the open form · confirm rendering its count before impact resolves ·
`type="button"` removed · ADD TAG posting a duplicate instead of picking ·
Enter no longer prevented from submitting.

**Live browser, `portfolio_dev`:** 12 chips render · click picks
(`aria-pressed` flips) · click again unpicks · Enter in the tag box adds
AND selects without submitting the post · the confirm reported the true
"No blog posts currently use it" for a fresh tag · removal stripped it
from the open form without submitting. ⚠️ The probe added and deleted a
real vocabulary row; verified afterwards that the collection is back to
**exactly** its original 12 values.

**The gate, after ALL THREE pieces:** frontend **798 / 798** (47 files) · lint
**exit 0** · build **225 modules**, 67.76 kB CSS (unchanged throughout —
the new test files sit under `__tests__/` and are excluded from Tailwind's
scan) / 428.83 kB JS. The first half alone measured 757 / 757 and 223
modules.

⚠️ **The first full backend run reported 2 failures — `auth.test.js` and
`skills.test.js`, neither touched by this ticket. Not real.** `auth.test.js`
alone took **915 s** against a normal whole-suite time of ~165 s: the
documented **timeout** shape. Re-run together they passed in **39 s**, and
the full suite then passed clean. Reproducibility is the discriminator, as
the Silent-failures entry says; the failure did not reproduce.

**9 mutations, all caught**, restored from copies and then `diff`-ed
against the originals to confirm the files actually came back:

| mutation | caught by |
| --- | --- |
| `blogRules` requires `content` again | 4 backend cases |
| validation back in front of `protect` | the 401 case |
| empty `sections: []` counts as a body | its own case |
| `postToForm` spreads the whole post again | 7 frontend cases |
| `formToPayload` keeps blank paragraphs | 5 cases |
| `emptySection` becomes a shared constant | 4 cases |
| list date reverts to `createdAt` | its own case |
| save error swallowed again (no catch) | its own case |
| client-side validation gate removed | its own case |

### Built by PF-98 — `/blog` is a real page (2026-09-05)

**The route existed nowhere.** `App.jsx` had `/`, `/admin/login`, `/admin`,
`/admin/*` and `*`, so the five Blog-teaser links PF-86 pointed at `/blog` all
rendered `NotFoundPage`. Meanwhile PF-96's server-side `?q=`/`?tag=` and
PF-97's `?inUse=true` had **zero frontend callers**. PF-98 built the page that
consumes all of it.

```
frontend/src/
  pages/BlogPage.jsx                     NEW  the index
  pages/BlogPage.module.css              NEW  53 rules, transcribed
  pages/__tests__/BlogPage.test.jsx      NEW  59 cases
  utils/blogMeta.js                      NEW  formatMonth + formatReadTime,
                                              EXTRACTED from BlogSection
  utils/__tests__/blogMeta.test.js       NEW  14 cases
  hooks/__tests__/useBlog.test.jsx       NEW  16 cases
  App.jsx                                + <Route path="/blog">
  services/blogService.js                getPublished({ q, tag })
  hooks/useBlog.js                       + blogListParams; key gains 'list';
                                              keepPreviousData
  services/vocabularyService.js          list(type, { inUse })
  hooks/useVocabulary.js                 + inUse, in a DISTINCT key
  components/sections/BlogSection.jsx    imports the two moved formatters
  styles/__tests__/revealTransition.test.js  scan widened to src/pages
frontend/e2e/blog.spec.js                NEW  12 cases
```

**No backend change at all.** Everything PF-98 needed was already serving.

**The two-query count.** The design's pill reads `4 POSTS · ALL TOPICS`
unfiltered and `2 OF 4 POSTS` filtered (`Blog.dc.html:586`), so it needs the
UNFILTERED total, which a server-filtered response cannot carry. `BlogPage`
mounts `useBlogPosts({ q, tag })` and `useBlogPosts()` together;
`blogListParams` normalises both, so while nothing is filtered the two produce
an identical key. **Measured on a fresh load: one request.**

**⚠️ The gate.** frontend **887 / 887** (50 files, was 798/798 in 47) · lint
**exit 0** · build **228 modules**, CSS 67.76 → **74.58 kB**, JS 435.92 kB ·
backend **323 / 323** (25 suites) · e2e **51 passed + 1 pre-existing flaky**
of 52.

**Five mutations, all caught, control green before and after:** chips derived
from the posts (2 failed) · the ghost `01` put back (1) · `.sweep` swept up
with it (1) · the param normaliser removed (9) · the grid tag pill collapsed
onto BlogSection's (2). A sixth, on the widened reveal guard, confirmed it now
actually reads `pages/BlogPage.jsx` rather than passing because it scanned
nothing.

**⚠️ Three findings, none of them PF-98's own code**, all recorded in
`.claude/silent-failures.md` and Outstanding work: the `sweep` keyframe has
never painted on either existing consumer; a `fullPage` screenshot captures
every below-the-fold reveal at opacity 0; and the E2E suite already exhausts
the backend's rate limiter.

**⚠️ The second pass found three defects in the TESTS, none in the code.**
Every one was an assertion that was wrong about its own subject: `SEP` where
en-GB produces `SEPT`; a month-boundary fixture that depends on the machine's
timezone; and an e2e test asserting "one Back returns to `/blog`" for a URL
write that uses `replace`, which overwrites the very entry it would return to.
The lesson is the recurring one — **a failing test is a claim about the code
that has to be checked in both directions.**

Report: `new mds/E8/PF-98-blog-index-page.md`.

### Admin lockout and credential rotation (2026-09-12)

**The local admin account could not be signed into, and the password was not
recoverable.** Recorded because the diagnosis is reusable and the cause is a
shape that will recur.

**The symptom:** `POST /api/auth/login` returned 401 for
the old demo address using `backend/.env`'s `SEED_ADMIN_PASSWORD`.

**The diagnosis, read-only** — a script that connected, read the single `User`
with `.select('+password')`, and ran `bcrypt.compare` against two candidates,
**printing booleans only, never a value**:

```
database: portfolio_dev    userCount: 1    createdAt: 2026-09-06
hashLooksLikeBcrypt:     true
matchesEnvSeedPassword:  false
matchesDemoDefault:      false
```

So the stored hash matched **neither** `.env` **nor** `seed.js`'s
`Admin@1234!`. The account had been created on 2026-09-06 with a value that no
longer existed anywhere on disk, and bcrypt is one-way — there was nothing to
read back. ⚠️ **The two booleans are the whole diagnosis**: without the second
candidate, "the .env password is wrong" looks like "the .env password is
stale", and re-seeding looks like the fix.

**The fix: a one-document reset, NOT `npm run seed`.** Seeding would have
wiped Project, Skill, Blog, About and User to solve a one-field problem.
The script set `email` and `password` on the existing document and called
**`.save()`**.

⚠️ **`.save()` is load-bearing and `findByIdAndUpdate` would have failed
silently.** `User.js` hashes in a `pre('save')` hook, which update queries do
not run — the password would have been stored as **plaintext**, every login
would have kept failing, and the document would have looked entirely correct
in any client. Logged to Silent failures; same family as `validateSync()`
running no middleware and `insertMany` bypassing `pre('validate')`.

⚠️ **The script verified itself through the REAL login route** rather than
trusting its own write: `POST /api/auth/login` → 200 with a token, then
`GET /api/auth/me` → the new address. Assuming the write worked is how the
original problem went unnoticed.

**Two changes came with it, both owner decisions:**
- The account email moved from the old demo address — the **public demo
  address printed in `seed.js`**, and therefore the first thing anyone reading
  the repo would try — to `pcgallege@gmail.com`.
- A `SEED_ADMIN_EMAIL` line was added to `backend/.env`, which had none, so a
  future `npm run seed` recreates this account rather than the demo one.

⚠️ **The trigger was the FOURTH credential leak into chat in this project's
history** — one line of `backend/.env`, pasted while asking how to find the
password. The rotation was folded into the reset. The standing rule is
unchanged and is the reason this is written down: **read a value's *shape*,
never its contents** — `length`, `quoted?`, `has spaces?` answered the question
here without the secret ever being printed.

⚠️ `portfolio_e2e` was **not** touched — it has its own `SEED_ADMIN_EMAIL` and
`SEED_ADMIN_PASSWORD` in `.env.e2e`. Confirmed by re-running `admin.spec.js`
after the change: **6 passed**.

---

### Infrastructure — databases, credentials, Cloudinary (2026-08-31)

Three pieces of work with no ticket between them, done after the Sprint
12 merge and recorded here because nothing else will lead anyone to
them. All of it verified by document count and live API response rather
than by name — the discipline the database entry in Silent failures has
been insisting on since 2026-08-18.

The database half closes the "QUEUED, NOT DONE" item in Outstanding
work. The Cloudinary half found a **production defect nobody was looking
for**, while investigating something else entirely.

**The four-database convention.**

| database | who reads it | set in |
| --- | --- | --- |
| `portfolio_prod` | the live site | Vercel's `MONGO_URI` (Production + Preview) |
| `portfolio_dev` | local development | `backend/.env` |
| `portfolio_test` | the Jest suite | `npm test`'s URI rewrite — **unchanged** |
| `portfolio_e2e` | the Playwright suite | `.env.e2e` — **unchanged** |

**No staging database — considered and rejected.** It would need a second
frontend deploy, a second backend deploy, a third set of environment
variables and a data copy kept in sync; for a solo portfolio that is
ceremony, and the kind that drifts out of date until it is actively
misleading.

**The moves, in order — and the order is the point, because two of them
were verified before anything downstream was touched:**

1. **`portfolio_dev` created** by `mongorestore` from the 2026-08-29
   22:48 backup (`~/mongo-backups/20260829-2248`), then counted: abouts 1 ·
   blogs 4 · contacts 2 · projects 4 · skills 26 · users 1 ·
   vocabularies 32 = **70**. `backend/.env` repointed `/test` →
   `/portfolio_dev`, confirmed live: `GET /api/health` →
   `database: "portfolio_dev"`, `GET /api/skills` → 26 with **Java last**,
   which also proves migration 004's ordering came across with the data.
2. **`test` renamed to `portfolio_prod`** via a **fresh** `mongodump` of
   `test` taken 2026-08-31 15:06 — deliberately not the 08-29 backup,
   since production may have moved since — plus `mongorestore` with
   `--nsFrom`/`--nsTo`. Verified collection by collection across **both**
   databases **before Vercel was touched**: abouts 1=1 · blogs 4=4 ·
   contacts 3=3 · projects 4=4 · skills 26=26 · users 1=1 ·
   vocabularies 32=32 = **71**.
3. **Vercel's `MONGO_URI` updated** (`my-portfolio_backend`, Production
   and Preview scope) `/test` → `/portfolio_prod`, redeployed with the
   build cache cleared. ⚠️ **Verified against the DEPLOYED backend, not
   localhost** — `GET /api/health` → `database: "portfolio_prod"`,
   `GET /api/skills` → 26, Java last. A localhost check proves nothing
   here: it reads `backend/.env`, which step 1 had already repointed, so
   it would have come back green with Vercel untouched.
4. **`test` LEFT IN PLACE**, untouched, as a two-week rollback. Nothing
   reads it as of the rename. **Drop after ~2026-09-14** — dated reminder
   in Outstanding work.
5. **`portfolio`, `portfolio_scratch` and `sample_mflix` DROPPED**
   through the Atlas UI's type-to-confirm. Confirmed gone with
   `db.adminCommand("listDatabases")`: exactly **seven** remain — `admin`,
   `local`, `portfolio_dev`, `portfolio_e2e`, `portfolio_prod`,
   `portfolio_test`, `test`.

⚠️ **`contacts` went 2 → 3 between the 08-29 backup and the 08-31 dump,
and the new row is a GENUINE VISITOR SUBMISSION.** That retires this
file's own "there is no genuine visitor mail in production" note — true
when written on 08-29/30, false now. `portfolio_dev` therefore carries
70 documents against production's 71, and **that difference is real data,
not drift to be reconciled**: dev is a snapshot, and re-syncing it should
never run in the other direction.

`backend/.env.example`'s comment block was rewritten in the same session.
The old one named `test` as production and warned against repointing to
`portfolio` — which no longer exists to repoint to, so the warning had
become a pointer at nothing.

**Credential rotation.**

The `portfolio_admin` Atlas user's password was **rotated 2026-08-31**,
because the connection string — password included — was pasted into a
chat session during this work. **Third incident of this shape**; it is
also the reason the Working agreement now carries a written rule about
it, which it did not before.

Rotated through Atlas Database Access, then propagated to all three
consumers and **re-verified with a live health check after each one**
rather than assumed from the edit: `backend/.env` (`portfolio_dev`),
`backend/.env.e2e` (`portfolio_e2e`), and Vercel's `MONGO_URI`
(`portfolio_prod`).

**⚠️ CLOUDINARY WAS NEVER CONFIGURED IN PRODUCTION.**

~~The deployed backend carries **zero** `CLOUDINARY_*` environment
variables, so every upload path is non-functional in production.~~ —
**FIXED 2026-08-31.** The diagnosis is kept in full rather than trimmed
to the verdict, because **how** it was found is the transferable part:
nobody reported it, no test could fail on it, and it was found while
looking for something else.

**It surfaced sideways.** The question being asked was the orphan one
below — whether replacing a project or blog image leaves stale files in
Cloudinary, given that the résumé subsystem already handles its own
replacement correctly. That question turned out to have a much larger
one sitting in front of it: **there was nothing in the bucket to
orphan.**

`my-portfolio_backend` on Vercel carried four environment variables —
`MONGO_URI`, `JWT_SECRET`, `NODE_ENV`, `JWT_EXPIRES_IN` — and **no
`CLOUDINARY_*` row of any kind.** Not the cloud name, not the key, not
the secret, not the folder.

**⚠️ THE CAUSE IS A PLATFORM MIGRATION, NOT A MISTAKE IN ANY TICKET.**
The PF-63 ticket doc (`E5_PF63_Upload_Cloudinary.md`, in the owner's
external ticket folder — **not in this repo**; per-ticket guides are
pasted into chat, per the Working agreement) carries a step titled **"Add the Cloudinary
Vars to Railway."** This backend ran on Railway before it moved to
Vercel, and that one platform-specific step was never redone after the
move.

Every other PF-63 step is repo work and survived intact —
`config/cloudinary.js`, `services/storage.js`, the routes, the tests,
all present and all passing. **Only the step whose target was a hosting
dashboard was lost, and a hosting dashboard is the one place no test,
no lint and no build can look.** Same class as `.env.production`'s
trailing period in PF-92: a wrong value outside the repo cannot fail
anything the gate runs.

**Four independent lines of evidence, which is what made it safe to
call rather than merely suspect:**

| probe | reading |
| --- | --- |
| Vercel's env var list | `MONGO_URI`, `JWT_SECRET`, `NODE_ENV`, `JWT_EXPIRES_IN` — **no `CLOUDINARY_*`** |
| Cloudinary Admin API, `GET /resources/image` and `/resources/raw`, `prefix=portfolio` | **0 assets**, of any type, ever |
| `portfolio_prod`'s own data | `avatarUrl` empty · `resume.url` and `resume.publicId` both empty · every post's `coverImage` null |
| `config/cloudinary.js` | `cloudinary.config()` reads exactly those vars; `isConfigured()` is false without them |

⚠️ **Any one alone is explainable** — an empty bucket only means nobody
uploaded, and empty fields only mean nobody filled them. The four
together fit one story and no other, which is the whole reason to
collect four.

**⚠️ THE TWO UPLOAD PATHS FAIL DIFFERENTLY, AND NEITHER FAILURE WAS
VISIBLE FROM OUTSIDE.** Worth knowing before anyone tests the repair:

| route | guard | what a visitor to the admin panel would have seen |
| --- | --- | --- |
| résumé (`aboutController.js:133`) | `isConfigured()` | a clean **503 "File storage is not configured on this server"** |
| **`POST /api/upload`** (`uploadController.js`) | **none** | whatever the SDK throws — no `isConfigured()` check anywhere in that path |

So "silently non-functional" is right about the outcome and wrong about
the mechanism. The résumé path was **designed to fail loudly** and would
have, into an admin panel nobody had used; the generic path — the one
project images go through — has no such guard and would have produced
an opaque error. Grepped: `isConfigured` has exactly two non-test
consumers, `storage.js`'s re-export and that one `aboutController` line.

⚠️ **`CLOUDINARY_FOLDER` is OPTIONAL, despite reading like a fourth
requirement.** `isConfigured()` checks only cloud name, key and secret;
`storage.js:14`'s `defaultFolder()` falls back to `'portfolio'`. It was
set anyway, to match `.env.example` and keep the deployed folder
explicit rather than implicit — but a future audit should not treat its
absence as a fault.

**FIXED 2026-08-31.** All four vars added to Vercel at **Production and
Preview** scope, matching `MONGO_URI`, and redeployed. **Verified with a
real end-to-end upload against the deployed backend, not a dry run:**
`POST /api/upload` with a valid admin JWT and a real PNG returned
**201** with a genuine `https://res.cloudinary.com/<cloud-name>/…` URL,
`publicId` `portfolio/projects/…`, and matching dimensions. On this
session's evidence that is **the first confirmed-working upload through
the deployed backend in this project's history.**

⚠️ **This does NOT close the orphan question that started it** — see the
`publicId` item in Outstanding work. Cloudinary working is what makes
that gap start mattering.

#### PF-99 — `/blog/:slug` reading view, and the view counter — BUILT 2026-09-06

**Report:** `new mds/E8/PF-99-blog-reading-view.md`.

**The headline: most of this was already built and had nobody calling it.**
`GET /api/blog/:slug` has returned `{ post, prev, next }` since PF-96 with
ZERO consumers; `PATCH /:slug/view` has existed since PF-64 with zero
callers, which is the only reason every post's count read 0; `views` was
already in every list payload (both list endpoints use an EXCLUSION
projection) and `AdminBlogPanel.jsx` already printed it. The route was the
unlock.

**Backend, one change:** `getPostBySlug` now returns `index` and `total`,
both already computed to build the neighbours. No new endpoint, query or
aggregation.

**Scope grew past the estimate.** 8 points for the reading view; the view
counter was added by the owner during planning and cost roughly 3 more —
a new icon, a shared component, four presentation surfaces and their tests.
Same shape as PF-97 coming in at ~8 against a 5. ⚠️ **No new PF number was
invented for it** — it was built inside PF-99, per the standing rule.

**Teaser links narrowed**, the change `BlogSection.jsx:25-27` had scheduled
for Sprint 13 since 2026-08-21: the four POST links now go to
`/blog/${slug}`; BROWSE ALL WRITING stays on `/blog`. ⚠️ `BlogSection.test
.jsx`'s "points all five at /blog" guard failed on the first run — **it was
supposed to.** PF-86 wrote it so this narrowing would be a deliberate act
with a failing test attached. It was rewritten to pin each href to its own
post IN ORDER, because an `every(h => h.startsWith('/blog'))` version would
pass with every card pointing at the SAME post.

**Three real defects found in the SECOND pass, none by the first:**

1. **Two links with the same accessible name** — the not-found panel and
   the article's back link were both `← ALL POSTS` to `/blog`. Caught by
   Playwright strict mode; the unit test had asserted only the `href`. The
   panel's link is now `BROWSE FIELD NOTES →`.
2. **The hidden label read "1 views"** — invisible on screen by
   construction, and the most common state rather than an edge case.
3. **`--muted2` at 10.5px on the dark grid card measured 4.15 — under AA**,
   in the default theme. PF-91 Group A's existing remedy applied; 4.15 →
   7.00 and 4.55 → 7.68.

**Mutation-tested the new backend guard** (`index` → `total - 1 - index`):
3 of 4 new tests fail, control clean. The fixture's publish order disagrees
with its insertion order on purpose — without that the assertion would pass
against a numeral derived from anything, which is how PF-95's guard came to
pass 61 of 63 times against the rule it was watching.

**Gate:** frontend 1000 · lint clean · build clean · backend 352 · e2e 69.

**Follow-up 2026-09-07 — a second back control at the end of the read**
(owner-requested, a **fix** on this surface, no new number). Finishing a post
left only PREVIOUS / NEXT in reach, both sideways moves; the footer's "Field
Notes" goes to `/?nosplash=1#blog`, not the index. Added after prev/next,
same label logic, same derived values. ⚠️ **Two links now share one
accessible name deliberately** — the opposite call to the not-found panel's
rename one day earlier, and the distinction is in locked-decisions.

⚠️ **It surfaced a real bug that only the walked journey could find:** the
new control sits ~900px down a post, React Router carries scroll across a
navigation, and a shorter filtered index clamped to its own bottom —
measured `scrollY 912` vs `maxScroll 911`, putting the search box, chips and
CLEAR ALL above the fold. Fixed with a PUSH-only, once-per-mount landing
scroll on `BlogPage`. ⚠️ **The test guarding the once-per-mount ref was
VACUOUS on first write** — a pinned `useNavigationType` mock meant the
effect's dependency never changed, so deleting the ref left all 103 tests
green. Recorded in silent-failures.

Gate after: frontend **1011** · lint · build · backend **352** · e2e **71**.
⚠️ One backend run went red on `health.test.js` with a transient connection
error, on a frontend-only diff; not reproducible across two re-runs.

⚠️ **A measurement trap worth knowing before debugging anything locally:**
`vite.config.js`'s dev proxy targets `http://backend:5000` — the DOCKER
service hostname — while `.env.development` sets `VITE_API_URL` to
localhost:5050, so **the app bypasses the proxy entirely in local dev.**
Probing with relative `/api/…` URLs from the page returns `502
getaddrinfo ENOTFOUND backend`, which reads exactly like "the backend is
down" while `/api/health` returns 200 throughout. Probe the URL the app
actually calls.

### PF-102 — the Sprint 13 gate (2026-09-07)

Run fresh, not aggregated from the ticket reports — PF-84's precedent, and
PF-92's. PF-84 assembled its gate from reports, came back green, and CI
then failed on four E2E specs.

| Check | Result |
| --- | --- |
| Frontend (`npm run test:run`) | **1068 / 1068**, 51 files |
| Lint (`--max-warnings=0`) | exit 0 |
| Build | 233 modules · CSS 82.22 kB (gzip 16.68) · JS 446.16 kB (gzip 137.70) |
| Backend (`npm test`) | **352 / 352**, 25 suites, 320.0s |
| E2E | **72 / 72**, 2.1m, **no flaky bucket** |
| Frontend coverage | 91.58 / 87.57 / 85.46 / 93.85 vs 70/55/70/70 |
| Backend coverage | **78.58 / 66.66 / 86.77 / 79.36** vs 70/60/70/70 |
| Commits ahead of `master` | 19 |
| Diff vs `master` | 69 files, +24,605 / −8,113 |

⚠️ **PR #6 was confirmed MERGED first** (`79835e0`, 2026-08-30) — the check
CLAUDE.md asks for before trusting `master` as a base.

⚠️ **SIX COMMANDS, NOT FIVE.** `test:coverage` is absent from the
documented gate and **CI runs it**, in both packages. Sprint 12's PR
called out "five commands, not four"; this is the next hole in the same
wall. Logged in Outstanding work.

**What the gate found, beyond the numbers:**

- ⚠️ **Migration 006 has NOT been run against production, and merging will
  not run it.** Live posts still report `readingTimeMinutes` 6/7/4/5 —
  values migration 005 wrote on 2026-09-02, transcribed from the design
  and never true of the bodies (158/123/89/64 words → 1 minute each).
  PF-103 removed the literals from `seed.js`, but `seed.js` only runs on a
  fresh environment. **This is the class of defect a production pass
  exists for: no test, lint or build can see a stale database value.**
- ⚠️ **`footer.spec.js:131` is a SECOND flake in that file**, distinct
  from the already-logged `:38`. Observed five times: failed · passed ·
  failed · flaky · flaky, and 9/9 in isolation. Only fails on slow runs.
  The existing note named the wrong test; corrected.
- **32 `429`s in the E2E run** against a documented 27 baseline —
  pre-existing rate-limiter exhaustion, still unaddressed.

**Production verified READ-ONLY, deliberately.** `/api/health` reports
`database: "portfolio_prod"` — the field carrying the truth, since the
route sits in front of `connectDB()` and a 200 alone proves nothing.
`.env.production` is correct; PF-92's trailing-period bug has not
regressed. ⚠️ **No Contact POST this time** — PF-92's gate wrote a
permanent production record that is still outstanding.

⚠️ **Production runs `master`, so PF-96's `?q=`/`?tag=` filtering returns
every post there.** `utils/blogQuery.js` is branch-only. Expected, not a
defect — the merge deploys it. Worth writing down because the symptom
looks exactly like a broken filter.

**Sprint 13 is complete.** PR body: `new mds/E8/PF-102-sprint-13-pr-body.md`.
The owner opens the PR, merges, and moves the board. There is **no separate
retrospective document** — this section is the record, matching Sprint 10,
11 and 12.

### Outstanding work — deferred deliberately, not lost

**⚠️ PF-153 swept this list on 2026-11-07; its table at the end of this file gives every open item's outcome.** Older bullets below are kept as history: where one disagrees with that table, the table wins.

- **PF-146 follow-ups (2026-11-04).** (1) Sign-in renewal: FIXED in PF-147. (2) **DONE in PF-153, Google's list still the owner's:** remove the old address
  from `corsOptions.js`, `connect-src` and Google's list. (3) The owner's after-switch steps are all DONE. (4) Comments rewritten in PF-147.

- **PF-148 follow-ups (2026-11-05).** (1) DONE: Resend domain Verified and `RESEND_API_KEY` in Vercel before merge.
  (2) DONE: one real contact email, 12:26 UTC: SPF, DKIM, DMARC pass; Reply-To and To correct; `GMAIL_*` removed, app password revoked, local lines removed. A `no-reply@` email hasn't been seen live yet.
  (3) **After a few weeks of clean reports:** DMARC to `p=quarantine`. (4) E2E wasn't run locally (mail is off there); CI runs it.
- **PF-147 follow-ups (2026-11-05).** (1) **DONE:** owner confirmed Chrome and Safari, with Google sign-in; settles the Safari check. A phone and the DevTools cookie view
  weren't mentioned, so they aren't recorded as passed. (2) **DONE in PF-153:** deleted
  `OLD_REFRESH_KEY` from `session.js`. (3) **PF-152:** Postman must send an allowed `Origin` to refresh/sign-out. (4) **PF-140** inherits
  `sendSession`. (5) The cause of the owner's extra sign-ins stays UNCONFIRMED: read Vercel's logs for `[session] A used refresh token`.
  (6) A crash between the claim and creating the successor reads as theft after 60 s; accepted.

- **⚠️ MIGRATIONS 001–006 CAPTURE `--dry-run` AT MODULE SCOPE.** Found in
  PF-111, 2026-09-23, by 007's own control test — which passed `--dry-run`
  and watched the script WRITE. `const DRY_RUN = process.argv.includes(…)`
  binds the flag to whatever argv held when the file was first `require()`d.
  Correct for `node script.js --dry-run`, where argv precedes the require;
  **silently wrong for any programmatic caller, who gets a LIVE run** no
  matter what argv says afterwards. 007 reads it inside `run()` instead.
  Not fixed in 001–006: out of PF-111's scope, and nothing imports them
  today — but "import `run` and call it" is exactly what a migration test
  or an orchestration script does, and 007's test is the precedent.
  ⚠️ **005 has run in production and is frozen** — a fix there is a new
  numbered script, not an edit.
- **`POST /api/upload` now has ZERO consumers** (PF-111). The four dedicated
  media routes superseded it for every real use; it was **kept** and given
  the `isConfigured()` 503 guard it never had, because deleting an endpoint
  is its own decision. **PF-120's call.** ⚠️ It is still the only path that
  accepts AVIF and PDF for generic storage, so removing it is not purely
  subtractive.
- **`aboutRoutes.js:16` still runs `validate` BEFORE `protect`** — an
  anonymous PUT gets a 400 describing the schema instead of a 401.
  ⚠️ PF-111 edited this exact file and deliberately did NOT fix it: it is
  PF-112's listed scope and PF-120 re-checks the pattern repo-wide, and
  silently absorbing it would have left both tickets looking done when one
  of them had not run. One line, when PF-112 reaches it.
- **A portrait migrated from a legacy bare URL carries NO `publicId`** and
  its file can never be deleted (PF-111). Structurally unfixable — a
  Cloudinary `public_id` is not derivable from a delivery URL in general,
  since transformations, versions and folder prefixes all appear in the
  path. Zero impact in practice: the field is empty in every environment.
  Migration 007 prints a warning naming the consequence when it happens.

- **⚠️ PF-118 — owner's own priority list, 2026-09-16.** The owner asked for
  "everything — buttons and backend editing" to be checked and then said
  *"no need to rush, keep it in mind; when the audit comes check areas I
  critically mentioned."* Those areas, plus what the 2026-09-16 trace found:
  - **The public About section is entirely hardcoded** — name, title, bio,
    stats, location; editing the About panel changes NOTHING public except
    (since the fix batch) the availability line. PF-81's known regression;
    needs its own wiring ticket with owner sign-off on which fields.
  - The featured/order rule is now DECIDED (badge on every featured card) —
    PF-118's three options are superseded; do not re-present them.
  - `Skill.order` and `About.stats[]` not editable; messages delete has no
    confirm; `PUT /api/skills/:id` has no UI (PF-114).
  - The footer marquee copy is still a literal (flagged, owner undecided).
    ✅ **PF-118:** follows availability (owner, 2026-10-12).
- **⚠️ PROPOSED EPIC — Analytics panel (owner asked 2026-09-16, discussion
  only). Full plain-English plan, verified against Vercel's docs 2026-09-17:
  `new mds/E9/analytics-panel-plan.md` — Vercel Web Analytics (free, 1-month
  window, NO custom events on Hobby) + its public API for traffic, our own
  daily-totals ping for clicks + `Contact.country`, three tickets A/B/C ~18
  pts. ⚠️ Ticket A's two-line script install could ship early so history
  starts accumulating; Vercel cannot backfill.** Day-by-day visitors, messages, and country of origin, inside the
  admin panel. Nothing exists today. Shape agreed in discussion: a
  cookie-free beacon `POST /api/analytics/visit` (daily-rotating hash of
  IP+UA, no IP stored), country from Vercel's `x-vercel-ip-country` header
  (free, absent locally → "unknown"), `Contact.country` stamped at
  submission, `GET /api/analytics?from&to` daily rows, an admin panel with
  hand-drawn SVG bars + a country table. ⚠️ "Emailed me" is NOT knowable —
  only mailto-link CLICKS can be counted; label it that. Decisions still
  open: privacy stance, bot filtering, own limiter (30/min like the view
  counter), retention/roll-up, build vs buy (Plausible/Umami do not feed the
  panel). ~13 pts over two tickets; Sprint 15/16, not 14.

- **⚠️ `scanline` is WRONG FOR BOTH SCREENS and deliberately untouched.**
  Found in PF-109, 2026-09-16. `base.css` has `-100% → 100vh`; the Portfolio
  prototype says `-120% → 1200%` and Admin says `-10% → 1100%` — it is a
  per-screen keyframe like `riseIn`, transcribed as one and matching neither.
  Not fixed because it has **no consumer on either screen by owner
  decision**: the splash's two travelling lines were removed 2026-08-17 and
  the login's sweep was declined 2026-09-16. If a consumer ever appears, split
  it per screen first (`scanline-portfolio` / `scanline-admin`), the riseIn
  precedent; do not "fix" the base body to one screen's value.
- **The login's email placeholder still reads the old demo address**
  (`AdminLoginPage.jsx`, the export's own copy). Once PF-122 makes the real
  account `pcgallege@gmail.com`, a placeholder naming the demo account is
  either stale or, if updated, a public hint at the admin address. PF-122's
  file list does not include the login page — **PF-122 decides**; PF-109 left
  the prototype's value.
- **`auroraA` / `auroraB` are corrected and STILL unconsumed** (PF-109). The
  login's aurora stage was replaced by the site's ambient layer, so there is
  no carrier and no consumer. They stay in the library because
  `keyframes.test.js` pins the design's set by name; a removal is its own
  change and would drop the design's count to 32 names.

- **⚠️ `flt-admin` AND `drift-admin` CAN NEVER HAVE A CONSUMER.** Found in
  PF-107, 2026-09-12. `frontend/src/styles/keyframes/admin.css` defines both,
  but `docs/design/Admin.dc.html` contains **no `@keyframes flt` and no
  `@keyframes drift`** — grepped across all three prototype files. They were
  transcribed by symmetry with the Portfolio screen during E6 and are
  unreachable by construction, not merely unused.
  ⚠️ **Do not add `.kf-flt-admin` / `.kf-drift-admin` carriers** — there is
  nothing for them to carry. Not deleted in PF-107 because `keyframes.test.js`
  pins the library by name AND by count, so removal is its own change.

- **⚠️ `sheen-admin` DOES NOT MATCH the prototype it was transcribed from.**
  Found in PF-107. `Admin.dc.html:32` defines
  `0%{translateX(-120%)} 55%,100%{translateX(220%)}`; the repo's `sheen-admin`
  is `translateX(-30%) skewX(-20deg) → translateX(130%)` — a different shape
  with a skew the export has no trace of. **PF-109 is the first ticket that
  will consume it** (the login button's travelling sheen) and should reconcile
  it against the export before doing so. ⚠️ `sheen-portfolio` and `sheen-blog`
  have no `@keyframes sheen` in their prototypes at all, so the whole `sheen-*`
  family may be invented; that is a wider question than PF-109.

- ✅ **CLOSED by PF-116 (2026-10-08): both tokens DELETED, owner decision.**
  **`--acc2` / `--acc2rgb` have ZERO consumers and their last justification has
  expired.** The `tokens.css:17` comment said "theme toggle only", which went
  stale when the 2026-08-22 rework replaced the prototype's switch with the
  44x44 icon button. The stated reason they survived was that the Blog and
  Admin screens were unbuilt — Blog shipped in Sprint 13, and PF-107 built the
  admin shell reusing the site's toggle rather than the prototype's `--acc2`
  pill, so admin does not claim them either. **PF-107 corrected the comment and
  deliberately did NOT delete the tokens**: `tokens.test.js` pins both names in
  its `FLAT` and `LIGHT_OVERRIDES` arrays, so removal is its own change.

- **Two `onMouseEnter`/`onMouseLeave` handlers survive in
  `AdminProjectsPanel`** (row-action buttons, ~`:172-173`). PF-107's scope was
  bounded to inputs, labels and their FOCUS handlers; button hover work is
  PF-113's. ⚠️ `adminFoundation.test.js`'s handler guard is written narrowly
  (`onFocus` only) for exactly this reason — a blanket ban would fail for work
  that ticket deliberately did not do.

- ~~**`AdminOverviewPanel` has NO loading state.**~~ ✅ **Closed by PF-110
  (2026-09-16)** — the rebuilt panel shows a shimmer in the value slot and
  the shell paints no badge/meta/footer number until
  `GET /api/dashboard/stats` lands; both guarded by tests that fail on a
  `0` placeholder.

- **⚠️ The dead `i.activeTab` clause cannot be protected by any test.**
  PF-107 deleted it from `AdminLayout.jsx:124`. Mutation-tested: putting it
  back left all 20 shell tests green, because the clause changed no behaviour —
  the correct lookup behind the `||` always won. Recorded so nobody re-adds it
  believing a green suite means it is absent.

- **⚠️ MIGRATION 006 HAS NOT BEEN RUN AGAINST PRODUCTION, and merging the
  Sprint 13 PR will not run it.** Found by PF-102's read-only production
  pass, 2026-09-07: live posts still report `readingTimeMinutes` 6/7/4/5.
  Migration 005 wrote those on 2026-09-02, transcribed from
  `docs/design/Blog.dc.html`; measured, the four bodies are 158/123/89/64
  words and every one computes to **1 minute**. PF-103 removed the
  literals from `seed.js`, but `seed.js` only runs on a fresh environment
  (it wipes Project/Skill/Blog/About/User first), so a live database keeps
  the old values until 006 runs.
  ⚠️ **Its `--dry-run` output is ambiguous BY DESIGN** — the failure mode
  prints `Already correct: 4`, identical to the correct result, because
  `validateSync()` runs no middleware. Plant a dirty value and confirm the
  probe sees it before trusting a dry run.
  ⚠️ **No test, lint or build can catch this.** It is a stale *data*
  value, the same class as PF-92's `.env.production` trailing period.

- **⚠️ `e2e/footer.spec.js:131` is a SECOND flake in that file** —
  "the scroll-to-top link actually returns to the top", distinct from the
  `:38` entry below. Recorded here as well as inline because the older
  note names only `:38` and sends people to the wrong test. Observed five
  times on 2026-09-07: failed · passed · failed · flaky · flaky, against
  9/9 in isolation in 14.5s. It fails only on slow runs (2.8–3.9m vs
  2.1m) — load-sensitive, same family as the `ScrollToTop` quiescence
  work. Not caused by Sprint 13.

- **✅ FIXED 2026-09-16 — `frontend/coverage/` was committed and not
  gitignored, so running the coverage command dirtied the tree with ~110
  files.** Pulled forward from PF-121 as a standalone chore commit right
  after PF-108 landed: `/coverage/` added to `frontend/.gitignore`, the 37
  tracked files untracked with `git rm -r --cached`. The owner's own words:
  the reports should not be in the repo. Original entry kept below for the
  reasoning. Found 2026-09-07 while running the gate. `backend/.gitignore:5` has
  `coverage/`; `frontend/.gitignore` has no such entry, and **37 coverage
  files are tracked**. `npm run test:coverage` modifies those 37 and adds
  ~70 untracked — so a `git add -A` stages generated HTML reports.
  ⚠️ Same family as the root `.gitignore`'s missing `node_modules` entry,
  and worse in one way: **CI runs `test:coverage` on every push**, so this
  is the documented gate's own artefact.
  ⚠️ **It reads as an oversight, not a choice**: the same file already
  ignores `/playwright-report/` (`:37`) and `/test-results/` (`:38`) —
  Playwright's artefacts — so E2E leaves the tree clean and Vitest's
  coverage does not. One test runner's output is ignored and the other's
  is committed. Fix is two steps — add
  `coverage/` to `frontend/.gitignore` and `git rm -r --cached
  frontend/coverage` — but untracking 37 committed files is its own change
  and was deliberately NOT bundled into an unrelated CSS fix.

- **⚠️ THE DOCUMENTED FIVE-COMMAND GATE DOES NOT RUN COVERAGE, AND CI
  DOES.** Found 2026-09-07. CI's `frontend` job runs lint → test:run →
  **coverage** → build, and its `backend` job runs **`test:coverage`**
  where the gate runs plain `npm test`. Thresholds are real and enforced:
  frontend 70/55/70/70 (`vite.config.js:36-41`), backend 70/60/70/70
  (`package.json:23-29`). **A green five-command gate can therefore land a
  red CI**, which is precisely the failure shape already documented for
  E2E — one step over. Measured headroom on 2026-09-07: frontend
  **91.5 / 87.45 / 85.46 / 93.85**, comfortable — but backend is
  **78.58 / 66.66 / 86.77 / 79.36**, and ⚠️ **branch coverage at 66.66%
  against a 60% threshold is the TIGHTEST margin in the project** (6.66
  points, where every other metric in both packages sits 15–25 clear).
  That is the number most likely to cross unnoticed on a backend change,
  and it is exactly the one the gate does not run. Worth folding into the
  gate before PF-102 opens the PR.

- **⚠️ `<ErrorBoundary>` DOES NOT PROTECT `BlogPage` OR `BlogPostPage`'s
  own inline JSX.** Found and measured in PF-101 (2026-09-07): a bad
  `sections[].body` blanked the entire page — `root.innerHTML.length === 0`
  — despite the `.map` sitting inside the boundary. JSX children are
  evaluated by the PARENT's render, so the throw happens above the
  boundary and it never mounts. `HomePage`'s boundaries are effective
  because they wrap real child components.
  **NOT fixed, deliberately**: not reachable through the real API
  (`sectionSchema` declares `body` as `[String]`, so Mongoose rejects a
  string), and the fix is a structural refactor — extracting the article
  body into a child component — which is beyond an audit ticket and needs
  its own decision. Full entry and the instrument in `silent-failures.md`.

- **No automated responsive coverage exists for ANY surface.**
  `playwright.config.js` declares one project (Chromium) at the default
  1280×720, and the only `setViewportSize` calls in the whole suite are
  two 1440×900 ones in `footer.spec.js`. PF-101's sweep was manual and is
  recorded in prose; nothing re-runs it. ⚠️ Related and larger: **no pass
  in this repo has ever used Firefox or WebKit** — every "measured in
  Chromium" line in this file is literal. Both were explicitly out of
  PF-101's scope.

- ~~**PF-101's responsive audit does not name the reading view**~~ —
  **RESOLVED 2026-09-07.** It was added to the sweep, along with the 404,
  which the ticket also predated. ⚠️ Worth keeping as a pattern: PF-101's
  written scope was stale in BOTH directions — it named surfaces that had
  grown, and it did not name two that had been built since. **A ticket
  described early in a sprint describes the sprint's starting state, not
  the state it will run against.**
- **`vite.config.js`'s dev proxy is dead outside Docker** — it targets
  `http://backend:5000` and local dev bypasses it via `VITE_API_URL`, so
  it has presumably been broken locally for a long time with nothing
  noticing. NOT touched in PF-99: changing a proxy target is not a
  reading-view ticket's business, and Docker depends on it. Added
  2026-09-06.
- **`BLOG_ADMIN_KEY` is `['blog', 'admin']`, byte-identical to the key
  `useBlogPost('admin')` produces** — a post slugged `admin` would share a
  cache entry with the admin list. Reported in PF-98 as latent.
  ⚠️ **PF-99 is the first ticket that actually CALLS `useBlogPost`**, so it
  is now reachable rather than theoretical. Still out of scope. Updated
  2026-09-06.

- ~~**⚠️ THE `sweep` SHEEN HAS NEVER PAINTED, ON EITHER CONSUMER.**~~
  **✅ FIXED — PF-101, 2026-09-07.** One line in `base.css`; all three
  consumers were already correct and none changed. The batching decision
  paid off exactly as intended. Full measurements, the control, and the
  new property guard are in `silent-failures.md`. ⚠️ The sheen is
  **subtle at the prototype's values** — effective source alpha 0.0635 at
  the band's peak, about +16/+10/+1 RGB through `screen`. That is the
  design's number; do not amplify it without asking.

  ⚠️ **ONE OF THE THREE CONSUMERS IT REVIVED WAS THEN REMOVED, hours
  later.** Seeing the About portrait's sheen for the first time, the owner
  asked for it gone (2026-09-07) — element and rule. PF-101's fix stands
  and the keyframe is still correct, but the count of live consumers is
  now **two**: `BlogSection`'s `.sweep` and `BlogPage`'s `.sweep`.
  `kf-sweep`'s carrier stays. ⚠️ **PF-101's own report says three** — it
  was accurate when written. Full entry in `locked-decisions.md`.

  `styles/keyframes/base.css` animates `transform`; both prototypes animate
  `background-position`. With a static `background-position` the gradient's
  band sits `background-size / 2` down from the box top — 515px inside a
  322px box on `BlogSection`'s `.sweep`, 1176px inside a 784px box on
  `AboutSection`'s `.portraitSweep` — so it is outside the paint area at
  every point in the cycle, and translating the box moves the background
  with it. Verified in a real browser against a control that DID paint.
  Full entry, with the numbers and the working instrument, in
  `.claude/silent-failures.md`.

  ⚠️ **PF-98 shipped `/blog`'s featured card with the same wrong keyframe on
  purpose**, so PF-101 changes one keyframe and gets three correct elements
  rather than chasing a fourth that was fixed early.

  ⚠️ ~~**`keyframes.test.js` pins keyframe NAMES, not their content**~~ —
  **WIDENED in PF-101.** It now pins the PROPERTY each of the 33 keyframes
  animates, plus a coverage assertion so a new keyframe cannot join the
  library unguarded. Values are deliberately NOT pinned — several
  magnitudes are owner-approved deviations, and a whole-body assertion
  would turn any future re-tune into a test failure.
  ⚠️ Small correction to the original note: the guard was not *purely*
  name-based even then — the `blink` assertion already pinned content, and
  it is the precedent the new one follows.

- ~~**⚠️ The E2E suite exceeds the backend's 100 req / 15 min / IP
  limiter**~~ — **FIXED 2026-09-07**, as an unnumbered fix, after it finally
  turned CI red. `globalLimiter` now carries
  `skip: () => process.env.NODE_ENV === 'test'`; measured 130 requests past
  the cap gave **0** `429`s, against **31** in the `NODE_ENV=development`
  control. `authLimiter` is deliberately still live in test.

  ⚠️ **The thing worth carrying forward is why it stayed hidden.**
  `express-rate-limit`'s window opens on the first request and resets 15
  minutes later. CI starts the backend fresh, so the whole suite sits in ONE
  window; locally the server has usually been up a while and a boundary
  refills the budget mid-run. Same suite, green or red on server uptime —
  the reason the count drifted 27 → 29 → 32 and read as noise. Full entry in
  `silent-failures.md`.

  ⚠️ It surfaced as `e2e/homepage.spec.js:79` timing out for 30s on
  `waiting for locator('main a[href="/blog"]')` — a message pointing at the
  splash, not the fetch. **Two defects, not one**: see the `BlogSection`
  entry below.

- ~~**⚠️ `BlogSection` dropped BROWSE ALL WRITING on a failed fetch**~~ —
  **FIXED 2026-09-07**, owner-approved the same session. `showGrid = !isError`
  gated the whole grid, and the browse link is a child of it — so a failed
  fetch left the section with a heading and **no route onward to `/blog`**,
  a dead end. The link's own comment claimed it "renders even while loading:
  it is a fixed link with no dependency on the query"; the gate above it
  quietly said otherwise for the life of the component.

  Now `showCards = !isError` gates the CARD SLOTS only and the grid is
  unconditional. ⚠️ Keeping `.grid` is load-bearing, not tidiness: its
  `auto-fit, minmax(min(100%, 340px), 1fr)` collapses to the single remaining
  track, so the link spans the section rather than sitting in a half-width
  cell beside an empty one.

  ⚠️ The old `drops the grid` test asserted the defect and was REPLACED, not
  worked around. Its successor was mutation-tested: re-gating the link fails
  it 1-of-82, and it pins the link as the **only** link in `section#blog`,
  because every card assertion on its own is equally satisfied by a
  successful fetch of an empty blog.

- **⚠️ `e2e/footer.spec.js:38` is flaky, and it is NOT PF-98's.** "footer nav
  links work from a 404, landing under the header" reported `flaky` in both
  the baseline run and the PF-98 run — it passes on retry. Playwright buckets
  `flaky` separately from `passed`, so a run reading `39 passed` out of 40 is
  not a skipped test.

  ⚠️ **A SECOND FLAKE IN THE SAME FILE, AND IT IS A DIFFERENT TEST —
  `footer.spec.js:131`**, "the scroll-to-top link actually returns to the
  top". Observed across four full runs on 2026-09-07: **failed · passed ·
  failed · flaky (passed on retry #1)**. In isolation it passes 9/9 in
  14.5s. Reproducibility is the discriminator this project uses, and it
  does not reproduce — it is load-sensitive, and the failing runs were the
  slow ones (3.3–3.9m against 2.0m).
  ⚠️ **Do not go looking at `:38` for this.** The existing note above
  names the wrong test for it; they are two distinct flakes in one file.
  Same documented family as the `ScrollToTop` quiescence work: *"a
  stability check that accepts the first plateau is a timer wearing a
  measurement's clothes — under load the main thread stalls, which pauses
  a smooth scroll."*

- **⚠️ A post slugged `admin` would share a cache entry with the admin list.**
  `useBlogPost(slug)` keys on `['blog', slug]` and `BLOG_ADMIN_KEY` is
  `['blog', 'admin']` — byte-identical for that one slug. Pre-existing (both
  keys predate PF-98) and deliberately not fixed there; PF-98 added the
  `'list'` segment to its own key so the LIST could not join the collision,
  and left the detail key alone. Pinned as a documenting test in
  `hooks/__tests__/useBlog.test.jsx` so it changes colour when someone fixes
  it.

- **The public list response still ships every post's full `sections[]`.**
  `getAllPosts` projects `{ content: 0 }`, which drops only the deprecated
  flat string — the whole body-as-array travels to a card view that renders
  the excerpt. A one-word backend change (`{ content: 0, sections: 0 }`), but
  a backend change, and `GET /api/blog` is out of PF-98's scope. Check
  PF-99's needs first: the reading view uses `getBySlug`, which is unaffected.

- **⚠️ `formatMonth` renders in the READER'S timezone and abbreviates
  September to four letters.** Both pre-existing (PF-86), both surfaced by
  PF-98's new unit tests, neither changed. `SEPT 2026` is en-GB's correct
  output and is wider than any month in the design's own fixture data, whose
  meta label is mono at .12em. And an instant within hours of a month
  boundary renders as a different month either side of the date line —
  `2025-12-31T23:59:59Z` is `JAN 2026` in Colombo. Pinning the formatter to
  UTC would change dates that currently render correctly for most readers, so
  it is a product call, not a bug fix.

- ~~**⚠️ EDITING A SEEDED POST IN THE ADMIN PANEL DROPS ITS "MIN READ" TO 1**~~
  — **RESOLVED BY PF-103 (2026-09-05).** Owner chose way out **1 + 3**:
  the computed value is the true one, and an optional pin exists for the
  cases that warrant one. `readingTimeMinutes` is now derived with a
  single writer and a client-supplied value is ignored; the pin moved to
  a new `readingTimeOverride` field, so the panel can round-trip it
  without the PF-97 echo trap. Migration 006 clears the fiction from an
  existing database (005 untouched — it has run in production). The four
  posts now read **1 MIN READ**, which disagrees with the design on
  purpose. Way out 2 (writing full-length bodies) was NOT taken and is
  worth raising again when PF-99 renders these 64-158 word posts. Full
  entry in `locked-decisions.md`; report:
  `new mds/E8/PF-103-blog-polish.md`. Original finding, kept because the
  measurements are the reason the decision went this way:

  The panel deliberately does not send `readingTimeMinutes` (PF-97's
  explicit pick), so `pre('validate')` sees `sections` modified with no
  explicit value and recomputes from the real word count. For post 1 that
  is **152 words → 1 min**, where the seed declares **6**.

  Measured on the four posts: the seed declares 6 / 7 / 4 / 5, transcribed
  from the design. The bodies in `seed.js` are short excerpts, roughly
  150 words each, so every one of them really computes to **1**. The
  declared figures only survive because nothing has ever edited a post —
  and PF-95 went to deliberate trouble to let them survive `insertMany`.

  ⚠️ **So the first real edit of any post silently changes what the public
  site shows**, from the design's 6 MIN READ to 1 MIN READ. Nothing is
  broken; the number simply becomes honest, and honest disagrees with
  `docs/design/Blog.dc.html`.

  ⚠️ **Do NOT "fix" this by having the panel send `readingTimeMinutes`
  back.** That is precisely the defect PF-97 removed — it freezes the
  figure forever, so a genuinely rewritten post keeps a stale reading
  time. The two behaviours are mutually exclusive and this is a product
  decision, not a code one.

  Three ways out, none taken:
  1. **Accept it.** The computed value is true; the seeded ones were
     transcribed for a design that assumed full-length posts.
  2. **Write real full-length bodies** into `seed.js` so the computation
     naturally lands near 6 / 7 / 4 / 5.
  3. **Add an optional reading-time override** to the admin form, so an
     author can pin a figure; blank means compute.

  ⚠️ The dev database was restored to the seeded values after the probe
  (`updateOne`, not `save()`, so the hook did not recompute it straight
  back). Verified: all four match `seed.js` exactly. **Production has
  never been edited through the panel and is unaffected — for now.**

- ~~**The admin Blog form's TAG CHIP PICKER is not built**~~ — **BUILT IN
  PF-97, 2026-09-04.** It was deferred to Sprint 14 earlier the same day
  and the deferral was reversed within hours, because the reasoning behind
  it was wrong: I described the picker as "a look-and-feel improvement"
  and the owner deferred it on that description. It is not. The `×`
  performs a **cascading delete across every blog post**, backed by
  `Vocabulary` plus a dedicated impact-count endpoint that PF-61/PF-62
  built in Sprint 9 and that had **zero frontend consumers** until now.
  ⚠️ **The lesson worth keeping is not about tags.** A feature was nearly
  lost to Sprint 14 because I summarised it by how it LOOKS rather than
  by what it DOES. When describing a deferral to the owner, describe the
  consequence, not the appearance.

- **The `tech` chip picker for the Projects panel is still not built.**
  Same `Vocabulary` API (`type: 'tech'`, cascading onto `Project.tech`),
  same endpoints, zero frontend consumers. PF-97 deliberately did not
  build it: different form, different panel, and folding it in would have
  dragged Projects into a Blog ticket. `useDeleteVocabulary` handles the
  `tag` cache invalidation only, and its test pins that `tech` does NOT
  invalidate the blog caches — whoever builds the Projects picker must add
  the project-key invalidation there.

- **The admin Blog form has NO `publishedAt` control, and that was a
  decision (2026-09-04).** A post created from the panel gets
  `publishedAt: null` and sorts by `$ifNull` fallback to `createdAt`,
  which for a new post is "now" — correct, and the reason no control was
  needed. **But there is no way to back-date or correct a publish date
  from the UI**; migration 005 is the only thing that has ever set one.
  The moment a second post needs a date that is not its creation time,
  this becomes a real gap. Not built because nothing required it and the
  design has no such field.

- ~~**⚠️ `ScrollToTop` covers the end of the copyright at ≤600px**~~ —
  **FIXED 2026-08-27**, owner chose hiding the button while the footer's
  bottom bar is in view, over padding the bar or shortening the
  copyright. Re-verified with `elementFromPoint`: **0/8 occluded samples**
  at 375 / 430 / 600, where it had been 2/8 · 2/8 · 1/8. Full account in
  the PF-90 close-out above.

  ⚠️ The button still floats over the Contact textarea at 375. Nothing is
  covered there — the field is larger than the button — so it was left
  alone, but it is the same control in the same position and any future
  change should be checked against both.

- ~~**⚠️ THE 404 PAGE NEEDS ITS OWN TICKET, AND SOONER THAN THE ADMIN
  REBUILD.**~~ **RESOLVED — PF-100, 2026-09-07.** All three failures are
  fixed and re-measured. Kept rather than deleted, because the ranking
  argument below is the reusable part and the framing was WRONG in a way
  worth recording.

  | node | token before → after | dark before → after | light before → after |
  | --- | --- | --- | --- |
  | the giant `404` numeral (now the headline) | `--border-bright` → `--strong` | **1.91 ✗** → **20.26 ✅** | 8.67 ✅ → 15.34 ✅ |
  | eyebrow "ERROR 404" | `--accent` → `--acc` | 6.79 ✅ → 10.02 ✅ | **2.44 ✗** → **6.12 ✅** |
  | body copy | `--text-body` → `--muted` | 7.90 ✅ → 7.68 ✅ | **2.10 ✗** → **6.35 ✅** |

  **⚠️ Why it outranked admin's 1.11, which is a worse number.** The
  numeral failed at **1.91 in DARK — the default theme, on a page any
  broken link reaches.** Admin's failure needs a deliberate theme toggle
  *and* a deliberate navigation to a route the owner alone visits. Reach
  beats severity. **That call was right** — this shipped in a 3-pointer
  while admin is still Sprint 14.

  ⚠️ **It was NOT a pin-to-dark candidate**, unlike admin: it failed in
  the theme pinning would lock it into. It needed the real palette, and
  that is what it got.

  ⚠️ **"Its fix is Phase 1 token work" — THIS ENTRY'S ORIGINAL CLAIM —
  WAS WRONG.** All three tokens are shared with the admin surface
  (`--text-body`: 15 consumers; `--border-bright`: scrollbar +
  `.btn-outline`), so re-tuning them repaints `/admin` and drags in
  Sprint 14's bundle. The fix was to stop reading Phase 1 tokens on this
  page at all. See the corrected Sprint 13 plan entry for the full
  reasoning; **a finding's proposed fix is a hypothesis, not a fact,
  and this one went three sprints unchecked because it sounded right.**

- **⚠️ `/admin` AND `/admin/login` ARE UNREADABLE IN LIGHT THEME, AND HAVE
  BEEN SINCE PF-67.** Found in PF-89's Step 1b sweep (2026-08-26),
  measured on the production build, **not fixed** — see the decision at
  the end of this entry, which reversed an earlier instruction.

  **The mechanism, and it is one line of cause.** `--bg` is the **ONE**
  Phase 1 token name that `tokens.css` also declares. `main.jsx` imports
  `tokens.css` after `global.css`, both at `:root`, so tokens.css wins —
  **and tokens.css's `--bg` flips with the theme** (`#050609` dark,
  `#EDE8DF` warm paper light). Every *other* Phase 1 token
  (`--text-primary`, `--text-body`, `--text-muted`, `--accent`,
  `--bg-surface`, `--border`, `--border-bright`) is declared **only** in
  `global.css`, which is a single **dark** palette that never flips.

  So **the ground flips and the ink does not.** Confirmed present in
  `e23d97b` (PF-67, the commit that created `tokens.css`) — `--bg` is at
  lines 23 and 56 of that very first version, in both themes.

  | node | dark | light |
  | --- | --- | --- |
  | `/admin` + `/admin/login` body ink (`--text-primary`) | 18.49 ✅ | **1.11 ✗** |
  | `/admin/login` eyebrow "PORTFOLIO CMS" (`--accent`) | 6.79 ✅ | **2.44 ✗** |

  1.11:1 is invisible, not merely low — the `<h1>` "Admin Sign In" is
  `#f1f5f9` on `#EDE8DF`. This is the light-theme bridge's bug **exactly
  inverted**: the bridge existed because Phase 1 ink sat on a Phase 2
  ground in three *sections*, and it was scoped away from admin on the
  reasoning that "admin panels' surfaces are the un-flipped dark
  `--bg-surface`" — which is true of the panels and **false of the page
  behind them**.

  **⚠️ WHY THREE SPRINTS OF WORK WALKED PAST IT.** You have to be in
  light mode **and then** open `/admin`. This site is developed in dark,
  and `/admin` is the one route the Phase 2 work never touched — PF-75's
  splash, PF-79's navbar and PF-88's footer are all mounted for
  `path="*"` **except** `/admin/*`. Nothing errors, no test fails, no
  console warning. It is the `ScrollToTop` finding again (PF-88's
  revisions) on a bigger surface: **light theme is where a Phase 1 token
  on a Phase 2 ground shows up, and it is the theme nobody develops in.**

  **⚠️ DO NOT PIN `/admin` TO DARK.** PF-89 proposed exactly that and the
  owner reversed it on 2026-08-26. `Admin.dc.html:16` carries a **full**
  light palette — every token redefined, including `--acc:#7E4800`,
  `--accInk:#ffffff`, `--ok:#0E7A55`, `--danger:#B4231F` — and
  `toggleTheme()` at line 796 with `pg-theme` shared across all three
  screens (verified: 2 occurrences of that key in each `.dc.html`).
  **Admin genuinely follows the site theme by design.** Pinning it dark
  would freeze behaviour the design explicitly rejects, and Sprint 14
  would undo it.

  **The real fix is Sprint 14 transcribing `Admin.dc.html:16`'s light
  palette, which requires deleting `global.css`'s `:root`** — the last
  Phase 1 stylesheet.

  **⚠️ ADMIN'S LIGHT THEME, THE `:root` DELETION AND THE
  `body { font-family }` CUTOVER ARE ONE PIECE OF WORK, NOT THREE.**
  `:root` is what every admin surface currently reads, so admin's light
  theme cannot land until it goes; and the font is deferred *only*
  because Phase 1 layouts still exist, which stops being true in the same
  ticket. Anyone scheduling these as three separate items will find each
  one blocked on the other two.

  **Two details from `Admin.dc.html` worth recording now, so Sprint 14
  does not transcribe past them:**

  - **⚠️ `--gnd` and `--srf` are BOTH `255,255,255` in the prototype's
    light theme, so a panel transcribed as `rgba(var(--srf),.5)` is
    invisible against the ground.** Admin panels are separated by
    **border and shadow** there, not by fill.

    ⚠️ **And this is NOT admin-specific — `Portfolio Revolution.dc.html`
    collapses them identically.** Checked rather than assumed, because
    the natural assumption is that the portfolio screen keeps them
    apart. Both screens: dark `--gnd:5,6,9` / `--srf:20,33,61`, light
    **both `255,255,255`**.

    **What DOES differ is this repo.** `tokens.css` light gives
    `--gnd: 251,248,243` and `--srf: 254,252,248` — separated where the
    design collapses them. An undocumented PF-67 deviation, found here.
    It does not rescue the panel: composited, `rgba(var(--srf),.5)` over
    `--gnd` lands at `253,250,246` against a `251,248,243` ground, a
    **2/2/3** per-channel delta. Invisible in the design, invisible in
    the repo — just for a slightly different reason.

  - **⚠️ Grain opacity is `.12` light / `.35` dark on admin** (line 791),
    against the portfolio's `.13`/`.45` (line 860), while `GrainOverlay`
    currently rests at **0.42** in both themes — see the Silent-failures
    entry on why 0.42 is the real resting value and not a flash. **Three
    values for one overlay across two screens; expected, not a bug.**
    Do not normalise them.

  **Two more Phase 1-token findings from the same sweep, reported and NOT
  fixed** — both were on Phase 1 surfaces. ⚠️ **The two `NotFoundPage`
  rows are FIXED as of PF-100 (2026-09-07); `ErrorBoundary` is NOT and
  stays open.**

  | node | dark | light | state |
  | --- | --- | --- | --- |
  | ~~`NotFoundPage` eyebrow "ERROR 404" (`--accent`)~~ → `--acc` | 6.79 ✅ → 10.02 ✅ | ~~**2.44 ✗**~~ → **6.12 ✅** | fixed, PF-100 |
  | ~~`NotFoundPage` body copy (`--text-body`)~~ → `--muted` | 7.90 ✅ → 7.68 ✅ | ~~**2.10 ✗**~~ → **6.35 ✅** | fixed, PF-100 |
  | ~~`ErrorBoundary` error detail (`--text-muted`)~~ → `--muted` | ~~**2.67 ✗**~~ → **7.39 ✅** | 6.21 ✅ | fixed, PF-116 |

  ⚠️ **`ErrorBoundary` did NOT go with the 404 and must not be assumed
  fixed by it.** PF-100 rebuilt `NotFoundPage` only. `ErrorBoundary` is a
  **Phase 2** surface with its own token (`--text-muted`), reached from a
  different code path, and PF-100 deliberately did not touch it — the 404
  renders static markup and mounts no boundary at all.

  ⚠️ ~~**The 404 is NOT a pin-to-dark candidate either**~~ — resolved.
  Its giant numeral was `--border-bright` at **1.91 dark** / 8.67 light,
  failing in the theme pinning would lock it into. It needed the real
  palette and PF-100 gave it one: the headline is now `--strong`, at
  **20.26 dark / 15.34 light**.

  ⚠️ `ErrorBoundary` is the odd one out — it is a **Phase 2** surface
  (it wraps all six sections) failing in **dark**, the default theme. It
  was never reached by the light-theme bridge even while that existed,
  because it *wraps* each section rather than nesting inside it: when it
  catches, its fallback **replaces** `#projects` entirely, so it was
  never a descendant of the bridge's scoping elements. Proved in PF-89
  before deleting the bridge.

- ~~**⚠️ `blogViews.test.js` flakes on Jest's 5s default timeout**~~ —
  **FIXED in PF-87** via `jest.testTimeout: 30000`; three consecutive
  runs gave 242/242/242. `mongodb-memory-server` is still the real fix
  and still its own ticket. Original account kept below.

- **⚠️ `blogViews.test.js` flaked on Jest's 5s default timeout against
  Atlas — it was a NETWORK timeout, not an assertion failure.** Seen
  2026-08-22: three full-suite runs gave **242/242**, **239/242** and
  **241/242**, with a different count each time and always the same
  shape:

  ```
  ● Blog view counter (PF-64) › increments views by one
    thrown: "Exceeded timeout of 5000 ms for a test."
  ```

  The same file run alone is **7/7**. The tests talk to a real MongoDB
  Atlas cluster, so under full-suite load a round trip can exceed 5s and
  Jest kills the test before any assertion runs.

  **Why it matters beyond the noise: it presents as a red suite on a diff
  that never touched the backend**, which invites a hunt for a regression
  that is not there. Distinguish it by the message — a timeout with no
  `expect` diff — and confirm with `npm test -- blogViews`. Fixing it
  properly is a `jest.setTimeout()` bump or a local/in-memory Mongo for
  the suite; neither is in any current ticket.

- ~~**⚠️ `#contact`'s `scroll-margin-top` is 80px, not 71px**~~ — **FIXED
  in PF-87**, which rebuilt the section with `section.contact` at (0,1,1).
  Re-measured: all six sections **71px**, both CTAs land flush with the
  header. Original account below.

- **⚠️ `#contact`'s `scroll-margin-top` WAS 80px, not 71px — every navbar
  CONTACT click landed 9px low.** Found 2026-08-22 while verifying the
  route-aware navbar; **pre-existing, not introduced by it.** Measured on
  the production build:

  | section | `scroll-margin-top` |
  | --- | --- |
  | hero · about · skills · projects · blog | **71px** ✅ |
  | **contact** | **80px** ✗ |

  This is exactly the `[id]` cascade trap this file documents:
  `global.css:338`'s `[id] { scroll-margin-top: 5rem }` is (0,1,0), and
  `ContactSection` is still the Phase 1 component, so nothing overrides
  it. Every other section has been rebuilt since PF-80 and carries
  `section.<class> { scroll-margin-top: var(--header-h) }` at (0,1,1).

  **Not fixed here, deliberately.** PF-88 replaces that section whole, and
  the fix belongs in the rebuild rather than as a one-line patch to code
  about to be deleted. It is a 9px offset, not a broken anchor. Note this
  is the *third* consequence of Contact still being Phase 1, alongside the
  vacuous `Get In Touch` E2E test and `useInView`'s last consumer.

- **`?nosplash=1` persists in the address bar after an off-home nav
  click.** The prototype's own mechanism (see Locked decisions), so it
  ships as-is. Stripping it after mount — a `history.replaceState` once
  `ScrollToHash` has fired — is a small follow-up if it ever bothers
  anyone. It is cosmetic; nothing reads the param after the first render,
  because `HomePage` freezes `shouldShowSplash()` in a lazy initialiser.

- **`--acc2` / `--acc2rgb` now have ZERO component consumers.** The
  sun/moon toggle replaced the switch that was their only one. They stay
  declared in `tokens.css` because the prototype still uses them and the
  Blog and Admin screens are unbuilt — but they are orphaned tokens
  today, and a token sweep should not read them as live.

None of this is in Sprint 11's PR. Each was checked on 2026-08-19 rather
than copied forward:

- ~~**One vacuous E2E test — `"Get In Touch" CTA scrolls to contact
  section`**~~ — **REPLACED in PF-87**, and a FIFTH stale spec was found
  alongside it in `e2e/contact.spec.js` (see the PF-87 entry). Both
  mutation-tested. Original account below.

- **One vacuous E2E test — `"Get In Touch" CTA scrolls to contact section`**
  (`e2e/homepage.spec.js`). Asserts Playwright's own auto-scroll, not the
  app; reports `flaky` rather than failing. Full measurement in Silent
  failures. Fix it with Sprint 12's Contact rebuild, pointing it at a real
  Phase 2 CTA.
- ~~**`frontend/test-results/.last-run.json` is tracked**~~ — **CLOSED in
  PF-89** via `git rm --cached`. The file is still on disk and is now
  correctly untracked-and-ignored (`git check-ignore` names
  `frontend/.gitignore:38`). Original account below.

- **`frontend/test-results/.last-run.json` WAS tracked** even though
  `/test-results/` is in `frontend/.gitignore` — it was committed before the
  rule existed, and gitignore does not apply to already-tracked files.
  ⚠️ The claim that it "dirties the tree after every Playwright run" is
  overstated: it holds `{"status": …, "failedTests": []}`, so it only shows
  as modified when the OUTCOME changes. A full green run after a green run
  leaves the tree clean — verified in PF-85. Still worth `git rm --cached`.
- ~~**About's and Skills' card entrances are BROKEN**~~ — **FIXED in
  PF-93 (2026-08-21).** Four elements carried the `[data-reveal='in']`
  gate, not the two listed here — Hero's `.rolePill` and `.loudCta` too —
  and all four are fixed by deleting the declaration rather than gating
  it better. The remedy this entry called for ("dropping the hover easing
  back to the prototype's snap") turned out to be a third wrong answer:
  the prototype does not snap those cards either. Measurements and the
  standing rule are in Silent failures.

  ⚠️ **One reduced-motion behaviour surfaced while verifying this** — no
  `Reveal`-wrapped element lifted on hover at all under
  `prefers-reduced-motion`, while Projects' `.bigCard` (not wrapped) did.
  Cause proven by deleting rules from the live CSSOM in Chromium rather
  than reasoned from specificity: `Reveal.module.css`'s
  `html[data-motion='reduced'] .reveal { transform: none }` is (0,2,1) and
  beats `.statCard:hover` (0,2,0); deleting that one rule returned the lift
  to exactly `-4px`. PF-74's, and not introduced by PF-93.
  **Decided and fixed the same day** — see the Locked decision on ungated
  hover lifts, which has the split rule and the re-measured audit contract.
- ~~**⚠️ Terminal ink fails AA in light theme.**~~ — **CLOSED in PF-91.**
  The `➜` line and the chrome label are both `#8b949e` now (6.15 / 5.62,
  both themes); the `➜` line was the last theme token on a panel that
  does not theme. The card numerals are EXEMPT, not fixed — see the
  PF-91 exemptions in Locked decisions. Original account below.

- **⚠️ Terminal ink fails AA in light theme.** The panel is a fixed dark
  image (`#0d1117`) but two of its ink colours are theme tokens, so they
  darken while the panel does not. Measured against the panel:

  | line | dark | light |
  | --- | --- | --- |
  | ~~caret `▌` — `var(--acc)`~~ | ~~9.36~~ | ~~**2.54** ✗~~ **FIXED** |
  | `➜ http://localhost:5173` — `var(--faint)` | **3.33** ✗ | **3.12** ✗ |
  | `terminal — portfolio` — literal `#5c677d` | **3.04** ✗ | **3.04** ✗ |
  | the other 7 lines — literal hexes | 7.17–18.92 ✅ | identical ✅ |

  **The caret is fixed** (2026-08-21, owner-approved) — a literal
  `#FCA311` like its seven siblings, so dark is byte-identical and light
  goes 2.54 → **9.36**. See Locked decisions.

  **The other two are still open and batch into PF-91** as one pass over
  terminal ink, per the same decision — both are colour calls rather than
  a token-vs-literal swap, and `#5c677d` fails in *both* themes, so it is
  not a light-theme bug at all.
  Separately, the card numerals are `rgba(252,163,17,.28)` → **1.75** dark
  / **1.19** light against a 3:1 requirement for large text. Prototype's
  exact value; decorative, but screen readers still announce them.
- **`.cardPlaceholder`'s 479px height is a compromise, not a
  measurement.** No single value fits — filled project cards run 391–619px
  depending on width, description length and pill wrapping. Table in the
  PF-85 entry. Options: breakpoint it, drop the min-height, or leave it.
- ~~**`frontend/dist-verify/` is not gitignored**~~ — **CLOSED in PF-88.**
  This file's own live-verification recipe builds there, `eslint.config.js`
  has ignored `dist-*/` since PF-93, and git did not — so following the
  documented steps left a 410 kB bundle untracked and one `git add -A`
  away from being committed. `frontend/.gitignore` now carries `dist-*/`.
  One line, closed because the recipe that creates the problem is in
  this file.

- **The root `.gitignore` has no `node_modules` entry.** Running vitest
  from the repo root instead of `frontend/` leaves an untracked cache file
  that `git add -A` would stage. One line to fix.
- ~~**Hover easing is now inconsistent three ways**~~ — **RESOLVED in
  PF-93 (2026-08-21).** It read: About and Skills ease at 0.25s
  (owner-approved 2026-08-18), PF-85's big card snaps, PF-85's small
  cards ease at 1.05s. Withdrawing the 2026-08-18 deviation collapses the
  three into the prototype's own two. Measured after the fix:

  | | hover lift | duration |
  | --- | --- | --- |
  | About `.statCard` | `-4px` | 1.05s |
  | Skills `.card` | `-6px` | 1.05s |
  | Projects `.card` | `-8px` | 1.05s |
  | Hero `.rolePill`, `.loudCta` | `-2px` | 0.9s, bouncy (`pop`) |
  | Projects `.bigCard` | `-8px` | **0s — snaps** |

  The two remaining differences are both the design's: `pop` reveals get a
  different curve from `up` ones, and `.bigCard` carries no `data-reveal`
  at all so nothing eases it. Nothing left undecided here.
- ~~**⚠️ The seeded blog posts have ONE `createdAt` and all read "1 MIN
  READ"**~~ — **FIXED in PF-95 (2026-09-01).** `Blog.js` gained a
  `publishedAt` field (`Date`, `default: null`), `seed.js` sets it and
  `readingTimeMinutes` explicitly per post from the prototype's own
  values, `migrations/005-blog-publish-dates.js` backfills an existing
  database, and `BlogSection.jsx`'s two call sites read
  `publishedAt || createdAt`. Verified in a browser against
  `portfolio_dev`: the four posts render **JUL/6 · JUN/7 · MAY/4 ·
  APR/5**, each paired correctly with its own post.

  ⚠️ ~~**NOT run against production.**~~ — **RUN AGAINST PRODUCTION
  2026-09-02**, on the owner's instruction, immediately after PF-96 was
  built. `MONGO_URI` was pointed at `portfolio_prod` by swapping only the
  database path of `backend/.env`'s value in the command environment
  (never printed; dotenv does not override an existing `process.env`
  entry, and the script's own unconditional `Target database:` line is
  what confirmed the override took).

  Dry run: `Updated: 4  Already correct: 0  Missing: 0  Extra: 0`.
  ⚠️ `Missing: 0` is the self-validating part — all four titles matched,
  which is what proves the right cluster AND the right database, since a
  wrong cluster would have produced an empty `portfolio_prod` and
  reported `Missing: 4`. Live run: identical counts. Read back
  independently afterwards rather than trusting the script's own report:
  4 published posts, JUL/6 · JUN/7 · MAY/4 · APR/5, `publishedAt` null
  on **zero** documents, `distinct createdAt: 1`.

  ⚠️ **The live site is now in a deliberate HALF state, and this is
  expected, not a defect.** Production runs Sprint 12 code, which reads
  `createdAt` for display and does not know `publishedAt` exists — so the
  four posts now show correct per-post reading times (6/7/4/5) while
  every date still reads **AUG 2026**. The date half lands when Sprint 13
  merges and deploys. Verified in a browser against the live site.

  ⚠️ **Also confirmed live: the deployed API returns the four posts in
  SCRAMBLED order** — `ClearDrive · JAX-RS · MERN · Docker` — because the
  Sprint 12 backend still sorts `createdAt: -1` across four tied stamps
  with no tiebreak. The page renders correctly only because the client's
  `_id` tiebreak rescues it. That is the ordering bug visible in
  production today, and PF-96's backend fix is what removes the luck.

  ⚠️ **The ORDER half of this entry is NOT fixed and got worse when
  looked at properly — see the new Outstanding-work entry below.** The
  old claim that the four share one `createdAt` is true of production's
  particular insert and **false as a property of `insertMany`**.

- ~~**⚠️ `insertMany` DOES NOT STAMP AN IDENTICAL `createdAt`, AND THE BLOG
  TEASER'S ORDER DEPENDS ON IT DOING SO.**~~ — **FIXED in PF-96 (2026-09-02)**;
  the correction at the end of this entry is the part worth reading. Found 2026-09-01 by PF-95's
  own verification step — the ticket scoped ordering to PF-96 and the
  gate turned this up anyway, the same shape as PF-94.

  **This file has asserted the opposite in two places since PF-86**, and
  both are now corrected in place. The claim was that
  `timestamps: true` stamps a whole `insertMany` batch identically, so
  `byRecency()`'s `_id` tiebreak always engages and always recovers the
  design's order. That is a property of **one lucky production insert**,
  not of `insertMany`. Measured, five trials against `portfolio_dev`
  with a throwaway model:

  | trial | distinct `createdAt` across a 4-doc batch |
  | --- | --- |
  | 1 · 2 · 3 | **2** — the batch straddled a millisecond |
  | 4 · 5 | 1 |

  **Three of five batches did not tie.** The stamps land in two groups
  (e.g. `…836, …836, …837, …837`), so the date comparison decides, the
  `_id` branch never runs, and the order is neither the design's nor
  `publishedAt`'s — it is whichever pair happened to land on the later
  millisecond, newest-first.

  **What it looks like on screen, measured after a fresh seed** (not
  reasoned — screenshotted and read out of the DOM):

  | | design | rendered |
  | --- | --- | --- |
  | featured | MERN | **Getting Started with Docker Compose** |
  | rows | ClearDrive · Docker · JAX-RS | **JAX-RS · MERN · ClearDrive** |

  ⚠️ **The `LATEST POST` badge is the part that makes this more than
  cosmetic** — it sits on the featured card, so the page actively claims
  the third-oldest post is the newest. Each post's own month and read
  time are correct beside it (PF-95's work), which makes the wrongness
  legible rather than hidden: the badge says LATEST above `MAY 2026`
  while `JUL 2026` sits in a row below it.

  **PF-95 did not cause this and does not fix it.** The ordering path
  reads only `createdAt` and `_id`, neither of which PF-95 touches;
  production is currently in the lucky state and renders correctly
  today. It is latent there and live in dev the moment anyone re-seeds.

  **The fix is PF-96's, and PF-95 is what makes it available**: sort on
  `publishedAt`, which is now real per-post data with a month's
  separation between values rather than a millisecond's. Explicitly left
  alone here — PF-95's scope names `byRecency()` and the `_id` tiebreak
  as not-touched, and a `BlogSection.test.jsx` guard asserts the order is
  still `createdAt`-driven so that changing it is a deliberate act with a
  failing test attached.

  ⚠️ **FIXED IN PF-96 (2026-09-02)** — and the last sentence above was
  **WRONG**, which is the more useful half of this entry. There was no
  failing test attached. Three ordering guards were checked directly:
  `BlogSection.test.jsx`'s main `POSTS` fixture carries **no
  `publishedAt` key at all**, so a `publishedAt ?? createdAt` comparator
  falls straight back to `createdAt` and behaves identically; and
  `LIVE_POSTS` assigns p1..p4 publish dates in **descending** order,
  which is the same sequence as the `_id`-ascending tiebreak it was
  pinning. Both rules produce MERN · ClearDrive · Docker · JAX-RS.
  Measured by reverting the comparator: **61 of 63 tests passed against
  the old rule**, and the two that failed were the ones PF-96 added.

  The safety net this entry promised did not exist, and believing it did
  is exactly what would have let the change ship unverified. PF-96 built
  the real one — a fixture whose `createdAt` order is the exact reverse
  of its `publishedAt` order, so no tiebreak can rescue a component
  reading the wrong field.

  **Shipped:** `backend/src/utils/blogQuery.js` (NEW) holds the one sort
  spec — `$ifNull: [publishedAt, createdAt]` desc, then `_id` asc — used
  by `getAllPosts`, `getAllPostsAdmin` and the prev/next lookup;
  `BlogSection.jsx`'s `byRecency()` mirrors it. Verified across three
  fresh seeds, one of which produced **2 distinct `createdAt` stamps**
  (the failing condition) and still ordered correctly.
- ~~**⚠️ Two inherited contrast failures in the Blog teaser**~~ —
  **CLOSED in PF-91** (Groups A and E). ⚠️ Note the compact-row meta was
  **4.30 dark**, and the separator pair turned out to be one mark
  implemented twice. Original account below.

- **⚠️ Two inherited contrast failures in the Blog teaser, reported and
  NOT fixed** (PF-86, 2026-08-21) — both are the prototype's own values,
  so they follow the PF-83 stat-label precedent of raise-then-change:

  | node | dark | light |
  | --- | --- | --- |
  | compact-row meta (`--muted2`, 10px) | **4.30** ✗ | 5.79 ✅ |
  | featured meta separator `·` | 5.20 ✅ | **1.44** ✗ |

  The first is PF-83's About finding again, same token at a small size on
  a translucent surface, dark-only; `--muted` is what fixed it there. The
  second is a token-vs-literal split *inside one section* — the featured
  separator is a literal `rgba(252,163,17,.7)` (prototype line 435) while
  the compact rows' is `var(--acc)` at `opacity:.65` (line 446), so only
  the featured one keeps dark theme's amber on light paper. Same shape as
  the terminal caret. Both batch naturally into PF-91.
- ~~**⚠️ FOUR contrast findings in Contact**~~ — **CLOSED in PF-91.**
  The field labels went to `--muted` in dark (7.00) and both status
  colours onto `var(--ok)`/`var(--danger)` (6.43 / 5.88 light). ⚠️ The
  location line was never failing — 4.55 dark — exactly as the entry
  below says. Original account below.

- **⚠️ FOUR contrast findings in Contact, reported and NOT fixed** (PF-87,
  2026-08-22). All the prototype's own values, so they follow the PF-83
  stat-label precedent and batch into PF-91:

  | node | dark | light |
  | --- | --- | --- |
  | location line (`--muted2`, 11.5px) | 4.55 ✅ marginal | 5.45 ✅ |
  | **form field labels** (`--muted2`, 10.5px) | **4.15** ✗ | 5.95 ✅ |
  | error text (`#f87171`, 11.5px) | 6.65 ✅ | **2.48** ✗ |
  | sent text (`#34d399`, 11.5px) | 9.57 ✅ | **1.72** ✗ |

  The field-label row is the **fourth** occurrence of `--muted2` failing
  dark at a small size on a translucent surface, and 4.15 is
  byte-identical to About's stat labels before PF-83 fixed them.
  `--muted` is the one-step-lighter answer each time. The two status
  hexes fail LIGHT because they were chosen for a dark panel and the form
  surface flips underneath them — the terminal-caret shape again.

  ⚠️ Note the ticket predicted the location line would fail and it
  PASSES; the labels it never mentions are the actual failure.

- ~~**⚠️ TWO contrast findings in the Footer**~~ — **CLOSED in PF-91**,
  and by then there were **six**, not two: the 2026-08-27 surface tint
  had newly failed the role line, the bio and the status dot, and pushed
  the copyright under in light as well. All six are in the PF-90
  close-out table and all six now pass. Original account below.

- **⚠️ TWO contrast findings in the Footer, reported and NOT fixed**
  (PF-88, 2026-08-24). Both are the prototype's own values, so they
  follow the PF-83 stat-label precedent and batch into PF-91:

  | node | dark | light |
  | --- | --- | --- |
  | **copyright** (`--faint`, 10.5px) | **3.56** ✗ | 4.97 ✅ |
  | **AVAILABLE FOR WORK** (10.5px) | 9.87 ✅ | **4.23** ✗ |

  The copyright is the **second** open `--faint` finding — the terminal
  panel's `➜` line measures 3.33 dark / 3.12 light — and the two want one
  decision rather than two.

  The badge is more interesting: the prototype ALREADY fixes it, at
  runtime. `applyTheme()` line 868 recolours every `[data-ok]` to
  `#0E7A55` in light, and PF-88 ports that — untreated `#34d399` measured
  **1.72** on Contact's light surface in PF-87. So the design moved this
  once and landed at 4.23, just short of the 4.5 that 10.5px needs.

  ⚠️ The PF-88 ticket predicted `--muted2` would fail for a fifth time
  here. It **passes**, 4.55 dark, for the same reason Contact's location
  line did: the role line and bio sit on the page ground rather than on a
  translucent card. **The trap is the surface, not the token.**

- **⚠️ The contact email and the site's H1 disagree.** H1 is **Parindra
  Gallage**, the email is **the owner's personal address**. The
  prototype has it this way so PF-87 shipped it as found, but it is worth
  the owner confirming rather than discovering live.

- **⚠️ `mix-blend-mode: screen` is invisible in light theme.** The
  featured card's sweep layer computes to a +1/+1/+0 per-channel change
  over the light card's paper — pixel-differenced, not reasoned. It works
  in dark. The design's own value, so reported rather than adjusted; the
  failure mode is that the effect simply does not exist in one theme.
- ~~**`frontend/src/assets/about-portrait.heic` is untracked**~~ —
  **WRONG, AND THIS ENTRY CONTRADICTED A LOCKED DECISION FOR TEN DAYS.**
  Reconciled 2026-08-30. It **is** tracked, and it went in with
  **`de5505d`** — verified with `git ls-files` and
  `git log --diff-filter=A`, not inferred. The Locked decision on the
  About portrait is the correct one: the HEIC is **kept tracked as the
  conversion source** for `about-portrait.jpg`.

  The "ZERO consumers" half is still true and is not a defect — re-checked,
  `grep -rn heic frontend/src frontend/e2e` returns nothing. A source
  asset has no importer by design; ⚠️ **never point an import at it**, as
  only Safari decodes HEIC and Vite emits it without complaint (see the
  Locked decision). **Do not delete it**, which is what this entry used to
  advise.

  ⚠️ The generalisable bit: two entries in this file disagreed, and the
  one in Outstanding work was the stale one. When a Locked decision and an
  Outstanding-work item conflict, check the tree — do not assume the newer
  prose wins.
- **⚠️ The live database still holds the OLD LinkedIn URL.** Corrected
  in `seed.js` and the `About` model default on 2026-08-25
  (`gallege` → `gallage`), but neither reaches production: `seed.js`
  wipes five collections before writing, and a Mongoose `default` only
  applies to new documents. The public site is unaffected — Contact and
  the footer both use their own constants — but `AdminAboutPanel` reads
  and writes `social.linkedin`, so the panel still shows the broken URL.
  One field, fixable through the panel or by a migration.

- ~~**`migrations/004-skill-order.js` has still NOT been run.**~~ —
  **IT HAS. Confirmed live in PF-92 (2026-08-29)**, on the deployed API
  and on the deployed page: `GET /api/skills` returns Java at
  **`order: 5`**, and the production build renders LANGUAGES as
  `JavaScript → Python → HTML5 → CSS3 → Java`. The entry below is the
  pre-migration reading and is kept only to show what changed.

  **The run, 2026-08-29:** `Updated: 9 · Already correct: 17 · Missing: 0
  · Extra: 0` — matching the `--dry-run` this file recorded on 2026-08-18
  exactly, which is the confirmation that nothing else had touched the
  collection in between.

  ⚠️ **Nobody recorded running it at the time**, which is why this file
  asserted the opposite for eleven days. A production write performed
  outside a ticket leaves no trace anywhere except the data — so re-read
  the live API before trusting any "has not been run" claim in this file.
  Original account: `GET /api/skills` returned LANGUAGES as
  `JavaScript → Python → Java → HTML5 → CSS3`, Java third.
- **⚠️ THE HERO'S `DOWNLOAD CV` IS UNWIRED, AND THE PROTOTYPE DRIVES
  BOTH CV LINKS.** Found in PF-92's Step 4. `applyResume()` (prototype
  line 675) is `document.querySelectorAll('[data-cv]')`, and there are
  **two** such elements — the hero CTA (line 119) and Contact's
  `↓ DOWNLOAD CV` (line 505). PF-87 wired only Contact's; the hero's is a
  hardcoded `href="#contact"` with a comment deferring it.

  Measured on the live page: both render `href="#contact"` with no
  `download`, but only Contact's carries the prototype's explanatory
  `title`. **Invisible today**, because `hasResume` is `false` and the two
  hrefs agree — **and it bites the moment a résumé is uploaded**, when
  Contact's becomes a real download and the hero's stays a dead anchor
  pointing at the section below it. Goes with Sprint 14's admin upload UI.

- ~~**⚠️ THE DATABASE RESTRUCTURE IS QUEUED, NOT DONE**~~ — **DONE
  2026-08-31.** All four moves executed and verified by document count
  and live API response; full account in Infrastructure above. Local
  development no longer touches production, which was the urgent half.
  Original account below.

  **⚠️ ONE MOVE IS DELIBERATELY INCOMPLETE: `test` still exists.** It is
  the frozen pre-rename production database, kept as a rollback. See the
  dated reminder below.

- **⚠️ THE DATABASE RESTRUCTURE WAS QUEUED, NOT DONE**, and it was
  deliberately deferred until after the Sprint 12 merge. Four moves:

  1. **create `portfolio_dev`** and point local development at it
  2. **rename `test` → `portfolio_prod`**
  3. **drop `portfolio`, `portfolio_scratch`, `sample_mflix`** (all dead —
     see the inventory in Silent failures)
  4. leave `portfolio_e2e` and `portfolio_test` alone

  **A full `mongodump` of every database was taken 2026-08-29** before any
  of this.

  **⚠️ THE REASON IT WAS URGENT: LOCAL DEVELOPMENT STILL CONNECTED TO
  PRODUCTION.** `backend/.env`'s `MONGO_URI` ended in `/test`, which the
  inventory above confirms was the live database. Every `npm run dev`, every
  admin-panel click, and every manual API call in development wrote to the
  same data the deployed site serves. **Sprint 13 hammers the admin panel**
  — create, edit and delete across six panels — which is exactly the
  workload that makes this dangerous.

  ⚠️ Note `npm test` was already safe (its wrapper rewrites the URI to
  `/portfolio_test`) and the E2E suite was already safe (`.env.e2e` names
  `portfolio_e2e`). **It was the dev server, and only the dev server, that
  had no isolation** — which is why this never showed up as a test problem.

- ~~**⚠️ DROP THE `test` DATABASE AFTER ~2026-09-14.**~~ **DONE 2026-10-05** — dropped by the owner
  in the Atlas UI together with the now-unused `portfolio_test`, after a read-only check
  that live = `portfolio_prod`, dev = `portfolio_dev`, E2E = `portfolio_e2e`. Cluster now:
  `portfolio_dev`, `portfolio_e2e`, `portfolio_prod` (+ system `admin`, `local`). Original note:
  It is the frozen
  pre-rename production data, kept for two weeks as a rollback after the
  2026-08-31 restructure. **Nothing reads it** — `backend/.env` names
  `portfolio_dev`, Vercel names `portfolio_prod`, `.env.e2e` names
  `portfolio_e2e`, and `npm test` rewrites to `portfolio_test`. Drop it
  through the Atlas UI once the two weeks pass with nothing surfaced;
  until then, leaving it costs nothing but a confusing seventh row in
  `listDatabases`.

  ⚠️ It is also the last database on this cluster whose name matches
  `global-setup.js`'s `/e2e|test/i` guard without being a test database.
  Dropping it removes the one remaining way an E2E run could be pointed
  at real data.

- ~~**⚠️ IMAGE UPLOADS LEAK ORPHANS IN CLOUDINARY — THREE FIELDS STORE A
  URL WITH NO `publicId`.**~~ ✅ **CLOSED BY PF-111 (2026-09-23).** Every
  surviving media field now carries a `publicId`; the two dead ones were
  deleted; four dedicated routes own upload → save → destroy-old; and the
  scope grew to cover **record delete**, which this entry never named —
  `deleteProject` orphaned its background too. Verified against the real
  Cloudinary account, not a mock: the replaced file was confirmed GONE via
  the Admin API. Original finding kept below, because the reasoning about
  WHY a bare URL is unrecoverable is still the thing to read before adding
  a fifth media field. Found 2026-08-31 while auditing the same subsystem
  that turned up the missing production config above.

  | model | field | stores |
  | --- | --- | --- |
  | `Project.js:35` | `imageUrl` | bare `String` |
  | `Project.js:52` | `backgroundImage.src` | bare `String` |
  | `Blog.js:107` | `coverImage` | bare `String` |
  | `About.js:69` | `avatarUrl` | bare `String` |
  | `About.js:94` | **`resume`** | `{ url, publicId, … }` — **the correct pattern** |

  Cloudinary can only delete by `public_id`. None of the first four
  records one, so replacing a project image, a blog cover or the avatar
  through the admin panel leaves the old file in the bucket **forever**,
  with nothing anywhere that could later identify it. `About.resume` is
  the same problem already solved correctly — `aboutController.js`
  uploads the new file first, deletes the old `publicId` only after that
  lands, and logs a warning rather than failing if the delete does
  (Locked decisions: *"a new upload hard-deletes the old"*).

  **⚠️ Zero accumulated risk TODAY, and that is a timing accident rather
  than a design.** All four fields are empty or null in `portfolio_prod`,
  and the bucket holds **0 assets** — because Cloudinary was never
  configured in production until 2026-08-31. The gap starts accruing the
  first time anyone uses the feature that was just repaired.

  **The fix is to follow `resume{}` exactly** on all four — a
  `publicId` beside each URL, plus the upload-then-delete ordering in
  whichever controller writes it. Do NOT fold it into an unrelated pass;
  it touches three schemas, their controllers, the admin panels that
  write them, and needs a decision about existing documents (there are
  none today, which makes now the cheapest possible moment).

  ⚠️ `Blog.coverImage` is worth a separate line: it is **leftover from an
  abandoned feature attempt** — added, then not pursued. Every live post
  has it `null` and `deletePost` never touches Cloudinary either way. If
  the ticket concludes it should be deleted rather than given a
  `publicId`, that is a legitimate outcome; it is not load-bearing.

- **⚠️ ONE PRODUCTION CONTACT RECORD FROM THE PF-92 GATE**, marked
  `PF-92 GATE TEST (safe to delete)`, `2026-08-29T17:49:25Z`. Delete it
  through the admin panel. Step 4 and Step 6 both instruct a real form
  submission, so each future run writes another one.

- **About/Hero API re-wiring.** Schema decision made (`numericValue` +
  `suffix`), ticket not written. Touches the Mongoose schema,
  `AdminAboutPanel`, and the availability gate's public reader.
- ~~**Résumé subsystem — a whole backend with no frontend at all**~~ —
  **PUBLIC HALF SHIPPED IN PF-87.** `ContactSection`'s DOWNLOAD CV is the
  subsystem's first frontend caller, via `apiUrl('/resume')`, and it
  reproduces the prototype's own two-branch `applyResume()` behaviour off
  `About.hasResume`. **The admin UPLOAD UI is still unbuilt** — Sprint 14,
  per the owner's 2026-08-19 decision — so `hasResume` is `false` live and
  the button ships inert with the prototype's explanatory title. Nothing
  needs changing on the frontend when a résumé is finally uploaded.
  Original account below.

- **Résumé subsystem — the ADMIN half still has no frontend.** Verified:
  7 backend files (`routes/resumeRoutes.js`, `services/storage.js`,
  `controllers/aboutController.js`, `models/About.js`, `app.js`, `seed.js`,
  `routes/aboutRoutes.js`) and **zero** frontend callers. The only two
  frontend matches for "resume" are a doc comment in `services/api.js` and
  the word "resumes" in a `StarfieldCanvas` test name. Needs a decision:
  build the admin UI and restore the public link in Sprint 12's Contact, or
  formally drop it and delete the backend.
- ~~**Three orphaned Phase 1 modules**~~ — **RESOLVED in PF-89
  (2026-08-26), but not three and not all the same way.** The list was
  stale in both directions, which is why the ticket made proving each
  count Step 1:

  | module | at the time of this entry | at PF-89 |
  | --- | --- | --- |
  | `useTypewriter` | orphan, 4 passing tests | **DELETED**, tests too |
  | `TerminalWindow` | orphan, no tests | **DELETED** |
  | `useInView` | not yet listed — PF-87 orphaned it after | **DELETED**, no tests |
  | `apiUrl` | listed as an orphan | **KEPT** — PF-87 made it `CV_HREF` |

  So the count was never three at any one moment. `apiUrl` had already
  stopped being an orphan when this entry still named it, and `useInView`
  had become one without being added. **A hand-maintained orphan list
  drifts in both directions**; the replacement is
  `styles/__tests__/cutover.test.js`, which fails if any of the three is
  reintroduced.

  ⚠️ **The JS bundle lost exactly 0 bytes** — 411.69 kB before and after.
  That is not a disappointing result, it is the proof: Rollup never
  included any of the three in the graph, so their unreachability is
  measured rather than argued. Only CSS moved, 65.20 → 64.86 kB, from the
  `[id]` rule and the light-theme bridge.
- ~~**`.env.production`'s API host is the placeholder**~~ — **FIXED**,
  `f0978ac` + `9f45897` (2026-08-29). It now reads
  `https://my-portfoliobackend-xi.vercel.app/api`, and PF-92 is the first
  live verification in this project served from a real build rather than
  through a proxy.

  ⚠️ `f0978ac` set it with a **trailing period** — `…/api.` — which is
  baked into the bundle and 404s every fetch; `9f45897` removed the one
  character. Full account in the PF-92 gate entry, including why nothing
  in the five-command gate can catch a wrong env value.
- ~~**CORS allowlist is narrow by design**~~ — **RESOLVED in PF-85**
  (2026-08-19). A localhost dev-port range is now allowed in
  non-production only; production stays exact-match. See Locked decisions.
  Note this does **not** help the stale-server-on-5174 E2E trap, which is
  a different failure — see Silent failures.
- **Two unoptimized assets** — `about-portrait.png` 2.3MB, `hero-ai.png`
  1.4MB. Prototype-sourced, so not a fidelity question; worth a WebP/AVIF
  pass before launch.
- **CI is on Node 20** with `actions/checkout@v4`, `setup-node@v4`,
  `upload-artifact@v4` (`.github/workflows/ci.yml`, three jobs).
  Non-blocking until GitHub pulls it from the runners.
- ~~**`frontend/.eslintignore` still exists**~~ — **RESOLVED 2026-08-21,
  during PF-93.** Its 8 patterns are now `globalIgnores([…])` in
  `eslint.config.js`, plus `dist-*/`, and the file is deleted. Closed here
  because it was blocking a real fix, not as a drive-by — see the
  lint-scope entry in Silent failures.
  ⚠️ **A THIRD was nearly added, and was resampled first (2026-09-07).**
  `blog_section_first_card.jpg` arrived at **6016×4016 / 3,849,085 bytes**
  for a card that renders at ~603×631 CSS px — it would have been the
  largest asset in the repo, on the home page. `sips -Z 1600 --setProperty
  formatOptions 75` took it to **1600×1068 / 299,131 bytes (−92.2%)** with
  no visible difference behind a scrim.
  ⚠️ **A FOURTH followed the same day** — a light-theme photograph at
  **6000×4000 / 4,137,524 bytes**, resampled to **1600×1066 / 349,837
  bytes (−91.5%)**. Two card images now ship, one per theme; only the
  active theme's file is fetched, so a **theme toggle fetches the other**
  and can pop. Not preloaded — that would make every visitor pay for both.
  This is the repo's **first theme-scoped image**. macOS `sips` is present and
  sufficient; `cwebp` and `magick` are NOT installed. The same one-liner
  would work on the two above.

  Both halves measured rather than assumed:
  - **`ESLintIgnoreWarning` is gone**, and the probe is proven live by the
    control: **0** occurrences now → **1** with the file restored → **0**
    again after deleting it.
  - **The patterns are genuinely redundant**, confirmed per path with
    `new ESLint().isPathIgnored()`. All 8 honoured, `dist-verify/` too,
    while `src/`, `e2e/` and the three root configs still lint.
  - ⚠️ And the file was already ignoring **nothing** — 7 of its 8 patterns
    were dead at HEAD, since ESLint 9 does not read it and only `dist` was
    named in `globalIgnores`. Table in the Silent-failures entry.
- **`fbc983e` carries three unrelated things under one message** — PF-81's
  About section, a one-line `HeroSection` delay tweak, and the entire
  `utils/loginError.js` module plus its 66-line test file. Splitting it
  means force-pushing a shared branch, so it stays the owner's call.

PF-83 is 3 points in Jira and its own ticket recommends 6–7. That looks
right: no single piece is hard, but it audits eight tickets' worth of built
surface and designs two things (focus indicators, a skip link) with no
prototype precedent. Re-point it there if you want the two to agree.

PF-82 ran close to its 3 points on the frontend and then grew a backend
half the ticket did not anticipate: correcting `seed.js` does nothing for
an existing database, because `seed.js` deletes five collections before
it writes. Migration `004-skill-order.js` covers that. Call it 5.

PF-79 also carried three things beyond its own scope, all recorded below:
`ThemeToggle`'s visual transcription (PF-72 deferred it here in its own module
comment, so this was the deferral landing, not a re-style), the `motion.css`
root-selector fix, and `--header-h`. It is 5 points in Jira; its ticket
recommends 8, and that looks right — re-point it there if you want the two to
agree.

### Re-pointing, settled in one pass (PF-84)

Three tickets flagged themselves as under-pointed and never got a final
number, which left this file reading "recommend re-pointing" with no
resolution. Collected here so the question is answered once. **These are
recommendations against Jira, not repo state — nothing in the code depends
on them, and the board is the user's to change.**

| Ticket | Jira | Recommended | Why |
| --- | --- | --- | --- |
| PF-75 | 5 | 5 | already re-pointed from 3; the splash gate moved here |
| PF-76 | 8 | 8 | matched |
| PF-77 | 3 | 3 | matched |
| PF-78 | 4 | **7** | full markup + timer choreography + `initialReady` |
| PF-79 | 5 | **8** | carried `ThemeToggle`, the `motion.css` root fix, `--header-h` |
| PF-80 | 8 | **10** | 5 prototype corrections, the `Reveal` `style` merge, 5 carriers |
| PF-81 | 5 | **7** | first `patterns.module.css` consumer, plus the API regression call |
| PF-82 | 3 | **5** | grew a backend half — migration `004-skill-order.js` |
| PF-83 | 3 | **7** | audits eight tickets' surface, designs two things from nothing |
| PF-84 | 2 | **5** | least code of the sprint, most verification surface |

PF-88 is 3 points on the board and its own ticket recommends **6**. Six
is right, and possibly light: the transcription is a morning's work, and
REPLAY INTRO is the rest — it reaches into `SplashProvider`, `HomePage`,
`App.jsx`, `ScrollToHash` and `utils/`, and the marquee defect it
surfaced touched `Marquee` and the hero as well. Six of the fourteen
changed files are not the footer.

That totals **65** against Jira's 46. The gap is not estimation drift in
the usual sense — seven of the ten overruns are work the *ticket did not
know about*, found by checking the prototype or a browser rather than by
building what was described. Worth knowing when pointing Sprint 12: the
transcription is the small half.

Mobile nav treatment and the cursor-web budget lever are decided — see
Locked decisions. The canvas-palette question that was on this list earlier
turned out not to be a decision at all: `pal()` is called fresh inside the
`requestAnimationFrame` loop itself, every frame, not once at setup, so the
star field already tracks theme toggling live. PF-76 read that same live flag
through a ref updated by its own small effect, rather than putting `isLight`
in the draw loop's dependency array — which would have torn the loop down and
regenerated every star's position on each toggle.

What's ready to build with — **all of this is on `master` as of PR #5**.
Exact paths, because they are not guessable from the ticket names:

```
frontend/
  index.html                     FOUC guard (inline, runs pre-paint) + font <link>s
  src/
    main.jsx                     stylesheet import order is load-bearing, see below
    styles/
      global.css                 Phase 1 :root + the Tailwind import
      tokens.css                 Phase 2 tokens, dual theme, Anton fallback @font-face
      keyframes/
        index.css                single import point — import this, not the parts
        base.css                 the 22 non-variant keyframes (NOT "shared by
                                 every screen" — only 4 are; see below)
        portfolio.css            flt-portfolio  drift-portfolio  sheen-portfolio
        blog.css                 flt-blog  sheen-blog          (no drift — correct)
        admin.css                flt-admin  drift-admin  sheen-admin  auroraA  auroraB
      motion.css                 reduced-motion layer — imported LAST, deliberately
      patterns.module.css        shared structural patterns, pulled in via composes:
    providers/
      ThemeProvider.jsx          ThemeContext.js    (context is its own module)
      MotionProvider.jsx         MotionContext.js
    hooks/
      useTheme.js                useReducedMotion.js
    components/
      motion/                    index.js barrel — Reveal, CountUp, Marquee
                                 Reveal.jsx + Reveal.module.css
                                 CountUp.jsx
                                 Marquee.jsx + Marquee.module.css
      layout/                    ThemeToggle.jsx + ThemeToggle.module.css
    utils/
      theme.js                   React-free: normalise, readTheme, applyTheme, …
      motion.js                  React-free: prefersReducedMotion, subscribe…
      nav.js                     React-free: navModel, isBlogPath, sectionHref
      replay.js                  React-free: beginReplay() — PF-88
```

The import order in `main.jsx`, which is a locked decision and silently breaks
if disturbed:

```js
import './styles/global.css';
import './styles/tokens.css';
import './styles/keyframes/index.css';
import './styles/animations.css';   // after keyframes/ — PF-79 follow-up
import './styles/motion.css';       // must be LAST
```

`animations.css` holds the `.kf-*` carriers that let a CSS Module reference a
global keyframe at all — see the entry in Silent failures, and read it before
writing any `animation` declaration in a `*.module.css`.

- **Tokens** (`frontend/src/styles/tokens.css`): flat tokens + 5 channel
  triplets, dual-theme via `html[data-theme]`.
- **Fonts**: `var(--font-display)` (Anton, weight 400 only), `var(--font-body)`
  (Space Grotesk), `var(--font-mono)` (JetBrains Mono), all declared in
  `tokens.css`. `body`'s `font-family` is still Phase 1's Inter until the
  cutover ticket. Served from the **Google Fonts CDN**, not self-hosted —
  there are no `.woff2` files in this repo, and `frontend/index.html` carries
  one merged `css2?family=` request plus a direct `<link rel="preload">` for
  Anton's woff2. `tokens.css` also defines an `'Anton Fallback'` `@font-face`
  (`size-adjust: 88%`, `ascent-override: 90%`, `descent-override: 22%`) so the
  swap doesn't reflow. Note `--font-mono` is declared in *both* `global.css`
  and `tokens.css`; tokens.css wins purely because it imports second.
- **33 keyframes** (`frontend/src/styles/keyframes/`) — **the design's 32,
  plus one addition.** `dot-ok` was added 2026-08-29 for the LIVE SITE
  green dot and is the only keyframe here with no prototype source;
  `keyframes.test.js` keeps it in its own `ADDITIONS` list precisely so
  the 32 below still means the design's own set. The rest of this entry
  describes those 32. `base.css` holds 22,
  `flt`/`drift`/`sheen` are per-screen variants, and there are **8 of them,
  not 9**: the Blog prototype has no `drift` animation at all, so
  `drift-blog` does not exist and never should. `auroraA`/`auroraB` are
  Admin-only and live in `admin.css`. 22 + 8 + 2 = 32, + `dot-ok` = 33
  defined in total.

  **⚠️ `base.css` is NOT "the 22 shared by every screen", which is what this
  entry used to say.** Counted against the three prototypes, only **4 of the
  22** appear in all of them — `riseIn`, `glowdot`, `glowpulse`, `spin`.
  Nine are portfolio-only (`dot`, `pulsering`, `boltp`, `breathe`, `orbdot`,
  `shimmerline`, `shimmer`, `flicker`, `blink`), five are admin-only
  (`fadeIn`, `typeIn`, `barGrow`, `ringPulse`, `floatY`), and four are shared
  by two screens but not three (`nudge`, `sweep`, `marq` in portfolio+blog;
  `scanline` in portfolio+admin). 4 + 9 + 5 + 4 = 22. The real rule is **"everything that is not a per-screen
  `flt`/`drift`/`sheen` variant or an Admin aurora"**, and by that rule every
  file is correctly placed. Do not "fix" the layout to match the old
  sentence — it would churn nine keyframes and break the 32-count test for
  nothing. Verified in PF-85's pre-flight by grepping each name across all
  three `.dc.html` files.

  `blink`'s definition was corrected in PF-85 to the prototype's own form,
  `0%,49%{opacity:1} 50%,100%{opacity:0}` (line 29). It had been normalised
  to `0%,100%{1} 50%{0}`. Under `step-end` — the only way the prototype and
  the terminal caret use it — the two are identical; under any interpolating
  timing function they are not, and `blink` is a shared library keyframe, so
  the next consumer may not pass `step-end`. `global.css:189` carries a third
  copy that already had the correct form, so the duplicates now agree; it
  goes at cutover. Guarded by a test that pins the FORM, not the equivalence.
- **Theming**: `useTheme()`, `<ThemeToggle />`
  (`components/layout/ThemeToggle.jsx`).
- **Motion**: `useReducedMotion()` for anything JS-driven; `motion.css`
  handles CSS-driven motion automatically.
- **Motion primitives**: `import { Reveal, CountUp, Marquee } from
  '../components/motion'` — `Reveal` needs `type="up"|"pop"|"rise"|"left"`
  matched to the prototype's `data-reveal="…"` for that element.
- **Layout**: CSS Modules for anything copied from the prototype, Tailwind for
  simple layout, `patterns.module.css` for structural patterns used more than
  once.

**Built by PF-75 — all of this is on `master`:**

```
frontend/src/
  providers/
    SplashContext.js       export const SplashContext  (defaults to { ready: true })
    SplashProvider.jsx     export function SplashProvider({ children, initialReady = true })
  hooks/
    useSplashReady.js      export function useSplashReady   → boolean, read side
    useSplashControls.js   export function useSplashControls → { ready, setReady }
  components/ambient/
    index.js               barrel — PageShell, StarfieldCanvas, CursorGlow, GrainOverlay
    PageShell.jsx          + .module.css   position:relative wrapper, no z-index
    StarfieldCanvas.jsx    + .module.css   z-index 0
    CursorGlow.jsx         + .module.css   z-index 1, 520×520
    GrainOverlay.jsx       + .module.css   z-index 70 — above the header
```

`Reveal` and `CountUp` **do** gate on splash-readiness now: both call
`useSplashReady()` and their `IntersectionObserver` effect returns early on
`if (immediate || !splashReady)`, with `splashReady` in the dependency array so
the effect re-arms when the splash lifts.

**All three ambient slots are filled as of PF-77** — `StarfieldCanvas` (PF-76),
`GrainOverlay` and `CursorGlow` (PF-77). None is a placeholder any more.

**Built by PF-78 — the readiness gate is live, not a no-op any more:**

```
frontend/src/
  utils/splash.js                shouldShowSplash()  — React-free, no session gate
  components/splash/
    index.js                     barrel — Splash
    Splash.jsx  + .module.css    z-index 100, above grain's 70
  assets/logo.png                copied from docs/design/assets/, imported by Splash
```

`SplashProvider` is mounted in `pages/HomePage.jsx`, not `main.jsx`, so `/admin`
and Blog never carry it. `ready` now starts **`false`** on the home page
whenever a splash is going to show, via the `initialReady` prop, and flips true
320ms into the splash's exit. Three things about that are load-bearing:

- **`initialReady`, not a `setReady(false)` effect.** The splash sets readiness
  false by *never letting it be true*, because an effect would run one commit
  after the `Reveal`s in the same tree already armed their observers under
  `ready: true`. The full sequence is in `SplashProvider.jsx`'s doc comment.
- **`HomePage` freezes the answer** — `const [showSplash] = useState(shouldShowSplash)`.
  `shouldShowSplash()` reads live `matchMedia`, so re-deriving it per render lets
  an OS reduced-motion toggle *mid-splash* unmount `Splash` in flight; the
  cleanup clears the pending `setReady(true)` and, since `initialReady` only
  seeds state, `ready` stays false forever and nothing on the page ever reveals.
  A lazy initialiser makes that unreachable. Do not "simplify" it to a bare call.
- **No `setReady(true)` on unmount as a safety net.** It looks like belt and
  braces and is a dev-only footgun: StrictMode's simulated remount runs effect
  cleanup immediately after mount, so the net would fire at ~0ms and open the
  gate with the splash still covering the screen — the exact bug, in the exact
  place you would be adding the guard.

No session-gating, deliberately: grep confirmed zero `sessionStorage` in the
prototype, so the splash runs on **every** load. Reduced motion and `?nosplash`
both skip it entirely — `?nosplash` is the prototype's own mechanism (line 897),
reduced motion is this project's decision, since the splash is almost nothing
but motion. The prototype's `startReveals(120)` skip delay is not reproduced;
with no splash mounted, `initialReady` is `true` and there is nothing to wait for.

The slots take `ref` as an ordinary prop (`function CursorGlow({ ref })`), not
via `forwardRef` — React 19 passes `ref` straight through, and these are the
repo's first ref-forwarding components. Each now merges that external ref with
an internal one via a `setRef` callback, since all three need direct element
access themselves. Note the silent-failure mode: a component that forgets to
destructure `ref` still renders perfectly and hands back `null`, which only
surfaces when something tries to use the element. Each component's own test
file carries that assertion — `StarfieldCanvas.test.jsx` since PF-76,
`GrainOverlay.test.jsx` and `CursorGlow.test.jsx` since PF-77. The shared
`ambientSlots.test.jsx` was deleted in PF-77; its last two subjects had both
grown real logic, and `GrainOverlay` calls `useTheme()`, which throws when
rendered outside its provider the way that shared file rendered them.

`CursorGlow` is the one ambient component needing no provider at all: it gates
on neither `useSplashReady()` nor `useReducedMotion()`, deliberately. There is
no loop to defer — just one style write per `pointermove` — the tracking is a
1:1 response to the user's own cursor rather than autoplaying motion, and its
only animation is a CSS `transition`, which `motion.css` already collapses
globally. `GrainOverlay` skips both gates for the same reason: it paints once.

**Built by PF-79 — the chrome is Phase 2 now:**

```
frontend/src/
  components/layout/
    Navbar.jsx  + .module.css   header z-index 60, overlay z-index 80
    ThemeToggle.jsx + .module.css   visuals now match the prototype
    __tests__/Navbar.test.jsx  __tests__/ThemeToggle.test.jsx
  styles/
    tokens.css                  + --header-h: 71px, + html{scroll-behavior}
    motion.css                  + the root-element scroll-behavior override
    __tests__/motion.test.js    new — guards that override
  utils/theme.js                + themeModeLabel()
```

`Navbar` is mounted by `App.jsx` for every route except `/admin/*`, which was
already true in Phase 1 and is unchanged. It is a **named** export; a default
export exists too but nothing imports it.

Four things worth knowing before touching it:

- **The scroll listener ports only the progress-bar third of the prototype's
  `bindScroll()`.** The reveal-sweep call is redundant with each `Reveal`'s own
  140ms interval (PF-74/75), and `data-para` parallax is PF-81's — no
  `[data-para]` element exists in the DOM yet. **PF-81 needs its own scroll
  listener**; do not expect to find a hook here for it.
- **The bar is set from a ref inside a rAF, and updated once at mount too** —
  matching the prototype's trailing `this.onScroll()`. Without that call the bar
  sits at 0% over a page the browser restored mid-scroll. Known limitation,
  inherited from the prototype and left alone deliberately: the mount reading
  uses the layout height *at mount*, so if the page grows or shrinks afterwards
  the bar is proportionally off until the first scroll event corrects it.
  Observed at ~22% where ~26% was right, on a reload with restored scroll. If
  this becomes visible enough to matter once real sections land, it is a design
  change (the prototype has the same behaviour) — raise it, don't just fix it.
- **`ThemeToggle` is used in both the desktop nav and the overlay**, so two
  elements with `data-testid="theme-toggle"` exist whenever the menu is open.
  Any test touching it while open must use `getAllByTestId`.
- **No active-link highlighting.** The prototype has none; Phase 1's navbar did.
  Dropping it is fidelity, and `Navbar.test.jsx` asserts all four links share one
  class so it cannot creep back.

**Built by PF-80 — the hero is Phase 2, and the page has real content now:**

```
frontend/src/
  components/sections/
    HeroSection.jsx  + .module.css   REPLACES the Phase 1 hero, same path
    __tests__/HeroSection.test.jsx   new per-module test directory
  utils/parallax.js                  computeParallaxTransform() — pure, shared
  utils/__tests__/parallax.test.js
  assets/hero-ai.png                 copied from docs/design/assets/
  styles/animations.css              + 5 carriers (see below)
  components/motion/Reveal.jsx       style prop now MERGED, not dropped
```

`HeroSection` renders a **fragment**, not a single element: the marquee follows
`</section>` in the prototype (line 187), and nesting it inside a
`min-height:100vh; display:flex; align-items:center` section lays it out as a
centred flex item instead of a full-bleed strip. Guarded by a test.

Five things worth knowing before touching it, all found by checking the
prototype rather than the ticket:

- **There are four drift blobs, not eight, and they live inside the portrait
  stage.** The PF-80 ticket's inventory listed four in the section background
  *and* four more around the portrait. The prototype has four total, all
  children of `[data-tilt]` (lines 138-141). `blobC` is at **z-index 4** in the
  prototype, above the portrait frame's 3, so it drifts in *front* of the image
  while the other three stay behind. Guarded by a test asserting the count and
  the containment.

  ⚠️ **THIS REPO SHIPS `blobC` AT z-index 2, NOT 4 — owner-requested
  2026-08-29.** In front of the portrait it read as a drifting mist over the
  photograph ("it should be always clear and perfect"); it is now behind the
  frame with its three siblings, unchanged in every other respect and still
  drifting. The sentence this entry used to carry — that flattening the
  z-index "loses that depth" — was the argument for keeping 4, and the owner
  overrode it. It is still true *of the prototype* and no longer describes
  what renders here. Hoisting the blobs to the SECTION is still wrong; that
  half stands. See the Locked-decisions entry, and the stacking guard in
  `HeroSection.test.jsx`.
- **React and FastAPI chips carry an accent border**, `rgba(252,163,17,.3)`,
  where the other six use `rgba(var(--ln),.16)`. Reads like a copy-paste slip
  in the prototype and is not — they are the two nearest the portrait's glow.
- **The hero owns its own parallax.** PF-79's record said parallax was entirely
  PF-81's, reasoning from a count of two `data-para` elements: the count was
  right, the attribution was not. Line 84 is the hero's grid at `0.12`; line
  202 is About's portrait at `0.05`. `computeParallaxTransform()` is shared;
  the scroll listener is not, matching `Reveal`'s own precedent. **PF-81 needs
  its own listener** — import the util, not a hook, because there isn't one.
- **Parallax gates on reduced motion; the portrait tilt does not.** Different
  categories, not an inconsistency. Parallax exists to move an element at a
  *different* rate from the scroll driving it, and that rate mismatch is the
  named vestibular trigger; tilt is a 1:1 pointer follow, same as `CursorGlow`,
  which is ungated for the same reason. Both directions are tested.
- **`data-lightplate` on the plate element is load-bearing.** The light-theme
  `opacity: 1` is *not* in `HeroSection.module.css` — it is in `tokens.css:150`.
  Attribute selectors are not scoped by CSS Modules, so that global rule reaches
  the element as-is. Drop the attribute and the plate silently never appears in
  light theme, with nothing wrong in either file read on its own. Guarded by a
  test. The prototype *also* writes this opacity from JS in `applyTheme()`
  (line 861); that write is genuinely redundant with the CSS rule, so it is not
  ported.

  **How that rule got there, since the honest version is more useful than the
  flattering one.** It was not groundwork laid for an element six days out.
  PF-67 (`e23d97b`, 2026-08-11) created `tokens.css` by transcribing the
  prototype's `<style>` block, and its light-mode section came across
  **wholesale** — both rules, verbatim, from the prototype's own lines 18-19:

  ```css
  /* ── Light-mode-only rules ───────────────────────────────── */
  html[data-theme="light"] [data-lightplate] { opacity: 1; }
  html[data-theme="light"] [data-terminal]   { box-shadow: 0 30px 60px rgba(20,33,61,.22); }
  ```

  Neither is a token. Both are component-coupled attribute selectors sitting in
  a stylesheet otherwise made of flat tokens and channel triplets — worth
  knowing before citing "it's in tokens.css" as though it were designed there.
  `data-lightplate` found its element in PF-80, six days later.
  **`data-terminal` has not. As of 2026-08-17 it has exactly one occurrence in
  the whole tree — the rule itself.** Nothing renders that attribute, in any
  file type. Checked, not assumed; re-check before relying on it either way.

  (Blame reads line 150 for a commit whose stat shows 115 insertions, which
  looks contradictory and is not: PF-67 created the file at 115 lines with this
  rule at line 99, and PF-68 and PF-79 grew it to 203, pushing the rule down.)

**Built by PF-82 — Skills is Phase 2, and it is the first section wired to
the API rather than transcribed off it:**

```
frontend/src/
  components/sections/
    SkillsSection.jsx  + .module.css   REPLACES the Phase 1 Skills, same path
    __tests__/SkillsSection.test.jsx   27 tests
  styles/
    patterns.module.css                − margin-bottom (see below)
backend/src/
  seed.js                              order corrected for 3 of 5 categories
  migrations/004-skill-order.js        NEW — the same fix for a live database
  __tests__/004-skill-order.test.js    8 tests, pins seed.js to the migration
```

**This section reverses the About precedent deliberately.** PF-81 took About
off the API because the prototype hardcodes its copy. Skills does the
opposite, because the `Skill` schema already matched: the same 26 names, the
same 5 categories, and an existing `order` field. Hardcoding here would have
created a third section the admin CMS cannot drive, for nothing. Checked, not
assumed — `seed.js`'s `SKILLS` was compared name by name against the
prototype's lines 253-307.

**⚠️ The 26 names always matched. Only the `order` did not**, which is exactly
what a count-based check misses — and the count is what DESIGN.md line 136
asserts ("26 chips matching the repo seed exactly"). Three groups were out of
step, all three confirmed against the prototype rather than taken from the
ticket:

| Category | Was | Now (prototype's order) |
| --- | --- | --- |
| `language` | Java 3rd | Java **last** |
| `frontend` | Next.js 2nd, Vite 3rd | Vite **2nd**, Next.js **last** |
| `database` | SQLAlchemy 4th | Mongoose **4th**, SQLAlchemy **last** |

`backend` and `devops` already matched and were left alone.

**⚠️ `seed.js` alone does not fix the live site, and this is the part the
ticket missed.** `seed.js` calls `deleteMany({})` on Project, Skill, Blog,
About **and User** before it writes, so it cannot be re-run against a live
database to pick up an ordering change — it would take the real contacts,
blog views and admin user with it. Hence
`backend/src/migrations/004-skill-order.js`, following the convention in that
directory's README: idempotent, non-destructive, `--dry-run` first, sets
`order` by exact name and touches nothing else.

**As of 2026-08-18 the migration has NOT been run.** A `--dry-run` against
the live database reported `Updated: 9  Already correct: 17  Missing: 0
Extra: 0` — so the live data is still in the old order and the deployed site
still renders Java third. Running it is a production write and was left to
the owner.

The order is now written down twice — `seed.js` for a fresh database,
`TARGET_ORDER` for an existing one — which is real duplication and drifts
silently, since each file reads fine alone and the only symptom is a fresh
environment disagreeing with production. `__tests__/004-skill-order.test.js`
pins them together by parsing `seed.js` as text (it calls `seed()` at module
scope, so it cannot be `require`d). Confirmed by mutation in both directions.

Five things worth knowing before touching the section:

- **`patterns.module.css`'s `.section-eyebrow` lost its `margin-bottom`, and
  About had to get 38px back locally.** PF-81 extracted the eyebrow after
  confirming the structure repeats 5×, but baked in About's 38px as if it
  were shared. It is not: the prototype's Skills eyebrow is 14px (line 246)
  against About's 38px (line 194). So the property was generalised from a
  single observation — the extraction's *first* real test, and it found one
  of three values wrong. **It could not be fixed with a local override**: a
  composed class and the class composing it both land on the element at
  (0,1,0), so the winner falls out of bundle emission order rather than
  intent. Removing the varying declaration is the only version that does not
  depend on which is emitted second. Guarded in three places —
  `patterns.test.js` asserts it is absent, and both section tests assert
  their own value. All four mutations caught.
- ~~**The card hover transition is a sanctioned deviation**~~ —
  **withdrawn in PF-93 (2026-08-21).** `.card` now declares no
  `transition` at all and takes `Reveal`'s, which is what the prototype
  renders too. See Locked decisions.
- **The pill's transition IS the prototype's, declared bare, and it is
  still bare after PF-93.** Unlike the card, the pill is not a `Reveal` —
  the prototype wraps only the card (line 253) and the pills arrive with
  it — so nothing supplies it a transition and it must keep its own.
  **This is the case the PF-93 rule does NOT cover**, and the distinction
  is the whole of it: never declare a transition on a Reveal-wrapped
  element, always declare one on a hoverable element that isn't.
  Wrapping pills individually would also stagger 26 entrances where the
  design has five; guarded.
- **First section of the sprint with no `@keyframes` at all.** Every effect
  is a hover `transition`, so `animations.css` gained nothing and there is no
  `composes: kf-*` anywhere in the module. A test asserts that stays true —
  a carrier appearing here would mean something was transcribed that the
  prototype does not have. Note the test reads the stylesheet with comments
  **stripped**, because the file documents `kf-*` in prose and a raw
  `not.toContain` matches the comment describing the thing.
- **The loading placeholder's height is measured, not derived.** An empty
  card collapses to its 48px of padding and the section grows ~157px per grid
  row when content lands. 205px is the filled card's real rendered height in
  Chromium, identical across cards (grid rows stretch) at
  1600/1440/1280/1024/900/600px. The two-column band at 768px and below
  settles at 162px instead, so the placeholder runs ~43px tall there; no
  single static value covers both. The first guess of 120px, reasoned from
  padding plus one pill row, was wrong by 85px — measured, then corrected.

**Loading and error states have zero prototype precedent** — it never fetches
anything — so both were decided here and both are owner-approved (2026-08-18):

- **Loading**: five empty placeholder cards, no skeleton content, no shimmer.
  With a 5-minute `staleTime` this is only ever on screen during a cold load.
  `aria-hidden`, and bare `<div>`s rather than `Reveal`s — a placeholder that
  animates in and is then replaced animates the same grid slot twice.
- **Error**: the section, its heading and its `#skills` anchor **stay**; only
  the card grid goes. The ticket specified `return null`, which was raised and
  rejected: `Navbar.jsx:10` links to `#skills`, so removing the section turns
  that link into a dead anchor with no feedback at all. The cause still
  reaches `console.error` — **from an effect keyed on the error, not from the
  render body**, so an unrelated re-render (a theme toggle) does not refill
  the console with duplicates.

**`SkillsSection` is a named export**, like every other section, and is
already wrapped in `<ErrorBoundary>` in `HomePage.jsx` — that was PF-80's
doing and needed no change here. **`ContactSection` remains the only bare
one.**

**Built by PF-83 — the a11y pass, and the first ticket with no new
prototype surface to transcribe at all:**

```
frontend/src/
  components/layout/
    SkipLink.jsx  + .module.css      NEW — no prototype precedent whatsoever
    __tests__/SkipLink.test.jsx      9 tests, postcss-based
    Navbar.jsx                       focus trap completed, logo alt
  components/sections/HeroSection.jsx   portrait alt
  components/splash/Splash.jsx          logo alt → "" (see below)
  styles/tokens.css                  + the global :focus-visible rule
  App.jsx                            + <SkipLink />, + <main id="main-content">
```

**⚠️ The ticket's focus rule carried a `border-radius: 4px` that had to be
dropped, and this is a new silent failure worth knowing.** Outlines already
follow the element's own border curve in every current engine, so a radius
in a `:focus-visible` rule does not shape the ring — it overwrites the
ELEMENT's radius while focused. The navbar CONTACT pill, ADMIN link, theme
toggle and both hero CTAs are all `border-radius: 999px`; 4px squares them
off the moment they take keyboard focus and only then, so a mouse user never
sees it and nothing errors. Confirmed in Chromium after the fix: all four
still report `999px` while focused. Guarded in `tokens.test.js`.

Six decisions worth knowing, all made here rather than transcribed:

- **The focus rule lives in `tokens.css`, not a new stylesheet.** That file
  already carries base element rules (`a`, `::selection`, the scrollbar,
  `html{scroll-behavior}`), and adding a sixth import would disturb the
  locked order in `main.jsx` for no gain.
- **Form controls are deliberately NOT in the selector list.** Contact's
  three inputs are the prototype's *only* focus styling (lines 518/522/527)
  and use a `border-color` shift, which works because they already have a
  border to shift. Sprint 12 should transcribe that; a global ring now would
  pre-empt it. Until then they keep the UA default — there was no
  `outline: none` anywhere in this repo when this was written, checked.
  ⚠️ **That stopped being true in PF-91 (2026-08-28)**, which added
  exactly one: `main[tabindex="-1"]:focus { outline: none }`. See the
  entry under PF-91 for why the scoping is what makes it safe, and why
  it must never be quoted to excuse an unscoped one.
- **`ThemeToggle` keeps its own 2px offset** from PF-72. `.toggle:focus-visible`
  is (0,2,0) and beats the new rule's (0,1,1). Intended, not an oversight — a
  30px switch wants a tighter ring than a text link.
- **The skip link is `position: fixed`, not the ticket's `absolute`.** An
  absolute one sits at the top of the DOCUMENT, and browsers scroll a
  newly-focused element into view — so tabbing to it from halfway down the
  page yanks the viewport to the top before the user asked to go there.
- **It reveals on `:focus`, not `:focus-visible`.** While hidden it is
  off-screen and unreachable by pointer, so the two have the same audience;
  they differ only in failure mode. If the `:focus-visible` heuristic ever
  declines to match, the link holds focus while parked off-screen and Tab
  reads as doing nothing.
- **Its focus ring is `--accInk`, not the global accent one.** The link's own
  fill is `var(--acc)`, so the inherited ring would be accent-on-accent and
  read as no ring at all.

**z-index 200 is the only value in this project above splash's 100**, and it
is load-bearing rather than defensive: verified in a browser that with the
splash up, Tab focuses the link, it renders at `top: 16px` **inside the
viewport**, and `elementFromPoint` at its centre returns the link itself
rather than the splash.

**⚠️ THREE elements shared `alt="Parindra Gallage"`, not the two the ticket
named.** The third is the splash logo, found by grepping `alt=` rather than
from the brief. They deliberately get different answers:

| Element | Now | Why |
| --- | --- | --- |
| Navbar logo | `Parindra Gallage — back to top` | the only link of the three; says where it goes |
| Hero portrait | `Portrait of Parindra Gallage` | the section's primary visual content |
| Splash logo | `""` (decorative) | its own `.nameBlock` sibling renders the name and role as real text one line below |

The hero one is a judgment call, not a settled fact — `alt=""` was the
alternative, on the reasoning that the adjacent `<h1>` already says the name.
Described instead because the portrait is content rather than ornament, and
because `AboutSection`'s portrait has read `"Parindra Gallage in the visor"`
since PF-81. Worth a pass with a real screen reader.

**The mobile-nav trap pulls focus back when it has ESCAPED the overlay**, not
only at the two edges. A trap that wraps only at first/last leaks if focus is
on `<body>` — the user clicked the browser chrome and tabbed back — because
neither edge test matches and the default Tab then walks the header behind
the overlay. The listener is on `document` for the same reason: an
overlay-scoped one never sees that keypress.

**⚠️ Writing the test for that found a jsdom trap.** `document.body.focus()`
is a **silent no-op** — `<body>` is not focusable — so `activeElement` stays
on whatever the open effect focused, and the test ends up asserting the
middle-of-the-set case while *looking* like it asserts the escape case. It
failed against correct code. `document.activeElement.blur()` genuinely
resets `activeElement` to `<body>`.

**All 18 new guards were mutation-tested and one was blind.** "Stops trapping
Tab after close" asserted that pressing Tab left focus alone — but React nulls
`overlayRef` on unmount, so a **leaked** listener also bails on `if (!root)`
and does nothing observable. Deleting the cleanup left it green. Rewritten to
spy on `document.removeEventListener`, which catches it. The listener is on
`document` and the Escape handler is on `window`, so the spy is unambiguous.

**The consolidated verification pass — measured in Chromium, not reasoned
from the stylesheets.** The numbers, since "verified" on its own is worth
nothing next session:

| Check | Result |
| --- | --- |
| `data-motion` under reduce | `reduced` |
| root `scroll-behavior` | `auto` — PF-79's root-selector fix has not regressed |
| Splash under reduce | not mounted |
| rAF calls in 1 idle second | **0** under reduce · **61** with motion allowed — ⚠️ **see the caveat below; this pair does NOT reproduce** |
| `getAnimations()` page-wide | **0** under reduce · **29** with motion allowed |
| About portrait parallax | `transform: none` under reduce |
| Tab order | skip → logo → 4 links → CONTACT → toggle → ADMIN, exactly as specified |
| Focus ring | present on all 10 stops; `999px` radii intact |
| Mouse click | `:focus-visible` false, no ring |
| Mobile overlay | 8 focusables, cycles both directions, never leaks, Escape returns focus to the hamburger |
| Headings | 1×H1, 5×H2, 8×H3, **no level skips** |
| `<img>` without alt | 0 |
| canvas / grain `aria-hidden` | both true |

**The 0-vs-61 and 0-vs-29 pairs matter more than the zeros.** A probe that
is simply broken also reports zero; running the same probe with motion
allowed is what distinguishes "gated correctly" from "measuring nothing".

⚠️ **CORRECTED IN PF-90: the rAF half of that pair does NOT discriminate,
and the 0-vs-61 reading is not reproducible.** A counter that measures rAF
by calling `requestAnimationFrame` **self-drives** — the probe keeps the
frame loop alive, so it counts its own callbacks and reads ~61 in *both*
modes. Measured in PF-90: **61 under reduce and 61 with motion allowed**,
on a page where `getAnimations()` correctly read 0 vs 42.

Whatever produced PF-83's 0, it was not a rAF counter behaving as this one
does; the number is left in the table above because it is what was
recorded, flagged rather than deleted.

**`getAnimations()` filtered on `playState === 'running'` is the
measurement that works** — 0 under reduce against a motion-allowed control,
which is the real content of the "matters more than the zeros" rule. The
principle is untouched: a broken probe also reports zero, so always run the
control. Only the *instrument* changed.

**⚠️ One real accessibility finding — raised, approved, and FIXED
2026-08-19.** About's four stat labels failed AA in dark theme only
(4.15:1 against a required 4.5:1). Inherited from the prototype rather
than introduced, so it was reported instead of quietly changed; the owner
approved the fix. Now 7.0:1, light theme untouched at 5.95:1, and **zero
AA failures across the in-scope surface in both themes**. Full record in
Locked decisions.

**Two things the ticket's checklist assumed that are no longer true**, both
already recorded elsewhere in this file — worth flagging so the next reader
does not go looking:

- **"Hero: parallax grid static"** — there is no parallax grid. It was
  removed whole in the 2026-08-18 background removal, along with the hero's
  scroll listener. Nothing to check.
- **"all 8 chips"** — the hero has **ten**, per the owner-requested
  deviations. All ten report 0 animations under reduce.

Also: the checklist says to reuse "whatever contrast-measurement utility the
Phase 1 fix already built". **There isn't one** — grepping for
contrast/luminance/wcag across the repo returns nothing but a comment. The
Phase 1 bridge's numbers were measured ad-hoc and never committed. PF-83's
audit scripts live in the session scratchpad, not the repo.

**PF-82 created no new orphans**, unlike PF-80 and PF-81. Checked rather than
assumed: `useInView` keeps three consumers (Projects, Blog, Contact) and every
Phase 1 class the old Skills used — `tech-tag`, `skeleton`, `section-label`,
`section-title`, `section-divider`, `glass` — is still used by other Phase 1
sections or admin panels.

**`HeroSection` is now wrapped in `<ErrorBoundary>` in `HomePage.jsx`**
(owner-approved during PF-80). Worth knowing why it matters more than it
looks: **there is no `ErrorBoundary` anywhere else in the chain** — not in
`App.jsx`, not around `<App />` in `main.jsx`. The only four in the whole app
were the ones in `HomePage.jsx`, and `App.jsx` uses React Router's legacy
`<BrowserRouter>`/`<Routes>` component API, which has no `errorElement` and no
error handling of any kind (a `createBrowserRouter` data router would). So a
bare Hero throw unmounted the entire root: verified by probe before the change,
`#root` came back **completely empty** — zero bytes, no navbar, no footer, no
sections — and the error escaped `render()` itself. After the wrap the same
throw leaves navbar, footer and all five other sections standing. Guarded by
`pages/__tests__/HomePage.test.jsx`, confirmed by mutation.
**`ContactSection` is still bare**, and is now the only one — same exposure,
untouched because PF-80's scope was Hero.

`animations.css` gained five carriers: `kf-dot`, `kf-glowdot`, `kf-nudge`,
`kf-drift-portfolio`, `kf-flt-portfolio`. The last two keep the screen suffix
because it is part of the real keyframe name — there is no unsuffixed `flt` or
`drift` to fall back on. Verified in the built bundle: every `animation-name:`
in `dist/assets/*.css` resolves to a real, unscoped keyframe, and all 15
animated hero elements report `getAnimations().length === 1` in Chromium with
the expected name and duration.

**`Reveal` now merges a caller's `style` instead of dropping it.** It used to
spread `{...rest}` over its own `style` attribute, so any caller passing
`style` silently lost `transitionDelay` — the element still revealed, just with
the whole group's stagger collapsed to zero and nothing to point at. PF-80 was
the first ticket to pass `style` at all, which is why it surfaced now. Two
tests cover it. The hero itself ended up not needing it: per-chip float timing
lives in the eight position modifier classes instead, which is closer to
"paste the prototype's value into CSS" anyway.

**Built by PF-81 — About is Phase 2, and `patterns.module.css` finally has a
consumer:**

```
frontend/src/
  components/sections/
    AboutSection.jsx  + .module.css   REPLACES the Phase 1 About, same path
    __tests__/AboutSection.test.jsx   19 tests
  styles/
    patterns.module.css               + section-eyebrow{,-label,-line}, outline-text
    __tests__/patterns.test.js        new — guards both extractions
    animations.css                    + kf-sweep carrier
  assets/about-portrait.png           copied from docs/design/assets/
```

**`patterns.module.css` had zero consumers before this ticket.** PF-70 created
it and nothing had ever imported it, so `composes: … from
'../../styles/patterns.module.css'` was unexercised in this build until now. It
works — verified in the built bundle, both classes land on the element
(`_3E2sqJ _66wQRQ`) and the stroke computes to 1.5px accent. Worth knowing
before assuming any *other* untouched part of that file is proven.

Note the file already had an `.eyebrow`, and it is **not** the numbered section
eyebrow — 11px/.14em/`--muted2` against the section one's 12px/.24em/accent.
Composing the wrong one renders a label that is grey and slightly tight rather
than absent, which is the kind of near-miss that survives review. Both are
commented in place and `patterns.test.js` pins them apart.

Six things worth knowing, all found by checking the prototype or a browser
rather than the ticket:

- **The asset is `about-portrait.png`, hyphen intact.** The ticket asserted
  `aboutportrait.png` and justified it with a "same hyphen-dropped naming as
  `hero-ai.png` → `heroai.png` in PF-80" precedent that does not exist —
  PF-80's file is `hero-ai.png`. The prototype's own `src` is
  `assets/about-portrait.png`. There is no hyphen-dropping convention here.
- **The two body paragraphs have different bottom margins — 18px and 20px.**
  Prototype lines 211 and 212. The ticket collapsed both into one `.body` at
  18px. Transcribed as found via `.bodySecond { composes: body;
  margin-bottom: 20px }`; verified 18px/20px in the built page. Reads like a
  slip in a design export, and rounding it is exactly the wrong-by-2px change
  this file keeps warning about.
- **`section.about`, not `.about`** — the ticket wrote the bare class, which
  loses `scroll-margin-top` to `global.css:338`'s `[id]` rule on a specificity
  tie and computes 80px for a 71px header. Same trap PF-80 documented, in the
  ticket that cites PF-80's check in its own checklist. Verified 71px in
  Chromium; guarded, and confirmed by mutation.
- ~~**The stat card's hover transition is gated on `[data-reveal='in']`**~~
  — **deleted outright in PF-93 (2026-08-21).** `.statCard` declares no
  `transition` at any selector now. The diagnosis this entry carried was
  right (a bare `transition` here ties with `.reveal` at (0,1,0) and wins
  on emission order, eating the entrance); the remedy was not, because
  `[data-reveal='in']` lands at the entrance's START. Standing rule and
  measurements in Silent failures.
  The hover *lift* is still a genuine order-dependent tie —
  `.statCard:hover` against `.reveal[data-reveal='in']{transform:none}`,
  both (0,2,0) — and still resolves correctly because the section module
  is emitted after Reveal's. Unaffected by the deletion and **re-measured
  in the production build afterwards** rather than assumed: the card
  reaches exactly `translateY(-4px)` and the border goes accent, now over
  1.05s instead of 0.25s. `.rolePill` has the identical shape and reaches
  exactly `-2px` on the `pop` curve.
- **`@supports not (-webkit-text-stroke: 1px)` must stay var()-free.** A
  declaration whose value contains a top-level `var()` is *assumed valid* by
  `@supports` rather than actually tested, so writing the accent token into the
  condition makes it answer true on the one engine the fallback exists for. The
  condition tests `1px`; the token stays in the rule body. Confirmed in
  Chromium that the fallback does **not** engage (fill computes
  `rgba(0,0,0,0)`, i.e. the stroked version is what shows).
- **`sweep` is first used here.** It was already in `base.css`'s shared 22 —
  only the `kf-sweep` carrier in `animations.css` is new. Verified in the built
  bundle: every `animation-name:` resolves to a real keyframe, and the element
  reports `getAnimations().length === 1` with name `sweep` at 8000ms.

**The prototype's static `scale(1.02)` on the portrait is overwritten by the
parallax effect's own `scale(1.1)`, and that is correct.**
`computeParallaxTransform()` writes the entire `transform` property and does
not merge; the prototype's `bindScroll()` does the identical unconditional
overwrite. So `1.02` is what the markup says and `1.1` is what has always
displayed, from the first frame. Under reduced motion the effect never runs and
`1.02` is the resting value — verified both ways in a browser. Do not try to
preserve `1.02` cleverly.

**⚠️ About no longer reads from the API, and that is a content-source
regression this ticket knowingly ships.** Phase 1's `AboutSection` pulled its
bio, stats, availability note and résumé link from `useAbout()`; the prototype
hardcodes all of it, so the Phase 2 transcription does too. The admin CMS's
About panel therefore no longer drives the public page — `AdminAboutPanel`
still reads and writes the same data, it just has no public reader any more.
**⚠️ Two claims that were here and were wrong — corrected 2026-08-17 after
actually reading the schema and the seed.** They are left visible rather than
silently swapped because both were written confidently and neither was checked:

- ~~"the prototype's copy and the API's shape do not line up field for field"~~
  They line up almost exactly. `seed.js`'s `ABOUT_DATA` carries the two body
  paragraphs verbatim, `availabilityNote` verbatim, and a `stats[]` of exactly
  the four cards including `{ label: 'Learning', value: 'Continuous' }`. The
  only real friction is that `value` is a **String** (`'5+'`), so `CountUp`'s
  numeric `to` + `suffix` has to be parsed out of it.
- ~~"PF-80 did the same thing to the hero"~~ It did not. Phase 1's `HeroSection`
  had **zero** API calls — verified at `fa25cfe~1`: its only hook was
  `useTypewriter` (a local hook with a hardcoded `ROLES` array) and its social
  links were hardcoded JSX. There was nothing to disconnect, and there is no
  Hero model, route, hook or admin panel anywhere in the repo.

About is therefore the **first and only** section a Phase 2 rebuild has taken
off the API. Re-wiring it still needs its own ticket, but the reason is
narrower than what was claimed here.

That replacement also orphaned **`apiUrl`** (`services/api.js`): `AboutSection`
was its only consumer, and it now has none. Same shape as the PF-80 orphans
below — left in place, since `services/api.js` is Phase 1 infrastructure that
gets revisited at cutover, and it is the natural way to build the résumé link
when Contact lands. `useInView` and `useAbout` are **not** orphaned: four Phase
1 sections still use the first, `AdminAboutPanel` still uses the second.

The résumé download is not lost with it. The prototype's hero CTA points at
`#contact` (line 119) and the real download lives in the contact section
(line 505) — both Sprint 12's.

**Built by PF-85 — Projects is Phase 2, and the first section to render a
schema field PF-52 built two sprints before anything could use it:**

```
frontend/src/
  components/sections/
    ProjectsSection.jsx  + .module.css   REPLACES the Phase 1 Projects, same path
    __tests__/ProjectsSection.test.jsx   34 tests, all 14 guards mutation-tested
  styles/
    keyframes/base.css                   blink corrected to the prototype's form
    animations.css                       + kf-blink carrier
    __tests__/keyframes.test.js          + a guard pinning blink's FORM
backend/src/
  config/corsOptions.js                  + dev-port range, non-production only
  __tests__/corsOptions.test.js          NEW — 31 tests, both environments
```

Reuses `useProjects()` unchanged — no second query. The API already sorts
`{ order: 1, createdAt: -1 }` (`projectController.js:8`), so **display order
is an admin field, not a code constant.**

**Layout rules, all owner decisions from 2026-08-19:**

- **The big card is `projects[0]` — the first by `order`, regardless of its
  `featured` flag.** Two projects are genuinely featured, but the prototype's
  numeral series starts at **02** precisely because the big card does not
  participate in it: the FEATURED badge occupies the slot the numeral would
  fill. So `featured` controls the BADGE and `order` controls the SLOT.
  Reordering is therefore an admin-panel edit, not a code change — the panel
  already exposes `order` ("Display order (0, 1, 2...)") and `featured`.
- **⚠️ When `projects[0].featured` is false, that slot renders NOTHING — not
  a "01".** The prototype has no `01` anywhere. Inventing one means inventing
  type styling with no design source: the small-card numeral is Anton 44px
  above a 21px heading, while the big card's heading is `clamp(26px,3.4vw,42px)`.
  The card is a flex column, so an absent child collapses its own gap. The
  state is reachable by one untick in the admin panel. Guarded.
- **Numerals are derived, `String(i + 2).padStart(2, '0')`.** Four projects
  give `02 03 04`, byte-identical to the prototype; a fifth added in the admin
  panel gives `05`. Delays likewise: `80 + i*70` → 80/150/220, continuing at
  290 rather than hardcoding three and special-casing the rest.

**The owner's data decision: ClearDrive keeps 10 tech pills.** The prototype
renders **9** for that card — it omits `Tailwind CSS` — while `seed.js` and
the live API carry 10. The other three cards match the seed exactly, name for
name and in order, so this is one stale entry in a design export rather than a
systematic difference. **The API wins here and that is deliberate**; a fidelity
pass must not cut the pill back. Same shape as PF-82's skill-order finding,
resolved the other way because there the prototype was right.

**The card background bridge — PF-52's schema field finally has a reader.**
The prototype's `applyProjectBgs()` (line 684) reads
`localStorage['pg-project-bgs']` keyed by project title; every card carries
`data-cardbg="<title>"` plus a `data-cardscrim` sibling. That localStorage
hop is a design-tool affordance, but the visual contract maps one-to-one onto
`Project.backgroundImage { src, opacity }`:

```js
bg.opacity     = vis                              // schema default 0.75
scrim.opacity  = Math.min(1, 0.45 + vis * 0.6)    // prototype line 704
// no src → both layers absent (the prototype sets both to opacity 0)
```

- **⚠️ `backgroundImage` is an OBJECT, not a string.** Guarding on the object
  itself is always truthy and emits `url("[object Object]")` on every card.
  Guard on `.src`. Guarded by a test asserting that string never appears.
- **⚠️ At the default 0.75 the scrim is `0.8999999999999999`, NOT `0.9`, and
  that is correct.** `0.45 + 0.75 * 0.6` is not exactly representable in IEEE
  754, and the prototype's own `String(Math.min(1, 0.45 + vis*0.6))` produces
  the identical string — verified in node. A test asserting `'0.9'` fails
  against correct code, which is how this was found. Rounding it would be a
  deviation from the design dressed up as tidiness.
- Every project's `src` is `''` today (`seed.js` sets it explicitly), so both
  layers are absent and the cards match the prototype exactly. Verified with
  a src hand-set: bg `0.75` / `cover` / `50% 50%` / z-index 0, scrim `0.9` /
  z-index 1, content `position: relative` / z-index 2.
- **Content clears both layers via one declarative rule**, not the prototype's
  per-child DOM sweep: `.card > *:not(.cardBg):not(.cardScrim)`. Both classes
  must stay in the `:not()` list — dropping either lifts a layer above the
  text, which nothing errors on and no element-counting test notices, because
  the text is still in the DOM and merely painted over. Guarded.

**The terminal panel is NOT `components/common/TerminalWindow.jsx`.** They
share a concept and almost nothing else — the Phase 1 component TYPES its
lines in over ~4.3s and drops the caret when it finishes, where the prototype
is a static snapshot with a permanent caret. Also radius 22px vs 0.875rem,
8 lines vs 9, 12.5px/2 vs 0.8rem/1.8, literal hexes vs Phase 1 tokens.
`TerminalWindow` was **DELETED in PF-89**; this entry is kept because
"reuse the existing terminal component" is the obvious-looking move and
it was wrong twice over.

It renders **unconditionally, including while projects are loading** — it is
hardcoded content with no API dependency, so gating it behind the query would
blank it for nothing. That has a useful side effect: the big-card placeholder
shares an `align-items: stretch` row with it, so it is stretched to the
terminal's height for free (see the placeholder note below).

**`data-terminal` IS attached (owner-approved, 2026-08-19), and the rule it
activates had never matched anything in this project's history.** `tokens.css`
carries `html[data-theme="light"] [data-terminal] { box-shadow: … }`, wholesale
from PF-67, and the prototype never puts the attribute on an element — one
occurrence in `Portfolio Revolution.dc.html`, one in `Blog.dc.html`, both the
rule itself. Attribute selectors are not scoped by CSS Modules, so the global
rule reaches the element as-is (same mechanism as `data-lightplate`). Measured
in Chromium on the same element, toggling the attribute live:

| | box-shadow |
| --- | --- |
| DARK, present | `rgba(0, 0, 0, 0.5) 0 30px 60px` |
| LIGHT, present | `rgba(20, 33, 61, 0.22) 0 30px 60px` |
| LIGHT, **removed** | `rgba(20, 33, 61, 0.5) 0 30px 60px` |
| LIGHT, restored | `rgba(20, 33, 61, 0.22)` |

Alpha only, light theme only — dark is byte-identical because the rule is
scoped to `html[data-theme="light"]`. Guarded, because a silently dropped
attribute is exactly the `data-lightplate` failure mode.

**The tech pill is declared LOCALLY, like Skills'.** Do not compose
`patterns.module.css`'s `.pill` — it is a third shape matching neither
prototype pill (`inline-flex`, `10px 18px`, plus a `gap` and `letter-spacing`
neither has), and it still has zero external consumers. The Projects and
Skills pills differ on five properties:

| | Skills (l.256) | Projects (l.325) |
| --- | --- | --- |
| `font-size` | 12px | **11px** |
| `padding` | 7px 12px | **6px 11px** |
| `background` | `rgba(252,163,17,.08)` | **none (transparent)** |
| `border` | `rgba(252,163,17,.22)` | **`rgba(var(--ln),.16)`** |
| `color` | `var(--text)` | **`var(--muted)`** |

They match on hover, transition, radius, cursor, display and family. Blog has
a **fourth** variant (10.5px, `.06em`, `5px 10px`) — PF-86 must not assume it
can reuse this one.

Declared **bare**, and that is correct: the pill is not `Reveal`-wrapped —
the prototype wraps the CARD (line 357) — so nothing supplies it a
transition and it must keep its own. Same case as
`patterns.module.css`'s `.pill:not([data-reveal])`. (This entry used to
say "with no `[data-reveal='in']` gate"; that gate no longer exists
anywhere — PF-93.)

**Two links on the big card, a case the prototype never shows.** Its big card
holds a single bare `<a>` with `margin-top:auto; align-self:flex-start`,
because the project in that slot had no `liveUrl`. ClearDrive has one, so
`.featuredLinkRow` composes the small card's row (`display:flex; flex-wrap:wrap;
gap:12px`, line 374) with the big card's `margin-top:auto` (line 333). Both
values are the prototype's. **No `align-self: flex-start`** — a full-width row
is what makes `flex-wrap` work; shrinking it to content breaks wrapping on a
narrow card. Measured: the row sits 37px above the card's bottom edge, i.e.
its 36px padding plus the border, exactly as the single link did.

**Placeholder heights are measured, and one of them has no correct value.**

- `.bigCardPlaceholder` is **289px**, the TERMINAL's own natural height. At
  ≥900px it is inert — the stretch row is already 289px because the terminal
  is real content — and it only bites at ≤768px where the row wraps and the
  placeholder would otherwise collapse to **2px** (its borders). Measured both
  ways with the API stalled.
- `.cardPlaceholder` is **479px**, and **no single value is right.** Unlike
  Skills, where every filled card is identical because the rows stretch over
  uniform content, a project card's height follows its description length and
  pill wrapping. Filled heights, measured:
  `1600 479 · 1440 479 · 1280 479 · 1024 619 · 900 479 · 768 594 · 600 391 · 375 594`.
  479 is exact at four of eight widths and off by +140 / +115 / −88 at the
  others. On the Outstanding work list.

**Live verification, measured in Chromium against the production build**,
served from a separate `dist-verify/` behind a same-origin proxy to the real
backend — `.env.production`'s API host is still the Railway placeholder, so a
plain `vite preview` would have had every fetch fail. Build with
`VITE_API_URL= npx vite build --outDir dist-verify`; the empty override makes
`services/api.js` fall through to its relative `/api` default.

| Check | Result |
| --- | --- |
| `scroll-margin-top` | **71px**, not 80 — the `[id]` tie avoided |
| section background | `none` / `rgba(0,0,0,0)` / `auto`, both themes |
| card order · numerals · badges | live order · `02 03 04` · **1** badge |
| tech pills total | **23** (7 + 10 + 2 + 4) |
| terminal | 8 static lines; height **404px** == big card, stretch works |
| caret | `getAnimations().length === 1`, name `blink`, 1000ms, `steps(1)` |
| big card hover | `transition-duration: 0s`, jumps to `translateY(-8px)` |
| small card hover | eases over 1.05s — **the prototype's behaviour, see below** |
| pill hover | accent fill, `accInk`, `translateY(-3px) scale(1.05)` |
| splash gate | **0 / 6** reveals mid-splash, **6 / 6** after it lifts |
| reduced motion | `data-motion=reduced`, caret **0** animations, caret opacity **1**, 0 in subtree |
| reordered (ClearDrive first) | big card = ClearDrive, both links, 10 pills, `02 03 04` |
| bundle keyframes | 36 defined, 19 referenced, **0 unresolved** |

**PF-85 created no new orphans**, and it removed none either: `TerminalWindow`,
`useTypewriter` and `apiUrl` are all still orphaned, still deliberate, still
cutover work.

**Built by PF-93 — the `Reveal` entrance regression, and the first ticket
in this project whose entire diff is deletions:**

```
frontend/src/
  components/sections/
    AboutSection.module.css       − .statCard[data-reveal='in']
    SkillsSection.module.css      − .card[data-reveal='in']
    HeroSection.module.css        − .rolePill[…] and .loudCta[…]
    ProjectsSection.module.css    comments only — two taught the dead gate
  styles/
    patterns.module.css           3 selectors → 1, keeping :not([data-reveal])
    __tests__/revealTransition.test.js   NEW — the structural guard
  components/sections/__tests__/  AboutSection · SkillsSection · HeroSection
  styles/__tests__/patterns.test.js     four gate assertions inverted
```

Five rules deleted, zero properties added. **Nothing else was touched** —
no JSX, no `Reveal.jsx`, no `Reveal.module.css`. That matters because the
whole fix depends on `.reveal`'s transition being correct already, and it
was: PF-74's `up`/`pop` branches were re-checked against prototype lines
954 and 962 **before** deleting anything, since the deletion stops
overriding them and a PF-74 error would have surfaced looking like PF-93's.

**The control row is the evidence, not the four fixes.** Projects' `.card`
was never gated, so its entrance should be byte-identical before and after.
Measured on the production build, same script both times:

```
  ms       BEFORE                    AFTER
   0       0.000 / 38px              0.000 / 38px
 100       0.024 / 37.27px           0.024 / 37.26px
 183       0.502 / 21.76px           0.502 / 21.75px
 367       0.891 / 6.30px            0.891 / 6.31px
 550       0.978 / 1.81px            0.978 / 1.81px
 opacity→1 766ms                     766ms
```

Sub-frame identical. A "fix" that also moved the control would mean the
deletion had reached something it shouldn't.

**⚠️ Withdrawing an approved deviation needed sign-off even though it
moves TOWARD the prototype**, and the PF-93 ticket granted it in advance
conditional on re-verifying the claim it rests on. That verification is
Step 1 of the ticket and it passed — `hideReveals()` writes the transition
inline, four `style.transition` writes exist in the whole prototype, and
nothing clears them on the normal path. Recorded because "it's closer to
the design" is not on its own a licence to change something the owner
signed off on.

**Built by PF-86 — the Blog teaser is Phase 2, and the first section whose
links had to be decided rather than transcribed:**

```
frontend/src/
  components/sections/
    BlogSection.jsx  + .module.css   REPLACES the Phase 1 Blog, same path
    __tests__/BlogSection.test.jsx   46 tests, every guard mutation-tested
```

**No other file changed.** `sweep` was already in `base.css` and `kf-sweep`
already in `animations.css` (PF-81's About portrait), so this is the
carrier's second consumer and neither file needed touching. Confirmed in
the built bundle: 36 keyframes defined, **0 unresolved**, and the sweep
layer reports `getAnimations()` → one running `sweep` at 9000ms.

Wired to `useBlogPosts()` — third API-driven section after Skills and
Projects. Already inside an `<ErrorBoundary>` in `HomePage.jsx`; checked,
not assumed. `ContactSection` is still the only bare one.

**⚠️ All five links point at `/blog`, and NEITHER `/blog` nor
`/blog/:slug` exists.** The prototype gives all four post links
`href="#blog"` — the section's own id, so a click scrolls to the section
you are already in. That is a design-tool artefact: Claude Design has no
post-detail screen to target, which is exactly why its fifth link goes to
`Blog.dc.html`, the one place it had somewhere real to point. Owner's
call, 2026-08-21: all five go to `/blog`, Sprint 13 narrows the post cards
to `/blog/${slug}`.

Three things worth knowing about that:

- **They render `NotFoundPage` today.** `App.jsx` has `/`, `/admin/login`,
  `/admin`, `/admin/*` and `*` — nothing else. This is not a regression:
  Phase 1's `BlogSection` linked to `/blog/${post.slug}` with a plain
  `<a href>` and has been hitting the 404 for as long as it has existed.
- **React Router `<Link>`, via `Reveal`'s `as` prop** (`as={Link} to=…`).
  `Reveal` renders `<Tag ref={ref} …>` and React Router v7 forwards `ref`,
  so this needed no change to `Reveal`. A plain `<a href="/blog">` would
  full-page reload, discarding the TanStack Query cache and replaying the
  splash.
- **The route target is one constant, `BLOG_ROUTE`.** Sprint 13 narrows
  the post cards by changing where three `to=` props read from, not by
  hunting five string literals.

**⚠️ The live seed makes the design's own ordering unreproducible, and
this is data rather than code.** `seed.js` writes all four posts with one
`insertMany`, and in production `timestamps: true` stamped them
identically — `2026-08-09T05:56:05.288Z`, read off the live API, not
inferred. Two consequences:

⚠️ **CORRECTED 2026-09-01 (PF-95): "identical" is what THAT insert did,
not what `insertMany` guarantees.** Measured over five fresh batches,
three straddled a millisecond and produced two distinct stamps — which
defeats the `_id` tiebreak described below and renders the teaser in the
wrong order. The dates/read-times half of this entry is FIXED by PF-95;
the ordering half is live and is PF-96's. Full measurements in the
Outstanding-work entry on `insertMany` timestamps. The paragraph below
about the tiebreak "recovering" the design order holds ONLY while all
four genuinely tie.

| | prototype | live data |
| --- | --- | --- |
| dates | JUL · JUN · MAY · APR 2026 | **AUG 2026** ×4 |
| read times | 6 · 7 · 4 · 5 MIN | **1 MIN** ×4 |
| order | MERN, ClearDrive, Docker, JAX-RS | **undefined** — a four-way tie |

`readingTimeMinutes` is a real schema field, derived from a word count
across `sections[]`; the seeded posts are simply short enough to round to
1. Nothing is computed in the component.

⚠️ **CORRECTED 2026-09-01 (PF-95): it is derived by TWO hooks, not "the
pre-validate hook".** This single-hook phrasing — repeated in `seed.js`'s
own header comment and in `BlogSection.jsx`'s — is what let PF-95's bug
survive, and it sent two independent investigations down different paths
before the ticket was written. Traced through the installed library
rather than from memory:

```
mongoose/lib/model.js:3055        pre('insertMany') fires FIRST, on the
                                  raw POJOs, BEFORE any schema default
mongoose/lib/model.js:3085-3096   if (!(doc instanceof ThisModel))
                                    doc = new ThisModel(doc);
                                  return doc.$validate(...)
mongoose/lib/document.js:2972     $validate === validate
mongoose/lib/document.js:2765-69  hasHooks('validate') → runs pre('validate')
```

Both hooks run, in that order, for every seeded post. The bug lived in
the handoff: `pre('insertMany')`'s own `readingTimeMinutes == null` check
correctly left an explicit value alone, and then `pre('validate')`
overwrote it one step later, because its `forceReadingTime` asked only
whether `sections`/`content` had changed — always true for a freshly
constructed document — and never whether a reading time had been supplied
in the same operation. Measured before the fix: an explicit `6` came back
as `3`.

⚠️ Two consequences worth carrying forward. **A raw POJO reaches
`pre('insertMany')` before `sectionSchema`'s `default: []` applies**, so
`calculateReadingTimeMinutes` iterating `section.bullets` unguarded threw
`TypeError: section.bullets is not iterable` on any seed section that
omitted the key — latent, now guarded. And **a test for that guard
written against `new Blog({...})` is VACUOUS**: the constructor applies
the default, so the guard is never exercised and the test passes against
unfixed code. Verified, then rewritten to drive the registered
`pre('insertMany')` function directly.

The tie is the part that bites: `sort({ createdAt: -1 })` over four equal
values is free to return any order, and the live API currently hands back
**JAX-RS first**, which would put it in the LATEST POST slot. So
`byRecency()` tiebreaks on **`_id` ascending**, which recovers insertion
order because an ObjectId's trailing counter increments within a single
`insertMany` — and insertion order is the prototype's own 01·02·03·04.
Verified against the production build: MERN featured, then ClearDrive,
Docker Compose, JAX-RS.

It is a degenerate-case fallback and nothing more — the moment two posts
have different `createdAt` values the date comparison decides and the
`_id` branch never runs. **Giving the seed real dates and read times is
the actual fix**, and it is on the Outstanding work list rather than done
here: it is a backend change outside this ticket and, against the live
cluster, a production write like migration 004.

Five things worth knowing before touching the section:

- **The section wash comes OUT, and unlike Projects this is a real
  removal.** The prototype's line 414 carries
  `linear-gradient(180deg, rgba(var(--gnd),.3) 0%, rgba(var(--ftr),.68)
  50%, rgba(var(--gnd),.3) 100%)`. Omitted under the 2026-08-18 site-wide
  decision and guarded as an **absence**, so a fidelity pass diffing
  against the prototype does not read it as un-transcribed. Faithful
  transcription is the trap here — the instinct that got PF-85 right gets
  this wrong.
- **The featured card's `background-size: 100% 320%` is card content, not
  a wash**, and a separate test asserts it survives. This is the
  `background-size`-grepped-separately lesson landing for real: a
  `background:` grep over the section finds the wash and misses the sweep
  layer entirely.
- **`align-items: start` on the outer grid, not `stretch`.** Projects'
  featured row uses `stretch` and this one must not — the right column is
  three short rows plus a link, and stretching it to the featured card's
  height spreads its 12px gaps out to fill the difference. Measured:
  featured 394px against a column of 629px, not stretched.

  ⚠️ **AMENDED 2026-09-07 — this rule STANDS, but it describes the
  opposite case to the one that ships, and acting on it as written left a
  visible defect.** Stretch only ever grows the **shorter** item. With
  three rows the column is the **taller** one, so `start` was never
  protecting the column from spreading — it was leaving **238px of page
  background under the card**, which the owner reported as blank space.

  The fix is `align-self: stretch` on **`.featuredCard` alone**; this grid
  keeps `align-items: start`, so the low-post-count case above — the one
  where the column really would spread — is still protected. Both halves
  are true and they apply to different post counts.

  ⚠️ `.featuredPlaceholder` took `align-self: stretch` in the same change.
  Its `min-height: 394px` was measured *here* to match the real card;
  leaving it while the card grew to 631px would have reintroduced the load
  shift that measurement exists to prevent. Measured after: placeholder
  629px → card 631px, a **2px** jump, where the unpaired version would
  have been **237px**.

  Recorded as a sanctioned deviation in `locked-decisions.md` — the
  prototype declares `align-items: start` (line 421) and the
  transcription was faithful, so this is an owner-approved departure, not
  a repair.
- **`min-width: 0` on the compact row's body is load-bearing, and the
  control proves it.** ⚠️ It takes a genuinely unbreakable token to see:
  a long title of ordinary words wraps, and a hyphenated slug breaks at
  its hyphens, so both show **zero difference** with the declaration
  removed — measured, after a first control that proved nothing. With a
  60-character unbroken token at 375px: `min-width: 0` holds the row at
  341px, and removing it grows the row to **787px**, past the card and
  the viewport. (The text still spills *inside* the card in that case;
  the prototype declares no `overflow-wrap` either, so that is left as
  found.) Realistic titles do not overflow at any width down to 320px.
- **The browse-all link renders while loading.** It is a fixed link with
  no dependency on the query, so gating it would blank it for nothing —
  same reasoning as PF-85's terminal panel.

**The tag pill is a FOURTH variant and composes nothing:**

| | patterns `.pill` | Skills | Projects | **Blog** |
| --- | --- | --- | --- | --- |
| `font-size` | 11px | 12px | 11px | **10.5px** |
| `padding` | 10px 18px | 7px 12px | 6px 11px | **5px 10px** |
| `letter-spacing` | .1em | — | — | **.06em** |
| `background` | none | `rgba(252,163,17,.08)` | none | as Skills |
| `border` | `rgba(var(--ln),.18)` | `rgba(252,163,17,.22)` | `rgba(var(--ln),.16)` | as Skills |

Closest to Skills' but scaled down on three properties, so composing it
would be a near-miss that renders slightly too large rather than visibly
wrong. `patterns.module.css`'s `.pill` still has no external consumer.

**⚠️ The pill is the case PF-93's rule does NOT cover, and this section is
where the distinction earns its keep.** Six elements here are
Reveal-wrapped — `.eyebrow`, `.heading`, `.count`, `.featuredCard`,
`.row`, `.browseAll` — and **none declares a `transition`**. The pill sits
*inside* the reveal target rather than being it, so the prototype's
`hideReveals()` never writes an inline transition over it and its own
declaration is what applies, in the export as much as here. Measured on
the production build:

| element | `transition-property` / duration | hover result |
| --- | --- | --- |
| `.featuredCard` | `opacity, transform` / `.85s, 1.05s` | eases to `translateY(-6px)`; border **snaps** at 30ms |
| `.row` | `opacity, transform` / `.85s, 1.05s` | eases to `translateX(8px)`; bg + border **snap** |
| `.browseAll` | `opacity, transform` / `.85s, 1.05s` | bg + border snap, no transform (the prototype's hover has none) |
| `.tagPill` | its own, `.25s` ×4 | `translateY(-3px) scale(1.05)`, accent fill |

All four values come from `.reveal` except the pill's. PF-93's repo-wide
scanner picks up all six new classes automatically — confirmed by
mutation, a `transition` added to `.featuredCard` fails it.

**Loading and error states follow Skills and Projects.** Error keeps the
section, the `<h2>` and the `#blog` anchor — `Navbar.jsx:12` links to it —
and drops only the grid, logging from an effect keyed on the error rather
than the render body. **The empty state also keeps the section**, where
Phase 1 returned `null`; that was the dead-anchor bug.

The post count is derived — `${posts.length} POSTS · NOTES FROM THE
BUILD`, of every published post rather than of the four on screen, so it
diverges the moment a fifth is published. **Rendered only when there is a
real number**: during a cold load or after a failed fetch it would
otherwise read "0 POSTS", which is wrong rather than merely absent.

**Placeholder heights are measured and, as in PF-85, neither has a single
correct value** — a card's height follows its excerpt length and how its
tags wrap. `offsetHeight` of the live elements:

| width | `.featuredCard` | the three `.row`s |
| --- | --- | --- |
| 1600 | 394 | 177 · 177 · 177 |
| 1440 | 394 | 177 · 177 · 177 |
| 1280 | 420 | 177 · 177 · 177 |
| 1024 | 395 | 255 · 197 · 198 |
| 900 | 404 | 271 · 214 · 214 |
| 768 | 422 | 292 · 235 · 214 |
| 600 | 332 | 172 · 172 · 172 |
| 375 | 421 | 270 · 235 · 214 |

394 and 177 are exact at the two widths the two-column design is drawn
for, and 177 at 1280 as well. Both are `min-height`, so an under-estimate
grows the section rather than clipping.

**Live verification, measured in Chromium against the production build**,
served from `dist-verify/` behind a same-origin proxy — `.env.production`
is still the Railway placeholder:

| Check | Result |
| --- | --- |
| `scroll-margin-top` | **71px**, not 80 — the `[id]` tie avoided |
| section background | `none` / `rgba(0,0,0,0)` / `auto` |
| outer grid | `align-items: start`; featured 394px vs column 629px, **not stretched** |
| sweep layer | `getAnimations()` → **1 running**, name `sweep`, **9000ms** |
| bundle keyframes | 36 defined, **0 unresolved** |
| the five links | all `/blog`, all `<a>`, **0** resolving to `#blog` |
| numerals | `01 02 03 04`, all four `aria-hidden` |
| badge | exactly **1** `LATEST POST` |
| post count | `4 POSTS · NOTES FROM THE BUILD` |
| order | MERN featured, then ClearDrive · Docker · JAX-RS |
| splash gate | **0/8** reveals mid-splash, **8/8** after it lifts |
| reduced motion | sweep **0 running / 0 total**; all four hovers still apply at ~1e-05s |
| long titles | no overflow at 1440 → 320px; chevron inside, no page h-scroll |

**⚠️ `mix-blend-mode: screen` in light theme reads as NOTHING, not as a
bright band** — the ticket asked which, and it is neither the sheen nor
the artefact. `screen` can only lighten, and amber `rgba(252,163,17,.14)`
at layer opacity `.5` gives an effective alpha of **0.07** over the light
card's near-white paper, which computes to a **+1/+1/+0** per-channel
change. Pixel-differenced against the same card with the layer hidden:
the flat padding margin shows **no lightening at all**, only ≤6/255 of
negative compositing noise. Dark theme is where it works — surface
`[8,10,17]` → `[17,19,25]`, a faint warm lift. **Reported, not adjusted**:
it is the design's own value, and the failure mode is invisibility rather
than a wrong-looking band.

**⚠️ Two inherited contrast failures, reported rather than fixed** — both
are the prototype's own values, so they follow the PF-83 stat-label
precedent: raise, get sign-off, then change. Measured against each node's
composited background:

| node | dark | light |
| --- | --- | --- |
| compact-row meta (`--muted2`, 10px) | **4.30** ✗ | 5.79 ✅ |
| featured meta separator `·` | 5.20 ✅ | **1.44** ✗ |

The first is *exactly* PF-83's About finding again — `--muted2` at a small
size on a translucent surface, failing dark-only, and `--muted` is the
one-step-lighter token that fixed it there. The second is a token-vs-
literal split inside one section: the featured separator is a literal
`rgba(252,163,17,.7)` (prototype line 435) while the compact rows' is
`var(--acc)` at `opacity:.65` (line 446), so the featured one keeps dark
theme's amber on light paper and the row one flips to `#7E4800`. Same
shape as the terminal caret fixed in PF-85's follow-up.

Everything else passes AA in both themes. The three decorative values —
the `.09` ghost numeral (1.11 / 1.05) and the `.3` row numerals (1.83 /
1.20) — are measured and reported per the ticket, not fixed; all are
`aria-hidden`, as Projects' `.28` numerals are.

**⚠️ The rate limiter cost a verification round, exactly as documented.**
Repeated production-build page loads exhausted the backend's 100
requests / 15 min / IP and `GET /api/blog` started returning **429**. It
presents as the section rendering its error state for no reason — which
did at least prove the error state works in a real browser. The
measurement scripts moved to Playwright `route.fulfill()` with a fixture,
which is what the Silent-failures entry already recommends.

**⚠️ And a new Playwright trap, worth adding to that habit: `page.route()`
matches handlers in REVERSE registration order.** A narrow
`**/api/blog` stub registered *before* a `**/api/**` catch-all is silently
overridden by the catch-all, which served `data: []` — so the section
rendered its loading placeholder and every probe read `undefined` off a
card that was not there. Register the catch-all first.

**PF-86 created no new orphans and removed none.** `TerminalWindow`,
`useTypewriter` and `apiUrl` are all still orphaned, still deliberate,
still cutover work.

~~`useInView` drops to **exactly one** consumer — `ContactSection`, PF-88's.~~
**It dropped to ZERO in PF-87** — see that entry. Fourth orphan, as predicted here.
Counted, not inferred: PF-82 recorded three (Projects, Blog, Contact),
PF-85 took Projects and this ticket takes Blog. So the moment Contact is
rebuilt, `useInView` and its test become the fourth orphan on the cutover
list, and it is worth expecting rather than rediscovering.

**Built by PF-87 — Contact is Phase 2, the main page is fully rebuilt, and
the résumé subsystem finally has a frontend:**

```
frontend/src/
  components/sections/
    ContactSection.jsx  + .module.css   REPLACES the Phase 1 Contact, same path
    __tests__/ContactSection.test.jsx   45 tests
  pages/HomePage.jsx                    + <ErrorBoundary> around Contact
  pages/__tests__/HomePage.test.jsx     + the guard for it
frontend/e2e/homepage.spec.js           vacuous test REPLACED, +3
backend/package.json                    jest.testTimeout 5000 → 30000
```

**⚠️ THE TICKET'S "the empty state has no design source" IS WRONG, AND THE
PROTOTYPE'S ANSWER IS BETTER THAN ALL THREE OPTIONS IT OFFERED.** The
ticket saw `<a href="#contact" download>` (line 505) and read it as
PF-86's `href="#blog"` again — a design tool with nowhere to point. It is
not. `applyResume()` (line 676) rewrites that anchor at runtime:

```js
if (r && r.dataUrl) { el.setAttribute('href', r.dataUrl); el.setAttribute('download', r.name); el.removeAttribute('title'); }
else { el.setAttribute('href', '#contact'); el.removeAttribute('download'); el.setAttribute('title', 'Upload a résumé in the admin panel to enable this'); }
```

So the markup href is the EMPTY STATE, not a dead anchor, and the design
does answer the question: always show the button, leave it inert, explain
why on hover. Ported one-to-one onto `About.hasResume` — the same move
PF-85 made mapping `applyProjectBgs()` onto `Project.backgroundImage`, and
for the same reason: the localStorage hop is a design-tool affordance but
the visual contract maps exactly.

**⚠️ Which means the ticket's instruction "Do not pick one — report and
let the owner decide" is superseded by "the prototype wins".** Nothing was
invented. Worth reading as a pattern: this is the THIRD time a `<a
href="#<own-section>">` in the prototype has looked like an artefact, and
the second time it turned out to have a runtime handler behind it. **Grep
the script block for the element's own attribute before calling an href
dead** — `data-cv` here, `data-cardbg` in PF-85.

**Case B is what is live** (checked, not assumed): `GET /api/about` returns
`hasResume: false` with every `resume.*` field empty, and `GET /api/resume`
returns **HTTP 404** `{"status":"fail","message":"No résumé is currently
available"}`. So the CV button ships in its inert state today and becomes
a real download the moment Sprint 14's upload UI is used — no frontend
change needed.

**⚠️ THE TICKET'S THIRD PROTOTYPE DEFECT DOES NOT EXIST.** Step 2.4 claims
the email anchor is unterminated (`</a` with no `>`). It is terminated —
verified at byte level, `3c 2f 61 3e` = `</a>`, at line 502. The known
prototype defects remain **two**: the undeclared `acc` (line 834) and the
unattached `data-terminal` (fixed in PF-85). Do not go looking for a third.

**`#contact`'s `scroll-margin-top` is FIXED — 80px → 71px.** The headline
of this ticket and the last live instance of the `[id]` cascade trap.
Measured in Chromium on the production build, all six sections:

| section | before | after |
| --- | --- | --- |
| hero · about · skills · projects · blog | 71px | 71px |
| **contact** | **80px** ✗ | **71px** ✅ |

Both CTAs that point here (`hero LOUD CTA`, navbar `CONTACT`) now land with
`location.hash === '#contact'` and the section top at **exactly 71px**,
flush with the header's bottom edge — clearance 0.

**`ContactSection` is wrapped in `<ErrorBoundary>`, so NO SECTION IS BARE
ANY MORE.** It was the last one, and the exposure was the whole root:
`App.jsx` uses React Router's legacy component API with no `errorElement`
and there is no boundary around `<App />` in `main.jsx`. Guarded in
`HomePage.test.jsx` with a conditionally-throwing stub, confirmed by
mutation.

**`useInView` is now the FOURTH ORPHAN, exactly as PF-86 predicted.**
Counted, not inferred: zero non-test consumers in `frontend/src`. It joins
`useTypewriter`, `TerminalWindow` and `apiUrl` — except `apiUrl` is no
longer one, see below. Its own test file still passes, which is the
green-suite-hides-dead-code shape this file documents; do not read that as
evidence of use.

**`apiUrl` is NO LONGER an orphan.** `CV_HREF = apiUrl('/resume')` is its
first consumer since PF-81 removed the last one, and its doc comment names
this exact case — anchors the browser fetches itself, on a different origin
in production. A literal `/api/resume` would work behind the dev proxy and
404 on the live site.

Six things worth knowing before touching the section:

- **BOTH the section wash and the accent glow come out.** The wash
  (`radial-gradient(100% 80% at 50% 0%, rgba(var(--srf),.8),
  rgba(var(--gnd),.6) 70%)`, line 489) went under the 2026-08-18 site-wide
  decision. The glow — a separate `aria-hidden` absolute child at
  `rgba(252,163,17,.16)`, line 490 — was BUILT, raised as an open
  question, and then **removed on sight by the owner (2026-08-22)**. Full
  reasoning in Locked decisions; the short version is that the argument
  for keeping it did not survive contact with `overflow: hidden`.
  `overflow: hidden` itself STAYS — the prototype's own value, and not
  "the other half" of the removal.
- **The eyebrow's `margin-bottom` is 20px — a THIRD value, not a fourth
  copy of 14px.** About 38px, Skills/Projects/Blog 14px, Contact 20px.
  This is the section that vindicates `patterns.module.css` carrying none.
- **The H2 is the only section heading with `letter-spacing` OR
  `word-spacing`** — `.03em` and `.12em`, both real, both trivially lost
  to a normalising pass. Verified rendered: 2.2464px / 8.9856px at 74.88px.
- **`type="text" inputmode="email"`, not `type="email"`.** The prototype's
  own choice, and it changes behaviour rather than semantics: `type=email`
  fires native validation whose bubble has no treatment in this design.
  The form carries `noValidate` so the two cannot drift apart.
- **Client validation is the prototype's, copy included** — `All three
  fields are required.` / `That email address looks off.` (lines
  1138-1139). ⚠️ It is deliberately NOT the whole contract: the backend
  additionally requires a message of **≥10 characters** and caps field
  lengths. A 9-character message passes the client and comes back 400 with
  the server's own sentence, which the catch surfaces. Duplicating the
  server's rules client-side would be a second source of truth.
- **The form clears on success ONLY.** No design source — the prototype's
  submit is a 900ms `setTimeout` and cannot fail. A network blip must not
  cost a visitor the message they came to write.

**⚠️ `outline: 2px solid transparent`, and forced-colors PROVES it was
needed.** The prototype ships a bare `outline: none` on all three fields,
which would have been this repo's first — PF-83 recorded "there is no
`outline: none` anywhere in this repo, checked" and left form controls out
of the global `:focus-visible` ring precisely so this ticket could
transcribe the prototype's own `border-color` treatment.

⚠️ **PF-91 (2026-08-28) added the repo's first and only `outline: none`,
so "zero anywhere" is no longer true — and the two cases are worth
reading together, because they resolve in OPPOSITE directions on the same
question.** Here, a form control needs an indicator, so the suppression
is refused and a transparent outline preserves the forced-colors
fallback. There, `<main>` carries `tabindex="-1"` and is therefore never
in the tab order at all — it is focused only to move the reading
position, so WCAG 2.4.7 does not reach it and a full-page ring in
forced-colors would be noise rather than information. **The discriminator
is whether a keyboard can OPERATE the element, not whether it can receive
focus.** That is exactly the distinction a later reader will collapse if
only one half is recorded.

Measured in Chromium's forced-colors emulation, all three fields:

| mode | outline | border |
| --- | --- | --- |
| normal | `rgba(0, 0, 0, 0) solid 2px` — invisible | `rgb(252, 163, 17)` — the design's indicator |
| **forced-colors active** | **`rgba(0, 230, 255, 0.8) solid 2px`** — system colour | overridden to the same |

So the transparent outline renders as nothing normally and is **restored
by the OS** when author colours are overridden. A bare `outline: none`
would have left the field with no focus indicator at all in that mode —
invisible to anyone testing normally. Guarded as "no bare `outline: none`
anywhere in the file", via postcss.

**⚠️ THIS SECTION DECLARES ZERO `transition`s, AND THAT IS TRANSCRIPTION
RATHER THAN THE PF-93 RULE.** Which elements are Reveal targets is less
obvious here than anywhere else: the prototype puts `data-reveal` on the
ROW DIVS, not on the links inside them. Eight targets — `.eyebrow`,
`.heading`, `.intro`, two `.ctaRow`s, `.socialRow`, `.location`, `.form`.

The links, inputs and submit are **children** of a target rather than
targets, so `hideReveals()` never writes to them either — and the
prototype declares `transition` on nothing in this section. So every hover
here **snaps**, in the export exactly as here. Measured on the production
build, all four at `transition-duration: 0s`:

| element | hover result |
| --- | --- |
| `.emailLink` | `translateY(-3px)`, accent fill, shadow → `0 22px 54px rgba(252,163,17,.5)` |
| `.cvLink` | `translateY(-3px)`, accent fill, `--accInk` |
| `.socialLink` | **no transform** — the prototype's hover has none; colour/border/bg only |
| `.submit` | `translateY(-2px)`, shadow → `0 20px 46px rgba(252,163,17,.45)` |

The absence of a transform on the social links is the design's, not an
omission. PF-93's repo-wide scanner picks up all eight new classes
automatically — confirmed by mutation, a `transition` on `.form` fails it
by name.

**⚠️ THREE AA FAILURES, REPORTED NOT FIXED — and one of them the ticket
did not ask about.** All measured against each node's composited backdrop
on the production build, both themes:

| node | dark | light |
| --- | --- | --- |
| location line (`--muted2`, 11.5px) | **4.55** ✅ (marginal) | 5.45 ✅ |
| **form field labels** (`--muted2`, 10.5px) | **4.15** ✗ | 5.95 ✅ |
| error text (`#f87171`, 11.5px) | 6.65 ✅ | **2.48** ✗ |
| sent text (`#34d399`, 11.5px) | 9.57 ✅ | **1.72** ✗ |

Three things about that table:

1. **The location line PASSES**, marginally, which is the opposite of what
   the ticket expected — it flagged `--muted2` at 11.5px as the likely
   failure. It sits on the page ground rather than on a translucent card,
   which is what saves it.
2. **The field labels are the actual `--muted2` failure, and the ticket
   never mentions them.** 4.15 dark is BYTE-IDENTICAL to About's stat
   labels before PF-83 fixed them — same token, same small size, same
   translucent surface. That is the **fourth** occurrence of this exact
   trap (About's stat labels, Blog's compact-row meta, the navbar's ADMIN
   link, now these), and `--muted` is the one-step-lighter answer every
   time.
3. **Both status colours fail in LIGHT theme**, badly, and for the reason
   the ticket predicted: they are literal hexes chosen for a dark panel
   and the form surface flips underneath them. `#34d399` at 1.72 is worse
   than `#f87171` at 2.48. Same token-vs-literal shape as the terminal
   caret fixed in PF-85's follow-up.

All four batch into PF-91, per the PF-83 stat-label precedent: raise, get
sign-off, then change.

**Live verification, measured in Chromium against the production build**,
served from `dist-verify/` behind a same-origin proxy — `.env.production`
is still the Railway placeholder:

| Check | Result |
| --- | --- |
| `scroll-margin-top`, all 6 sections | **71px** each — the live 80px bug is gone |
| header height | **71px**, unchanged |
| section background | `none` / `rgba(0,0,0,0)`, both themes |
| glow layer | **absent** — removed 2026-08-22; 0 decorative gradient layers in the section |
| all 6 sections | `background-image: none` / `rgba(0,0,0,0)`, both themes |
| H2 spacing | `2.2464px` letter · `8.9856px` word (= .03em / .12em) |
| eyebrow margin | **20px** |
| CV link (no résumé) | `href="#contact"`, no `download`, prototype's title |
| focus, normal | outline transparent, border → `rgb(252,163,17)` ×3 |
| focus, forced-colors | outline → **system cyan** ×3 — the fallback works |
| hover | all four snap at `0s`; social has no transform, correctly |
| all 8 reveals | inherit `.reveal`'s `opacity .85s / transform 1.05s` |
| splash gate | **0/8** reveals mid-splash, **8/8** after it lifts |
| reduced motion | `data-motion=reduced`, 0 running animations, all 8 at rest, hover **still lifts** `-3px` |
| mobile 375px | no horizontal overflow, form single-column 343px, textarea 118px |
| prototype declarations matched verbatim | **142**; the 4 unmatched are all composed from `patterns.module.css` |

**The gate, all five commands:** frontend **586 / 586** (41 files) · lint
**exit 0** over 115 files · build **218 modules**, 60.96 kB CSS / 412 kB JS
· backend **242 / 242** · E2E **29 / 29** (up from 26, and 1.1m vs 1.6m).
**39 mutations across every new guard, all caught** — 30 on the component and
module, 4 on the E2E replacements, 5 on the glow-removal absence guards.

**⚠️ Step 8's backend flake is FIXED, and the fix is one line.**
`backend/package.json` gains `jest.testTimeout: 30000`, up from Jest's 5s
default. Every suite here talks to a real Atlas cluster, so under
full-suite load a round trip can exceed 5s and Jest kills the test before
any assertion runs — a timeout with no `expect` diff, which reads as a
regression on a diff that never touched the backend.

Measured three consecutive full runs after the change: **242 · 242 · 242**,
against the **242 · 239 · 241** recorded on 2026-08-22. ⚠️ The ticket asks
which specs failed in the 239 run — that run predates this session and its
per-spec output was not kept; the only record is the shape in Outstanding
work (`blogViews.test.js › increments views by one`, "Exceeded timeout of
5000 ms"). Three green runs is the evidence offered instead, and it is
weaker than a named diagnosis: it shows the symptom gone, not that one
slow file rather than scattered slowness caused it. **The real fix is
still `mongodb-memory-server`**, which removes the class entirely and makes
the suite runnable offline — its own ticket, because it touches the
`npm test` wrapper whose URI rewrite is the only thing making `clearDB`'s
wipe safe.

**⚠️ THERE WAS A FIFTH STALE PHASE 1 E2E SPEC, IN A FILE THE TICKET NEVER
NAMES.** PF-87's Step 1 points only at `homepage.spec.js`'s vacuous
`"Get In Touch"` test. `e2e/contact.spec.js` — a whole file about the
contact form — is not mentioned anywhere in the ticket, and it surfaced
only by running the suite. It carried **both** documented failure shapes
at once:

| test | before | why |
| --- | --- | --- |
| `shows success state after valid submission` | **FAILED** | asserted Phase 1's copy `text=Message received`; Phase 2 says `✓ Message sent — I'll reply within 24 hours.` |
| `empty form cannot be submitted (HTML5 validation)` | **PASSED, vacuous** | Phase 1's inputs had `required`; Phase 2 has `noValidate` and validates in JS. Its two assertions — the name input is visible, Phase 1's success text is absent — are true whether validation runs or not, and stay true if it is deleted |
| `contact form is visible` | passed, legitimately | the three `name` attributes are unchanged |

Both rewritten against the real Phase 2 behaviour, plus two new tests
(malformed email, and that the email field carries no native validation).
The empty-submit test now counts POST requests, which is the assertion the
HTML5 version could not express — **mutation-tested by deleting the JS
validation, which the old test would have sailed through.**

`?nosplash` added to its `beforeEach` for the PF-84 reason: without it
every test waits out the ~5.65s splash. **The whole suite went 1.6m → 1.1m
while gaining three tests.**

**The generalisable bit: "grep the specs the ticket names" is not a
sweep.** PF-84 found four stale specs, this ticket's own Step 1 knew about
one of them, and a fifth sat in the file whose name matches the section
being replaced. Run the suite; do not grep for the tests you expect.

**⚠️ One real bug in this ticket's own code, caught by that E2E run and
not by any unit test.** The About query was destructured
`{ isError: aboutError }`, so the diagnostic logged the BOOLEAN:

```
[console.error] ContactSection: useAbout() failed true
```

It names the symptom and drops the cause — the failure mode the
`loginError.js` entry is about, in miniature. Fixed to destructure
`isError` and `error` separately. Worth noting no unit test caught it,
because every unit test asserts on the rendered fallback rather than on
what reached the console; the E2E run printed it in passing.

**PF-87 orphaned three Phase 1 CSS classes and un-orphaned one module.**
Counted with a grep over `src/**/*.jsx` discounting tests, not inferred:

| | before | after |
| --- | --- | --- |
| `useInView` | 1 (Contact) | **0** — fourth orphan |
| `.section-label` · `.section-title` · `.section-divider` | 1 each (Contact) | **0 each** — now only in `global.css` |
| `apiUrl` | 0 | **1** — no longer an orphan |
| `useAbout` | 1 (AdminAboutPanel) | 2 |

⚠️ `AboutSection` shows up in a naive `useAbout` grep and is NOT a
consumer — the match is a doc comment explaining why PF-81 took it off the
API. `contactService` keeps its second consumer, `AdminMessagesPanel`.

The three CSS classes go with `global.css` at cutover; they are dead
today. `.btn-primary` and `.btn-outline` are NOT orphaned — six and four
admin/page consumers respectively.

**⚠️ One thing still flagged for the owner rather than decided** — the
accent glow was the other, and it was answered the same day (see Locked
decisions):

- **The email address and the H1 disagree.** The page's H1 is **Parindra
  Gallage**; the contact email is **the owner's personal address**. Both
  are presumably correct and the prototype has it this way, so it ships as
  found — but it is the kind of thing better confirmed than discovered
  live.

**Built by PF-88 — the Footer is Phase 2, the main page is structurally
complete, and REPLAY INTRO is a real feature the file had written off:**

```
frontend/src/
  components/layout/
    Footer.jsx  + .module.css        REPLACES the Phase 1 footer, same path
    __tests__/Footer.test.jsx        23 cases
    ScrollToHash.jsx                 + a per-navigation guard (see below)
    __tests__/ScrollToHash.test.jsx  + 2 cases  (9 → 11)
  components/motion/
    Marquee.jsx                      + `copies` prop (owner-approved fix)
    __tests__/Marquee.test.jsx       + 4 cases  (5 → 9)
  components/sections/
    HeroSection.jsx                  copies={6} — the same fix, its band too
  providers/SplashProvider.jsx       + `resetKey`, a render-phase reset
    __tests__/SplashProvider.test.jsx  + 3 cases  (7 → 10)
  pages/HomePage.jsx                 + replayCount prop, keyed reveal subtree
    __tests__/HomePage.test.jsx      + 4 cases  (2 → 6)
  utils/replay.js                    NEW  beginReplay()
    __tests__/replay.test.js         NEW  5 cases
  utils/nav.js                       + sectionHref(), navModel() now uses it
    __tests__/nav.test.js            + 5 cases  (4 → 9)
  App.jsx                            owns replayCount; both consumers wired
frontend/e2e/
  footer.spec.js                     NEW  7 cases
  navigation.spec.js                 3 selectors → `header`; one poll fixed
  homepage.spec.js                   1 selector → `#hero` (see below)
frontend/.gitignore                  + dist-*/
```

**⚠️ REPLAY INTRO IS A REAL FEATURE, AND THIS FILE SAID OTHERWISE.** The
smooth-scroll locked decision called it "a design-tool 'replay splash'
affordance, not a site feature". Corrected in place above. Reading it as
an artefact and deleting the button would also have broken the layout —
the bottom bar is `1fr auto 1fr`, so the copyright loses its centring.

**Three documented decisions stood between the button and working, and
the third is the one that looks like success.**

1. **`HomePage` freezes the splash decision on purpose.** Recovering a
   setter must not reopen that. It doesn't: the lazy initialiser stays
   exactly as it was and `showSplash` is now a pure derivation,
   `initialShowSplash || replayCount > 0`. The hazard was re-deriving
   from live `matchMedia` during render, not a setter existing — and
   `replayCount` only ever rises from a click.
2. **`initialReady` only SEEDS.** So `SplashProvider` gained `resetKey`,
   which closes the gate again through a **render-phase state
   adjustment** — React's documented "adjusting state when a prop
   changes", a setState on the provider during its own render.
   ⚠️ **Not an effect.** The sections remount in the same commit that
   raises `resetKey`, so an effect would let a fresh `Reveal` arm its
   observer under `ready: true` and fire behind the splash — the exact
   race `SplashProvider`'s own doc comment describes, one layer up. Lint
   accepts it (`npx eslint` exit 0); `react-hooks/set-state-in-effect`
   is the rule that would have rejected the effect version.
3. **⚠️ THE REVEALS DO NOT REPLAY ON THEIR OWN.** `Reveal` sets
   `revealed` true once and never unsets it, so closing the gate leaves
   an already-revealed page revealed: **the splash plays over a fully
   revealed page and lifts on a static one.** No error, nothing red, and
   it looks like it works. Fixed by keying the revealed subtree, which
   reproduces the prototype's `hideReveals()` + `runSplash()` pair
   without touching a primitive six sections depend on.

**⚠️ WHAT IS INSIDE THE KEY IS THE WHOLE OF IT.** Three things are
deliberately outside, and each was verified rather than reasoned:

| outside the key | why |
| --- | --- |
| `StarfieldCanvas` · `CursorGlow` · `GrainOverlay` | keying the PROVIDER instead would remount the canvas and regenerate every star mid-replay — a visible flicker behind the splash. `StarfieldCanvas` reads `useSplashReady()`, so it cannot simply be hoisted out |
| `ScrollToHash` | a remount re-runs its jump for the current hash and fights the scroll-to-top the button just performed |
| the footer's **bottom bar** | it holds the button that was just activated; remounting it drops keyboard focus to `<body>` mid-sequence |

**⚠️ The footer's own four reveals are keyed SEPARATELY, in `Footer`.**
`hideReveals()` walks every `[data-reveal]` in the document and four of
them are in the footer — which `App.jsx` mounts as a **sibling** of the
routed page, so `HomePage`'s key cannot reach them. Without the second
key they stay revealed through a replay and are already shown when the
visitor scrolls back down. Hence `Footer` takes `replayCount` as well as
`onReplay`, and keys only its grid.

**`App.jsx` owns the counter**, because `<Footer />` and `<HomePage />`
are siblings there and that is their nearest common ancestor. Two props,
no context module. ⚠️ Nothing tests that wiring by rendering it —
`App.jsx` sits at `src/` root, which has no `__tests__` directory under
this repo's convention — so `Footer.test.jsx` carries two **source-level**
wiring guards that parse `App.jsx` with comments stripped. They were
mutation-tested; dropping either prop is otherwise completely silent.

**The replay sequence, traced in Chromium on the production build.**
Clicked from the footer at `scrollY 3389`, times from the click:

| ms | scrollY | splash | reveals `in` | canvas node |
| --- | --- | --- | --- | --- |
| 0 | 3389 | — | 49 / 49 | — |
| 78 | 3389 | **YES** | 4 / 51 | same |
| 505 | 690 | YES | 4 | same |
| 1207 | **0** | YES | 4 | same |
| 4702 | 0 | YES | 4 | same |
| 5215 | 0 | YES | **24** | same |
| 5815 | 0 | **gone** | 24 | same |

The four that stay `in` at 78ms are the **footer's** own, measured before
its separate key was added; with it they read `out out out out` at the
same moment and return to `in` only when the visitor scrolls back down.
Keyboard activation was checked in the same pass: focus is still on the
button after `Enter`.

**Under `prefers-reduced-motion` the button scrolls and stops.**
`scrollTo` args `{top: 0, behavior: 'auto'}`, no splash mounted, reveals
unchanged at 49, zero running animations in the footer. With motion
allowed the same click gives `behavior: 'smooth'`.

⚠️ **That `behavior` is the only real correctness decision in the whole
feature, and the prototype hardcodes it wrong for this audience.** A JS
`scrollTo` with an explicit `behavior` **ignores** the root's computed
`scroll-behavior`, so `motion.css`'s root-element override — the one that
exists because `html[data-motion="reduced"] *` cannot reach `<html>` —
does not reach it. Copying line 1147 verbatim animates a scroll for
exactly the users who asked it not to, invisibly to anyone not testing
with reduce on. That is why the two lines live in **`utils/replay.js`**
(`beginReplay()`) rather than inside `App.jsx`: React-free and directly
unit-testable, matching `utils/theme.js`, `motion.js`, `splash.js`,
`nav.js` and `parallax.js`.

`beginReplay()` deliberately does **not** consult `?nosplash`. That param
is the escape hatch for the AUTOMATIC splash on load, and `utils/nav.js`
appends it to every off-home link home — honouring it here would make
the button silently inert for anyone arriving from the blog.

**⚠️ `ScrollToHash` gained a per-navigation guard, and PF-88 is what made
it necessary.** `splashReady` is one of its dependencies, and replay now
closes and reopens that gate mid-session — so a visitor sitting at
`/#projects` who clicks replay got the scroll-to-top, the whole ~5.65s
splash, and then a silent yank back down to `#projects` the instant the
gate reopened. It now records the react-router navigation `key` it
actually scrolled for. Two details are load-bearing: keyed on `key` and
not `hash`, so clicking the same hash twice still re-scrolls; and marked
**inside the rAF, after the scroll**, because StrictMode cancels the
first mount's rAF and an early mark would leave the second mount
refusing to do it. Both mutation-tested.

**Step 3's route-awareness reuses `utils/nav.js`, as one new primitive.**
`sectionHref(pathname, id)` returns a bare `#id` on `/` and
`/?nosplash=1#id` everywhere else; `navModel()` now builds its own links
from it, so the convention is expressed once rather than twice. Verified
in Chromium from `/`, `/blog`, `/blog/a-post` and a 404 — and clicking
`Projects` from a 404 lands `#projects` at exactly **71px**, identical to
the navbar's own off-home link traced beside it.

**⚠️ THE FOOTER BREAKS EXISTING E2E SELECTORS, AND THE FAILURES READ AS
THE OPPOSITE OF WHAT THEY ARE.** Three fell out of the first full E2E
run, and only the first was predictable from the diff:

| spec | what broke | fix |
| --- | --- | --- |
| `navigation.spec.js` ×3 | `a[href="#about"]` now matches **2** elements — the footer repeats all six in-page anchors — so the strict locator throws, reading as "the navbar link disappeared" | scoped to `header` |
| `homepage.spec.js` | `getByText('Open to opportunities')` went from **1** match to **13**: the badge plus the marquee's twelve repeats. ⚠️ The band is `aria-hidden` and it did not help — `getByText` ignores `aria-hidden`, only `getByRole` respects it | scoped to `#hero` |
| `navigation.spec.js:78` | measured `#projects`'s `top` **once** after a fixed 1500ms wait; read **-355px** under full-suite load and 70.8 when run alone. Pre-existing, not caused here — but PF-88's taller footer makes the page slower to settle | `expect.poll` |

⚠️ **The `expect.poll` fix was itself wrong on the first attempt, in a way
worth recognising.** It polled `top > 69` and then took a SEPARATE
reading for `< 73`. The failure state is an **unscrolled** page, where
`top` is ~2664 — which satisfies `> 69` instantly, so the poll returned
on its first tick and the second assertion ate the failure. **Polling a
predicate that the failure state also satisfies is a vacuous poll**, the
same class of mistake as a vacuous assertion, and it looks like a
correctly-hardened test. The poll has to cover the whole condition:
`.poll(() => Math.round(top)).toBe(71)`.

Traced in isolation five times to confirm the underlying behaviour is
sound before hardening the test rather than the code — `694→2258→2558→
2596` scrollY over ~1s, settling at `top: 71` on every run:

```
RUN1  694/1973  2258/409  2558/109  2596/71  2596/71 …
RUN2  900/1767  2292/375  2565/102  2596/71  2596/71 …
```

The `the home page still uses bare hashes` regression test was extended
to assert the duplicate COUNT is 2, so the header-scoping's reason is
visible rather than looking like over-caution to the next reader who
might remove it.

**Six things worth knowing before touching the section:**

- **⚠️ THE MARQUEE STRIP IS NOT `rgba(252,163,17,.5)`, AND THE MARKUP
  ALONE WILL NOT TELL YOU.** `applyTheme()` (prototype line 867) rewrites
  every `[data-strip]` to `color: var(--acc)` with `opacity: .95` light /
  `.5` dark. In dark those are the same painted colour, which is exactly
  why reading the inline style looks complete; in **light** `--acc` is
  `#7E4800`, so the markup value would ship dark theme's amber onto light
  paper. Ported as a theme-scoped CSS rule. Measured: dark
  `rgb(252,163,17) @0.5`, light `rgb(126,72,0) @0.95`.
- **⚠️ SAME FOR `[data-ok]`, AND HERE IT IS AN ACCESSIBILITY FIX THE
  DESIGN ALREADY MADE.** Line 868 recolours every `[data-ok]` to
  `#0E7A55` in light and `#34d399` in dark. The PF-88 ticket predicted a
  light-theme contrast failure on `#34d399` and told us to report it —
  the prototype's own script block is the answer, and transcribing the
  markup alone would have shipped the failure. **This is the third time a
  prototype element's real behaviour lived in the script block rather
  than its `style` attribute** (`data-cardbg` in PF-85, `data-cv` in
  PF-87). Grep the script for the element's own attribute; do not read
  the markup and stop.
- **The section wash comes out** — `linear-gradient(180deg,
  rgba(var(--gnd),.4), rgba(var(--ftr),.86))`, line 543 — under the
  2026-08-18 site-wide decision, and after PF-87's glow removal it would
  have been the only banded surface left on the page. Guarded as an
  absence. **Two backgrounds here are NOT washes and stay**: the marquee
  band's `rgba(252,163,17,.06)` (a designed band element) and the STATUS
  card's `rgba(var(--srf),.5)` (a card surface, explicitly untouched by
  that decision). Both guarded as presences, so over-deleting fails too.
- **The footer logo takes `alt=""`.** The prototype's is
  `alt="Parindra Gallage"`; this is the **fourth** element that would
  otherwise carry that string, and it gets PF-83's splash-logo answer —
  the name and role render as real text beside it and it is not a link.
- **Everything hoverable here SNAPS, and that is transcription rather
  than the PF-93 rule.** `data-reveal` sits on the four COLUMN wrappers,
  so the links, buttons and CTA inside them are not reveal targets:
  `hideReveals()` never writes an inline transition over them and the
  prototype declares none of their own. Measured, all four at
  `transition-duration: 0s`. PF-93's scanner catches the wrapped case
  automatically; it **cannot** catch a missing transition on an unwrapped
  element, so that direction has its own named guard.
- **`Marquee` (PF-74) was reusable with one addition, not a rewrite.** It
  hard-codes no type scale — the hero's 2026-08-17 slimming lives in
  `HeroSection.module.css` — so the footer's band needed only its own
  module class. The one change it did need is the `copies` prop; see
  Locked decisions.

**Live verification, measured in Chromium against the production build**,
served from `dist-verify/` behind a same-origin proxy:

| Check | Result |
| --- | --- |
| footer `background-image` / `-color`, both themes | `none` / `rgba(0,0,0,0)` |
| footer `position` / `overflow` / `padding` | `relative` / `hidden` / `0px 0px 26px` |
| marquee band | bg `rgba(252,163,17,.06)`, 2 accent borders, `padding 10px 0`, `aria-hidden` |
| STATUS card | `rgba(20,33,61,.5)`, `padding 20px`, `radius 18px` |
| track animation | `getAnimations()` → **1 running**, name `marq`, **15000ms** |
| strip type | Anton, **26px**, uppercase, `padding-right 30px` — **not** the hero's slimmed 21px/24px |
| both strips end in | `charCodeAt` **160** (U+00A0) |
| `[data-strip]` | dark `rgb(252,163,17) @.5` · light `rgb(126,72,0) @.95` |
| `[data-ok]` ×2 | dark `rgb(52,211,153)` · light `rgb(14,122,85)` |
| inner | `max-width 1240px`, `padding 64px 40px 0` |
| grid | `repeat(auto-fit, …)` → 4 × 255.5px, `gap 46px`, `align-items: start` |
| reveal delays | `0s · .08s · .14s · .2s`, all four `data-type="up"` |
| reveal transitions | all four inherit `.reveal`'s `opacity .85s / transform 1.05s` |
| logo | 52×52, `radius 50%`, `object-fit: cover`, accent border, 26px glow, **`alt=""`** |
| bottom bar | `1fr auto 1fr`, 3 children, `margin-top 56px`, `padding-top 22px` |
| links from `/`, `/blog`, `/blog/:slug`, 404 | bare hashes on `/`, `/?nosplash=1#…` on all three others |
| `Projects` clicked from a 404 | lands `#projects` at **71px**, no splash replay |
| 375px | no horizontal overflow (375 vs 375), bar 3 columns, **zero overlapping pairs**, nothing escaping the footer box |

**⚠️ TWO AA FAILURES, REPORTED NOT FIXED** — measured against each node's
composited backdrop, both themes. They batch into PF-91 per the PF-83
stat-label precedent:

| node | dark | light |
| --- | --- | --- |
| **copyright** (`--faint`, 10.5px) | **3.56** ✗ | 4.97 ✅ |
| **AVAILABLE FOR WORK** (`#34d399`/`#0E7A55`, 10.5px) | 9.87 ✅ | **4.23** ✗ |
| role line + bio (`--muted2`, 10 / 13.5px) | 4.55 ✅ | 5.45 ✅ |
| column heading (`--acc`) | 10.02 ✅ | 6.12 ✅ |
| nav link · status lines · replay (`--muted`) | 7.68 / 7.00 / 7.68 ✅ | 6.35 / 6.94 / 6.35 ✅ |
| CTA ink on accent | 9.79 ✅ | 7.46 ✅ |

Three things about that table:

1. **`--faint` fails DARK**, which is the same token and the same
   direction as the terminal panel's `➜` line (3.33 dark / 3.12 light).
   Two open `--faint` findings now, and they want one decision.
2. **The green badge fails LIGHT at 4.23 even after the prototype's own
   `#0E7A55` fix** — close, but 10.5px is small text and AA wants 4.5.
   Worth knowing that the design already moved this once and did not
   quite land it; the untreated `#34d399` measured **1.72** on Contact's
   light form surface in PF-87.
3. **⚠️ `--muted2` PASSES here, at 4.55 dark**, which is the opposite of
   what the ticket predicted ("the fifth occurrence of that token").
   Same reason Contact's location line passed: these sit on the page
   ground rather than on a translucent card. The trap is the surface, not
   the token.

### PF-88 revisions — owner-requested, 2026-08-25

Eleven changes across four passes in one session, all asked for directly
after seeing the footer live. Recorded here because **seven of them
reverse or delete work PF-88 had just shipped**, and a fidelity pass that
cannot find them here will put every one of them back.

⚠️ **Several passes contradict earlier passes in the same session.** Where
that happens both halves are kept below, because the reasoning is the
useful part — the marquee band was told to copy the hero exactly, then
told to drop the hero's defining feature.

```
frontend/src/
  components/layout/
    Footer.jsx  + .module.css        band, grid, bottom bar, links
    ScrollToTop.jsx + .module.css    NEW module css; Phase 1 inline styles gone
    __tests__/ScrollToTop.test.jsx   NEW  10 cases
    __tests__/Footer.test.jsx        replay cases → absence + layout guards
  components/motion/
    __tests__/Marquee.test.jsx       + a duration guard  (9 → 10)
  components/sections/
    HeroSection.jsx                  duration 26 → 40
    ContactSection.jsx               LinkedIn URL
  pages/HomePage.jsx                 replayCount + keyed subtree REMOVED
  providers/SplashProvider.jsx       resetKey REMOVED
  App.jsx                            replay state REMOVED
  utils/replay.js                    DELETED  (+ its 5 tests)
backend/src/
  seed.js · models/About.js          LinkedIn URL
frontend/e2e/footer.spec.js          replay tests → band + zone + absence tests
```

**1. REPLAY INTRO is gone, and so is the machinery behind it.**
*"remove the replay intro button no one want to replay that splash when
in the website."* The button was most of PF-88; removing it orphaned
`utils/replay.js`, `SplashProvider`'s `resetKey`, `HomePage`'s
`replayCount` prop and its keyed reveal subtree, and `App.jsx`'s counter.
**All deleted rather than left in place** — a module whose last consumer
disappears keeps its own tests passing forever, the `useTypewriter` shape
this file documents at length. `HomePage.jsx` and `SplashProvider.jsx`
are back to their pre-PF-88 shape.

⚠️ **`ScrollToHash`'s per-navigation guard STAYS.** PF-88 added it because
replay toggled the readiness gate mid-session; nothing toggles it now, so
it never fires in production. Kept because it is *executed* code rather
than dead code — it records the navigation key on every hash scroll — and
because `setReady` is still exposed through `useSplashControls()`, so the
hazard returns the moment anything closes the gate again.

**2. SCROLL BACK UP is gone**, redundant with `ScrollToTop`. With both
outer cells removed the prototype's `1fr auto 1fr` bottom bar **loses its
grid entirely** rather than keeping two empty columns around a lone
centred line — `text-align: center` on a block does the same job without
an inert declaration the next reader treats as load-bearing.

**3. The copyright gained ALL RIGHTS RESERVED**, mid-line:
`© 2026 PARINDRA GALLAGE · ALL RIGHTS RESERVED · DESIGNED & BUILT FROM
SCRATCH`. ⚠️ That took it to **78 characters**, and the `max-width: 60ch`
first written for it wrapped it onto two lines at 1440px where there is
room for one — `ch` counts the glyph advance and ignores the line's
`.14em` letter-spacing, so 60ch is ~466px against a rendered ~606px. No
cap now. Measured one line down to 768px, two at 600–375, three at 320,
centred at every width.

**4. ⚠️ THE FOOTER BAND IS THE HERO'S — MINUS THE HERO'S DEFINING
FEATURE. Two passes, and the second reverses part of the first.**

*Pass 1: "exactly like the top one … reduce the speed and features
exactly like the above one."* This **reversed PF-88's own guard**, which
asserted the hero's 2026-08-17 slimming had NOT leaked into the footer.
It is now required to have.

*Pass 2: "the banner shows the end of the web page and start of the
footer so it should be full 100% horizontal and fit to footer."* So the
tilt does **not** come across.

| | prototype footer (line 544) | hero | shipped |
| --- | --- | --- | --- |
| ground | `rgba(252,163,17,.06)` + borders | solid `var(--acc)` | **solid `var(--acc)`** |
| text | `var(--acc)` @ .5 | `var(--accInk)` | **`var(--accInk)`** |
| size | `clamp(16px,2vw,26px)` | `clamp(13px,1.6vw,21px)` | **the hero's** |
| gap | 30px | 24px | **24px** |
| padding | 10px 0 | 8px 0 | **8px 0** |
| tilt | none | `rotate(-1.1deg) scale(1.03)` | **NONE — pass 2** |
| duration | 15s | 26s | **40s — see 5** |

The hero's band is a torn strip laid over the page; this one is a level
rule marking where the page ends and the footer begins. Measured: 0px gap
above it, width exactly the viewport, `transform: none`.

⚠️ **`.marqueeWrap` went with the tilt.** It existed ONLY to clear the
rotation the footer's `overflow: hidden` would otherwise cut —
`max(22px, 1.5vw)`, sized against a rise of `(bandWidth / 2) ×
sin(1.1deg)` = **0.99vw, proportional, not constant**. A flat 22px had
measured clear at 1440px, 2px at 1920px and **clipping by 4px at 2560px**
before the vw term was added. All moot now; do not reintroduce the
wrapper without the tilt.

⚠️ **This also retires the `[data-strip]` theme rule** the prototype
drives from `applyTheme()` line 867. It has nothing to act on — the text
is ink-on-accent and `--accInk` already flips. Measured: dark
`rgb(10,10,10)` on `rgb(252,163,17)`, light `rgb(255,255,255)` on
`rgb(126,72,0)`.

⚠️ **`copies` went UP, 12 → 16, and the direction is counter-intuitive.**
Dropping to the hero's smaller type shrank one copy from ~600px to
~485px, which *raises* the count `copies ≥ 2 × band / copy` demands. 16
covers a band to ~3880px where 12 covered ~2900px.

**5. Both bands slowed to 40s.** *"the top banner and the footer banner
strips reduce the speed of the text."* The prototype runs the footer at
15s and the hero at 26s; the footer was matched to 26 in pass 1 and then
**both** went to 40. ⚠️ `duration={40}` is a **literal** in both call
sites, not a shared constant — `Marquee.test.jsx` pins the two together
by reading `duration={n}` out of each file as source, and a named import
would slip past that regex while looking tidier.

**6. ⚠️ THE FOOTER IS THREE ZONES AND FULL-BLEED, not four equal columns
in a 1240px column.** *"the logo and the description and the available
for work capsule should be more left and navigate and elsewhere section
should be in the middle with a acceptable gap and status section (card)
should be more right."*

- `.grid` is `minmax(0, 1fr) auto minmax(0, 1fr)`, not the prototype's
  `repeat(auto-fit, minmax(min(100%,210px), 1fr))`. `minmax(0, …)` rather
  than `auto` on the outer tracks: an `auto` track is content-sized, so
  the centre pair would drift off centre whenever the identity text
  wrapped differently from the status card.
- NAVIGATE and ELSEWHERE are wrapped in `.linkGroup` with a **wider** gap
  than the grid's — at the grid's gap they read as two more equal
  columns. The wrapper is a plain div; each column keeps its own `Reveal`
  and its own stagger delay.
- **`.inner` lost `max-width: 1240px`.** Within it the four columns
  already spanned edge to edge, so there was no slack to redistribute —
  the only way further out is to drop the cap. This puts the footer logo
  at exactly the same x as the **header** logo, which went full-bleed on
  2026-08-22 for the same reason; the two were 100px apart at 1440px
  until now. Measured: both at 40px, at every width.
  ⚠️ **Accepted consequence, identical to the header's:** above ~1320px
  the footer no longer aligns with section content. Restoring the cap to
  "fix" the alignment is the thing that was rejected.

⚠️ **AN EXPLICIT THREE-TRACK GRID DOES NOT STACK, and the prototype's did
it for free.** `auto-fit` drops a column when the tracks stop fitting;
three explicit tracks never do — they get narrower. Measured before the
breakpoint was added: zone widths went 323/217/320 at 1024px to
**116/191/50 at 375px, with the status card crushed to 50px and the outer
zones OVERLAPPING below 430px.** No scrollbar, nothing in the console.
`@media (max-width: 899px)` stacks to one column; 899 is where three
zones stop being comfortable, not where they break.

**7. The band sits 46px above the content, not 64px — settled in two
steps.** *"the footer banner should be very close to the text area …
bring down the banner strip"*, which took `.inner`'s top padding from the
prototype's `clamp(38px, 6vw, 64px)` to `clamp(18px, 2.2vw, 30px)`. That
**overshot**, and the follow-up asked for the content a bit further below
the band again: `clamp(26px, 3.4vw, 46px)`. Horizontal and bottom values
untouched. Measured band-bottom to identity-top: 46 · 46 · 35 · 26 · 26px
at 1920 → 375.

⚠️ The instruction that settled it — *"bring more a bit to below the
strip banner"* — reads two opposite ways (more space, or more of the
tightening just applied) and was **asked rather than guessed**, because
the two readings move the band in opposite directions.

**8. `ScrollToTop` is on the Phase 2 token set, and glows.** *"go up to
top button according to the theme"*, then *"looking like hiding so add
glowing effect or something like that to recognise."*

It was Phase 1's, styled with **inline** Phase 1 tokens — `--bg-elevated`,
`--border-bright`, `--accent`, `--accent-glow`. Those live in
`global.css`'s `:root`, a **single dark palette that never flips** (the
same fact behind the Phase 1 light-theme bridge), so in light theme the
button floated dark surfaces and Phase 1's indigo `#818cf8` over warm
paper. Nothing errored. Measured after: dark `rgba(20,33,61,.82)` /
`rgb(252,163,17)`, light `rgba(254,252,248,.82)` / `rgb(126,72,0)`.

⚠️ **The prototype has NO such control**, so the treatment is borrowed
from `ThemeToggle`, the nearest Phase 2 precedent for a small round icon
button: 44×44, accent ink, accent border, a theme-scoped glow.

**9. ⚠️ THE HOVER FILLED THE BUTTON AND THE ARROW VANISHED — a
specificity tie, and the seventh in this project.** The first version
inverted to a solid accent disc with `--accInk` ink. On screen it was a
featureless amber circle with no arrow. Two causes, and only the first is
visible in a screenshot:

| | |
| --- | --- |
| the fill is too loud | a control that already glows reads as a *different element appearing* rather than the same one responding |
| **the ink never applied** | `:global(html[data-theme='dark']) .button` is **(0,2,1)** — element + attribute + class — while `.button:hover` is **(0,2,0)**. The theme rule won *while hovered*, so `color` stayed `var(--acc)`: amber ink on an amber fill |

**The rule that fixes it: every colour a hover changes must be declared
inside the same theme block**, where it lands at (0,3,1) and beats that
theme's own rest rule outright rather than racing it. The base `:hover`
carries `transform` only — a property no theme rule sets, so it cannot
lose. Hover now intensifies rather than inverts: brighter glow, full
accent border, a light accent wash, the lift. Measured arrow-vs-its-own-
hover-ground: **7.92:1 dark, 5.29:1 light.**

⚠️ **The glow is theme-scoped and that is the whole of it.** `--acc` is
amber in dark and **brown `#7E4800`** in light, so one unscoped
`box-shadow: 0 0 18px var(--acc)` paints a brown smudge on light paper —
valid CSS, no error, reads as a rendering artefact. Light gets a firmer
shadow instead of a glow, because a glow needs something darker than
itself to bloom against.

**10. The entrance moved to `kf-riseIn` with NO fill-mode.** Phase 1 used
`animation: fadeInUp .3s ease both` inline; `both` keeps a *finished*
animation in `getAnimations()` for the life of the page — the single
entry PF-83's reduced-motion audit had to explain away ("total is 1 in
both modes, running is 0"). **That footnote is now obsolete; the total is
0.**

**11. The LinkedIn URL was wrong everywhere: `gallege` → `gallage`.**
Five files — `ContactSection.jsx`, its test, `Footer.jsx`,
`backend/src/seed.js`, `backend/src/models/About.js`. ⚠️ **The live
database still holds the old URL** — see Outstanding work.

**The gate after all eleven:** frontend **627 / 627** (42 files) · lint
**exit 0** · build **220 modules**, 64.90 kB CSS / 411.69 kB JS · backend
**242 / 242** · E2E **37 / 37**.

**40 mutations across the session's new guards. Three found real gaps**,
all closed:

| mutation | what it exposed |
| --- | --- |
| band `duration` 40 → 26 | the two bands were pinned to nothing; now they are read from each other's source |
| `ScrollToTop` reverting to Phase 1 tokens | the component had **no test at all**; now 10 cases |
| unscoping the dark glow | the theme-scoping had no guard — the exact brown-smudge trap this file documents |

⚠️ **Two mutations *reported* clean and were invalid**, both worth
recognising because the failure shape is identical to a passing test:
`copies={16}` → `{12}` and `alt=""` → the prototype's alt both edited a
**comment** rather than the code, because the doc comments name those
values. The tests strip comments and were right; the mutation script was
wrong. Same trap this file documents, one level out — **mutate the code,
then confirm the file actually changed.**

### Link icons, the live dot, slower bands and a de-misted hero — owner-requested, 2026-08-29

Six changes in one pass, all asked for directly. **Five of the six are
additions or overrides the prototype does not have**, so every one is a
sanctioned deviation and this section is the only record a fidelity pass
will find. The sixth (the marquee slowdown) moves a value the owner had
already set twice.

```
frontend/src/
  components/icons/                     NEW  BrandIcons.jsx + index.js barrel
  test/leadsWithIcon.js                 NEW  shared assertion — see the trap below
  components/sections/
    AboutSection.jsx                    + MailIcon on EMAIL ME
    ProjectsSection.jsx                 + GitHubIcon, + the live dot
    ProjectsSection.module.css          + .liveDot
    ContactSection.jsx                  + Mail / GitHub / LinkedIn marks
    ContactSection.module.css           .socialLink -> inline-flex row
    HeroSection.jsx                     marquee duration 60 -> 84
    HeroSection.module.css              .blobC z-index 4 -> 2
  components/layout/
    Footer.jsx                          + Icon on all 5 ELSEWHERE rows; 50.5 -> 70.7
    Footer.module.css                   .link -> flex row at every width
  styles/
    keyframes/base.css                  + @keyframes dot-ok  (the 33rd)
    animations.css                      + .kf-dot-ok carrier
    __tests__/keyframes.test.js         BASE/VARIANTS + a new ADDITIONS list
  components/*/__tests__/               + 7 guards, all mutation-tested
frontend/e2e/footer.spec.js             band duration 50500 -> 70700
```

**1 — Brand marks on nine links.** About's `EMAIL ME`, Projects'
`VIEW ON GITHUB`, Contact's email / `GITHUB` / `LINKEDIN`, and all five
footer ELSEWHERE rows. Official marks for GitHub, LinkedIn, Facebook and
Instagram; Material Design's `email` envelope for the three `mailto:`
links.

- **⚠️ `public/icons.svg` EXISTS AND IS UNUSABLE — do not "reuse" it.**
  It has zero consumers (checked) and every path in it is a hardcoded
  `fill="#08060d"` or `stroke="#aa3bff"`, so a symbol would stay
  near-black on a near-black dark theme and would not follow a link's
  hover colour. Inline SVG with `currentColor` is the repo's own
  precedent (`ThemeToggle.jsx`), and it is what these follow. Measured:
  icon `fill` equals its link's computed `color` exactly, both themes.
- **Every icon is `aria-hidden`.** Each sits beside a label that already
  names the destination, so an exposed `<svg>` would give the link a
  second accessible name — and every `getByRole('link', { name })`
  lookup in the existing tests would stop resolving, which reads as "the
  link disappeared". Same call PF-83 made for the splash and footer
  logos.
- **The trailing `→` / `↗` characters STAY.** The mark was added *to*
  the label, not instead of its arrow. Trimming them to balance the row
  would be an unrequested transcription change; guarded.
- Two CSS changes only: Contact's `.socialLink` gained the inline-flex
  trio its two siblings already declared, and the footer's `.link`
  became a flex row at every width (it was already one below 899px, and
  those two duplicate declarations were removed from the media query
  rather than left inert). `.ctaSecondary`, `.emailLink` and
  `.githubLink` were already inline-flex rows with a gap and needed
  nothing.

**2 — A pulsing green dot on LIVE SITE**, so a deployed project reads as
live at a glance. Fill is `var(--ok)` — measured `rgb(52,211,153)` dark
/ `rgb(11,100,70)` light, i.e. it flips and inherits PF-91's contrast
work. **8.31:1 dark / 7.01:1 light** against the card, well past the
3:1 a non-text indicator needs.

**⚠️ THIS ADDED THE 33rd KEYFRAME, THE ONLY ONE THE PROTOTYPE DOES NOT
HAVE.** `@keyframes dot-ok` in `base.css`, plus a `.kf-dot-ok` carrier.
It could not reuse `dot`: that keyframe writes `rgba(252,163,17,...)`
into its own `box-shadow`, and **a rule cannot override a colour an
animation is writing**. Green is a literal `52,211,153` in both themes
exactly as `dot` uses literal amber in both; only the dot's fill flips,
because a glow needs to be lighter than what it blooms against and light
theme's `#0B6446` glowing would paint a dark smudge — the ScrollToTop
trap.

⚠️ **`keyframes.test.js` now carries THREE lists, not two.** `ADDITIONS`
is separate from `BASE` so the 32-count assertion keeps meaning what it
meant: `BASE + VARIANTS` is still exactly the design's set and is still
asserted as such, and anything defined outside all three lists fails.
Folding `dot-ok` into `BASE` would have let the next addition hide
inside a number nobody reads.

⚠️ **`.liveDot` declares a resting `box-shadow` as well as the
animation, and that is load-bearing under reduced motion.** `motion.css`
collapses every animation to 0.01ms with one iteration, and `dot-ok`
carries **no fill-mode** — deliberately, because `fill-mode: both` keeps
a finished animation in `getAnimations()` for the life of the page (the
`ScrollToTop` finding). So once it finishes the element falls back to
the static declaration. Measured under reduce: **0 animations** and the
glow still present at `rgba(52,211,153,.65) 0 0 6px 1px`. The dot still
says "live" for anyone who asked for no motion.

**3 — Both marquee bands slowed to 50 px/s**, from the 70 px/s the owner
set on 2026-08-27. The equal-SPEED contract is what makes the numbers
un-round:

| band | copies | copyW | distance | duration | px/s |
| --- | --- | --- | --- | --- | --- |
| hero | 8 | 1050.6 | 4202.2px | **84s** (was 60) | 50.03 |
| footer | 18 | 392.9 | 3536.4px | **70.7s** (was 50.5) | 50.02 |

Measured in the browser: `getAnimations()` reports **84000ms** and
**70700ms**. Copies are unchanged, so seamlessness is unaffected —
duration does not enter `copies >= 2 x band / copy`. `Marquee.test.jsx`
pins both numbers, re-derives both px/s, and now also asserts neither is
50.5 or 60, so the superseded pair cannot come back silently.
`e2e/footer.spec.js` pinned 50500 and went red on the first run — the
guard working, exactly as it did on 2026-08-27.

**4 — ⚠️ THE HERO PORTRAIT'S "MIST" WAS `.blobC`, AND THE OWNER'S OWN
GUESS ("image animation, I think") WAS RIGHT ABOUT THE MECHANISM.**

Reported as *"it seems like a mist or blurry thing in front of the
image; it should be always clear and perfect"*. `.blobC` is a
`blur(9px)` pale-blue radial haze that drifts on a 19s loop, and the
prototype puts it at **z-index 4** — above `.portraitFrame`'s 3, the
only one of the four blobs above the picture. CLAUDE.md's own PF-80
entry records that as intentional depth, so this overrides the design on
the owner's direct instruction.

**Moved to z-index 2, NOT deleted**, and the distinction is the point:
the request is about the portrait being clear, not about losing a blob.
It keeps its size, position, gradient, blur, 19s duration and 1.5s delay
and still drifts — behind the frame with its three siblings. Deleting it
would have satisfied "the image is clear" while quietly reducing the
design by a quarter of its ambient cluster, which is the over-deletion
trap `.scanTexture` and `.portraitFade` already record.

**Verified by HIT-TEST, not by screenshot**, per the clipped-vs-occluded
entry — a box measurement cannot see what is painted on top:

| | before | after |
| --- | --- | --- |
| 25 sample points over the portrait | blobC over the image | **24/25 return the IMAGE itself** |
| the 25th | — | a floating chip (`kf-flt-portfolio`) — deliberate content |
| all four blobs' computed `z-index` | 2 · 2 · **4** · 2 | **2 · 2 · 2 · 2** |

Same in both themes.

⚠️ **THE OTHER CANDIDATE WAS RULED OUT, NOT MISSED.** `.portraitImg`'s
two-layer `mask-image` also softens the picture, and it is the other
thing that could be called "misty". It was NOT changed: it is static and
at the EDGES, where the report was of something animated and *in front*
— and it is itself an owner-approved deviation from 2026-08-17. If the
edge fade is ever what is meant, that mask is the lever, and both radii
must stay at 50% (see the PF-80 entry for why over-50% reintroduces a
hard rim).

**⚠️ A NEW SILENT-FAILURE CLASS, FOUND BY MUTATION IN THIS PASS:
`link.firstElementChild === svg` DOES NOT TEST ORDERING.** Full entry in
Silent failures. Four guards were written that way, and moving the icon
*behind* its label left every one of them green — the label is a TEXT
node, which `firstElementChild` skips by definition. `test/leadsWithIcon.js`
is the fix and is now shared by all four files.

**Guards: 8 new tests, 11 mutations, all caught** once the two invalid
ones were redone:

| mutation | caught by |
| --- | --- |
| drop the About / Projects / Contact / Footer icon | its own presence guard |
| icon moved AFTER the label (×4) | `leadsWithIcon` — **and NOT by the first version** |
| Instagram reuses Facebook's mark | the footer's distinct-path-data check |
| Contact's LinkedIn reuses GitHub's mark | the same check in Contact |
| an icon leaks into the footer's NAVIGATE column | the counterweight assertion |
| `.blobC` back to z-index 4 | the blob stacking guard |
| `.blobC` deleted rather than moved | the same guard's "still four" half |
| terminal `.lineSuccess` onto `var(--ok)` | the narrowed PF-91 guard |
| `.liveDot` off `var(--ok)` onto a literal | its new counterweight |
| band duration reverted to 50.5 / 60 | `Marquee.test.jsx` |

⚠️ **PF-91's Group C/D guard had to be NARROWED, and the narrowing is a
correction rather than a weakening.** It walked the whole
`ProjectsSection.module.css` for `var(--ok)`, which the new `.liveDot`
trips. But the rule PF-91 settled is about a **surface**, not a file:
`--ok` flips and the terminal panel deliberately does not, so the token
is wrong there and right on the LIVE SITE link, which is ordinary themed
page surface. A whole-module walk conflated the two and would have
pushed the live dot onto a hardcoded literal — reintroducing exactly the
four-hardcoded-sites problem PF-91 removed. It is now scoped to the
terminal's own selectors, **asserts it matched more than 10 rules** (a
selector list that stops matching reports "no offenders" in the same
words as a clean panel), and has a counterweight test requiring
`.liveDot` to keep the token.

⚠️ **One invalid mutation reported clean and had to be redone** — the
"mutate the code, then confirm the file actually changed" trap, which
this file already records from the PF-88 revisions. A `perl -0pi` regex
did not match, so the run measured nothing. And separately, restoring a
mutated file with `git checkout` rather than from a backup copy silently
reverted a *real* edit in the same file — the hero's new marquee
duration. The full suite caught it. **Restore from a copy, never from
the index, while unstaged work is in the tree.**

**The gate:** frontend **691 / 691** (44 files) · lint **exit 0** ·
build **220 modules**, 67.76 kB CSS / 415.84 kB JS · E2E **38 / 38** ·
backend **242 / 242**.

⚠️ The E2E run printed **429**s from the rate limiter again — the
documented artefact of the suite's own repeated page loads. All 38
passed; no spec depends on that data.

### Built by PF-94 — the gate found a defect rather than confirming the work (2026-08-29)

```
frontend/src/
  components/layout/ScrollToHash.jsx          scroll ONCE -> quiescence poll
  components/layout/__tests__/ScrollToHash.test.jsx   11 -> 15 tests, + providers
  pages/__tests__/HomePage.test.jsx           + QueryClientProvider
frontend/e2e/navigation.spec.js               + 2 specs (38 -> 40)
frontend/eslint.config.js                     + playwright-report/, test-results/
```

**⚠️ THIS WAS FOUND BY PF-92's STEP 3, NOT BY A BUG REPORT**, and it is
the argument for that step existing. The checklist item is "all
navigation works from `/`, from a 404 URL, and lands at 71px". From `/`
everything landed at 71. From a 404, **`#blog` and `#contact` landed at
186px** — a 115px overshoot, stable through 8 seconds, on every run.

**The cause, measured on the production build rather than reasoned:**

| t | `#projects` height | `#blog` absolute pos | scrollY |
| --- | --- | --- | --- |
| 95ms | **1150** | 3933 | 0 — the scroll starts here |
| 693ms | **1264** | **4048** | 3636 — the scroll already finished |

Projects' loading placeholder is **~114px shorter** than its real
content, so everything below it drops when the query resolves.
`ScrollToHash` scrolled once, one rAF after the route commit, against
the placeholder layout, and nothing re-ran it. Only `#blog` and
`#contact` are affected — `#about`, `#skills` and `#projects` sit at or
above the shift.

Proven three ways before any code changed: cold 404 arrival **186**;
second click on the now-loaded page **71**; the same cold arrival with
the API stubbed to respond instantly **71**.

**Reach: two clicks from the home page.** PF-86 pointed five Blog-teaser
links at `/blog`, which has no route, so every navbar and footer link
from a 404 or `/blog` hit it.

**⚠️ NOTHING COVERED IT, AND THE COVERAGE LOOKED COMPLETE.** Both
pre-existing off-home specs — `navigation.spec.js:78` and
`footer.spec.js:38` — measure **`#projects`**, the last section ABOVE
the shifting grids. That is the one case that cannot fail. This is the
PF-84 shape in a new costume: green, and not testing the thing.

**The fix is a quiescence poll, not a timeout.** The loop stops when
three things hold together for two consecutive frames:
`useIsFetching() === 0` (covers the error path too — a failed query also
stops fetching), the target's document-absolute position unchanged, and
`scrollY` unchanged. A fixed delay would be a guess at the network, which
is the code-side of this file's own "a positional assertion after a fixed
wait is a timer, not a measurement".

Four things about it are load-bearing:

- **⚠️ IT RE-SCROLLS ON MOVEMENT, NOT ON BEING OFF-TARGET.** During a
  smooth scroll the target is off-target on every intermediate frame, so
  an off-target trigger re-issues `scrollIntoView()` each frame, restarts
  the animation from wherever it reached, and converges slowly or not at
  all. Movement-triggered means a page that never shifts is scrolled
  **exactly once** — which is also what satisfies "no double-scroll when
  the API is instant".
- **⚠️ THE POLL BASELINE LIVES IN A REF, NOT A LOCAL.** `isFetching` is a
  dependency, so the effect tears down and re-runs several times per
  navigation. A local baseline resets to `null` on each restart, and a
  null baseline means "first frame" — so every restart re-issued a
  redundant scroll mid-animation. Caught by the unit test as 2 calls
  where 1 was correct.
- **Position polling, NOT a ResizeObserver.** The observer answers "did
  something change SIZE"; what breaks the landing is the target changing
  POSITION. They differ whenever a sibling above grows while another
  shrinks equally — the document height never changes and the observer
  never fires, yet the target has moved.
- **A `done` flag is checked at the top of every frame**, not only
  `cancelAnimationFrame`. A cancelled frame is not guaranteed not to run,
  and a frame that runs after the user has taken over is exactly the yank
  this must not produce.

**The user outranks the anchor.** `wheel`/`touchstart`/`keydown` release
the loop permanently for that navigation. ⚠️ Deliberately NOT `scroll` —
the smooth scroll this component starts fires `scroll` every frame, so a
scroll listener would cancel the very fix it protects.

**PF-88's per-navigation guard survives unchanged in purpose**:
`settledForKey` is now set when the page comes to rest or the user takes
over, rather than after the single scroll.

**Verified on the production build**, all ten cells at **71px** (two were
186):

| from | about | skills | projects | blog | contact |
| --- | --- | --- | --- | --- | --- |
| `/` | 71 | 71 | 71 | 71 | 71 |
| a 404 | 71 | 71 | 71 | **71** | **71** |

Plus the three required conditions and two regressions: API instant/cached
**71** with a single uninterrupted scroll; API returning 500 on everything
**71** (shorter page, error states rendering); reduced motion **71**,
`data-motion=reduced`, 0 running animations against a 79 control; and a
splash-gated cold load of `/#blog` held at scrollY 0 mid-splash then landed
71, so PF-88's gate is intact.

**⚠️ `ScrollToHash` NOW REQUIRES A `QueryClientProvider`.** It always had
one in the app (`main.jsx` wraps `<App />`), but `ScrollToHash.test.jsx`
and `HomePage.test.jsx` rendered it bare. Both now wrap it. A bare render
throws "No QueryClient set", which reads like a data-layer bug and is not
one — the same shape as the `MemoryRouter` requirement added 2026-08-22.

**⚠️ `flushRaf` in the test harness had to become a DRAIN.** The component
no longer scrolls once; it re-schedules until quiescent, so a one-shot
flush leaves the loop suspended mid-poll and `settledForKey` never set.
Every "does not re-scroll" assertion in that file depends on the settle
having actually happened, and would report a **false PASS** against a
component that merely stalled.

**Mutation-tested, all caught by exactly the intended test:** drop
`isFetching === 0` from the settle condition; re-scroll every frame;
remove the release listeners; and the whole pre-PF-94 component, which
fails the two tests describing the defect and nothing else.

### PF-92 — the Sprint 12 gate

**Run fresh, not aggregated from the ticket reports**, per the ticket's own
instruction and PF-84's precedent.

| Check | Result |
| --- | --- |
| Frontend (`npm test`) | **695 / 695**, 44 files |
| Lint (`npm run lint -- --max-warnings=0`) | **exit 0**, 125 files |
| Build (`npm run build`) | **222 modules**, 67.76 kB CSS / 416.90 kB JS (gzip 129.78) |
| Backend (`npm test`) | **242 / 242**, 22 suites — none of the four failure shapes |
| E2E (`npm run test:e2e`) | **40 / 40**, 0 flaky |
| Commits ahead of `origin/master` | **22** |
| Diff vs `origin/master` | 87 files, +16,913 / −1,652 |

**⚠️ THE FIRST UNPROXIED PRODUCTION VERIFICATION IN THIS PROJECT'S
HISTORY.** Every live check before this ran through a same-origin proxy
because `.env.production` pointed at a Railway host that never existed.

| Check | Result |
| --- | --- |
| All four API calls | **200**, real content, no CORS errors |
| Skills LANGUAGES order | `JavaScript → Python → HTML5 → CSS3 → Java` — **Java last** |
| Contact form vs deployed backend | **201**, success state, fields cleared |
| Résumé link | inert empty state, `hasResume: false` live |

**⚠️ `npm run preview` SERVES ON 4173, WHICH THE PRODUCTION BACKEND WILL
NEVER ALLOW.** The ticket's Step 4 says to run `npm run build && npm run
preview` and check for CORS errors; that fails every fetch, and it is
**not** a site defect. `corsOptions.js`'s `ALLOWED_ORIGINS` is exact-match
on 5173 / 5174 / the Vercel URL, and the dev-port range is
non-production-only while the deployed backend runs `NODE_ENV=production`.
Measured per origin against the live API:

| origin | `access-control-allow-origin` |
| --- | --- |
| `http://localhost:4173` | **absent — blocked** |
| `http://localhost:5173` | returned — allowed |
| `https://my-portfoliofrontend-henna.vercel.app` | returned — allowed |

`localhost:5173` is exact-matched **before** the `NODE_ENV` gate, so
`npm run preview -- --port 5173` is the way to run this check. Amend the
ticket rather than widening the allowlist.

**⚠️ `.env.production` SHIPPED A TRAILING PERIOD.** `f0978ac` set
`VITE_API_URL=…/api.` — one character, baked into the bundle, and every
production fetch 404s (`/api./skills` → **404**, `/api/skills` → 200).
Fixed in `9f45897`. Worth recognising as a class: a wrong env value cannot
fail the build, cannot fail a test, and cannot fail lint — the only thing
that catches it is a real cross-origin request.

**⚠️ ONE PRODUCTION RECORD WAS WRITTEN BY THIS GATE.** The contact-form
check is a real POST to the live database, marked
`PF-92 GATE TEST (safe to delete)` and dated `2026-08-29T17:49:25Z`.
Delete it through the admin panel. Any future run of Step 4 writes another.

**Step 2's E2E audit.** Every spec's subject still exists and every locator
is still unique — checked against the live page, not read. The ones that
would have broken are already scoped: unscoped `getByText('Open to
opportunities')` matches **19** elements (the badge plus the hero band's
repeats) and the spec scopes to `#hero`; `a[href="#about"]` matches **2**
and the spec asserts exactly 2.

**Deployed state at the time of the gate:** the live bundle was
`index-BSS7WisO.js` — Sprint 11 — and is now **`index-Cz0l0KZq.js`**,
byte-identical to the local build containing PF-94. So Vercel has
deployed this branch's work **before the PR was opened or merged**. Step
6's "confirm the bundle hash changed" is therefore already satisfied, but
not by the route the ticket assumes; the rest of Step 6 has not been run
against it.

### Mobile pass — owner-requested, 2026-08-25

*"whole ui mobile optimization should be fine as butter."* An audit at
320 · 360 · 375 · 390 · 414 · 430 · 480 · 600 · 768px, then six fixes.
Guarded by `styles/__tests__/mobile.test.js` — a **cross-cutting** file,
in `styles/__tests__/` per the `revealTransition.test.js` precedent,
because none of it belongs to one module.

**What was already right, and is worth knowing before touching it:**
`document.documentElement.scrollWidth` equals the viewport at **every**
width tested, before and after. There has never been a horizontal
scrollbar on this site. Zero overlapping text pairs at every width, too.

⚠️ **AND THAT IS EXACTLY WHY THE REAL BUGS SURVIVED.** Every problem
found was invisible to the checks that usually catch layout faults —
each one is clipped by an ancestor, so nothing scrolls, nothing errors,
and the page measures perfectly while looking broken.

**1. ⚠️ THE CONTACT FORM'S EMAIL FIELD RAN OFF THE SCREEN, on exactly the
phones people own.** An `<input>` has an intrinsic width of ~202px and a
grid item's default `min-width: auto` refuses to shrink below its
min-content size, so when the form row went to two columns the fields
stayed 202px in a 151px track:

| viewport | row | track | field | result |
| --- | --- | --- | --- | --- |
| 375 | 1 col | 301px | 301px | ok |
| **390** | 2 col | 151px | **202px** | **+14px past the edge** |
| **400** | 2 col | 156px | **202px** | **+9px** |
| **414** | 2 col | 162px | **202px** | **+2px** |
| 430 | 2 col | 170px | 202px | ok — it fits again |

**Broken only between ~380 and ~424px** — a band that contains the
iPhone 14/15 Pro (393) and the 14 Plus (414) and **excludes both widths
anyone tests first, 375 and 430.** `justify-self: stretch` was already
sizing the field correctly; the floor was overriding it. Fixed with
`min-width: 0` on `.input` **and** `.field` — both levels, or the floor
just moves up a box.

**2. Tap targets. Five were under 44px; the two that mattered most were
found last.**

| control | was | now |
| --- | --- | --- |
| hamburger | 32×32 | **44×44** (6px padding, bars still 32px) |
| **overlay nav links** | **32px** | **44px** |
| overlay close | 40px | 44px |
| footer nav links ×10 | 22px | 44px, below 900px |
| hero `LOUD` CTA · footer `START A PROJECT` | 36 / 42px | 44px, on touch widths |

⚠️ **THE OVERLAY LINKS WERE MISSED BY TWO FULL AUDIT PASSES, because an
automated sweep never opens the menu.** Every other target on the site
was measured and fixed while the only way to navigate on a phone sat at
32px. **Open the menu before trusting a mobile audit.**

Three implementation notes that are not obvious:
- **The hamburger's 6px padding keeps the content box at 32px**, so the
  bars stay 32px wide and the `translateY(7px)` rotation math is
  untouched. 44 is also the number that keeps `--header-h` at **71px** —
  the header's height is its tallest child, and the logo and theme
  toggle are both 44. Re-measured: 71px, and `#about`'s
  `scroll-margin-top` still 71px.
- **Every grown box paid for itself out of its gap.** The overlay's went
  20px → 8px and the footer column's 12px → 0, so the space *between
  labels* is unchanged. Growing one without shrinking the other turns a
  tap-target fix into a visible layout change.
- **`min-height`, never more padding.** 12px top and bottom on the hero
  CTA looked like exactly 44 and measured **43.6** — the line box is
  19.6px, not the whole 20 it appears to be. A `min-height` cannot be
  wrong by a rounding error.

**3. ⚠️ TWO HERO CHIPS WERE CLIPPED MID-WORD AT EVERY WIDTH BELOW
1024px, and no measurement found it.** `.chipFastapi` sits at
`right: -6%` and `.chipNext` at `left: -5%`, deliberately — the cluster
reads as *surrounding* the portrait frame rather than sitting inside it.
That works while the stage is narrower than the viewport, which it is at
1024px and up. Below that the stage IS the column, so both landed past
the edge:

| viewport | FastAPI | Next.js |
| --- | --- | --- |
| 375 | −5px | −1px |
| 600 | −9px | −4px |
| 900 | −14px | −5px |
| 1024 | clean | clean |

Pulled to `0` below 1024px — they still touch the stage edge, so the
cluster keeps its shape; only the overhang goes. **Found by looking at a
screenshot**, after two numeric passes reported the page clean.

**⚠️ The generalisable lesson, and it is the whole of this pass:
`scrollWidth === clientWidth` proves nothing about whether a page looks
right on a phone.** Three separate defects — a form field off-screen,
two chips sliced in half, and the primary navigation at 32px — all sat
behind an ancestor that clips, a media query that never fires in a
sweep, or a width band nobody tests. Measure, then **open the menus and
look at the screenshots.**

**The gate after the mobile pass:** frontend **633 / 633** (43 files) ·
lint **exit 0** · build **220 modules** · E2E **37 / 37**. Eight
mutations across the new guards, all caught.

⚠️ **PF-91 did NOT raise these, and that is a decision rather than an
omission.** The ticket scoped to contrast, and after its fixes **all 42
pass AA at their existing sizes** — the failures were ink, not scale.
Raising the type is still the site-wide design decision described below,
and it is still unmade. It no longer has an accessibility argument behind
it, only a legibility one.

⚠️ **Reported, not changed: 42 text nodes render below 11px** (10px and
10.5px mono labels — stat labels, eyebrows, badges, the copyright).
Every one is the prototype's own type scale, and body copy is 13.5–16px
throughout. Raising them is a site-wide design decision, not a mobile
fix, so it batches with PF-91.

⚠️ **The rate limiter cost a verification round again**, exactly as the
Silent-failures entry predicts: repeated automated page loads exhausted
100 requests / 15 min / IP and the API started returning **429**, which
presents as three sections rendering their error state for no reason.
Restarting the backend clears it (`express-rate-limit`'s default store is
in-memory), and the fix is to capture the four responses ONCE and serve
them with `page.route()` + `route.fulfill()` thereafter — registering the
catch-all FIRST, per the reverse-order trap in the same entry.

**PF-88 created ONE new orphan pair and changed no other count.**
Counted rather than inferred, discounting each module's own file and its
own test:

| | before | after |
| --- | --- | --- |
| `--content-px` · `--content-max` | 1 each (the Phase 1 footer) | **0 each** — declared in `global.css`, read by nothing |
| `useInView` · `useTypewriter` · `TerminalWindow` | 0 | 0 — ~~still deliberate cutover work~~ **all three DELETED in PF-89** |
| `apiUrl` | 1 (Contact) | 1 |

Verified at `HEAD` that the Phase 1 footer really was their last
consumer — `git grep` for either name outside `global.css` returns
nothing else. They go with `global.css` at cutover; same shape as
`--acc2`/`--acc2rgb`, which the sun/moon toggle orphaned. A token sweep
should not read either pair as live.

**The gate, all five commands:** frontend **627 / 627** (42 files) · lint
**exit 0** · build **220 modules**, 64.21 kB CSS / 412.77 kB JS · backend
**242 / 242** (22 suites, 163s) · E2E **36 / 36** (1.3m, up from 29).
No flaky, no skipped.

**42 mutations across every new guard, all caught**, including the two
highest-value ones the ticket names: removing `key={replayCount}` (the
splash still mounts, every other test in the file still passes, and only
the reveal-reset assertion fails) and keying `SplashProvider` instead
(the star field's canvas node is replaced).

**⚠️ The backend suite failed 25 tests before it passed 242, and NONE of
it was code.** PF-88 touches zero backend files. The first run went
**25 failed / 217 passed in 1366 seconds** with individual suites taking
110-640s; the second, after the network settled, went **242 / 242 in
163s** — an 8× speedup. Classified rather than assumed: **zero `expect`
diffs** in the failing run, 54 `Operation buffering timed out` and 34
`Exceeded timeout of 30000 ms`. That is the shape the `blogViews` entry
in Outstanding work describes, at scale. See the new SRV-DNS entry in
Silent failures for the root cause.

**Built by PF-89 — the Phase 1 cutover, and the second ticket in this
project whose diff is mostly deletions:**

```
frontend/src/
  hooks/useTypewriter.js               DELETED  (+ its 4-test file)
  hooks/useInView.js                   DELETED  (no tests existed)
  components/common/TerminalWindow.jsx DELETED  (no tests existed)
  styles/global.css                    − [id] { scroll-margin-top: 5rem }
  styles/tokens.css                    − the light-theme bridge
  styles/__tests__/tokens.test.js      4 bridge guards → 2 (see below)
  styles/__tests__/cutover.test.js     NEW  10 cases, the guard that outlives it
  test/setup.js · utils/theme.js       prose naming the deleted modules
  components/sections/ProjectsSection.jsx    same
frontend/e2e/homepage.spec.js          same
frontend/test-results/.last-run.json   git rm --cached
```

**⚠️ THE TICKET SAID THE TEST COUNT WOULD DROP. IT ROSE, 633 → 637**, and
the arithmetic is worth stating so nobody reads it as the deletions not
having happened: **−4** (useTypewriter's, deleted with the hook), **−4**
bridge guards, **+2** replacing them, **+10** new cutover guards. The
ticket's own suggested commit message needs that one line corrected.

**The `[id]` rule was DELETED, not narrowed, and that deviates from the
ticket.** Step 2 says: if any anchor target exists outside the six Phase
2 sections, narrow rather than delete. One does — `<main id="main-content">`,
the skip-link target, on **every** route. But the instruction's stated
rationale ("the anchor just lands under the header") is provably false
for it. Measured on the production build:

| page | `#main-content` document position | skip-link scroll | `main` top after |
| --- | --- | --- | --- |
| home | **0** | 1500 → **0** | 0 |
| 404 | **0** | 426 → **0** | 0 |
| `/admin/login` | **0** | 0 → 0 | 0 |

`<main>` is the first in-flow element on every route — the header and the
skip link are both `position: fixed` — so it sits at document position 0,
the browser clamps the scroll target at 0, and **`scroll-margin-top` is
unreachable there.** Narrowing would have shipped an inert declaration,
which this file's own `margin-left: auto` entry calls worse than none:
the next reader treats it as load-bearing and builds around it.

Its only other targets were `#root` (Vite's mount point, never an anchor)
and `#pub`/`#featured`, two admin checkboxes on a page with **no fixed
header at all** — so the rule was actively wrong there, adding 80px of
scroll offset for a header that is not rendered on `/admin/*`.

**⚠️ ONE GUARD THE TICKET SAID TO DELETE WAS KEPT, AND THE TICKET'S
REASONING FOR DELETING IT WAS WRONG ON THE FACTS.** Step 6 says to remove
all five bridge guards "including the one that fails if the rule is
widened", on the grounds that it "protects a rule that no longer exists".
There were **four**, not five — and the fourth never asserted anything
about the bridge. It asserts that `tokens.css`'s `html[data-theme="light"]`
block does **not** redefine Phase 1 property names. That hazard is
completely untouched by the bridge's removal, because `/admin` still
reads `global.css`'s `:root` for every one of them: hoisting the removed
declarations up into the unscoped block — the obvious "simplification" —
would put near-paper ink on the admin panels' dark surfaces. Kept, plus a
second asserting no bridge rule survives anywhere. Both hardened to strip
comments first, because `tokens.css` now documents the **removed** bridge
in prose, naming every property the test forbids — the comment-matching
trap, arriving by the exact route this file warns about.

**The bridge's consumer count was proved, not assumed.** Grepping
`text-primary|--accent` across `components/sections/` and `styles/`
(discounting `tokens.css` and `global.css`) returns **zero**. Custom
properties inherit, so the block's only possible consumers were
descendants of `#projects`/`#blog`/`#contact` — and `ErrorBoundary` is
**not** one, despite reading `--text-muted`, because it *wraps* the
section rather than nesting inside it: its fallback replaces `#projects`
entirely.

**⚠️ THE VERIFICATION THAT ACTUALLY SETTLED THIS WAS A COMPUTED-STYLE
CENSUS, NOT SCREENSHOTS.** A deletion ticket cannot be verified by
looking at the result, and the pixel diff said so loudly: home-dark
differed by **19.7%** before vs after. That number is meaningless without
its control — **two runs against the SAME build differ by 13.8–24.0%**,
because `StarfieldCanvas`, the marquee and `GrainOverlay` are all
non-deterministic. The before/after diff sits *inside* the noise floor,
in both directions.

So the real instrument was a census of every tracked computed property on
every element, under `prefers-reduced-motion`, across three pages × two
themes — **1,252 elements**:

| combination | elements | differ |
| --- | --- | --- |
| dark/home · light/home | 467 · 466 | **3 · 3** |
| dark/404 · light/404 | 121 · 120 | **2 · 2** |
| dark/adminlogin · light/adminlogin | 39 · 39 | **2 · 2** |

Every one is `scrollMarginTop: 80px → 0px` on `#root` and
`#main-content`. The third on each home run is a single `<div>` whose
data-URI background changed length — `GrainOverlay`, which fills
`Math.random()` noise and writes it with `toDataURL()`. **A same-build
control differs on exactly that div and nothing else**, which is what
makes it noise rather than a finding. `/admin` and `/admin/login` are
**pixel-identical**, both themes.

All six sections still land at exactly **71px**.

**The gate, all five commands:** frontend **637 / 637** (43 files) · lint
**exit 0** over **121** files · build **220 modules**, 64.86 kB CSS /
411.69 kB JS · backend **242 / 242** (22 suites) · E2E **37 / 37**.

**⚠️ THE JS BUNDLE LOST EXACTLY 0 BYTES — 411.69 kB before and after.**
That is the headline result, not a disappointment: Rollup never included
any of the three deleted modules in the graph, so their unreachability is
**measured** rather than argued. Module count is identical at 220 for the
same reason. Only CSS moved, 65.20 → 64.86 kB (−340 B), from the `[id]`
rule plus the bridge.

**Seven mutations across the new and surviving guards, all caught** —
restore `useInView.js`, import `TerminalWindow` from a live component,
put the `[id]` rule back, unqualify `section.blog` → `.blog`, restore
`useTypewriter.test.js` alone, hoist a Phase 1 token into the unscoped
light block, and restore the bridge rule.

**`styles/__tests__/cutover.test.js` is the THIRD cross-cutting guard**,
after PF-93's `revealTransition.test.js` and PF-88's `mobile.test.js`,
and it follows their placement rather than inventing a `src/__tests__/`.
It belongs to no module because the modules it is about are gone. Three
things in it are load-bearing:

- **It asserts it scanned >80 files.** A scanner that globs nothing
  reports "no offenders" in exactly the same words as a clean tree —
  the same self-check as `revealTransition`'s ">20 pairs".
- **It strips comments before searching.** Four surviving files now
  document these identifiers in prose, at the place the code used to be.
- **`import.meta.url`, not `__dirname`.** The first version used
  `__dirname`; it passes under Vitest, which supplies one, and **fails
  lint** — `eslint`'s browser globals for `src/**` give ESM no
  `__dirname`. Caught by the gate's lint step, which is the entry above
  about `npm run lint` earning its widened scope.

**⚠️ Four Phase 1 CSS classes are PROVEN DEAD and were deliberately NOT
deleted**, plus four more the ticket never named:

| class | jsx consumers |
| --- | --- |
| `.section-label` · `.section-title` · `.section-divider` · `.tech-tag` | **0** — the ticket's own list |
| `.section-wrapper` · `.gradient-text` · `.animate-blink` · `.card-hover` | **0** — found alongside |
| ~~`.grid-bg`~~ | ~~1 — `NotFoundPage`~~ → **0, and DELETED in PF-100 (2026-09-07)**. Its only consumer was the Phase 1 404; rebuilding that page orphaned the rule, so it went in the same ticket rather than being left "in case" |
| `.skeleton` · `.glass` · `.btn-primary` · `.btn-outline` | 5 · 12 · 7 · 8 — all admin |

All eight left in `global.css` on purpose. Step 6's table is the deletion
list and names modules only; `global.css` comes out **whole** with the
admin rebuild, and a partial trim destroys the signal that nothing in
that file has been audited yet. `.animate-blink` is worth recognising —
it was the typewriter's caret, and it is the CSS half of the module
deleted here.

**⚠️ `.marqueeWrap` is NOT retired, and the PF-89 ticket says it is.**
The *footer's* went with the tilt during PF-88's revisions; the **hero
still has one** (`HeroSection.module.css:705`), where it clears the
hero band's `rotate(-1.1deg)`. `Footer.test.jsx` already guards that the
hero's values did not leak into the footer. Do not delete it. A
whole-repo sweep of every `*.module.css` against its sibling `.jsx`
found no other orphaned class; the hero's chip and dot classes only
*look* orphaned because they are selected dynamically.

**PF-89 created no new orphans.** `apiUrl` keeps its single consumer
(`ContactSection`'s `CV_HREF`), `useAbout` keeps two, and the
`--content-px`/`--content-max` and `--acc2`/`--acc2rgb` pairs are
unchanged at zero — all four go with `global.css` and the Blog/Admin
rebuilds respectively.

**Not in scope, stated rather than omitted:** `body { font-family }`
stays Inter. `/admin/*` and `NotFoundPage` are still Phase 1 layouts and
switching the site font changes how both render — a visible change with
no ticket behind it. See the admin light-theme entry in Outstanding work
for why the font, `global.css`'s `:root` and admin's light palette are
**one** piece of work rather than three.

**One a11y observation, reported not fixed:** after the skip link is
activated, `document.activeElement` is `<body>` — `<main>` carries no
`tabindex="-1"`, so the browser scrolls to it without moving focus
there, and the next Tab resumes from the top of the document rather than
from the content. The classic skip-link gotcha. PF-83's territory, not a
cutover finding.

**Built by PF-90 — the state audit, and the first ticket to find a defect
in the BUILD rather than in the source:**

```
frontend/src/
  components/layout/Navbar.module.css   backdrop-filter order (header + overlay)
  styles/global.css                     backdrop-filter order (.glass)
                                        + @source not for test files
  styles/__tests__/prefixedPairs.test.js    NEW — 5 cases, 5 mutations
  components/layout/ScrollToTop.jsx     hides while the footer bar is in view
  components/layout/Footer.jsx          + data-footer-bottom; copies 16->18,
                                        duration 40->50.5
  components/layout/Footer.module.css   band Option A; bottomBar C3;
                                        + the navbar surface + blur
  components/sections/HeroSection.jsx   copies 6->8, duration 40->60
  components/sections/HeroSection.module.css   band Option A
  components/layout/__tests__/ScrollToTop.test.jsx   + 6 cases, + MemoryRouter
  components/layout/__tests__/Footer.test.jsx       background guard INVERTED,
                                        + navbar-parity guard, copies 18
  components/motion/__tests__/Marquee.test.jsx      equal-duration assertion
                                        INVERTED to equal-SPEED
  components/sections/__tests__/HeroSection.test.jsx   band values, copies 8
```

**Everything else in this ticket is measurement.**

**⚠️ THE HEADLINE: THE HEADER AND MOBILE MENU HAD NO BACKDROP BLUR IN
CHROME, AND THE SOURCE WAS CORRECT THE WHOLE TIME.** The blur is the
prototype's own (`backdrop-filter:blur(16px)`, unprefixed, 2 occurrences),
`Navbar.module.css` transcribed it faithfully, CLAUDE.md's locked decision
documented it — and esbuild dropped it at minification. Full mechanism in
Silent failures. Fixed by reordering; **81 bytes**.

**This is the first defect here that no amount of reading the source could
find.** Every previous silent failure in this file is visible in a source
file if you know what to look for. This one requires reading the **built**
bundle, and the repo's own habit — "verify against generated output or a
real browser" — is what caught it.

### The Step 1 state matrix — every cell, both themes

| State | dark | light |
| --- | --- | --- |
| Mobile menu open — 8 focusables, all ≥44px | ✅ | ✅ |
| Menu trap cycles both directions, never leaks | ✅ | ✅ |
| Escape returns focus to the hamburger | ✅ | ✅ |
| Menu **legibility** | ✅ | **✗ → FIXED** (the blur) |
| Each field focused — accent border + transparent 2px outline | ✅ | ✅ |
| Form error, empty submit (`role="alert"`) | ✅ | ✅ renders |
| Form error, malformed email | ✅ | ✅ renders |
| Form success + fields cleared | ✅ | ✅ |
| Skills / Projects / Blog **loading** placeholders | ✅ | ✅ |
| Skills / Projects / Blog **error** — section, `<h2>`, `#anchor`, 71px survive | ✅ | ✅ |
| Reduced motion — 0 running animations, 0 reveals off-rest, no splash | ✅ | ✅ |
| Résumé empty state — `href="#contact"`, no `download`, title tooltip | ✅ | ✅ |
| 404 page | ✅ | ✅ renders |
| `/admin/login` | ✅ | **✗ confirmed broken, NOT fixed** |

**Error states drop only the grid**, measured: section height 788/1150/991
→ **362** for Skills/Projects/Blog, with heading, `#anchor` and
`scroll-margin-top: 71px` intact in both themes.

**Reduced motion was measured against a motion-allowed CONTROL**, per the
0-vs-61 precedent: **0** running animations under reduce against **42**
allowed, 0/64 reveals off-rest against 64/64, splash absent against
mounted. ⚠️ **The rAF count is NOT a usable probe here** — a rAF-based
counter self-drives and reads ~61 in both modes. `getAnimations()` filtered
on `playState === 'running'` is the honest instrument.

**`/admin/login` re-confirmed at 1.11:1** — `#f1f5f9` on a `rgb(237,232,223)`
div, and the backdrop chain was walked to prove the ink really does sit on
the flipping `--bg` rather than on an un-flipped panel. Sprint 14's, per the
existing entry. Dark has its own 5 failures at 2.67 (`--text-muted`).

**No NEW AA failures anywhere on the home page.** A full sweep of every
leaf text node against its composited backdrop returns exactly the known
PF-91 batch: Blog meta 4.30 dark, Contact labels 4.14 dark, footer
copyright 3.56 dark, Blog separator 1.44 light, AVAILABLE FOR WORK 4.24
light — plus the form status colours (2.48 / 1.72 light) measured in their
live states.

⚠️ **Two probe artifacts were caught before being reported as findings**,
and both are worth recognising because each *looked* exactly like a real
failure:

- **A backdrop walk that skips the element's OWN background** reported the
  skip link at 1.02:1 and 404's "Back to Home" at 1.06:1. Both are filled
  buttons; including their own fill gives **9.79 / 7.46** and **6.43**. Both
  pass.
- **Outline type has a transparent FILL**, so `color` reads
  `rgba(0,0,0,0)` and any contrast routine returns 1:1. Five headings
  ("I am", "Toolkit", "Built", "Notes", "something loud!") tripped this.
  They are painted by a 1.5px `-webkit-text-stroke` measuring **10.02 dark
  / 6.12 light**. Both pass.

### Step 2 — what a screenshot showed that a measurement did not

`scrollWidth === clientWidth` at every width, before and after, exactly as
the mobile pass recorded. The two real findings came from looking.

**⚠️ `ScrollToTop` COVERS THE COPYRIGHT AT ≤600px — VISIBLE, REPORTED, NOT
FIXED.** "DESIGNED & BUILT FROM SCRATCH" renders as "…FROM SCRA". The text
is **not** clipped — `scrollWidth === clientWidth` and the box sits 16px
inside the viewport at every width — it is **occluded** by the fixed
z-40 button. `elementFromPoint` at the text's own coordinates returns the
BUTTON:

| width | overlap area | occluded samples |
| --- | --- | --- |
| 320 | 1449px² | 3/8 |
| 375 | 1445px² | 2/8 |
| 430 | 1498px² | 2/8 |
| 600 | 1755px² | 1/8 |
| 768 · 1440 | **0** | **0/8** |

Any fix moves something visible, so it awaits sign-off — see Outstanding
work. The screenshots live in the session scratch, not the repo (PF-83
precedent); reproduce with a 375px viewport scrolled to the footer.

⚠️ **My own first reading of that screenshot was WRONG in an instructive
way**: it looked like horizontal clipping, and the measurement said no
overflow. The measurement was right. **"Clipped" and "covered" look
identical in a screenshot and are opposite defects** — one is an overflow
bug, the other a stacking bug. `elementFromPoint` distinguishes them; no
box measurement can.

**The hero at 375 needed a second look for the opposite reason.** The
first capture showed no portrait and ghosted chips, which reads as a
rendering failure. It was the reveal gate working correctly — at 375 the
portrait sits below the fold, so its `Reveal` had not fired when the
element screenshot was taken. Scrolled in: portrait renders, all **10**
chips legible, **none** clipped, PF-88's chip fix holding. **An element
screenshot of a below-the-fold reveal target captures its hidden state.**

Also looked at and clean: section boundaries at 375/768 both themes, footer
three zones at 375/430/1024, marquee bands mid-cycle at 375 and **3440**
(seamless, consistent with the 12-copy/~3600px coverage), the 380–424px
form-field band (fields now shrink to 151–167px, zero overflow).

### Step 3.1 — the `--srf` / `--gnd` light divergence, measured not changed

⚠️ **The ticket calls it "undocumented since PF-67". It is documented in
`tokens.css` itself**, with a stated rationale — "Warm whites, not pure
white — #FFF against #EDE8DF paper reads cold and discordant." What it was
missing is a record HERE, which is what this entry supplies. It is a
deliberate PF-67 judgement, not a transcription slip.

⚠️ **All THREE prototypes collapse the pair** (`--gnd:255,255,255;
--srf:255,255,255`), not the two the ticket names — Admin does too.

Measured on the production build, light theme, card over `--bg` #EDE8DF
(ground `237,232,223`):

| | card | delta vs ground | card-vs-ground contrast |
| --- | --- | --- | --- |
| design `rgba(255,255,255,.52)` | 246,244,240 | 9 / 12 / 17 | 1.111 |
| **repo** `rgba(254,252,248,.52)` | **246,242,236** | **9 / 10 / 13** | **1.094** |

Direction confirmed: **our light cards separate from the page slightly less
than the design's, and they are warmer** (blue channel 236 vs 240). Max
channel difference **4**. The ticket's predicted `246,243,236` is one off in
green; the arithmetic gives 242.40.

**Not changed** — it is a site-wide visual decision. Recorded as a
sanctioned deviation by this entry.

### Step 3.2 — the hero portrait's light-theme mask

Full account folded into the PF-80 entry above, where the wrong sentence
was. Short version: the prototype **does** mask this image, in light only,
from `applyTheme()` line 862; `data-heroimg` appears **zero** times in
`frontend/src`; PF-80's two-layer mask stands and is owner-approved; the
two are now captured side by side for whenever the owner wants to compare.

### The close-out (2026-08-27)

**1 — `ScrollToTop` now hides while the footer's bottom bar is in view.**
Owner decision, chosen over padding the bar (which moves a transcribed
layout to accommodate a floating control) and over shortening the
copyright (which would reverse the owner's own "ALL RIGHTS RESERVED"
addition). Hiding is what the control *means*: at the bottom of the page
the footer's own navigation is right there.

`Footer` renders `data-footer-bottom` on the bar; `ScrollToTop` observes
it. Three implementation points are load-bearing and all three are in the
component's doc comment: **IntersectionObserver, never a scroll offset**
(the bar's position moves with content length); **unmount, never
`opacity: 0`** (a focusable invisible button is the skip-link failure mode
in reverse); and the observer is **keyed on `pathname` with the reading
DERIVED during render**, because `App.jsx` renders no footer on
`/admin/*` — a visitor at the footer who clicks ADMIN would otherwise
leave a stale "in view" reading and hide the button for the whole admin
session. Deriving also keeps it clear of
`react-hooks/set-state-in-effect`, which a reset would violate.

⚠️ **`ScrollToTop` now calls `useLocation()`, so it needs a Router
context.** In the app it has always been inside `App.jsx`'s
`<BrowserRouter>`, but its tests rendered it bare and now wrap in
`MemoryRouter`. A bare render fails with "useLocation() may be used only
in the context of a `<Router>` component", which reads like a routing bug
and is not one — the same trap `HomePage.test.jsx` hit.

Verified in the browser with **`elementFromPoint` at the copyright's own
coordinates**, not by screenshot, since that is the only probe that
separates clipped from occluded:

| width | occluded samples before | after |
| --- | --- | --- |
| 375 · 430 · 600 | 2/8 · 2/8 · 1/8 | **0/8** each |
| 768 · 1440 | 0/8 | 0/8 |

Also: visible mid-page and gone at the bar at 375 and 1440 in **both**
themes, returns on scrolling back up, **45 Tab stops never land on it**
while hidden, and its `riseIn` entrance collapses to **0.01ms** under
`emulateMedia({reducedMotion:'reduce'})` against a **300ms**
motion-allowed control.

**3 — The prefixed-pair sweep: `backdrop-filter` was the ONLY live
instance.** Checked in the BUILT css, per pair, not in the source:

| pair | source order | built | verdict |
| --- | --- | --- | --- |
| `backdrop-filter` ×3 (header, overlay, `.glass`) | standard first | webkit-only | **was broken — fixed** |
| `backdrop-filter` (ScrollToTop, ThemeToggle) | prefix first | both | safe |
| **`mask-image`** (hero portrait) | prefix first | **both** | safe |
| **`mask-composite`** (hero portrait) | prefix first | **both** | safe |
| `background-clip` (`.gradient-text`) | prefix first | both | safe |
| `-webkit-text-fill-color`, `-webkit-text-stroke`, `-webkit-font-smoothing`, `::-webkit-scrollbar` | prefix-only | — | no standard form; not a pair |

⚠️ **The hero portrait mask was the one that could have been live and
visible**, and it is fine — `mask-composite` computes `intersect,
intersect` on the real element. Proved with a **rendered** three-panel
control (a red square masked by a circle and a band): `intersect` paints
only the circle, `add` and the default paint the whole square. That
control is the instrument, because `CSS.supports()` returns `true` for a
property that computes to `none`.

`backdropFilter.test.js` became **`prefixedPairs.test.js`** — it now
fails on ANY standard-before-prefixed pair in any `*.css` under `src/`,
so a new pair in a new file is covered without anyone remembering.
Mutation-tested five ways: hero `mask-image`, hero `mask-composite`,
`.gradient-text` `background-clip`, the original navbar bug — all caught;
plus a comment containing `mask-image: none; backdrop-filter: blur(9px)`
correctly **not** caught, which is the control proving it parses rather
than text-searches.

### Footer revisions — ALL FOUR SHIPPED (2026-08-27, owner-selected)

Owner asked for measured options rather than one guess, then chose:
**2a Option A · 2b 70 px/s with independent durations · 2c C3 · 2d ship
it.** All four are applied. The rejected options are kept below because
the reasoning is the useful part — each was measured, and "why not B"
is a question that will be asked again.

**Baseline, measured (`offsetHeight`, not `getBoundingClientRect`):**

| band | h @1440 | font | line-height | padding | gap | copyW | copies | px/s @40s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| hero | **50px** | 21px | 33.6px | 8px | 24px | 1297 | 6 | 97.3 |
| footer | **52px** | 21px | 33.6px | 8px | 24px | 484.7 | 16 | 96.9 |

⚠️ **Line-height dominates: 33.6 of the 49.6px interior.** Padding is
16px of it, which is why padding alone barely moves the band and why the
hero's 2026-08-17 slimming needed font *and* padding together.

**2a — thinner, two options, measured:**

| | font | pad | gap | hero h | footer h | change |
| --- | --- | --- | --- | --- | --- | --- |
| current | `clamp(13px,1.6vw,21px)` | 8px | 24px | 50 | 52 | — |
| **A ← SHIPPED** | `clamp(11px,1.25vw,17px)` | 6px | 20px | **39** | **41** | −21% |
| ~~B~~ rejected | `clamp(10px,1.0vw,14px)` | 5px | 16px | 32 | 34 | −35% |

⚠️ **BOTH OPTIONS BREAK SEAMLESSNESS AT THE SHIPPED COPY COUNTS**, because
a smaller font shrinks `copyW` and the requirement is
`copies ≥ 2 × band / copy`. Copies needed to keep 3440 coverage:

| | hero copies | footer copies |
| --- | --- | --- |
| current | 6 (shipped **6** — exactly at the limit) | 16 (shipped **16** — exactly at the limit) |
| **A** | **8** | **18** |
| **B** | **8** | **22** |

The current bands sit *exactly* on their limit at 3440, so any thinning
requires a copies bump. Both must stay EVEN.

**2b — slower, with px/s stated because duration alone is not speed.**
Distance per cycle is `copies/2 × copyW`, so raising `copies` for
seamlessness makes a band **faster** at the same duration:

| geometry | distance @1440 | px/s @40s | 55s | 70s |
| --- | --- | --- | --- | --- |
| current hero (6) | 3891 | 97.3 | 70.7 | 55.6 |
| current footer (16) | 3877.6 | 96.9 | 70.5 | 55.4 |
| A hero (8) | 4202.4 | **105.1** | 76.4 | 60.0 |
| A footer (18) | 3536.1 | 88.4 | 64.3 | 50.5 |
| B hero (8) | 3458.8 | 86.5 | 62.9 | 49.4 |
| B footer (22) | 3554.1 | 88.9 | 64.6 | 50.8 |

On the CURRENT geometry the two bands are already matched (97.3 / 96.9),
and one duration serves both: **55s ≈ 70 px/s**, **70s ≈ 55 px/s**. Under
option A they diverge (105 vs 88) and would need different durations to
stay matched — worth knowing before combining 2a and 2b.

**2c — compaction. Provenance first, so it is clear what is being
overruled:**

| value | current @1440 | whose |
| --- | --- | --- |
| footer `padding-bottom` | 26px | **prototype's** |
| `.inner` `padding-top` | 46px | **owner deviation** (prototype: `clamp(38px,6vw,64px)`) |
| `.inner` `padding-x` | 40px | prototype's |
| `.grid` `gap` | 46px | **prototype's** |
| `.bottomBar` `margin-top` | 56px | **prototype's** `clamp(34px,5vw,56px)` |
| `.bottomBar` `padding-top` | 22px | **prototype's** |
| `.inner` `max-width` | none | owner deviation (prototype: 1240px) |

Measured options, all with **zero horizontal overflow at 320–1440** and
zone widths unchanged:

| | inner-top | bar-top | gap | footer h @1440 | @375 | above:below |
| --- | --- | --- | --- | --- | --- | --- |
| current | 46 | 56 | 46 | 426 | 926 | 0.82 : 1 |
| **C1** | 34 | 32 | 46 | **390** (−8%) | 906 | 1.06 : 1 |
| **C2** | 26 | 22 | 36 | **372** (−13%) | 890 | 1.18 : 1 |
| **C3 ← SHIPPED** | **46 (unchanged)** | 20 | 46 | **390** (−8%) | 906 | **2.30 : 1** |

⚠️ **C3 is the one that actually answers "zones pushed DOWN".** C1 and C2
compact from both sides, so the block keeps roughly its current position
between band and rule. C3 saves the same 36px as C1 but takes it all from
*below* the zones, so they sit markedly closer to the bottom rule — which
is what was asked for. C1/C2 are the "just make it smaller" readings.

**2d — the navbar surface on the footer. ⚠️ THE BRIEF'S PREMISE IS WRONG
IN THE OWNER'S FAVOUR.**

The brief says `--ftr` is `233,227,216` in light, predicts a 4/5/7
channel difference against `--bg`, and warns the footer may read as
nearly the same colour as the page. **`--ftr` light is actually
`226,212,190`** — `tokens.css:108`, commented "tan chrome". So:

| | composited surface | delta vs ground | |
| --- | --- | --- | --- |
| brief's assumed `233,227,216` | 234,228,217 | −3 / −4 / −6 | would indeed be near-invisible |
| **real `226,212,190`** | **228,215,195** | **−9 / −17 / −28** | clearly a distinct band |

Pixel-sampled from the rendered page rather than only computed: the empty
footer surface goes **`rgb(226,223,216)` → `rgb(222,210,192)`** in light,
and **`rgb(16,20,26)` → `rgb(19,24,38)`** in dark. It reads as warm tan
chrome in light and navy chrome in dark, matching the navbar. **It does
NOT read as "no change".**

- **The marquee bands need nothing.** Their fill is `var(--acc)` at full
  opacity (owner's 2026-08-25 pass made them solid ink-on-accent), so the
  footer surface behind them is irrelevant — measured identical before
  and after, `rgb(252,163,17)` dark / `rgb(126,72,0)` light.
- **The STATUS card survives**, contrary to the brief's worry. Light:
  composited `rgb(246,242,236)` → `rgb(241,234,222)`, still **+13/+19/+27**
  clear of the new footer surface. It is a lighter panel on a tan ground
  rather than a near-invisible one on paper.
- **Star-field cost, measured as luminance RMS in an empty patch:**
  **0.00253 → 0.00107 dark (−58%)**, **0.01963 → 0.01138 light (−42%)**.
  Roughly half the visible texture behind the footer goes. `GrainOverlay`
  is z-70, above the footer, so what is lost is the star field (z-0).
- ⚠️ **AA GOT WORSE. ⚠️ THESE ARE PF-91'S NUMBERS — the pre-2026-08-27
  figures elsewhere in this file describe a footer that no longer
  exists.** Re-measured against the SHIPPED backdrop, every text node in
  the footer, both themes (`19 pass / 3 fail` in each):

  | node | token / size | dark | light |
  | --- | --- | --- | --- |
  | **copyright** | `--faint` 10.5px | 3.56 → **3.36** ✗ | 4.97 → **4.28** ✗ *newly failing* |
  | **role line** "FULL-STACK DEVELOPER" | `--muted2` 10px | ok → **4.30** ✗ *newly failing* | 4.69 ✅ |
  | **bio copy** | `--muted2` 13.5px | ok → **4.30** ✗ *newly failing* | 4.69 ✅ |
  | **AVAILABLE FOR WORK** | `#0E7A55` 10.5px | 9.12 ✅ | 4.24 → **3.67** ✗ |
  | **status dot ●** (ok) | `#0E7A55` 12px | 9.19 ✅ | ok → **4.47** ✗ *marginal* |
  | nav links · column headings · STATUS · CTA | — | 7.25–9.79 ✅ | 5.26–7.46 ✅ |

  ⚠️ The light badge sits on `rgb(217,215,192)` — its own tint over the
  new footer surface, not the footer surface itself — which is why it
  moves further than the copyright does.

  The mechanism is the one this file already documents: `--muted2` and
  `--faint` on a **translucent surface** rather than the page ground.
  Adding a surface is exactly what flips them, and it is the fifth and
  sixth occurrence of that trap.

**This REVERSES the 2026-08-18 wash-removal scope**, and the draft
Locked-decisions entry should say so rather than read as a fresh value:
that decision strips section washes so the star field reads continuously,
and this puts a band back at the bottom. The narrowing that makes it
coherent is **chrome vs section** — the navbar already carries exactly
this surface at the top, so the footer taking it makes the two ends of
the page matching chrome rather than making the footer a sixth banded
section. That is the owner's call to make, and it is a real narrowing
rather than a loophole.

Include the blur, and order `-webkit-backdrop-filter` FIRST — the guard
added in this ticket enforces it.

**Owner's reasons, recorded because they are judgement rather than
measurement:** B was rejected as "thin enough to read as a hairline rule
rather than a band, and the type gets small enough that the copy stops
registering as text at a glance." C3 was chosen because "it is the only
one that answers what I asked for: the zones move DOWN, toward the bottom
rule, rather than the whole block shrinking in place." 70 px/s over the
55s option because "a thin band moving fast reads as busier than a thick
one at the same speed."

**⚠️ THE TWO BANDS NOW RUN AT DIFFERENT DURATIONS, ON PURPOSE — and the
test that used to assert they were EQUAL had to be inverted.** Equal
duration was right while their copy widths were close; after Option A
they are not, and one duration would have given 105 vs 88 px/s. The
contract is equal SPEED:

| band | copies | copyW | distance = copies/2 × copyW | duration | px/s |
| --- | --- | --- | --- | --- | --- |
| hero | 8 | 1050.6 | 4202.2px | **60s** | **70.04** |
| footer | 18 | 392.9 | 3536.4px | **50.5s** | **70.03** |

Measured on the production build, not computed. `Marquee.test.jsx` now
pins each number *and* re-derives both px/s from the measured copy
widths, so making them equal again fails. ⚠️ Its regex had to become
`[\d.]+` — the footer's duration is **50.5**, not an integer.

**⚠️ COPIES WENT UP, WHICH IS THE COUNTER-INTUITIVE HALF.** Thinning a
band *raises* its copy requirement: a smaller font shrinks `copyW`, and
`copies ≥ 2 × band / copy` moves against you. Hero **6 → 8**, footer
**16 → 18**. Both were sitting exactly on their limit at 3440 before, so
shipping Option A at the old counts would have reopened the hole the
counts exist to close. Re-verified seamless at **3440 · 2560 · 1920 ·
1440 · 1024 · 899 · 768 · 430 · 375 · 320**.

**Post-ship verification:** hero **39px** / footer **41px** at 1440
(30/32 below 1024) · `--header-h` **71px** at every width · `#about`
`scroll-margin-top` **71px** · **zero** horizontal overflow 320–3440 ·
bottom bar single centred child, **no collision** at any width.

**2e** was folded into the above rather than left pending.

### The footer scroll-to-top link — restored (2026-08-27, owner-requested)

*"when i hit the bottom the small button is disappearing so now add
right bottom of the footer a scroll top to button according to the
theme."*

**A direct consequence of part 1**, and a fair catch: hiding the
floating `ScrollToTop` while the bottom bar is in view fixed the
copyright occlusion and, at the very bottom of the page, left no way
back up at all.

**⚠️ NOT INVENTED — the prototype has this control** at line 601, and
it was deleted on 2026-08-25 as "redundant with ScrollToTop". That was
true then and stopped being true the moment that button learned to hide
here. So this is a restoration, and the values are transcribed:

```
justify-self:end; font-size:10.5px; letter-spacing:.14em;
color:var(--muted); border:1px solid rgba(var(--ln),.18);
border-radius:999px; padding:10px 16px
hover -> color / border-color: var(--acc)
```

`justify-self: end` is what puts it bottom-**right**, which is both where
the owner asked for it and where the design already had it. "According to
the theme" needed no work: every value is a token, so it follows the
theme for free — measured `rgb(147,160,184)` dark / `rgb(69,83,109)`
light, text contrast **7.25 / 5.46**, both passing.

**⚠️ ONE DEVIATION: the LABEL.** The prototype reads
`SCROLL BACK UP ↑`; this ships **`SCROLL TO TOP ↑`**, the owner's own
wording. Everything else is the design's, so a fidelity pass will flag
the label and nothing else — expected, and this is the record.

**⚠️ THE `1fr auto 1fr` GRID CAME BACK, reversing part of the
2026-08-25 change.** That change removed the grid with the reasoning
"with both outer cells gone there is nothing left to balance … two empty
`1fr` columns around a lone centred line is an inert declaration the next
reader treats as load-bearing." The reasoning was right and its premise
is gone: the right-hand cell is populated again. **The empty first cell
is now genuinely load-bearing — it is the counterweight.** Neither
`text-align: center` nor `space-between` can centre a line against a
158px pill on one side only; measured off-centre **0px** at 1440/1024
with the grid, **79px** without it.

**An `<a href="#hero">`, not a `<button>` + `scrollTo`** — via
`sectionHref(pathname, 'hero')`, so it is route-aware like every other
footer link. A plain anchor inherits the root's `scroll-behavior`, which
`motion.css` flips to `auto` under reduced motion; a JS `scrollTo` with
an explicit `behavior` does **not**, which is the whole reason
`utils/replay.js` existed and why `ScrollToTop` has to read the media
query by hand. Traced both ways: **4921 → 0** with motion allowed
(`scroll-behavior: smooth`) and **5244 → 0** under reduce
(`scroll-behavior: auto`), `location.hash` `#hero` in both.

**⚠️ IT STACKS BELOW 900px, AND BOTH HALVES ARE MEASURED:**

| | ≥900px | ≤899px |
| --- | --- | --- |
| bar | `1fr auto 1fr`, pill flush right | one column, everything centred |
| pill | 158 × **39px** (the prototype's) | 158 × **44px** |
| copyright off-centre | 0 | 0 (was 79 before stacking) |

`1fr auto 1fr` only centres while the copyright fits ONE LINE. It wraps
from 768px down — `ALL RIGHTS RESERVED` took it to 78 characters — and
the `auto` column keeps its 158px, so the two `1fr` columns stop being
equal to the eye. **899px, not 768px**, so the footer changes shape once
rather than twice: it matches `.grid`'s own breakpoint.

**44px is the tap target, not a look.** The prototype's 10px padding on
10.5px type measures **39px**, four short — and on a phone this is the
only way back to the top. Applied at the stacked breakpoint only; 39px
is the design's value and a pointer does not need 44.

⚠️ **No `transition` is declared, and that is transcription rather than
the PF-93 rule.** This bar sits outside the four `data-reveal` column
wrappers, so `hideReveals()` never writes an inline transition over it
and the prototype declares none of its own. Measured `0s` — it snaps, in
the export exactly as here.

**Reported, not fixed:** the pill's border is `rgba(var(--ln),.18)`,
measuring **1.58 dark / 1.41 light** against its ground — below the 3:1
a UI boundary wants. It is the prototype's own value, and the control's
identification does not rest on it (the label is 7.25 / 5.46). Batches
into PF-91 with the rest.

**Guards: 5 new unit cases + 2 new E2E cases**, and **three existing
absence guards had to be SPLIT** rather than deleted — REPLAY INTRO
stays guarded as absent, the scroll-to-top link flips to a presence
guard. Keeping the pair in one test is deliberate: they were removed
together and only one came back, which is exactly what a fidelity pass
gets wrong in both directions.

⚠️ **Two test-authoring traps hit while writing those, both already
documented in this file, both hit anyway:**

- **`declsFor` collapses a base rule with its `@media` override**, so
  the base assertions read the MOBILE values and failed against correct
  code. `baseDeclsFor` exists for exactly this and its own doc comment
  describes the trap. Use it, plus `mediaDeclsFor` for the breakpoint.
- **`forClass('scrollUp')` also matches `.scrollUp:hover`**, so the
  hover's `color: var(--acc)` overwrote the resting `var(--muted)` and
  the rest colour read as wrong when it was not. Match the selector
  exactly when a rule has pseudo-class siblings.

⚠️ **And one mutation REPORTED CLEAN AND WAS INVALID** — the
"mutate the code, then confirm the file actually changed" trap, which
this file already records from the PF-88 revisions. Dropping the 44px
tap target appeared uncaught; `Footer.module.css` has **three**
`min-height: 44px` declarations (nav links and the CTA from the mobile
pass, plus this one) and a first-match replace hit the wrong rule.
Mutating the right line fails the guard correctly. **Six mutations, all
caught** once the invalid one was redone.

**⚠️ ONE E2E SPEC PINNED THE OLD DURATION AND WENT RED.**
`e2e/footer.spec.js:122` asserted `duration === [40000]`; it is now
`[50500]`. Worth recording because it is the *good* kind of failure —
the guard existed precisely so a band's timing could not change
unnoticed, and it caught the change on the first run. Updated with the
reason rather than the number alone, since "make the two equal again" is
the natural next edit and is now wrong.

Three unit guards went red for the same reason and were inverted rather
than relaxed: `Footer.test.jsx`'s "declares NO background on the
`<footer>` rule" (now asserts the navbar surface is present AND the
prototype's gradient still absent, plus a new guard that the footer's
surface matches the header's property for property), its strip count
16 → 18, `HeroSection.test.jsx`'s band values and copy count 6 → 8, and
`Marquee.test.jsx`'s equal-duration assertion → equal-SPEED.

⚠️ **Writing those, I hit the raw-text-matches-a-comment trap in the
guard against it.** A new negative assertion —
`expect(ruleBody('.marqueeText')).not.toContain('clamp(20px, 2.6vw, 34px)')`
— failed against correct code, because the rule documents the
prototype's own value in prose directly above itself. Fixed by stripping
comments first. That is the eighth occurrence, and the first inside a
test written by someone who had just re-read the entry warning about
it. On the shipped state (part 1 only)
`--header-h` re-measured **71px** at 320–3440, `#about`'s
`scroll-margin-top` **71px**, zero horizontal overflow, and both marquee
bands seamless at 3440 / 1440 / 375.

### The gate

frontend **648 / 648** (44 files) · lint **exit 0** over **122** files ·
build **220 modules**, **66.42 kB** CSS / 412.01 kB JS · backend
**242 / 242** (second run; see the fourth variant above) · E2E
**37 / 37**.

Final gate after the footer revisions AND the restored scroll-to-top
link: frontend **651 / 651** (44 files) · lint **exit 0** over 122 files ·
build **220 modules**, 66.98 kB CSS / 412.20 kB JS · backend
**242 / 242** (183s) · E2E **38 / 38**.

⚠️ **The backend needed a re-run, and the first result was NOT the
documented network flake.** Run 1: **3 failed / 239 passed in 525s**, all
three from `auth.test.js`'s `beforeEach` with
`E11000 duplicate key error … dup key: { email: "admin@test.com" }`. Run 2:
**242 / 242 in 179s**. Distinguishing it matters: the documented flake is a
*timeout with no `expect` diff*; this is a *leftover document* — zero
timeouts, zero assertion diffs, a unique-index collision, under
`--runInBand` where suites are serial. `auth.test.js` alone passes 10/10
and has not been touched since Sprint 7. PF-90 changes no backend file.
**Test-isolation residue in `portfolio_test`, transient, and a third
distinct backend failure shape to recognise.**

⚠️ The E2E run printed **429**s from its own backend's rate limiter — the
documented trap, triggered by the suite's own repeated page loads. All 37
passed regardless; no spec depends on that data.

**PF-90 created no orphans and removed none.**

---

## PF-112 — About panel rebuild, portrait upload, résumé card (2026-09-25)

**Report:** `new mds/E9/PF-112-about-panel-and-media-uploads.md`.

Built: the panel on the PF-107 layer (176 → 561 lines, last inline Phase 1
tokens and both hardcoded `#f87171` reds gone); `utils/aboutForm.js` and
`utils/resume.js`; four media methods and four hooks; the portrait wired into
`AboutSection` with the bundled asset as fallback; the hero's `DOWNLOAD CV`
wired at last; `aboutRoutes.js`'s middleware order fixed.

**⚠️ The panel STAGES — owner decision mid-ticket, and it is a STANDING rule.**
See `locked-decisions.md`. It supersedes PF-111 §3.4's résumé half, moved
`availableForWork` onto the profile PUT, and deleted
`useToggleAvailability` / `aboutService.toggleAvailability`.

**⚠️ First frontend multipart, and it has a silent trap** — see
`silent-failures.md`. `api.js`'s JSON instance default makes axios convert a
`FormData` body to `'{"file":{}}'`. Every upload must pass
`headers: { 'Content-Type': undefined }`. **PF-113's background upload uses the
same instance.**

**Tests:** frontend 66 files / 1325 tests green; lint clean at
`--max-warnings=0`; coverage 94.09 / 89.91 / 88.17 / 96.35; build ✓ 464 ms.
Backend `npm test` 32 suites / 449 tests green (609 s). New: aboutService 10,
aboutForm 21, resume 6, AdminAboutPanel 42 (the panel had none), Hero 35→38,
About 34→37, adminFoundation 22→24, backend about 7→11.

**⚠️ Mutation testing found a VACUOUS GUARD OF MY OWN.** Dropping
`type="button"` from the résumé card's REMOVE left **all 36 tests green** — the
sweep rendered only the default fixture, where no résumé is stored, so the button
was never on the page. Strengthened *while the mutation was still applied* to
`it.each` over four fixtures, plus a behavioural "REMOVE does not submit the
form" pair; it then caught it (2 red, confirming the form really was submitted).
The other three mutations were caught first time: the content-type override
(5/10 red, `body.get is not a function`), the résumé staging (8/36 red), and the
route ordering (1 red).

### Outstanding work added by PF-112

- ✅ **FIXED in PF-118** (owner: three letters). **⚠️ `en-GB` renders September as `SEPT` — four letters where every other month
  has three.** Measured across all twelve. `formatDate` (`utils/blogMeta.js`) is
  shared with the **blog cards**, and its own comment says `day: '2-digit'` was
  chosen so stacked dates do not form a ragged column — which a four-character
  month undoes. **Pre-existing and live.** Not fixed: it changes copy on a
  shipped surface, so it is the owner's call.
- **⚠️ `object-position: 50% 32%` (`AboutSection.module.css:108-114`) is tuned to
  the BUNDLED photograph.** Every uploaded portrait inherits that framing —
  right for a similar composition, arbitrary otherwise. Needs the owner's eye on
  a real upload.
- **Bio and stats still do not reach the public site.** `AboutSection` is
  transcribed static. **Owner decision: PF-118.** `About.stats[]` stays
  uneditable until then, since editing it would change nothing.
- **`PATCH /api/about/availability` now has NO CLIENT**, joining
  `POST /api/upload`. Backend route and its three tests kept; PF-120's call.
- **The live LinkedIn URL is still `gallege`** — a one-field edit the owner makes
  through this panel once deployed.
- **⚠️ CLAUDE.md calls `adminFoundation.test.js` "18 postcss-parsed structural
  guards."** True at three sheets; with six it expands to **24**. And its
  "`INPUT` constant copy-pasted into five files" line is a dated
  pre-PF-107 inventory — zero matches remain.
- **⚠️ The backend suite's timeout shape fired again.** `test:coverage` went red
  on `project.background.routes.test.js`'s `afterEach` → `clearDB()` exceeding
  30 s, in a file this ticket never touched. **949 s for that one 19-test file
  alone** was the tell; a latency probe straight after showed the link healthy
  (connect 1086 ms, pings 94–140 ms). Coverage thresholds themselves were fine
  (**73.61 % branch** vs 60 %). Same code passed in `npm test` at 609 s.
  ⚠️ Reproducibility is still the discriminator — but it reproduces for as long
  as the link stays degraded, so pair it with a latency measurement.

### PF-112 batch 2 — the panel drives the public site (2026-09-25)

Four owner requests after reviewing batch 1 in a browser. Full reasoning in
`locked-decisions.md`; report `new mds/E9/PF-112-about-panel-and-media-uploads.md`.

**The measurement worth keeping:** only **four** of nine `About` fields reached
the public site — `availableForWork`, `availabilityNote`, `avatar`, `hasResume`.
`name`, `title`, `location`, `email`, all five social links, `bio[]` and `stats[]`
were hardcoded literals, so most of the panel was decorative.

Built: sidebar reorder; `name`/`title` dropped from the form; `location` and
`email` wired to **four** render sites (`ContactSection` ×2, `Footer` ×2,
`AboutSection`, `BlogPage`); dim-until-dirty SAVE + REVERT; `socialExtra[]` with
add/remove; blank-URL rows hidden everywhere; `TwitterIcon` + `LinkIcon`;
`utils/social.js` and `components/icons/socialIcons.js`.

**Tests:** frontend 67 files / **1391** tests green; lint clean; coverage
93.79 / 90.25 / 88.09 / 95.97; build ✓ 337 ms. New: `utils/social.test.js` 17;
`AdminAboutPanel.test.jsx` 43 → **63**; `aboutForm.test.js` 21 → **32**;
`about.social.test.js` 10 → **21**; backend `about.test.js` 11 → **15**; Footer,
Contact and About gained wiring tests.

⚠️ **THE SAME VACUOUS-GUARD LESSON FIRED A SECOND TIME, in the same ticket.**
Batch 1 found the `type="button"` sweep green under a mutation because its fixture
never rendered the button. Batch 2 **widened the sweep to four fixtures and then
added new buttons the four fixtures still did not reach** — dropping `type` from a
custom-link `×` left the sweep green again, and only a behavioural test caught it.
Fixed by adding a custom-link fixture. **Generalises: widening a guard's scope
without widening its FIXTURES re-creates the hole it was widened to close.**

Mutation results, all restored with a passing control: blank-URL filter removed →
**12 red**; REVERT leaving files staged → **2 red**; custom-link `type` dropped →
1 red before the fixture fix, **2 after**.

### Outstanding work added by PF-112 batch 2

- **⚠️ `AdminProjectsPanel.jsx:51` `cancelEdit` sets the form to `EMPTY` instead of
  restoring saved values** — so mis-clicking Cancel mid-edit loses that project's
  content out of the form. A live bug, and the behaviour the owner objected to.
  **PF-113 must fix it** under the new standing requirement.
- **⚠️ Two surnames ship side by side.** `frontend/index.html:7` titles the site
  *"Parindra **Chameekara** — Full-Stack Developer"* while every in-page render
  says *"Parindra **Gallage**"*. `homepage.spec.js:15` pins the title spelling.
  Not touched — it is a title/meta copy decision.
- **`stats[]` still has no admin editor AND a shape mismatch** — the schema stores
  `value` as a String while the About cards need a number plus a suffix for
  `CountUp`, and the fourth card (`Continuous / LEARNING`) has no numeric form. So
  wiring it is a build, not a read.
- **`bio[]` is still hardcoded in three places** (`AboutSection` ×2, `Footer` ×1)
  — PF-118.
- ✅ **PF-118:** `About.timezone`, one field for both sites. ~~**`· UTC+5:30` is a literal beside a now-dynamic location** (×2).~~
- **PF-122 is partly absorbed.** `email` is panel-driven now, so PF-122 shrinks to
  setting the value, fixing the seed and model default, and changing the admin
  login account. ⚠️ Until then the site renders whatever `About.email` holds —
  the **old** address.

---

## Fixes, 2026-09-25 — About panel ↔ public-site parity, and the dead `position: sticky`

**Two owner reports, unrelated causes. Continues PF-112's scope (parity) and
pulls PF-117's area forward (the sticky defect). No new PF number invented.**

**Full teaching report:
`new mds/E9/fixes-2026-09-25-about-parity-and-admin-sticky.md`.**

### The reports

> *"in the admin panel about section when i edit and hit the save button it wont
> appear in the home page… i tested changing the location and it didnt change i
> change the paragrapgh and hit the save and it didnt change only working thing
> is status toggled is working."*

> *"the left side bar in the admin panel should render to bottom according to the
> panel depth… in the about section in the admin panel the left side bar is end
> in the middle of the scrolling in to the bottom."*

### ⚠️ The save was never broken

`GET /api/about` showed `updatedAt: 2026-09-25T16:20:11Z` — that day's edits,
already persisted. The defect was entirely on the READING side. Establishing
that first is what stopped the whole investigation going into `formToPayload`,
the validators and the Mongoose write, none of which had anything wrong with
them.

⚠️ **`location` was ALREADY wired and was reported as broken.** Contact, the
Footer status line and the `/blog` byline all read it. It is simply not rendered
in the About *section*. A future "X doesn't change" report is worth checking
against the field's real consumers before assuming a bug.

### What was actually unwired

- **`bio[]`** — `AboutSection.jsx` rendered two hardcoded `<p>`. Proved by
  reading the DOM and the API in one expression: two different sentences.
- **`stats[]`** — in the model since Phase 1, written by `seed.js`, read by
  **nothing**, and not editable from the panel either. ⚠️ A field wired to
  neither end, which a green suite reports as healthy, because a field nobody
  consumes still round-trips through every API test it has.

### Files

| File | Change |
| --- | --- |
| `styles/global.css` | `body` overflow-x → `clip` ×2; `html, body` rule SPLIT |
| `styles/tokens.css` | `body` overflow-x → `clip` |
| `components/ambient/PageShell.module.css` | overflow-x → `clip` |
| `components/admin/AdminLayout.module.css` | `.body` loses `align-items: start`; `.sidebar` split into rail + new `.sidebarInner`; 899px block resets both |
| `components/admin/AdminLayout.jsx` | sidebar children wrapped; the `flex:1` spacer DELETED |
| `utils/aboutStats.js` | **NEW** |
| `components/sections/AboutSection.jsx` | `STATS` const DELETED; bio and cards from the document; `BIO_FALLBACK` added |
| `components/sections/AboutSection.module.css` | `.statLabel` gains `text-transform: uppercase` |
| `utils/aboutForm.js` | `stats` in all three functions |
| `components/admin/panels/AdminAboutPanel.jsx` | **Stat cards** editor |
| `controllers/aboutController.js` | `body('stats').optional().isArray()` |
| `migrations/008-about-bio-from-site.js` | **NEW** |
| `seed.js` | `bio` aligned to the site's copy |

Tests: 3 new files (`stickyOverflow`, `aboutStats`, `008-…`) + 42 cases added to
5 existing files.

### Gate — all seven, both passes

| # | Command | Result |
| --- | --- | --- |
| 1 | frontend `test:run` | **1452 passed**, 69 files |
| 2 | frontend `lint -- --max-warnings=0` | clean |
| 3 | frontend `test:coverage` | 93.9 / 90.36 / 88.43 / 96.05 |
| 4 | frontend `build` | ok |
| 5 | backend `npm test` | **486 passed**, 33 suites |
| 6 | backend `test:coverage` | 83.25 / **74.09** / 88.46 / 83.86 |
| 7 | frontend `test:e2e` | **75 passed** |

⚠️ **Backend BRANCH coverage is 74.09%**, up from the 66.66% this file has
recorded as the project's tightest margin. The migration and controller tests
added the headroom.

### Live measurements, `/admin` About tab, 1500×773

| | before | after |
| --- | --- | --- |
| header top @ scrollY 1200 | **−1200** | **0** |
| sticky column top @ scrollY 1200 | −1133 | **67** |
| rail height vs grid row | 885 / 1946 | **2358 / 2358** |
| rail bottom at page end | 1061px short | **= footer top** |

At 500px the 899px strip is unchanged: `static`, `row`, `overflow-x: auto`, rail
84px, page overflow 0. Screenshotted, not only measured.

### Round trip, driven through the real UI

Edited Location, bio paragraph 1 and a stat in the panel → SAVE → `/`: the
contact pill, the footer status line, both About paragraphs and the stat card
(counting `42+`) all matched `GET /api/about`. **All probe data was reverted
through the same panel afterwards and re-verified.**

### Mutation testing — 5 mutants, all killed, control clean

| Mutation | Result |
| --- | --- |
| `tokens.css` `clip` → `hidden` | 2 failed / 5 passed |
| `AboutSection` bio → always the literals | 5 failed / 46 passed |
| `statCards` → always the built-in four | 9 failed / 57 passed |
| migration `isUntouched` → `() => true` | 3 failed / 12 passed |
| `.sidebarInner` min-height restored | 1 failed / 28 passed |
| sticky moved back onto `.sidebar` | 1 failed / 8 passed |

Control after restore: 38 passed, 66 passed. Each mutant was applied by script,
the file **confirmed changed** before running, and restored from a **copy** taken
after the edit.

### Found during recheck

1. **The admin HEADER was broken too** — not reported, found only because the
   measurement printed it beside the sidebar's.
2. **`PageShell` carries the identical landmine** over five routes. Inert today,
   fixed and pinned.
3. **Two comments described the opposite of their code** — both fallbacks were
   written `?.length` under comments explaining why `?.length` is wrong. The
   comments were right.
4. **⚠️ The stat card delays were a transcription error.** The deleted const said
   50/50/50/350; the prototype says **200/250/300/350**. `50` is the STEP, not a
   value. Corrected — a visible change, flagged as one.

### Outstanding work added

- ~~**The admin session ended mid-verification with NO refresh token left in
  `localStorage`**~~ — **RESOLVED 2026-09-26, and it was not a session defect.**
  Re-measured with the backend running: `portfolio_refresh` and
  `portfolio_refresh_expires` are both present and `/admin` restores the session
  across a reload. The original observation was real but the cause was a **dead
  backend** — `curl` to `:5050` returned connection-refused while `lsof` still
  showed a listener, and `ProtectedRoute` correctly showed its inline
  `COULDN'T CHECK YOUR SESSION` RETRY panel rather than bouncing to login.
  Restarting the backend restored everything. ⚠️ Recorded because the original
  note pointed at PF-108's rotation and would have sent the next session
  hunting a bug that was not there — a listening socket is not a running
  server.
- ✅ **PF-118:** `About.footerBio`. ~~**The Footer's bio blurb is a third, unmanaged piece of copy.**~~ A *different,
  shorter* sentence from `About.bio`, deliberately not merged. Making it editable
  needs its own field.
- `POST /api/upload` still has zero consumers — PF-120's call, unchanged.

---

## Fixes, 2026-09-26 — admin form validation: refuse, shake, mark the field

**Owner requirement, stated 2026-09-25 as a STANDING RULE for every admin
panel. Built for About and Blog; PF-113 → PF-115 inherit it.**

**Full teaching report:
`new mds/E9/fixes-2026-09-26-admin-form-validation.md`.**
**The rule itself is in `CLAUDE.md` → Standing product requirements.**

### The two defects behind the report

1. **A half-filled row was INVISIBLE to the panel.** `formToPayload` drops
   incomplete stat/link rows and `isAboutDirty` compared PAYLOADS, so a row
   with a label and no value compared equal to no row at all: SAVE stayed dim,
   nothing could be reported, and the row vanished on the next render from
   cache. That is the owner's original report, and it is why the fix starts at
   the dirty check rather than at a message.
2. **⚠️ Blog's `'Title is required.'` and `'Excerpt is required.'` had NEVER
   RUN.** `#post-title`/`#post-excerpt` carry `required` and the form had no
   `noValidate`, so the browser's bubble pre-empted `onSubmit` entirely.
   `blogForm.test.js` passed throughout — a unit test calls the validator
   directly. See Silent failures.

### Files

| File | Change |
| --- | --- |
| `utils/formErrors.js` | **NEW** — `{field, message}`, `fieldProps`, `fieldId`, `isUsableUrl/Email` |
| `hooks/useFormGuard.js` | **NEW** — `check`/`clearField`/`shaking`/`shakeKey`/`onShakeEnd` |
| `styles/admin.module.css` | `.fieldError`, `.shake`, `.input[aria-invalid='true']` |
| `keyframes/base.css`, `animations.css`, `keyframes.test.js` | `shake` — the 2nd ADDITION after `dot-ok` |
| `utils/aboutForm.js` | `aboutFormErrors`; `isAboutDirty` rebuilt on `dirtyShape()` |
| `AdminAboutPanel.jsx` + `.module.css` | guard wired; `noValidate`; **`.rowHint` DELETED** |
| `utils/blogForm.js` | `formErrors` → `{field, message}`; section loop off the payload |
| `AdminBlogPanel.jsx` | guard wired; `noValidate`; Phase 1 red banner REPLACED; `serverErrors` split out |

Tests: 2 new files (31 cases) + 52 added/rewritten across 4 existing files.

### Gate — all seven

| # | Command | Result |
| --- | --- | --- |
| 1 | frontend `test:run` | **1538 passed**, 71 files |
| 2 | frontend `lint -- --max-warnings=0` | clean (**failed once** — ref read during render) |
| 3 | frontend `test:coverage` | 94.27 / 90.68 / 89.21 / 96.27 |
| 4 | frontend `build` | ok |
| 5 | backend `npm test` | 486 passed |
| 6 | backend `test:coverage` | 83.25 / **74.09** / 88.46 / 83.86 |
| 7 | frontend `test:e2e` | 75 passed |

### Mutation testing — 3 mutants, all killed, control 517 passed

| Mutation | Result |
| --- | --- |
| `aboutFormErrors` → `return []` | 30 failed / 126 passed |
| `noValidate` removed from Blog's form | **4 failed** / 52 passed |
| `shake` dropped from `ADDITIONS` | 1 failed / 79 passed |

⚠️ **The noValidate mutant corrected a written assumption.** The plan predicted
only the attribute assertion could fail, on the theory that jsdom ignores native
constraint validation. **It does not** — four tests went red, so the defect is
fully reproducible in jsdom and needs no browser to guard.

### Live browser, real backend

`PUT`s counted by hooking `XMLHttpRequest.open`: **0 on every refusal**, both
panels. Shake confirmed via `getAnimations()` → `{ name: 'shake', state:
'running' }` (never `getComputedStyle`). Banner, `aria-invalid`,
`aria-describedby` and the message all verified, plus focus landing on the
offending field. Reduced motion measured at `1e-05s`.

⚠️ **The exemption pair verified in the SAME card at the SAME moment:** the
blank added row marked and messaged, the empty `twitter` field **NOT MARKED**.

**Nothing was written** — `GET /api/about` and `/api/blog` afterwards show
stats, socialExtra, location, bio and post titles unchanged.

### Found during recheck

1. **⚠️ The browser tool drives a HIDDEN tab and rAF never fires there.** Cost
   TWO wrong conclusions: a false negative ("focus never moves") reported as a
   product bug, and a false positive from a probe that called `.focus()` inside
   the expression measuring focus. Both in Silent failures.
2. **`scrollIntoView` throws in jsdom inside a rAF**, invisibly — focus tests
   passed while an exception was thrown every run. Now optional-called.
3. **`animationend` cannot be fired in this jsdom at all** (no `AnimationEvent`
   constructor). `onShakeEnd` moved to a hook test.
4. **Blog's paragraph textareas have no accessible name** — only a placeholder,
   so `getAllByLabelText` matched the REMOVE BUTTONS.
5. **Yesterday's "missing refresh token" was a DEAD BACKEND**, not a session
   defect — corrected above in the 2026-09-25 entry.

### Outstanding work added

- **Projects, Skills and Messages still use native `required` or nothing.**
  Deferred by agreement; PF-113 → PF-115 apply the standing rule.
  ✅ **CLOSED** — Projects (PF-113), Skills (PF-114); Messages has NO form, so
  the rule does not apply to it (PF-115).
- **Blog's paragraph and bullet inputs need accessible names.** A placeholder is
  not a label. Touches markup PF-115 will rebuild.
  ✅ **FIXED in PF-115** — `aria-label="Section 02, paragraph 1"`, pinned.

---

## Infrastructure, 2026-09-26 — CI/CD and the migration pipeline

**Owner-requested after asking how the industry handles migrations. NOT Sprint
14 work** — Sprint 14 is PF-113 → PF-121. Proposed as PF-126 → PF-129 for a
later sprint; numbers are PROPOSALS, not assigned.

**Full plain-English report (written for zero CI/CD knowledge):
`new mds/E9/ci-cd-and-migration-pipeline.md`.**

### What was wrong

| # | Finding | Evidence |
| --- | --- | --- |
| 1 | No migration tracking anywhere | no `migrations` collection |
| 2 | Migrations never run by CI or CD | zero mentions in workflows, scripts, vercel.json |
| 3 | **`master` had NO branch protection** | GitHub API → `404 Branch not protected` |
| 4 | **The gate existed and was never switched on** | `all-checks-pass` was built to be the required check; nothing required it. PF-75 pushed straight to master once |
| 5 | CI never ran on sprint branches | triggers were `[master, main]` only |
| 6 | Repo is PUBLIC | so CodeQL / Dependabot / secret scanning are free |
| 7 | Dependency auditing switched off | `npm ci --no-audit` in all jobs, nothing replacing it |
| 8 | No `permissions:` block | default broad GITHUB_TOKEN scopes |

### ⚠️ A real vulnerability, found by turning the audit on

**`multer` — DoS via crafted multipart field names.** A DIRECT production
dependency, and the library serving the upload routes PF-111/PF-112 just built.
Fixed 2.2.0 → 2.4.0; 507 backend tests pass. Four build-time advisories fixed
too (`browserslist`, `nanoid`, `js-yaml`) via `npm audit fix` plus npm
`overrides` in `frontend/package.json`.

⚠️ `nanoid` was reported as a PRODUCTION vulnerability because
`@tailwindcss/vite` sits in `dependencies`. Grepping `dist/` showed it **never
reaches the bundle**. "The tool says production" and "it ships to users" are
different claims.

### ⚠️ The finding that dictated the runner's design

Migrations **003/004/005/006 capture `--dry-run` at MODULE SCOPE**, and **001
exports no `run()`**. A runner that imported them would have ignored `--dry-run`
for four migrations — **a dry run against production would have written**.

So the runner **spawns each migration as a child process**, exactly as a human
does. Every script keeps its argv contract and **none needed editing** — which
matters because 005 is frozen. Verified: a dry run left all six collections
byte-identical.

### Built

| File | What |
| --- | --- |
| `backend/src/models/Migration.js` | the tracking collection + SHA-256 checksum |
| `backend/src/migrations/run.js` | `migrate` / `:status` / `:dry` / `:baseline` |
| `backend/scripts/verify-migrations-idempotent.js` | proves every migration is safe to run twice |
| `backend/scripts/smoke-test.js` | post-deploy health check |
| `.github/workflows/ci.yml` | sprint-branch triggers, `permissions`, `audit` + `migrations` jobs |
| `.github/workflows/codeql.yml` | SAST, PR + weekly |
| `.github/workflows/deploy.yml` | plan → **approval gate** → migrate → deploy → smoke |
| `.github/dependabot.yml` | npm ×2 + github-actions |
| `.github/pull_request_template.md` | asks EXPAND vs CONTRACT |

⚠️ **The checksum guard turns "never edit a migration that has run in
production" from a comment into an enforced rule** — the runner refuses to do
anything if an applied migration's file has changed.

⚠️ **`005-blog-publish-dates.js` saves all four posts unconditionally**, so
`updatedAt` churns on every run. Data is unchanged. 005 is frozen, so the
idempotency checker separates "data changed" (fails) from "bookkeeping timestamp
moved" (reported, does not fail) — reported rather than hidden.

### Gate — all seven

| # | Command | Result |
| --- | --- | --- |
| 1 | frontend `test:run` | **1538 passed**, 71 files |
| 2 | frontend lint | clean |
| 3 | frontend `test:coverage` | 94.27 / 90.68 / 89.21 / 96.27 |
| 4 | frontend `build` | ok |
| 5 | backend `npm test` | **507 passed**, 34 suites |
| 6 | backend `test:coverage` | 80.44 / **70.61** / 84.57 / 80.94 |
| 7 | frontend `test:e2e` | **75 passed** |

Plus: migration runner **21 tests**, migrations proven idempotent (6
collections, 68 documents), smoke test verified against a live backend AND
verified to fail on a dead port and a wrong database name.

⚠️ Backend branch coverage fell 74.09% → **70.61%** — the new runner and the two
`scripts/` files add uncovered branches. Still well clear of the 60% threshold.

### Two red runs that were NOT the code

1. **`blog.query.test.js` ordering** went red after the multer upgrade —
   actually **contamination**: the idempotency experiments had seeded
   `portfolio_test`. The isolation-residue shape. The script now **refuses to
   run against `portfolio_test`**, and CI uses `portfolio_ci`.
2. **`GET /api/resume` returned 401 instead of 404** in one coverage run, then
   passed alone and passed on a full re-run. Not reproducible → transient, the
   documented fourth shape.

### ⚠️ Outstanding — only the owner can do these

Ordered, and each depends on the last:

1. Enable secret scanning + **push protection** (would have stopped PF-49)
2. Push, let CI run once so the new checks are offerable
3. **Branch protection on `master`** requiring `All Checks Pass` — the single
   highest-value action
4. Create the `production` Environment: required reviewer + the five secrets
   ⚠️ I have never seen those values and must not
5. **Turn OFF Vercel's automatic git deploys — LAST**, after the deploy workflow
   is proven, or both systems race
6. ~~`npm run migrate:baseline` against production, ONCE~~ — ⚠️ **WRONG,
   corrected 2026-09-28 (PF-126). DO NOT BASELINE PRODUCTION.** Baseline mode
   records every pending file as applied WITHOUT running it (`run.js:213-222`,
   no per-file argument), and this file itself records **006 and 007 as never
   run against production** (`:2195`, `:1022`). Baselining would mark them done
   forever while the data changes they exist to make never happened. The
   correct first step is `npm run migrate:dry` against `portfolio_prod`, read
   migration by migration — then a real `migrate` behind the approval gate,
   which is what the pipeline was built to do.

`portfolio_dev` is already baselined — **7** applied, 0 pending.

⚠️ **SEVEN, not eight** (corrected 2026-09-28). There are seven migration
files: `001`, `003`–`008`. **No `002` has ever existed** — `git log
--diff-filter=D -- backend/src/migrations` and `git log --all --
'backend/src/migrations/002*'` are both empty, and the gap is intentional, the
same shape as the PF-53–PF-58 ticket gap. `migrate-runner.test.js:76`
(`tolerates the gap at 002`) already pins it.

---

## PF-113 — Projects panel: rebuild, drafts, background + opacity, tech picker (2026-10-03)

**Report:** `new mds/E9/PF-113-projects-panel-drafts-and-backgrounds.md`.

### Scope as approved, and how it grew

Planned 8 points. **Two owner decisions while planning widened it to ~12**:
project **DRAFTS** (title-only, hidden from the public site, PUBLISH requires
everything) plus REVERT on edit — the Blog half deferred to **PF-115** — and an
**upload-only** background (the prototype's URL box would be silently stripped
by PF-111's save sanitiser). Full reasoning: `locked-decisions.md`, "PF-113".

### Built

- **Backend.** `Project.published` (default true); description / tech /
  githubUrl required only while published; http(s) validator on both URLs;
  public reads filter `{ published: { $ne: false } }`; new protected
  `GET /api/projects/admin/all`; `updateProject` → `findById` + `set` + `save()`;
  `tech`'s `?inUse=true` honours drafts. **No migration** (`$ne: false`).
- **Frontend, new shared layer:** `ConfirmDialog`, `VocabularyPicker` (PF-97's
  TagPicker extracted, `type` prop), `UploadPill`, `mediaBadge.js`,
  `hooks/useStagedFile.js`, `utils/mediaFile.js` (all four moved out of
  `AdminAboutPanel.jsx`), `services/multipart.js` (moved out of
  `aboutService.js`), `utils/projectForm.js`.
- **`AdminProjectsPanel` rebuilt** on CSS modules per `Admin.dc.html:198-305`,
  staged background + live-preview opacity slider, tech picker, the shared
  validation guard, REVERT, CANCEL EDIT, drafts. Blog panel moved onto the
  shared picker and dialog (behaviour unchanged).
- **`adminFoundation.test.js`:** three sheets added to `PHASE_2_SHEETS`, and a
  new `REBUILT_JSX` source guard (Phase 1 tokens / classes / `onMouseEnter`).

### Tests

Frontend 76 files / **1644** tests (was 66 / 1325 at PF-112 — includes work
between). New: `AdminProjectsPanel` 29 (the panel had none), `projectForm` 39,
`ConfirmDialog` 8, `VocabularyPicker` 7, `projectService` 5. Lint clean at
`--max-warnings=0`; coverage 93.94 / 90.88 / 87.71 / 95.73; build ✓.
`AdminBlogPanel.test.jsx` changed in two STRINGS only (`'Yes, Remove'` →
`'YES, REMOVE'`, `'Cancel'` → `'CANCEL'`, the prototype's casing).
Backend full: **34 suites / 539**, coverage 80.81 / 71.15 / 85.47 / 81.26 (branch
headroom 6.66 → **11.15**). E2E **75 passed**, 0 flaky. All seven gate steps green.

### Mutation testing — 17 mutants, all killed, both controls clean

| # | Mutant | Red |
| --- | --- | --- |
| 1 | REVERT leaves the staged file | 1 |
| 2 | `Content-Type: undefined` removed from multipart | 7 |
| 3 | `tech` delete stops invalidating projects | 1 |
| 4 | staged background never sent | 4 |
| 5 | PUBLISH dim on an untouched draft | 2 |
| 6 | guard result ignored | 5 |
| 7 | draft rules = publish rules | 8 |
| 8 | opacity unclamped | 4 |
| 9 | `onMouseEnter` re-added to the panel | 1 |
| 10 | picker deletes from the wrong vocabulary | 1 |
| 11 | dialog's YES loses `type="button"` | 1 |
| — | frontend control | 875 passed |
| A | public filter dropped | 3 |
| B | drafts not relaxed | 8 |
| C | filter written as `published: true` | 1 (the legacy row) |
| D | `updateProject` back to `findByIdAndUpdate` | 2 |
| E | URL validator disabled | 5 |
| F | `tech` inUse unfiltered | 1 |
| — | backend control | 71 passed |

### Live, dev backend (`portfolio_dev`), 2026-10-03

Title-only form → ADD PROJECT refused (3 fields marked, banner counts 3,
**0 POSTs**) → SAVE AS DRAFT → in the admin list with DRAFT, **absent from
`GET /api/projects`** → EDIT, complete, stage a PNG, slider 35% (`PENDING SAVE`,
preview at 0.35 from the blob) → PUBLISH → public, `src` on
`res.cloudinary.com`, publicId set, opacity 0.35 → home page card renders it at
`opacity: 0.35` → DELETE via the new dialog (focus on CANCEL,
`getAnimations()` = 2) → gone from both lists; **Cloudinary admin API no longer
lists the probe asset**. ⚠️ The delivery URL still answered 200 afterwards — the
CDN cache, and a query string does not bypass it. Ask the admin API, never the
URL.

### Found during recheck

1. **A coordinate click landed on nothing** after the page scrolled under it —
   the PUBLISH that "did nothing". Re-done by element reference; not a defect.
2. **Focus after a refusal read empty in the browser tool** — the documented
   hidden-tab rAF trap; unit tests cover focus.
3. **The owner's nodemon was running during backend mutation testing**, so the
   dev server briefly served each mutant. Verified it restarted (13:55:30)
   after the last restore (13:54:52) before any browser check. ⚠️ Stop the dev
   backend, or check restart time, before mutating backend files.

### Outstanding work added by PF-113

- **PF-115 owes the Blog half of the drafts rule** — SAVE AS DRAFT (title-only
  needs Blog's required fields relaxed for drafts) and REVERT CHANGES on edit.
  Owner asked for this to be remembered explicitly. ✅ **BUILT in PF-115.**
- **Messages delete confirm** → `ConfirmDialog` in PF-115. ✅ **BUILT.**
- **The admin sidebar's SESSION card says "Every change here is written
  straight to the live site."** — untrue since staging and drafts. Copy
  decision for the owner; not changed. ✅ **REWORDED in PF-115** (owner: "if
  you think that need to be changed go ahead") — "Changes go live when you
  press SAVE. Drafts stay hidden.
- ✅ **BUILT 2026-10-14** (row PUBLISH / UNPUBLISH, owner). ~~**No UNPUBLISH for a live project** — not asked for; DELETE exists.~~
- ✅ `useProject` + `getById` **DELETED 2026-10-14**; the route stays (public API). ~~**`useProject` / `GET /api/projects/:id`** remain clientless (now draft-aware).~~

### PF-113 batch 2 — uploads, the FEATURED pill, delivery optimisation (2026-10-03)

Owner follow-ups, folded into PF-113 before commit. Full detail in the report's
"Batch 2" section and in `new mds/E9/Cloudinary-guide-how-your-images-work.pdf`
(a 10-page beginner's guide to the image pipeline and the account, written at
the owner's request).

- **4 MB for every upload, never above** — Vercel's 4.5 MB request cap. Résumé
  5 → 4 MB. One constant pair in `middleware/upload.js`.
- **Browser-side resize** (`utils/resizeImage.js`): ≤ 2400 px, WebP, EXIF
  orientation, JPEG/PNG fallbacks. `mediaFile.prepareFile()` is the one path for
  pick AND drop.
- **Errors inside each card**, not the top banner (the owner never saw them).
- **Drag-and-drop** on portrait, résumé and project background (`DropZone`);
  stray file drops swallowed admin-wide.
- **Delivery `f_auto,q_auto`; nothing at upload** — upload-time `quality`
  INFLATED a 2.88 MB PNG to 3.97 MB; delivery WebP 1.19 MB. Silent failures.
- **Home `★ FEATURED` pill** (owner); solid navy fill in dark after measuring
  2.35:1 over the live photo → 7.9:1.

**Mutation:** 16 more, all killed (frontend control 1,123; backend control 54,
run in a throwaway copy so the owner's nodemon never served a mutant).
**Live:** 19.1 MB → 1.8 MB WebP in 2.3 s, stored 2400×1680 WebP with an
`f_auto,q_auto` URL; drops on all three cards; stray drop cancelled; 4.5 MB PDF
refused inside the card. Probes deleted; Cloudinary confirmed.

**Found during recheck:** an unexpected resize failure would have been an
unhandled rejection (no `catch`) — fixed, mutant 21. Dev rate limit exhausted by
probes (known trap, waited it out).

### Outstanding work added by PF-113 batch 2

- **⚠️ LIGHT THEME UPGRADE — ASK THE OWNER AT THE END OF THE SPRINT PLAN.**
  Owner, 2026-10-03: light mode is hard to read across the home page AND every
  admin panel; wants a whole sprint, discussed separately before any scoping.
  Memory: `project_light_theme_upgrade.md`.
- **Re-upload the two existing project backgrounds** to get the optimised
  `f_auto,q_auto` URL — only new uploads have it. Owner's call, in the admin.
- **Confirm production's Cloudinary keys are the same account** as dev
  (records say added 2026-08-31; Vercel's settings are not visible from here).
- **Cloudinary `samples` demo folder** (~166 MB, 0.16 credits) — optional delete.
- ✅ **ANSWERED 2026-10-14: KEEP both** (badge + caption); the SESSION card was reworded in PF-115. **Open owner questions from PF-113, still unanswered:** keep the background
  block's status badge + `MAX 4 MB` caption (my call, applying PF-112's pattern)?
  And rewrite the sidebar SESSION card's "Every change here is written straight
  to the live site", untrue since staging and drafts?

## Fix — CV downloads with no `.pdf` extension (2026-10-04, not a ticket)

The owner reported that DOWNLOAD CV saved a file named `PC_Gallage` that macOS could
not open as a PDF. The bytes were correct and the name had no extension. Full
mechanism in `silent-failures.md` ("A `raw` Cloudinary asset downloads with NO
EXTENSION").

- **First plan (a `.pdf` public id) was measured wrong before shipping.** Cloudinary
  answered 401 for it on the free plan. The owner chose the proxy over enabling PDF
  delivery in Cloudinary.
- `aboutController.downloadResume` now fetches the stored URL (Cloudinary origin
  only, 10 s timeout) and sends it with `Content-Type: application/pdf`,
  `Content-Disposition` (ASCII `filename` plus RFC 5987 `filename*`) and
  `Cache-Control: no-cache`. If storage fails it returns 502, never a broken file.
  ≤ 4 MB, under Vercel's 4.5 MB response cap.
- **Deleted:** `storage.attachmentUrl` (and its 8 tests) and `downloadUrl` in the
  `PUT /api/about/resume` response. Neither had a consumer.
- Tests: `resume.routes.test.js` GET block rewritten, 9 cases, `fetch` stubbed.
  Four mutants were all killed, with a clean control. Live against `portfolio_dev`:
  200, `application/pdf`, `filename="PC Gallage.pdf"`, bytes identical. **No
  re-upload needed**: the existing file is served correctly.
- ⚠️ Mutants ran in the real tree while the owner's nodemon was watching, against
  the 2026-10-03 rule (use a copy). The restore was verified with `cmp`, and the
  live check ran after it.

**Cloudinary folder review, same day (owner's questions):** `profile` is empty
because no portrait has been uploaded. Logo, hero, default portrait and both blog
photos are **bundled assets**, not Cloudinary, by decision. The two images in
`projects` are the ClearDrive.lk and Personal Portfolio card backgrounds.
**`portfolio/_pf113-probe` is an empty leftover** from PF-113 batch 2's
upload-size measurements. It was not recorded at the time and is safe to delete.
The owner already deleted `samples`.


## PF-114 — Skills panel: editing, level dots, owner-managed sections, drag-and-drop (2026-10-05)

**Report:** `new mds/E9/PF-114-skills-panel-sections-levels-reorder.md`. Full
decisions: `locked-decisions.md` "PF-114".

### Scope as approved, and how it grew
Plan (5 pts → ~8): edit by clicking a chip (level included), ◀ ▶ within a box,
new skills LAST, delete confirm, **no drafts** (owner), level shown on the home
page as dots + legend. Mid-build addendum (owner, approved before code, ~14 pts):
orange dots + 12px legend; owner-managed **sections** (`SkillCategory`), Other
kept, all equal, empty ones hidden on the home page; section delete with three
choices; drag-and-drop, cross-box allowed.

### Built
Backend: `models/SkillCategory.js`, `controllers/skillCategoryController.js`
(lazy defaults, slug keys, case-insensitive names, reorder, three-choice delete,
last-section refusal), `routes/skillCategoryRoutes.js`; `skillController.js`
(append-on-create, 409/400 mapping on update, section existence, `PUT
/api/skills/reorder` reusing the box's own slots); `Skill.category` enum
removed; seed seeds sections first.
Frontend: `utils/skillForm.js`, `hooks/useSkillCategories.js`,
`services/skillCategoryService.js`, `useUpdateSkill`/`useReorderSkills`,
`AdminSkillsPanel.jsx` (rewritten) + `.module.css`, `SkillSectionsCard.jsx`,
`ConfirmDialog` (`confirmTone`/`extra`/`secondary`), `SkillsSection` (sections +
dots + legend), shared admin `.label` dark → `--muted`.

### Tests
Frontend 1802/1802 (82 files). Backend: skills 35, skillCategories 26.
Mutation: 34 mutants across both batches, all killed after M6's dead clause was
deleted; controls clean. Gate numbers in the report.

### Live (portfolio_dev, real Chrome)
Section create → skill add → home page box with 3 dots → DELETE SECTION + 1
SKILL; API back to 6 sections / 26 skills. Real DragEvents with real rects:
same-box and cross-box drops correct, REVERT ORDER clean. Contrast measured
both themes (lowest dot 4.02, lowest admin text 5.55 light / 7.00 dark).

### Found during recheck
jsdom has no DragEvent (vacuous "before" tests); section × specificity tie;
dead `!categoryChanged` clause (M6); misclick could discard an unsaved drag;
non-existent `--accRGB`; admin field labels 4.15 in dark (all panels).
Process: mutation harness stacked mutants (zsh word-splitting) — reversed and
control-proven; backend mutants ran in the watched tree (breaking the
2026-10-03 rule) — final state proved by cmp + forced reload + live API.

### Outstanding work added by PF-114
- ~~**Skills panel at phone width — UNVERIFIED** (window would not resize).
  PF-117.~~ ✅ **MEASURED in PF-117** (iframe harness, 320–1280): clean apart
  from the shared fixes (dark `×` contrast, tap area).
- ~~**Disabled primary buttons keep their glow** (shared `.btnPrimary:disabled`,
  0.72 opacity) — reads as lit. Owner question, every panel.~~ ✅ **FIXED in
  PF-117** (owner: drop the glow).
- Seeded levels 11 beginner / 15 intermediate / 0 advanced — owner content.
- Native DnD is pointer-only; keyboard/touch path is the edit card's arrows +
  Category dropdown (cross-box via dropdown). Accepted, recorded.

## Faster dev loop — Part A of the automation project (2026-10-05, no Jira ticket — owner decision)

**Built:** in-memory MongoDB for the backend suite (`mongodb-memory-server`
10.4.3, MongoDB 7.0.14), one database per parallel worker; `--runInBand`
removed from `test`/`test:coverage`; `test:atlas` added for an explicit real-
server run; `frontend npm run check`. Gate rule rewritten (CLAUDE.md "The gate",
`locked-decisions.md`).

**Measured:** backend 585/585 in **73 s** (first run, includes the one-off
binary download), **63 s** warm, coverage **64 s** (was ~10 min each, against
Atlas). Frontend `check` (lint + coverage + build) **15 s**. Control: one broken
assertion → red (2 failed). Probe: connected to `127.0.0.1/portfolio_test_1`
while `.env` named Atlas `portfolio_dev`. Three parallel full runs green — a
shared database would have broken them through cross-file wipes.

### Outstanding found here
- **`npm audit --audit-level=high` FAILS on the committed backend lockfile** —
  3 high in `braces` (GHSA-vfj7-8cjw-p6xm) via `nodemon → chokidar`, dev-only,
  never shipped. Present BEFORE this change (audited the committed lockfile in
  a scratch copy). The sprint branch's CI `audit` job will be red until nodemon's
  chain updates or `braces` is overridden — exactly a Dependabot job.

### ✅ `braces` audit failure FIXED (2026-10-05) — nodemon removed
The advisory has **no patched version** (`braces <= 3.0.3`, `first_patched_version:
null`), so no update could ever fix it. Its only path was `nodemon → chokidar →
braces`, a dev-only restart tool. Replaced by Node's built-in `node --watch`
(Node ≥ 20.13; we run 20.20). `npm audit --audit-level=high` → **0
vulnerabilities**, both packages, all and production-only. Verified live: a
`--watch` server on :5099 restarted on a file touch and answered healthy after.
Backend 585/585. The sprint branch's CI `Security - Dependency Audit` job (red
since at least `85f6529`) should go green on the next push.

## The automation project — bots, auto-merge, branching (2026-10-05, no Jira ticket — owner decision)

**Owner's goal:** industry-standard practice, learned hands-on (interview prep);
PDF teaching guide to `new mds/` (owner adding content requests first).

**Shipped to `master` (all squash-merged, all CI green):**
- **#8** bots: dependabot.yml (split groups), codeql.yml, PR template,
  smoke-test.js, dependabot-automerge.yml, health-check.yml, claude.yml.
- **#19** industry-typical auto-merge policy (live-site split patch/minor).
- **#22** Claude bot removed (owner). **#23** build tools treated as live-site
  (needed close/reopen — CI event never fired; see silent-failures).
- Auto-merged by the bot: **#9** backend-dev-tools (jest, supertest), **#10**
  frontend-dev-tools (incl. vite 8.0 → 8.3). Live site verified healthy after.

**On the sprint branch:** `3e6a3be` nodemon → `node --watch` (braces has no
patched version) → audit 0, CI green again; `b15b42b` merge of `master` (bot
files + tool bumps; lockfiles regenerated; fast gate green; CI 7/7 incl. E2E).

**Owner did (taught step by step):** deleted 12 merged branches (5 local `-d`,
7 remote `--delete`), worktree create/remove, first PRs, squash merges, flipped
auto-merge / Dependabot alerts / security updates / auto-delete branches,
notification tuning, dropped the `test` + `portfolio_test` databases (verified
unused first; cluster now dev/e2e/prod).

**Verified:** health bot first run (manual dispatch) green — 4/4 smoke checks;
decision script tested 14 + 5 cases against the real workflow text; actionlint
clean.

### Outstanding from the automation project
- **Dependabot PRs open against OLD master** — leave until PF-121, then the
  wave: #13 dotenv 18 (major, green), #17 jest-dom 7, #18 axios 1.20 (security),
  #21 frontend-site-minor, #24–#27 major Actions upgrades.
- **Genuinely failing, follow-up ticket after PF-121:** #15 jsdom 30, #16 vitest
  5 (majors — frontend tests break), #20 backend-site-minor (backend tests
  "buffering timed out" — a DB-library update; investigate before merging).
- **`deploy.yml` not on master** — arrives with Sprint 14. ~~production migrations
  still need `migrate:baseline` once~~ — ⚠️ **WRONG, see PF-126 above: NEVER
  baseline production** (006/007 never ran there). Corrected 2026-10-12, when
  this stale line misled the PF-119 plan; as of that date no `migrate:status`
  output for `portfolio_prod` exists on record. Path: status → dry → real
  `migrate`. PF-119's migration 009 must be APPLIED, never baselined.
- **Security tab ~69 items** (CodeQL first scan + 37 Dependabot alerts, mostly
  about old master) — triage after the sprint merge.
- **No Jira ticket** for this work (owner decision). Owner's teaching material:
  `new mds/Automation-and-CI-CD-Handbook.pdf` (77 pp) and the session record
  `new mds/E9/2026-10-05-session-PF-114-and-automation.md`.

## PF-115 — Blog + Messages panels: Phase 2, Blog drafts + REVERT, Messages star/search/filters (2026-10-07)

**Report:** `new mds/E9/PF-115-blog-messages-panels-drafts.md`. Decisions:
`locked-decisions.md` "PF-115".

### Scope as approved, and how it grew
Plan: restyle both panels; the Blog half of the drafts rule (SAVE AS DRAFT,
title-only) and REVERT CHANGES on edit; SAVE dim until dirty; Messages delete
confirm. Owner decisions at planning: the "Publish immediately" checkbox is
REPLACED by Projects' buttons; a list-row PUBLISH on an incomplete draft opens
the editor marked and sends nothing; the SESSION card copy reworded. Added during
planning (owner, before code): Messages STAR, SEARCH (AND, highlighted) and
ALL · UNREAD · STARRED filters. ~11 pts, not 5.

### Built
Backend: `Blog.js` — excerpt / section heading / section body rules apply only
when `published === true`; NEW `sections` path validator "a published post needs
a body" (was ONLY in `blogRules`, which `togglePublish` never runs — an empty
draft would have gone live from the list row with a 200). `blogController.js` —
`blogRules` skip content rules unless `req.body.published === true`;
`togglePublish` maps ValidationError/CastError to 400 (was a 500 — no global
mapping). `Contact.starred` + `PATCH /api/contact/:id/star` (explicit value,
`isBoolean({strict})`, protect first).
Frontend: `AdminBlogPanel.jsx` rewritten (Projects' derived-form structure:
`draft ?? postToForm(saved)`), NEW `.module.css`; `blogForm.js` `isPostDirty`
(compares the FORM, so "+ ADD SECTION" is dirty) and draft rules in `formErrors`;
paragraph/bullet inputs named. `AdminMessagesPanel.jsx` rewritten, NEW
`.module.css`; NEW `utils/messageSearch.js`; `useStarMessage` (invalidates the
list only, not DASHBOARD_KEY); `contactService.star`. `AdminLayout` SESSION copy.
`VocabularyPicker.module.css` caption dark → `--muted`. `adminFoundation.test.js`
registers both sheets + both JSX files. `e2e/admin.spec.js` heading `New post`.

### Tests (real numbers in the report)
Frontend fast gate green (83 files, 1887 tests, before the last CSS-only fix —
re-run at hand-off). Backend 35 suites / 607, branch 72.67%. Mutation: 9 frontend
+ 8 backend mutants, all killed; controls clean. E2E 74/75 — the one failure is
`footer.spec.js:131`, see Outstanding.

### Found during recheck
- **The tag picker's caption measured 4.30 in DARK** (PF-113's component, now in
  the Blog editor) — fixed with PF-91's substitution.
- **The probe's `[class*="module__hint"]` matched the PICKER's caption, not the
  Blog hint** — the documented substring-selector trap, again.
- **A filter pill read "wrong" mid-transition** — computed style during the 0.2s
  fade reports the old value; settled values were correct.
- **zsh did not word-split `$T`** in the backend mutation harness, so five
  mutants ran against NO test file and printed nothing — rerun with literal
  paths (all killed). Same trap PF-114 recorded.
- Playwright's Chromium was missing after the master sync (`npx playwright
  install chromium`) — every E2E "failed" without launching a browser.

### Outstanding work added by PF-115
- ✅ **FIXED in PF-118** (test raced the API data; see entry). **`e2e/footer.spec.js:131` now fails 5/5 IN ISOLATION** — on clean `HEAD`
  too (worktree control), so not PF-115. Recorded as a load-sensitive flake
  (9/9 in isolation, 2026-09-07); it is now deterministic. Likely the Chromium
  153 / dependency bumps from the master sync. Needs its own fix ticket.
- ✅ **FIXED in PF-118** (`refreshDashboard` cancels first). **Dashboard counts stay stale if a mutation lands during the shell's FIRST
  stats fetch** — TanStack dedupes an invalidation into an in-flight initial
  fetch, so the old answer wins until staleTime (5 min). Measured: draft saved
  ~1s after login against Atlas → `0 DRAFT`; after the first fetch landed →
  `1 DRAFT`. Every panel, pre-existing; a human rarely saves that fast.
- `portfolio_e2e.contacts` gained ~20 probe rows (same growth as the contact spec).
- The Messages panel has no pagination; search is client-side over every row.
  Fine at 100s of messages; revisit if it reaches thousands.

---

## PF-116 — Phase 1 cutover: `global.css`'s Phase 1 layer deleted, font cutover (2026-10-08)

**Report:** `new mds/E9/PF-116-phase1-cutover.md`. Decisions:
`locked-decisions.md` "PF-116".

### Scope as approved — and why it was smaller than planned
The sprint plan listed `.glass` ×13, `.btn-outline` ×9, `.btn-primary` ×6,
`.skeleton` ×6 and ~14 danger literals. **Measured at planning (2026-10-08):**
every one of those was already at ZERO except ONE file — `ErrorBoundary.jsx`
(`var(--text-muted)`, `className="btn-outline"`, three red literals). PF-107 →
PF-115 had cleared admin. The light palette the plan said to transcribe was
already in `tokens.css` (`--ok` stays PF-91's `#0B6446`). ~4 pts of real work.
Owner decisions at planning: **keep `line-height: 1.6`** on body (the prototype
sets none; Tailwind preflight would give 1.5); **delete `--acc2`/`--acc2rgb`**;
**title → `Parindra Gallage — Full-Stack Developer`**.

### Built
- `global.css` — now Tailwind's entry point only: `@import`, `@source not` ×2,
  `@theme`, `html { -webkit-text-size-adjust }` and the html/body overflow split
  (the sticky measurements moved onto that rule). Deleted: `:root`, the `*`
  reset (Tailwind preflight does it), the html smooth-scroll half, the body
  font/colour/background/noise, `::selection`, scrollbar, every global utility
  class, six keyframes, the mobile `@media`, the `@supports` block.
- `tokens.css` — body gains `font-family: var(--font-body)` + `line-height: 1.6`;
  `--acc2`/`--acc2rgb` removed from both themes; three stale cutover comments
  rewritten. `ThemeToggle.module.css` comment likewise.
- `index.html` — title; `family=Inter…` dropped from the Google Fonts request.
- `ErrorBoundary.jsx` + NEW `ErrorBoundary.module.css` — inline styles gone;
  reuses `/blog`'s error panel (`.empty`/`.emptyHeading`/`.emptyBody`/
  `.resetButton`), heading `--danger`, detail `--muted`, `.bannerError`'s ring,
  `type="button"`, `role="alert"`, label `TRY AGAIN`.
- Tests: `cutover.test.js` +3 PF-116 describes (14 cases, postcss/comment-strip);
  `adminFoundation.test.js` "token list not stale" INVERTED (its source block
  no longer exists); `tokens.test.js` drops `--acc2`, adds an absence case;
  `ErrorBoundary.test.jsx` +3; `e2e/homepage.spec.js` exact title.

### Measured before deleting (Playwright, 20 route×theme pairs, admin via stubbed auth)
- body `background-image` was ALREADY `none` — tokens.css's `background`
  shorthand had been cancelling the Phase 1 noise since PF-67.
- `blink` / `shimmer` were defined twice with IDENTICAL bodies — deletion a no-op.
- **Inter was inherited by real text on every route** — home 23 elements, /blog
  16, a post 20, login 1, admin shell 3, About 30, Skills 17, Projects 9, Blog
  6, Messages 5: section body copy, excerpts, the reading view, footer bio +
  links, admin card titles/notes/icon buttons. **After: 0 on all 20.** This is
  the cutover's whole visible effect; line-height unchanged at 25.6px.

### Tests (real numbers in the report)
Frontend fast gate green: 83 files / 1900 tests, lint 0, build OK. Backend 35
suites / 607. Mutation: 12 mutants, all killed, control green before and after,
tree `cmp`-identical to the snapshot. E2E 74/75 — the one failure is
`footer.spec.js:131` (Outstanding, pre-existing). Built CSS: zero matches for
every deleted name, `Inter`, `--acc2`.

### Found during recheck
- **The dev backend's rate limiter blanked a probe screenshot** ("THAT NOTE IS
  NOT HERE", empty ELSEWHERE column) after ~100 probe requests — the documented
  trap. Re-run after the window reset rendered correctly.
- **The sticky probe first measured the wrong element** — the stretching
  `<aside>` rail (−170 by design) instead of `.sidebarInner`. Correct target:
  header 0, inner 67 at scrollY 1800.
- **A malformed `skills` payload did NOT trip the boundary** — the section
  tolerates it. A render-time throw (an object as a React child) did.
- The Chrome extension was not connected; every browser check ran through the
  repo's Playwright from a scratch script instead.

### Outstanding work added by PF-116
- ✅ **FIXED 2026-10-14 (leftovers batch: refetch, then re-render).** **ErrorBoundary's TRY AGAIN cannot recover from a bad CACHED payload** — reset
  re-renders from TanStack's cache and throws again until staleTime. Same as the
  Phase 1 fallback; recovering would mean resetting the query too (a
  `QueryErrorResetBoundary`-style change). Not a regression.
- Stale comments in `Hero`/`About`/`SkillsSection.module.css` still describe the
  `[id] scroll-margin` rule "until global.css is trimmed at cutover"; that rule
  went in PF-89 and the `section.x` qualifiers are harmless. Left alone.



---

## PF-117 — Admin responsive + state audit, both themes (2026-10-11)

**Report:** `new mds/E9/PF-117-admin-responsive-state-audit.md`. Decisions:
`locked-decisions.md` "PF-117". Traps: `silent-failures.md` "PF-117".

### Owner decisions at planning (2026-10-11)
- **Light theme:** fix every light BUG now; UPGRADES only with approval; the
  full light restoration is a POST-LAUNCH maintenance project (after the custom
  domain). Dark is `DEFAULT_THEME` and the OS preference is ignored, so light is
  opt-in. Suggested first ticket of that project: Playwright `toHaveScreenshot`
  baselines in both themes.
- **Disabled SAVE:** drop the glow. **Mobile nav strip:** keep unless a measured
  defect (one was found and fixed in place; no drawer).
- **Tap targets:** fix the AA (<24px) failures INVISIBLY; keep 36–42px buttons.
- **Error state:** mockup first → owner revised: shorter wording, RETRY on its
  OWN line on a phone, and a RETRY that fails again must SAY so.

### How it was measured
Chrome window would not go below 1141px (PF-114's blocker) → **same-origin
iframe harness** at exact widths 320/375/768/899/900/1280; control: `innerWidth`
and `matchMedia('(max-width: 899px)')` read 320/true … 899/true, 900/false.
One clean load per theme, then the iframe RESIZED in place (reloading per width
blew the 100/15-min limiter — 429 mid-sweep). Probe per cell: container
overflow (not document), off-right leaves, `elementFromPoint` hit-tests, untyped
buttons, contrast vs the first opaque ancestor (gradient/outline text excluded),
<44px targets. States: loading (backend SIGSTOP), failed load (backend killed),
editing, dirty, refused save, confirm dialog, disabled SAVE, login (refresh
token stashed in a page variable, restored byte-identical), reduced motion.
**Zero untyped buttons in any state; zero write requests from any probe.**

### Found → fixed
| # | Defect (measured) | Fix |
|---|---|---|
| 1 | **Failed load = empty state.** Projects/Skills/Blog/Messages: "No … yet. Add one above.", counts (0). **About: an EMPTY, EDITABLE profile** (every field `""`, no alert) — type one field, SAVE after the server returns, blanks overwrite the real profile | NEW `components/admin/LoadError.jsx` in 5 panels + Overview (its inline banner deleted). Condition is `isError && data === undefined` — a failed BACKGROUND refetch keeps good data. About: `if (about === undefined) return <LoadError/>`, no form |
| 2 | **Row collapse:** `.rowBody { flex: 1 }` (basis 0) never wrapped — Blog title column **5px at 375** with UNPUBLISH/EDIT/DELETE painted over title + badge; Projects 63px at 320 | `.rowBody flex: 1 1 200px`; `.rowActions max-width: 100%` → 210px |
| 3 | About + Projects 8px past the right edge at 320 (card border cut) — `min-width: 220px` set the grid track minimum | `min(220px, 100%)` on `.mediaBody` / `.bgBody` |
| 4 | Messages 10px wider than 320 — 210px unbreakable address | `.email { overflow-wrap: anywhere }` |
| 5 | Strip: "+ NEW POST" → Blog, strip at scrollLeft 0, active item off-screen (748px of nav in 312) | `AdminLayout` effect nudges `scrollLeft` (not `scrollIntoView` — it scrolls/animates the page); no-op when the row does not overflow |
| 6 | DARK AA: `--muted2` on tinted cards 3.83–4.42 (`.btnIcon`, `.badgeMuted`, `.emptyState`, `.rowMeta`, About `.mediaMeta`/`.thumbEmpty`/`.bioNo`, VocabularyPicker `.remove`) | PF-91 substitution, dark-scoped (0,2,1); `.btnIcon:not(:hover)` and `.chip:not(.chipOn) > .remove:not(:hover)` so hover red / picked-chip ink survive |
| 7 | Disabled SAVE kept its amber glow (`opacity .72` + `box-shadow`) | `box-shadow: none` on `.btnPrimary:disabled` |
| 8 | `×` buttons 12×15 (AA 2.5.8 needs 24) | `.btnIcon::before { inset: -6px }` → 24×27 tap area, glyph unchanged; hit at 5px outside on all 4 sides, control misses at 9px |
| 9 | "All projects (0)" / "All skills (0)" / "ALL 0" while loading or failed | count rendered only when loaded |

**Light theme: ZERO AA failures** on any surface/state. Only disabled controls
(WCAG-exempt) read 2.79–3.52. Light's readability is an UPGRADE question.

### Checked and fine
Overview at every width; login page at every width (its outline "sign in" and
clipped sheen are by design); header blur (see silent-failures: iframe capture);
Skills `.dropBox` 6px overhang is deliberate (`margin:-6px`); refused save at 320
both themes (banner, marks, focus, no request); ConfirmDialog focus on CANCEL;
About dirty → REVERT; reduced motion applies (`1e-05s`, 1 iteration).

### Verification
Live after fixes, both themes, 320: zero container overflow on all 6 panels, zero
dark/light AA failures, strip brings Blog into view (`scrollLeft 297`), disabled
SAVE `box-shadow: none`. Built bundle grepped for every fix (minifier writes
`flex:200px`). Tests: frontend **1931** (84 files) incl. LoadError ×4, panel
failed-load pairs ×12, strip ×3, Overview +1, `mobile.test.js` +7 PF-117 cases;
backend **607**. **22 mutants, 22 killed**, each restored byte-identical (`cmp`).

### Outstanding work added by PF-117
- **Login form has no `noValidate`/JS validation** — relies on the native bubble.
  Left for **PF-119**, which replaces this form with Google sign-in.
- **`admin.module.css` is emitted several times in the production CSS** (once per
  module that `composes` from it; identical copies) — bloat, and the same
  mechanism that made dev HMR serve STALE copies mid-ticket. Pre-existing.
- Tap targets 36–42px (above AA, under AAA 44) kept by owner decision.
- `ProtectedRoute`'s session-check banner keeps its own RETRY (auth, not data) —
  not converted to `LoadError` deliberately.
- Light-theme upgrade list: none built; disabled controls 2.79–3.52 are the only
  sub-4.5 light readings.

---

## PF-118 — Admin ↔ public-site parity audit, wiring, leftovers (2026-10-12)

**Report:** `new mds/E9/PF-118-parity-audit-and-wiring.md` — **the field matrix lives
there** (every model field × panel / sent / API / site). Decisions: `locked-decisions.md`
"PF-118". Traps: `silent-failures.md` "PF-118".

### Owner decisions at planning (2026-10-12)
- Wire ALL four offered: footer band follows availability; Contact intro leads with the
  availability note; `timezone` field; `heroIntro` + `footerBio` fields. **Rule: one field
  drives EVERY render site** (timezone → Contact AND footer status).
- `publishedAt` control: **leave it** (known gap). Name/title stay literal.
- Leftovers: `footer.spec.js:131`, fresh About defaults, dashboard stale counts, `SEPT`→`SEP`.

### Built
- `About.js`: `timezone` / `heroIntro` / `footerBio`, defaults = the literals they
  replaced (non-lean `findOne` hydrates them — **no migration**, confirmed live); `bio`
  default = site copy; `stats` default = seed's four (both factories). A STORED `[]` is
  never refilled.
- `aboutController.js`: rules for location ≤80, note ≤160, timezone ≤20, two copy ≤300 —
  `isString()` FIRST (an array passes `isLength` element-wise; mutation-proven).
- `aboutForm.js`: `TEXT_LIMITS`, timezone in `BASIC_FIELDS`, new `COPY_FIELDS`, all three
  functions, length courtesy errors in on-screen order. Panel: "Site copy" card.
- `Footer.jsx`: band = `MARQUEE_OPEN` (70.7s) / `MARQUEE_BUILDING` (**67.1s**, 373.1px
  measured → 50.04 px/s live); blurb; status `{place}{timezone && ' · …'}`.
- `ContactSection.jsx`: intro = note-as-sentence + literal rest, sentence hidden while
  unavailable; location line uses timezone. `HeroSection.jsx`: intro from the field.
- `blogMeta.js`: month token trimmed to 3 letters (kept `toLocaleDateString` so the
  locale-spy test stays meaningful).
- `useDashboardStats.js`: `refreshDashboard(qc)` = cancel → invalidate; 11 call sites in 5
  hooks.
- `footer.spec.js:131`: re-scroll until `[data-footer-bottom]` is in view.

### Gate
Frontend `check`: lint clean, **84 files / 1982 tests**, 95.22 / 91.07 / 90.5 / 96.61,
build ✓. Backend `test:coverage`: **35 / 637**, branch **72.67**. E2E **75 passed**, 0
flaky. `footer.spec.js:131` 5/5 (was 0/3). Mutation: **17/17 killed** (12 frontend, 5
backend in a scratch copy), controls clean.

### Live (dev, real UI)
Two probe rounds through the panel, every render site matched the API, incl. blank timezone
(no dangling `·`) and unavailable (band/badge/row CURRENTLY BUILDING, Contact sentence gone).
Restored through the panel and verified field by field. Light theme checked on the new card.

### PF-118 batch 2 — timezone dropdown, data router, unsaved-changes guard (2026-10-12)

Owner, after batch 1 was committed (`27b4cd2`, `993b40c`, `45f6b51`): a timezone
typed by hand invites typos; and a mis-click on another panel silently throws away
unsaved work. Folded into PF-118 by owner choice. Report: same file, "Batch 2".

- **Timezone = IANA place** from a dropdown; `utils/timezone.js` (frontend:
  `timezoneLabel`, `timezoneGroups`, `isTimeZone`) and `backend/src/utils/timeZone.js`
  (`isTimeZone`, used by the model validator AND the route rule). Default
  `'Asia/Colombo'`. Legacy free text renders verbatim, shows as "(old value — pick a
  place)", SAVE refuses it. No migration: the only stored legacy value was dev's,
  repaired through the panel during verification.
- **Router:** `App.jsx` → `createBrowserRouter`, one catch-all route around the
  unchanged layout. Full E2E 75/75 on the swap alone.
- **Guard:** `UnsavedChangesContext.js`, `UnsavedChangesProvider.jsx` (in AdminPage),
  `hooks/useUnsavedChanges.js` (`useUnsavedChanges`, `useRequestLeave`). Panels'
  `submit`/`save` now resolve true/false. ConfirmDialog gained `cancelLabel`,
  `confirmTone: 'primary'`, `onConfirm: null`. AdminLayout guards sidebar + both
  SIGN OUTs (before the server call). Projects/Blog/Skills guard their record
  switches. `src/test/renderWithGuard.jsx` for tests.
- **Gate:** frontend `check` 86 files / **2043**, 95.45 / 91.16 / 91.02 / 96.74,
  build ✓; backend **36 / 661**, branch **72.91**; E2E **78 passed** (3 new, in
  `admin.spec.js` because of the credential-scan allowlist). Mutation: **20 killed**,
  1 equivalent (jsdom `returnValue`), after 3 survivors drove new tests (hash link,
  sidebar, sign-out).
- **Live:** dropdown 420 options / 10 groups; legacy value shown and refused; dialog
  SAVE PROFILE saved `Asia/Colombo` then switched to Skills; public shows UTC+5:30;
  dialog at 320px light fits (buttons stack), no overflow. Chrome measured to
  ACCEPT `+05:30` as a timeZone — the shape check is live protection.

### Outstanding work added by PF-118
- **→ PF-120:** `POST /api/upload` + `PATCH /api/about/availability` have no client;
  `PUT /api/blog/:id` skips `blogRules` (raw API can set `publishedAt`/`views`/`slug`);
  `backgroundImage.publicId` is in the PUBLIC projects response (confirmed live);
  `GET /api/blog/:slug` still returns deprecated `content`.
- Known gaps (recorded, not tickets) — ✅ 2026-10-14 BUILT: mark-unread, hero portrait upload, `og:` meta (title/description; url/image after the domain); `useProject` deleted. Still open: no `publishedAt` control (owner: leave); ~~no
  mark-unread;~~ `useProject` clientless; `Vocabulary.order` never written; `hasAvatar`
  unread; hero portrait not uploadable; tech chips / role pills / hero marquee literal; no
  `og:` meta.
- Dev's About now STORES heroIntro/footerBio equal to their defaults (were absent) and
  timezone `Asia/Colombo` (batch 2) — renders identically.
- Batch 2 known limits: Back across DOCUMENTS gets the browser's native prompt, not
  the dialog; a session expiring mid-edit is held by the same dialog, not handled
  specially. Three-button dialog wraps KEEP EDITING to a second row at desktop width
  (existing card width) — reads fine, flagged in case the owner wants it wider.
- The PostCSS "did not pass the `from` option" build warning is pre-existing (clean HEAD
  prints it too).
- Dev has no drafts right now, so a live "no drafts served" check is not discriminating —
  the backend suites are the guard.

---

## PF-119 — Google sign-in, two admin login addresses, PF-122 absorbed (2026-10-12)

**Report:** `new mds/E9/PF-119-google-sign-in.md`. Branch `sprint-14-admin_page_rebuild`.

### Owner decisions (2026-10-12)

- **Flow:** server-side redirect, OAuth 2.0 authorization code + **PKCE**, code
  exchanged on the backend with the client secret; the SPA gets a **one-time
  handoff** (PF-108 predicted it: Bearer transport cannot ride a redirect).
- **Button:** site-styled `CONTINUE WITH GOOGLE` + `— OR —`, ABOVE the
  unchanged password form. Prototype has no Google door — recorded in
  locked-decisions.
- **Addresses:** site/customer mail = `pcgallege@gmail.com` ONLY; admin login =
  `pcgallege@gmail.com` AND `parindrachameekara@gmail.com`, by Google AND
  password, both full admin; the old demo address removed everywhere
  ("forget about it"). The personal address remains the owner's account on the
  services (Atlas, Vercel, Cloudinary, GitHub).
- **PF-122 absorbed** (public address swap + its data half).
- Prototype: owner says it is ~2 months stale and "we are far beyond" it —
  `docs/design/` left untouched; its emails are not targets.

### Built

| Piece | Where |
| --- | --- |
| `GET /api/auth/google/start` → 302 to Google (state, nonce, S256 challenge, `openid email`, `select_account`); `pf_oauth` binding cookie httpOnly/Lax/`Path=/api/auth/google`/10 min | `controllers/authController.js` |
| `GET /api/auth/google/callback` → single-use flow, cookie check, code exchange + verification, binding, 60 s handoff in the FRAGMENT; every failure → `/admin/login#google_error=<cancelled\|expired\|failed\|not_allowed\|unavailable>` | same |
| `POST /api/auth/google/exchange` → `issueSession` + the SAME `sessionPayload` as password login, plus `returnTo` | same |
| Google boundary: `createPkce`, `buildAuthUrl`, `verifyCode` (library `verifyIdToken` + our nonce + `email_verified === true`) | `services/googleAuth.js` (new) |
| `OAuthFlow` model — flow phase (10 min) and handoff phase (60 s), hashes only, TTL index | `models/OAuthFlow.js` (new) |
| `User.loginEmails[]`, `User.googleIdentities[{sub,email}]` (`select: false`), `findByLoginEmail` (BOTH doors use it), alias ≠ primary | `models/User.js` |
| `googleLimiter` 30/15 min, shared by the three routes, live under test | `middleware/rateLimiter.js` |
| Migration **009** — the one admin → `pcgallege` + `loginEmails [personal]`, whatever it was; REFUSES with 2+ Users | `migrations/009-admin-accounts.js` |
| Migration **010** — `About.email` old personal → pcgallege ONLY if unchanged (SKIP otherwise) | `migrations/010-about-public-email.js` |
| Login page: Google link, OR divider, busy `role="status"`, fragment read once + wiped, StrictMode-proof ref, `noValidate`, placeholder `you@example.com` | `pages/AdminLoginPage.jsx` + `.module.css` |
| `googleErrorMessage`, `googleExchangeErrorMessage` (a 401 there is a spent handoff, never "invalid password") | `utils/loginError.js` |
| `googleStartUrl`, `googleExchange` | `services/authService.js` |
| `/auth/google/exchange` added to `AUTH_PATHS` (no silent refresh on its 401) | `services/api.js` |
| Public address → pcgallege: About default, seed, Contact fallback, About section fallback, 5 test files; seed admin = the pair (SEED_ADMIN_EMAIL override removed) | various |
| E2E: start redirect parameters; `#google_error` banner. CI e2e + `.env.e2e.example` get PLACEHOLDER Google values | `e2e/admin.spec.js`, `ci.yml` |

### Deviations from the approved ticket, each said at the time

- `googleLimiter` is **30**, not 20: one sign-in costs three requests.
- `safeReturnTo`'s `//` and `\` clauses DELETED after mutation testing — the
  anchored `/^\/admin(?:[/?#]|$)/` already rejects everything they caught; the
  value only reaches the SPA's `navigate()`.
- `findByLoginEmail`'s `.trim().toLowerCase()` DELETED — Mongoose runs the
  schema setters on query values (control: removing `lowercase` from the
  schema fails 2 tests).

### Verification

- Backend `test:coverage`: **41 suites, 728 tests** green; frontend `check`: lint 0,
  **87 files, 2079 tests**, build ✓. New backend files
  `google.auth.test.js` (47), `auth.loginEmails.test.js`, `googleLimiter.test.js`,
  `009-…`, `010-…`. ID tokens SIGNED with a throwaway RSA key injected into the
  library's certificate cache — `verifyIdToken` runs for real; only `getToken`
  (the network call) is stubbed.
- Mutation: backend **26/28** killed (2 survivors = the dead code above,
  deleted), frontend **12/12**.
- E2E full run 79 passed + 1 failed → fixed (see silent-failures: `page.route`
  never sees a redirect hop); `admin.spec.js` 13/13.
- Migrations 009 + 010 run for real against `portfolio_e2e` (old shape):
  dry run SAW the admin, real run updated, rerun `✅ OK`.
- Real browser: login page dark + light, `#google_error` banner, fragment wiped.
- **Not covered by automation:** Google's consent screen and a real callback —
  the owner's manual round trip, dev then production.

### ⚠️ Production order (in the report too)

**NEVER `migrate:baseline` production** (PF-126). `migrate:status` against
`portfolio_prod` → `migrate:dry` → real `migrate`. **009 must be APPLIED before
the Google client is enabled in production** — baselined, prod keeps its old
admin address and every Google sign-in is refused (the server logs
`has migration 009 run?`). After: `migrate:status` shows 009 WITH A DATE.

### Outstanding

- Owner: Google Cloud project + OAuth client (redirect URIs
  `http://localhost:5050/api/auth/google/callback` + production), test users
  both addresses, `GOOGLE_*` + `FRONTEND_URL` in `backend/.env` and Vercel.
- Without `FRONTEND_URL` the start route answers a bare JSON 503 (fails
  closed; nowhere to redirect). Set it everywhere.
- The `pf_oauth` cookie is FIRST-party on the API host — expected to survive
  Vercel + Safari, but **measure it** on the deployed site (PF-108 measured the
  cross-site case dead, which this is not).
- Local `backend/.env.e2e` needs the four placeholder Google lines from
  `.env.e2e.example` (CI already has them).
- → PF-120: the callback's query string (code, state) appears in morgan's access
  log — single-use and PKCE-bound, standard for OAuth; review there.

---

## PF-119 follow-up fix — signed-in address + live counts (2026-10-13)

Owner, after testing PF-119 locally (all four doors work; dev DB got 009/010
via `status → dry → migrate`, 009 dated 2026-10-13 08:02 — the cause of the
first `not_allowed` for the second address was simply 009 not yet applied):

1. **Panel shows the address used.** `Session.signedInAs` (optional, no
   migration); `issueSession(user, family, signedInAs)`, `rotateSession`
   copies it; `login` records the STORED spelling that matched; Google stores
   `identity.email` on the handoff row (`OAuthFlow.signedInAs`) and the
   exchange passes it on. `getMe` reads the family's live session and returns
   `signedInAs` only while it is still one of the account's addresses.
   `AdminLayout`: `shownEmail = me?.signedInAs ?? me?.email` → header + footer.
2. **Live counts.** Admin mutations already called `refreshDashboard` (PF-110);
   the gap was changes from OUTSIDE the tab (a visitor's message) — app
   default `refetchOnWindowFocus: false`, no poll, shell never remounts →
   stale until reload. `useDashboardStats`: `refetchInterval` 60 s
   (`STATS_POLL_MS`) + `refetchOnWindowFocus: true`. `useMessages` invalidates
   the list when the stats' `messages` total changes (first answer = baseline,
   cached or not).

Tests: backend `auth.signedInAs.test.js` (6) + one Google case; frontend
`AdminLayout` (header+footer show the used address), `useDashboardStats`
(poll at 60 s not before, focus, list follows the total, no refetch on a
cached mount or same total). Gates: backend 42 suites / 735 tests; frontend
87 files / 2085 tests, lint 0, build OK; E2E `admin.spec.js` 13/13.
Mutation: backend 4/4 killed (fallback guard, rotation carry, raw typed
address, Google address not recorded); frontend 10/10 after fixes — a
`seen !== total` comparison survived (dead: the effect only re-runs when
`total` changes) and was deleted; its replacement first refetched on a
CACHED mount (caught by a new test) and was fixed.
Browser round trip (sign in as each address; a contact message from another
tab) left to the owner — needs a real sign-in.
Owner's browser check (2026-10-13): both fixes work; the header CUT the
second address (`parindrachameekara@gmail…`) — `.email` had `max-width: 26ch`
(our own PF-107 value, not the prototype's) and the address is 28. Replaced by
`min-width: 0`: whole when it fits, ellipsis only when the row runs out.

## PF-120 — Security review and hardening (2026-10-13)

Review of the admin surface after PF-108 (sessions), PF-111 (media) and PF-119
(Google). Trace read-only first; every finding MEASURED (production probed with
`curl`, reproductions in supertest) before a fix. `/security-review` sub-task over
the whole branch diff: no vulnerability ≥ 8/10; it surfaced F8 below.

**Verified clean (measured, no change).** Every mutating route runs `protect`
first (PF-112 had fixed `aboutRoutes:16`; all 11 route files grepped). Production:
`/api/health` → `env: production`, global limiter live (`ratelimit-*` headers),
dev-port CORS range refused. Spoofed `X-Forwarded-For` / `X-Real-IP` open NO new
limiter bucket (remaining 97→93 over 5 requests) — `trust proxy 1` is right on
Vercel. API helmet headers live. Session core + Google flow re-read: hashed refresh
tokens, atomic rotation claim, family revoke on reuse, PKCE/state/binding
cookie/hashed nonce/`email_verified === true`/pinned `aud`/first-`sub` binding,
anchored `returnTo`, single-use fragment handoff. Blog `?q=`/`?tag=` typed +
escaped. Every URL field anchored `^https?://`. No HTML sinks in `frontend/src`.
`npm audit --omit=dev`: 0 in both packages; backend dev has 19 moderates, all in
Jest's tree — npm's "fix" is a downgrade to Jest 25, so no fix; CI's
`--audit-level=high` passes.

**Fixed.**
- **F1 (High, unknown prod exposure)** — `seed.js` refused its PUBLIC demo password
  only under `NODE_ENV=production`, which is `development` when a laptop seeds
  Atlas; repo is public, migration 009 keeps the password. Now keyed on the
  DATABASE NAME (`THROWAWAY_DB = /(?:^|_)(?:dev|test(?:_\d+)?|e2e|ci)$/`, an
  allowlist — `ci` because CI's migration job seeds `portfolio_ci`). ⚠️ Found while
  editing: the refusal ran AFTER the wipe, so it would have left every collection
  empty — moved before `mongoose.connect`. `seed()` now runs only under
  `require.main`. **Break-glass `npm run admin:password`**
  (`backend/scripts/set-admin-password.js`): TTY only (refuses piped input —
  measured), type the DB name back, hidden password twice, exactly one User,
  `user.save()` (hook hashes), then `revokeAllForUser`. Measured on a pre-009 doc:
  `save()` also writes `loginEmails: []` and bumps `__v` — harmless (009 `$set`s
  `loginEmails` unconditionally), pinned exactly in the test. **Owner runs it
  against production** (no record of how prod's password was set).
- **F2 (Medium)** — the live SPA sent only Vercel's HSTS (`curl -I /admin/login`):
  no CSP, no frame protection, while the refresh token lives in localStorage.
  `frontend/vercel.json` `headers`: CSP (`script-src 'self' 'sha256-…'` for the
  one inline FOUC script; `style-src 'unsafe-inline'` for React style props;
  fonts.googleapis/gstatic; `img-src data: blob: res.cloudinary.com`;
  `connect-src` the API; `frame-ancestors 'none'`; `object-src 'none'`;
  `base-uri`/`form-action 'self'`), XFO DENY, nosniff, Referrer-Policy,
  Permissions-Policy. Vercel Analytics loads `/_vercel/insights/script.js`
  same-origin in production (`'self'` covers it; the `va.vercel-scripts.com`
  URL is dev-mode only). Guard: `styles/__tests__/securityHeaders.test.js`.
- **F3 (Medium)** — `contactLimiter`: 5 STORED messages / hour / IP
  (`skipFailedRequests` — a 400 stores and sends nothing), live under test.
- **F4 (Low)** — refused CORS origin answered **500** + `UNEXPECTED ERROR` log
  (measured on prod) → `AppError(…, 403)`.
- **F5 (Low, owner: delete both)** — `POST /api/upload` (route, controller,
  limiter, tests), `PATCH /api/about/availability` (route, handler, tests, Postman
  request), `app.use('/uploads', express.static…)` + `src/uploads/` + its
  ignore lines + the Vite `/uploads` proxy. multer's claimed-type list is now
  `MEDIA_IMAGE_MIME` (one source; AVIF no longer buffered). New
  `fileType.test.js` — `upload.test.js` had been the gate's only direct test.
- **F6 (Low)** — `jwt.verify(…, { algorithms: ['HS256'] })`.
- **F7 (Low, REPRODUCED)** — public contact POST: an array field → 500 + log; an
  OBJECT `name` was STORED as `"[object Object]"`. `isString().bail()` first on all
  three fields (aboutController's pattern).
- **F8 (Low, from the review sub-task, REPRODUCED)** — dotted keys
  (`"backgroundImage.publicId"`, `"resume.publicId"`, `"avatar.url"`…) passed the
  PF-111 media strips (only top-level keys were removed) and were written. Strips
  now drop every `backgroundImage.` / `avatar.` / `resume.` path. Admin-only, so no
  privilege boundary crossed — but it defeated the rule the strip exists for.

**Accepted + recorded (locked-decisions).** No route reads `User.role`;
OAuth `code`/`state` in morgan's access log; login timing (addresses are public);
in-memory limiter store per serverless instance; `publicId` in public responses
(derivable from the delivery URL); blog raw-body writes (owner-only); `/api/health`
`env` + DB name (health-check asserts it).

**Verification.** Backend 45 suites / **775 tests**, coverage 81.83 / 74 / 85.32 /
82.55. Frontend lint 0, 88 files / **2090 tests**, build OK. **E2E 80/80** (its seed
of `portfolio_e2e` passes the new guard). Mutation: backend **18/18 killed**
(scratch copy; incl. "update query instead of save()" — 3 red), frontend CSP guard
**9/9 killed**, restored byte-identical. One survivor PREDICTED and closed before
the run: the AVIF test passed on the handler's 415 alone — now asserts multer's
own message. **CSP browser probe:** dev-API build served with vercel.json's headers
(probe-only differences: `connect-src` + local API, `report-uri`). ⚠️ The console
tool does NOT show CSP violations — the first "0 violations" was vacuous, exposed by
the control (hash removed); switched to `report-uri` → server log, control then
reported `script-src-elem inline`. Real policy: **0 violations** over home (all
sections), /blog, a post, /admin/login, all six admin panels, a staged `blob:`
preview, dark + light. Probe session minted server-side on `portfolio_dev` (token
never in chat), revoked after. Local curl: foreign Origin 403, deleted routes 404.

**Owner decisions 2026-10-13 → Sprint 15** (`product-requirements.md`): password
change / reset / forgot with an emailed code; PF-123/124/125 to be REWRITTEN after
PF-121.

### Outstanding work added by PF-120
- ~~**Owner: run `npm run admin:password` against production**~~ — ✅ DONE
  2026-10-14. It printed `Password set for admin@portfolio.dev` (prod was still
  pre-009), and the owner signed in on the live site with it.
- ✅ **Production migrations, 2026-10-14** (owner ran them, I read each output):
  `migrate:status` → **0 applied, 9 pending** (prod had never been migrated); dry
  run read migration by migration against `master`'s code (`d799c07`) → real
  `migrate` → status **Applied (9), all `2026-10-14 11:20`, Pending (0)**.
  001/003/004 found nothing to do. 005 wrote 6/7/4/5, and Blog's `pre('validate')`
  re-derived them on save, so 006 read **1 min** on all four: net, no visible
  change. 005's dates were the same instant (14:30 +05:30 = 09:00Z). 007 unset 9
  null/empty media fields (on `master` they are schema-only, with zero readers).
  008 matched SEED_BIO exactly and copied the shown bio. 009 moved the admin to
  pcgallege + parindrachameekara. 010 set the public address.
  ⚠️ **Expected until the PF-121 deploy:** live sign-in works with
  `pcgallege@gmail.com` and REFUSES `parindrachameekara@gmail.com`, because
  `master`'s login is `User.findOne({ email })` and only the branch's
  `findByLoginEmail` reads `loginEmails`.
- ✅ **Google for prod, 2026-10-14 (owner):** redirect URI
  `https://my-portfoliobackend-xi.vercel.app/api/auth/google/callback` added;
  Vercel backend Production gets `GOOGLE_CLIENT_ID` / `GOOGLE_REDIRECT_URI` /
  `FRONTEND_URL` (Config) and `GOOGLE_CLIENT_SECRET` (Secret). The secret was then
  ROTATED the same day: it leaked into chat through an editor selection
  (locked-decisions, credential incidents).
- **PF-121 after-deploy checks:** `curl -I` the live SPA (the PF-120 headers);
  password sign-in with BOTH addresses; Google sign-in with both.

## Sprint 14 leftovers batch (2026-10-14) — everything except PF-121

Owner: clear every leftover, in and out of the sprint plan's scope, before the
sprint PR — "slight changes", so the PR stays one easy review; PF-121 stays the
owner's (manual, with instructions). Owner picks: backend `GET /` welcome; BUILD
unpublish-a-project, mark-unread, `og:` tags AND the hero portrait upload; KEEP
the PF-113 badge + `MAX 4 MB` caption; LEAVE blog dates reader-local. Fixes, not
tickets — no new PF numbers. Report:
`new mds/E9/fixes-2026-10-14-sprint-14-leftovers.md`.

**Built.**
- **`GET /`** → `200 { status, service: 'portfolio-api', health }`, before
  `connectDB()`, no DB call (the bare host used to 404 — owner's screenshot).
- **Blog payloads:** `GET /api/blog/:slug` `.select('-content')` (no reader on
  either branch, `origin/master` checked); the PUBLIC list projects
  `{ content: 0, sections: 0 }`; the ADMIN list keeps `sections` (`postToForm`).
  Schema `content` path stays (contract migration later).
- **Mark unread:** `PATCH /api/contact/:id/read` takes optional `{ read }`
  (strict boolean; absent = true for an old client), `protect → readRules →
  validate`. Panel: `↺ MARK UNREAD` (plain `btnRow`) on read messages;
  `useMarkMessageRead` is `mutate({ id, read })`, refreshes the dashboard.
- **Projects row PUBLISH / UNPUBLISH** — Blog's `publishFromRow`: live →
  UNPUBLISH sends only `{ published: false }`; complete draft publishes; an
  incomplete one opens the editor marked (through `requestLeave`). Server's
  document-level draft rule stays the gate. No dashboard refresh (project counts
  ignore `published`).
- **Hero image upload** (About panel card `Hero image`, `PUT/DELETE
  /api/about/hero-image`, folder `<CLOUDINARY_FOLDER>/hero`). `About.js`
  `imageSlot(label)` is the ONE shape for `avatar` + `heroImage`;
  `aboutController.imageSlotHandlers({ field, label, folder, defaultName,
  presenceKey })` builds both slots (avatar keeps `hasAvatar` + every message —
  its 385-line suite passed unedited). Strip: destructure AND dotted regex include
  `heroImage`. No migration (absent nested path hydrates defaults; tested raw).
  `PortraitCard` → `ImageCard({ card, spec, … })`; save order profile → portrait →
  hero → résumé. Hero: `about?.heroImage?.url || heroImg`.
- **Bundled hero `hero-ai.png` 1.48 MB → `hero-ai.webp` 124 KB** (cwebp -q 90
  -alpha_q 100 -m 6; 42.4 dB PSNR premultiplied, alpha identical, 820×1028). PNG
  deleted from `src/assets` (design copy in `docs/design/assets/` untouched).
- **`og:` / `twitter:` tags** in `index.html` (type, site_name, title,
  description = `<title>`/description; `twitter:card summary`). `og:url` /
  `og:image` wait for the custom domain. Guard `styles/__tests__/shareTags.test.js`.
- **Blog cache key:** `useBlogPost` → `['blog', 'post', slug]` (a post slugged
  `admin` WAS `BLOG_ADMIN_KEY`). Test now drives the real hooks.
- **ErrorBoundary TRY AGAIN** → `await this.context?.refetchQueries()` then
  re-render (`static contextType = QueryClientContext`); test with a real client
  and a fresh bad cached payload.
- **Docker `nginx.conf`:** vercel.json's headers (CSP `connect-src 'self'
  http://localhost:5050`, XFO DENY, Permissions-Policy); Cache-Control via a
  `map` — the asset `location`'s own `add_header` had been STRIPPING every
  security header from assets. Pinned in `securityHeaders.test.js`.
- **Housekeeping:** dead `useProject` + `projectService.getById` deleted (backend
  route kept); stale comments (Hero/About/Skills scroll-margin, `blogService` search
  scope, `resume.js` formatMonth); this file's PF-112 row.

**Not done, with reasons:** `admin.module.css` ×6 in built CSS (`composes`
behaviour; convention-level change for a few KB); Vite proxy env (no consumer);
`Vocabulary.order` / `hasAvatar` (schema/API change, no visible gain); orphan
`about-portrait.png` (kept deliberately). JS bundle 563 kB > 500 kB warning is
PRE-EXISTING (clean HEAD 561 kB, measured in a worktree).

**Verification.** Backend 46 suites / **806 tests** (775 →), coverage 82.01 /
74.05 / 85.6 / 82.7. Frontend lint 0, 90 files / **2124 tests** (2090 →),
coverage 95.01 / 91.33 / 90.32 / 96.32, build OK. **E2E 80/80** (2.5 min). Mutation: frontend **14/14**,
backend **14/14** (scratch copy) killed, all restored byte-identical (`cmp`).
**Browser on `portfolio_dev`** (session minted server-side, handed over by a
same-origin file deleted at once, family revoked after): hero upload → PENDING
SAVE → SAVE → LIVE `820 × 1028` → public hero = Cloudinary `f_auto,q_auto` URL,
mask intact, dark + light; replace → first publicId **404 in Cloudinary** (control:
the live id EXISTS, a made-up id 404s); REMOVE → slot empty, second publicId 404,
public hero back on `hero-ai.webp`. Mark unread → dot + `1 UNREAD` + sidebar 1 →
mark read → 0. Unpublish → public list 4 → 3 → publish → 4. Dev left as found.

### Login eye toggle (2026-10-14, same day)
Owner: an eye in the password field to show/hide what was typed. `AdminLoginPage`
password field is now a `<div class=field>` with a `<label htmlFor>` (the button
sits OUTSIDE the label — a button inside a label is itself labelable), input
`#admin-login-password` (+ `spellCheck=false`, `autoCapitalize=none`), and a 40×40
`type="button"` toggle (`aria-pressed`, `aria-controls`; accent colour while
shown). New `EyeOffIcon` (Material `visibility_off`). 3 tests; mutants 3/3 killed
(no `type="button"` submits the form, one-way toggle, no-op toggle). Browser:
hidden→shown→hidden, value kept, button inside the field and hit-testable, dark +
light. Frontend gate 2127 tests green. `Forgot password?` + the 3-failures reset
prompt → Sprint 15 (product-requirements; the owner chose a reset prompt over a
hint).

### Owner's manual leftovers (no code)
- LinkedIn URL (still `gallege`) via the About panel, after deploy.
- Re-upload the 2 project backgrounds for the optimised URL.
- Confirm prod Cloudinary keys = the dev account; optional `samples` delete.
- Portrait framing (`object-position: 50% 32%`) on a real upload.
- **The custom domain moves the API** → update `connect-src` (the guard test
  fails until it is); same for any new image host (`img-src`).
- ✅ nginx CSP **FIXED 2026-10-14** (leftovers batch). ~~Docker `nginx.conf` has no CSP (local only).~~ Docker-compose's DB is `portfolio`,
  which the seed guard now refuses without `SEED_ADMIN_PASSWORD` — by design.
- ✅ **FIXED 2026-10-14** — response only; schema path awaits a contract migration. ~~`GET /api/blog/:slug` still returns deprecated `content` (removal ticket).~~

## PF-126 follow-up fix — the pipeline built the frontend with no API address (2026-10-15)

A FIX on PF-126 (the deploy-pipeline ticket), not a new ticket — owner decision.
PF-126 §5 removed the vercel steps' `working-directory`, which is why both
projects now share one `.vercel/`. Branch `fix/pipeline-frontend-env` (GitHub
Flow). Report: appended to `new mds/E9/PF-126-migration-database-guard.md`
("Follow-up fix — 2026-10-15").

**Incident.** PR #29's merge (`d243464`) ran `deploy.yml` for the first time (run
`38616456600`): every job green, live site calling itself. Owner rolled back to
the Git-integration build the same night. Root cause traced from the run log —
see silent-failures "PF-126 follow-up": `VITE_API_URL` is Sensitive in the frontend Vercel
project, `vercel pull` wrote `[SENSITIVE]`, `process.env` beat `.env.production`.

**Built.**
- `deploy.yml`: `rm -rf .vercel` before each pull; frontend split into Build →
  **Check the built frontend** (fails on any `[SENSITIVE]` in `.vercel/output`, on
  no `assets/*.js` containing `vars.PRODUCTION_API_URL`, or on that var empty) →
  Deploy. Smoke passes `vars.PRODUCTION_URL`.
- `backend/scripts/smoke-test.js`: optional 3rd arg = site URL → `GET <site>/
  serves the app` + `…and its script calls THIS API`. No arg = unchanged output.
  `health-check.yml` passes it too (hourly, six checks).
- `"git": { "deploymentEnabled": { "master": false } }` in BOTH `vercel.json` —
  the pipeline is now the ONLY path from `master` to production (PR previews stay).
- Owner, dashboard: delete `VITE_API_URL` from the frontend Vercel project.

**Verified.** Guard (extracted from the yml by awk, run as-is): `[SENSITIVE]` build
→ exit 1 (placeholder message), empty-var build → exit 1 (no-origin message),
good build → 0, empty origin → 1, wrong origin → 1. Smoke: live 6/6 ✅; no 3rd
arg → the old 4 lines; local `[SENSITIVE]` / empty / good / dead-port builds →
fail / fail / pass / fail(2, second "skipped"). Gates: frontend check 2127/2127
(90 files), backend 824/824, actionlint clean.

**After merge (owner):** approve the run; read the guard + smoke output; `curl`
the live bundle; confirm NO Git-triggered production deploy of the merge commit.

## PF-126 follow-up fix — Node 20 → 24, jsdom 30 + vitest 5 (2026-10-15)

Owner: fixes, not tickets; "do everything industry standard". Replaces Dependabot
#15 (jsdom 30) and #16 (vitest 5), which could never pass: jsdom 30 needs Node
^22.22.2/^24.15, vitest 5 needs ^22.12 (CI crashed every worker with
`markAsUncloneable is not a function`), and `@vitest/coverage-v8` pins the EXACT
vitest version (#16 = ERESOLVE). Node 20 is end-of-life (2026-04-30) and
deprecated on Vercel (2026-10-01); both Dockerfiles were already on node:24.

**Built.** All 10 `node-version` pins in ci/deploy/health-check → '24'; `engines`
`"24.x"` in both package.json (Vercel reads it); `.nvmrc` = 24; jsdom ^30.1.3,
vitest + coverage-v8 ^5.0.5; `dependabot.yml` group `frontend-vitest` (vitest +
@vitest/*, majors included — the one exception to "majors never grouped");
timeZone test comment: Node 24 ACCEPTS `+05:30` (Node 20 rejected it), so the
shape check is now load-bearing at runtime.

**Verified (Node v24.22.0, npm 11.19.1).** Frontend check 2127/2127 (90 files),
coverage still in `frontend/coverage/` (CI artifact path unchanged); backend
824/824; actionlint clean; isTimeZone shape-check mutant → 4 tests fail
(restored, cmp-checked).

**Still held:** #31 (mongodb ≥7.6 breaks under Jest, NODE-7832) — next fix.

## PF-126 follow-up fix 3 — deploy waits for CI; hold the MongoDB driver (2026-10-15)

Owner: fixes, industry standard. Replaces Dependabot #31.

**Deploy waits for CI.** `deploy.yml` started on `push`, in PARALLEL with CI — a
red merge still reached the approval button. Now `on: workflow_run` ("CI
Pipeline" completed, branch master); `plan`'s `if:` requires conclusion
`success`, event `push`, same repository (a fork's PR can be named master);
all 4 checkouts use `workflow_run.head_sha || github.sha` (the tested commit);
`run-name` shows the commit title. `workflow_dispatch` kept (skips the CI wait).
Header order list gains step 0 = CI. ⚠️ `workflow_run` reads deploy.yml from the
DEFAULT branch, so the change takes effect from its own merge.

**#31.** Took cloudinary 2.11, express 5.3, express-rate-limit 8.7.1, helmet 8.3
(+ mongoose patch 9.9.5). Held mongodb ≥7.6 / mongoose ≥9.10: `~7.5.0` / `~9.9.1`
in package.json + Dependabot `ignore` with reason and lift steps — see
silent-failures "mongodb ≥ 7.6 under Jest". Backend 824/824 on Node 24.

Also on 2026-10-15: the 18:44 backend production deploy from #16's branch was
the OWNER's dashboard click (Redeploy/Promote) — harmless (frontend-only diff),
but a dashboard promote skips the gate; only Instant Rollback is sanctioned.

## Sprint 14 closed — PF-121: gate, PR #29, first pipeline deploy (2026-10-14 → 2026-10-16)

**Merged.** PR #29 `sprint-14-admin_page_rebuild` → `master`, merge commit
`d243464`, 2026-10-14T18:35Z — 90 commits, 328 files, +43,543 / −10,290. Merge
commit (not squash), like #3–#7. Branch deleted on GitHub and locally. Jira
sprint completed by the owner 2026-10-15 (PF-107 → PF-122 Done, nothing carried).
PR body: `new mds/E9/PF-121-sprint-14-pr-body.md`; report:
`new mds/E9/PF-121-sprint-gate-pr-close.md`.

**Gate, fresh, on `f48439e`:** frontend 2127/2127 (90 files), lint 0 warnings,
frontend coverage 94.99 / 91.3 / 90.35 / 96.32, build ✅, backend 806/806 (46
suites), backend coverage 82.01 / **74.05** / 85.6 / 82.7, E2E 80/80 (2.7 min),
`All Checks Pass` listed and green. CodeQL findings on the branch closed before
the PR: `7e67514`, `7269f78`.

**Production steps before merge (2026-10-14):** `admin:password`, migrations
001–010 applied by hand (status → dry → real, never baselined), Google redirect
URI + Vercel env. See the PF-120 entry.

**First pipeline deploy went wrong — fixed as PF-126 follow-ups, not PF-121.**
Run `38616456600` was green end to end but shipped a frontend with no API
address (Sensitive `VITE_API_URL` → `[SENSITIVE]`). Owner rolled back the same
night; fixes 1–3 above (2026-10-15) added the bundle guard, the site smoke
checks, `git.deploymentEnabled.master=false` (the pipeline is now the ONLY path
to production — PF-121 step G, done this way), Node 24, deploy-after-CI and the
mongodb hold. Dependabot queue cleared the same day. Production as of
2026-10-16: deploy run `38796619253` (`90b7b3f`), smoke 6/6.

**Live checks (owner, 2026-10-16) — all 8 passed:** password sign-in with both
addresses, Google with both, password eye, Hero image card staging, MARK
UNREAD, project PUBLISH/UNPUBLISH, "PF-92 GATE TEST" message deleted
(ConfirmDialog, focus on CANCEL). PF-120 headers and backend `GET /` verified by
`curl` 2026-10-14.

**Incidents during PF-121:** credential incidents #5 and #6 (2026-10-14) — see
locked-decisions "Never paste a credential".

### Outstanding work added by PF-121

- Owner suggestions from the live checks (2026-10-16), to be ticketed from
  PF-127 BEFORE Sprint 15: (1) the session gate after the Google redirect
  (`ProtectedRoute` → `a.gate`, three skeleton rows) is bare — a branded loading
  state; (2) an uploaded hero image with an opaque background doesn't blend the
  way the bundled transparent cut-out does — `.portraitImg`'s mask has no top
  fade; (3) speed, measured: cold start 5.0 s, warm ~0.7 s (functions run in
  `iad1`, traffic enters at `sin1`), one 594 kB JS bundle with no route
  splitting, hashed `/assets/*` served `max-age=0`, about-portrait 817 kB, logo
  178 kB used in 6 places.
- Still open from the ticket: Safari check of Google's `pf_oauth` cookie on the
  live site.

## PF-127 — Speed I: asset caching, route splitting, WebP images (2026-10-19)

Sprint 15's first ticket (E11, 5 pts). Branch `feat/PF-127-speed-caching-splitting`.
Ticket + report: `new mds/Sprint 15/PF-127-ticket.md`, `PF-127-speed-caching-splitting-images.md`.

**Trace corrections to the plan.** nginx ALREADY sent `immutable` on hashed
assets (the `map`), so only `vercel.json` changed. `admin.module.css` stays in the
main CSS — `ProjectsSection.module.css` and `ErrorBoundary.module.css` compose it.

**Built.**
- `frontend/vercel.json`: `/assets/(.*)` → `Cache-Control: public, max-age=31536000,
  immutable`; SPA rewrite narrowed to `/((?!assets/).*)` (a missing chunk was
  answered with index.html + 200 — measured live — and would have been cached a year).
- `App.jsx`: `React.lazy` for BlogPage, BlogPostPage, AdminLoginPage, AdminPage
  (named exports → `.then(m => ({ default: m.X }))`); one `<Suspense>` around the
  main `<Routes>`, fallback an empty `min-height: 100vh` div (footer never jumps).
  Home, 404, ProtectedRoute, chrome stay eager.
- `utils/chunkReload.js` + `main.jsx`: `vite:preloadError` → reload ONCE per 10 s
  (sessionStorage stamp); blocked storage = no reload (guard cannot hold).
- Images → WebP at the SAME pixel size (cwebp, now installed): about-portrait
  1200×1600 q82 (817 → 314 KB), blog backdrops q80 (299 → 59, 350 → 103 KB), logo
  320 q90 + alpha (178 → 20 KB). PSNR 39–41 dB photos, 43 dB logo (visible pixels;
  `-exact` — without it transparent-pixel RGB drags the score to 18, invisibly).
  Side-by-side in the browser: indistinguishable. Old `.jpg`/`.png` deleted (git
  keeps them; `.heic` stays the portrait source; orphan `about-portrait.png` untouched).

**Numbers (local build).** Home JS 593 KB / 158 KB br (one file) → 481 KB / 135 KB br
(`index` 296 + shared `ambient` 185 — Rollup names the shared vendor chunk after its
first module). Admin 93 KB, blog 9 + 4 KB load only on their routes. Home images
≈ 1.42 MB → ≈ 0.52 MB per theme. Live before: `/assets/*.js` `max-age=0,
must-revalidate`; missing asset → `200 text/html`. Live after: in the report.

**Verification.** Fast gate 2136/2136 (91 files), lint 0, build ✅; backend 824/824;
E2E 80/80 (2.7 min). Mutation: 9 mutants, 9 killed (one equivalent mutant
replaced by the real one). Browser (prod build on local API): chunks load per
route, stale-chunk reload fires once, light + dark backdrops.

### Outstanding work added by PF-127
- **A chunk that fails AFTER the one reload lands on React Router's default
  "Unexpected Application Error!" page** (measured). Not wrapped in
  `<ErrorBoundary>` on purpose: `React.lazy` caches the rejection, so TRY AGAIN
  would throw forever. Needs an `errorElement` design (owner) — rare on Vercel
  (atomic deploys; offline shows the browser's own page).
- **`npm run dev:e2e` / `seed:e2e` are broken locally since dotenv 18 (#13):**
  dotenv 18 ships its own `dotenv` bin and npm links it over `dotenv-cli`'s
  (different flags → prints usage, exits 1). CI is unaffected (starts the server
  directly). Workaround used: `node --env-file=.env.e2e src/server.js` + vite on
  5174 + `CI=1 npx playwright test`. Fix as a `fix/` branch (drop `dotenv-cli`
  for `node --env-file`).

## PF-127 follow-up fix — smoke test reads the preloaded chunks (2026-10-19)

PR #43 merged; the deploy's smoke test then failed ONE check: "…and its script
calls THIS API" — while the live site was healthy. Route splitting moved the API
client into the shared `ambient-*.js` chunk; `smoke-test.js` read only the entry
`index-*.js` (0 mentions; `ambient` 1). `deploy.yml`'s pre-deploy guard greps
EVERY asset, so it passed. Fix (`fix/smoke-test-lazy-chunks`): read the entry
plus every `<link rel="modulepreload">` script; `[SENSITIVE]` in any fails, the
API in at least one passes. Live: 6/6. Controls on a fake site: API nowhere →
fail; API in the preload only → pass; `[SENSITIVE]` in the preload → fail.
Also used by `health-check.yml` (hourly), which failed the same way until merged.
Live checks of PF-127 itself (2026-10-19): `/assets/*` `max-age=31536000,
immutable`; missing asset 404; `/blog` 200.

## PF-128 — Speed II: API next to the database + CDN cache of public data (2026-10-19)

Sprint 15's second ticket (E11, 3 pts). Branch `feat/PF-128-region-cdn-cache`.
Ticket + report: `new mds/Sprint 15/PF-128-ticket.md`, `PF-128-region-cdn-cache.md`.

**Why.** Live before (2026-10-19): `x-vercel-id: sin1::iad1`, cold 5.47 s, warm
0.58–0.79 s, every public GET `x-vercel-cache: MISS`. Atlas is AWS Mumbai
(ap-south-1, owner) — the function sat in Washington, a world away from its DB.

**Built.**
- `backend/vercel.json`: `"regions": ["bom1"]` (Mumbai).
- `backend/src/middleware/cache.js` (new): `noStore` app-level before
  `/api/health` (every answer `Cache-Control: no-store` by default);
  `publicCache` on the 8 public GETs (about, projects, projects/:id, skills,
  skill-categories, blog, blog/:slug, vocabulary/:type): browser
  `max-age=0` (no `public`/`must-revalidate` — RFC 9111 §3.5), `Vercel-CDN-Cache-Control: public,
  s-maxage=3600, stale-while-revalidate=86400`, `Vercel-Cache-Tag: public-data`;
  `purgeOnWrite` app-level before routes: a non-GET with `req.user` and status
  < 400 → `waitUntil(dangerouslyDeleteByTag('public-data'))` from
  `@vercel/functions` (new dep; pulls `@vercel/oidc`, `jose`, `zod`). Hooks
  `res.end`, not `finish`, so it runs inside Vercel's request context.
  DELETE not invalidate (invalidate serves the old copy once more).
- `errorHandler` calls `forgetPublicCache(res)` first — a 404 slug is never cached.
- Off Vercel the package reads an empty context → purge is a no-op (read in its source).

**Two locks** keep the admin panels (which read the SAME public URLs, always
with `Authorization` — ProtectedRoute waits for `/auth/me`) off a cached copy:
Vercel never caches a request with `Authorization`, AND the `Cache-Control`
every cache sees carries none of `public` / `must-revalidate` / `s-maxage`,
the three that let a shared cache reuse such an answer (RFC 9111 §3.5).
Added after the owner asked for fully standard (first draft sent
`public, max-age=0, must-revalidate`).

**Verification.** `cache.test.js` 25 tests through the REAL package (a fake
`Symbol.for('@vercel/request-context')`, no module mock). Backend 849/849
(48 suites), `cache.js` 100 %; frontend check 2136/2136, lint 0, build ✅.
Mutation: 14 mutants, 14 killed (3 on the RFC lock) (M5 "purge on reads" survived the first pass —
the signed-in-read test used an unprotected URL; fixed). `end` vs `finish` is
equivalent off Vercel — only the live check proves it.

**Live (after deploy #49, 2026-10-19):** `sin1::bom1` ✅; `/api/about` MISS then
HIT ✅; `Cache-Control: max-age=0` and the Vercel-only headers hidden ✅;
`Authorization` → `BYPASS` ✅; 401 / health / 404 slug `no-store` ✅. Timings:
HIT 0.15–0.27 s; uncached 0.58–0.79 s → 0.23–0.28 s.

### Outstanding work added by PF-128
- **One live check left:** a SAVE in the admin → the next anonymous request is
  `MISS` with the new value (proves the purge runs on Vercel — the one thing
  the suite cannot).

## Dependabot hold — `cookie` majors (2026-10-19, `chore/dependabot-cookie-major`)

PR #39 (`cookie` 1.1.1 → 2.0.1) failed every backend suite: "Must use import to
load ES Module". cookie 2.x is `"type": "module"` only; the backend is
CommonJS. Node 24 can `require()` an ES module, Jest's loader cannot, and
`authController.js` (reads the Google flow cookie) loads with `app.js`. Fix:
`dependabot.yml` ignores `cookie` `version-update:semver-major` (reason + lift
steps in the file); PR #39 closed by the owner. 1.x is maintained.

## PF-129 — Uploaded hero image gets the bundled image's oval (2026-10-20)

Sprint 15's third ticket. Branch `feat/PF-129-hero-image-blend`. Ticket + report:
`new mds/Sprint 15/PF-129-hero-image-blend-ticket.md`, `PF-129-hero-image-blend.md`.
Decision: locked-decisions "PF-129".
- `HeroSection.jsx`: `HeroPortrait({ uploadedSrc })` picks the src and adds
  `portraitImgUploaded` only for an upload.
- `HeroSection.module.css`: `.portraitImgUploaded` = measured oval layer + PF-80's
  two layers (composite inherited).
- `AdminAboutPanel.jsx`: hero card tip — any photo works, soft oval like the default.
- Tests: +5 in `HeroSection.test.jsx` (class per source, exact local names; mask =
  oval + PF-80 verbatim, both spellings). 5/5 mutants killed.
- Browser (dev, About photo as a stand-in upload): before = hard top edge and cut
  shape; after = soft oval in dark and light; bundled class + mask unchanged.
- Gate: frontend 2141 tests / 91 files, backend 849 / 48 suites. No E2E covers it.

## PF-130 — Branded loading screens, only when a wait is real (2026-10-20)

Sprint 15's fourth ticket. Branch `feat/PF-130-loading-screens`. Ticket + report:
`new mds/Sprint 15/PF-130-loading-screens-ticket.md`, `PF-130-loading-screens.md`.
Decision: locked-decisions "PF-130". Owner widened the ticket from the session gate
to every real wait except the splash; panel skeletons, placeholder cards and button
text stay as they were (owner's choice).
- NEW `components/common/LoadingScreen.jsx` (+ module): `LOADING_DELAY_MS` 300, no
  minimum display time; empty `role="status"` from the first frame; full-screen
  variant mounts Starfield + CursorGlow + Grain only once shown; `inline` variant.
  Module-level `visibleCount` = the HAND-OFF: a screen replacing a visible one
  starts visible (React renders the new instance before unmounting the old).
- NEW `components/common/BrandMark.jsx` (+ module): logo + ring + float, moved
  verbatim out of `AdminLoginPage.module.css` (main bundle must not pull the login
  sheet). Login page composes it; computed values identical in the browser.
- `ProtectedRoute.jsx`: pending → `Signing you in…`; children wrapped in a
  Suspense with the same screen (kills the blank frame before the lazy AdminPage).
- `App.jsx`: Suspense fallback → `Loading…` (still holds 100vh).
- `BlogPostPage.jsx` (+ module `.loading`): `Loading post…` laid over the
  placeholder, not inside it (its .45 opacity would dim the label).
- Tests: NEW `LoadingScreen.test.jsx` (12); `ProtectedRoute.test.jsx` +2 (lazy
  chunk, hand-off); `BlogPostPage.test.jsx` +1; two carrier rows moved from
  `AdminLoginPage.test.jsx`. 7/7 mutants killed.
- Browser (dev, delay proxy on :5176): slow direct `/blog` → empty status at
  ~110 ms, label at ~440 ms, gone when the page lands; fast loads never paint the
  label; `/admin` with `/auth/me` held → `Signing you in…` + starfield (dark);
  slow post → inline state (light); reduced motion → ring/float stop, label stays.
- ⚠️ Found: in-app navigation never shows App's fallback — the data router runs
  navigations as transitions, so the OLD page stays up while the chunk loads. The
  screen appears on direct loads / reloads only.
- Gate: frontend 2154 tests / 92 files, backend 849 / 48 suites. No E2E names the
  old gate text.

### Outstanding work added by PF-130
- In-app navigation to a slow lazy page shows no feedback (old page stays up,
  React transition). Fix if it is ever measured slow: a pending indicator from
  `useNavigation()`, never artificial time.
- Each stage waits its own 300 ms: a 250 ms chunk + 250 ms post fetch shows
  nothing. Deliberate (owner: only when slow) — revisit if a real wait feels bare.

## PF-123 — Mailer (Gmail SMTP) + contact messages emailed to the owner (2026-10-20)

Sprint 15's fifth ticket. Branch `feat/PF-123-mailer-contact-email`. Plan shown in
chat and approved (owner 2026-10-20: no separate ticket file any more — the report
is the only md). Report: `new mds/Sprint 15/PF-123-mailer-contact-email.md`.
Decision: locked-decisions "PF-123". Requirement: product-requirements "Contact
messages are emailed to the owner" — now BUILT.
- `nodemailer` ^10.0.15 (2026-10-05; newest 10.1.7 was 2 days old). 0 prod vulns.
- NEW `services/mailer.js`: one adapter like `storage.js` — `isConfigured()` (both
  `GMAIL_USER` + `GMAIL_APP_PASSWORD`, read lazily), `address()`, `send()` (Gmail
  465/TLS, 10 s connect/greeting/socket timeouts, plain `text` only, from
  `"Portfolio" <GMAIL_USER>`), optional `html`. PF-125/124/133 reuse it.
- `Contact.notifiedAt` (Date, default null, no migration — old rows were never emailed).
- `submitContact`: after the save, `waitUntil(notifyOwner(contact))`, then the same
  201. `notifyOwner` never throws: TO the account itself, Reply-To the visitor,
  subject name with `\s+` collapsed (no header forging); body text + HTML with every
  visitor value escaped; owner's layout (Date YYYY/MM/DD and 12-hour Time on separate
  lines in About's `timezone`, solid line, saved note, red "Please reply within 24
  hours!!" — locked-decisions "PF-123"); success → `updateOne`
  `notifiedAt`; failure → `console.error` code + message only; mail off → `console.warn`.
- ⚠️ Found + fixed: `scripts/run-jest.js` loads `backend/.env`, and `app.js` loads it
  under `dev:e2e` too — with the real app password there, every contact test and the
  E2E contact spec would send REAL emails. run-jest deletes both vars; `.env.e2e`
  (+ example) sets them BLANK (dotenv never overwrites an existing key, blank or not
  — measured, with a control). Control run without the guard: tests reached Gmail
  (`EAUTH 535`).
- Owner review of the first real email (2026-10-20) → layout pass: date/time split,
  YYYY/MM/DD, 24-hour then 12-hour (owner's final word), solid line, red reminder;
  html added (escaped). `formatSent` exported for its fixed-instant test (a route test
  only ever sees one half of the day — the h12/h23 mutant survived a morning run).
- `ContactSection.jsx`: success line reads the visitor's address back (`sentTo` state
  replaces `formSent`; `.sentText` gets `overflow-wrap: anywhere`); unit #13 + E2E
  contact spec updated, +1 test; 2/2 mutants killed. Owner-approved visible change.
- Owner addition (plan approved in chat): sender's LOCATION + the email's details on
  the Messages card. NEW `backend/src/utils/requestLocation.js` (Vercel `x-vercel-ip-*`
  headers, ONLY when `VERCEL` is set, URL-decoded city, all-digit region codes dropped (Sri Lanka's Western Province is `1`), `Intl.DisplayNames` country,
  100-char cap); `Contact.location`; email `From:` line. NEW
  `frontend/src/utils/messageTime.js` (mirror of `formatSent`); `AdminMessagesPanel`
  `<dl>` DATE/TIME/FROM row + red unread-only reminder (`useAbout` zone);
  `ContactSection` privacy note. +12 backend tests (NEW `requestLocation.test.js` 8),
  +12 frontend; mutants 6/6 backend (VERCEL check, escaping, From always, body
  location, decode, cap) + 3/3 panel (reminder always, From always, About zone).
  Browser (dev): card dark + light + 375 px (pairs stack, 0 overflow), privacy note dark
  + light. A dev test message was given a location by hand to render FROM locally.
- Tests: NEW `mailer.test.js` (9), NEW `contact.notify.test.js` (17, through the real
  route/controller/mailer, nodemailer mocked at `createTransport`, each case its own
  `X-Forwarded-For` because contactLimiter is live). Mutants killed: 8/8 first pass;
  layout pass 11/11 (no escaping, quotes unescaped, 24-hour, no AM/PM, h11, dashes in
  the date, About zone ignored, UTC, not red, dashed line, …).
- Gate: backend 888 tests / 51 suites (mailer.js 100%), frontend 2167 / 93 + lint + build.
- Real email (local, dev DB, owner's app password in `backend/.env`): Gmail `verify()`
  OK (the 3 spaces in the pasted password are accepted); POST → 201 in 0.82 s,
  `notifiedAt` 4.5 s later = background proven; owner confirmed the inbox and that
  Reply goes to the visitor. Wrong password (shell override) → 201 in 0.79 s, saved,
  `EAUTH 535` logged, password absent from the log, `notifiedAt` null. Mail-off seen
  by accident: the owner's 5050 server predated the `.env` edit → saved, not emailed.
- ⚠️ `node --watch` restarts on source changes, NOT on `.env` changes — restart the
  dev server after editing `.env`.

### Outstanding work added by PF-123
- Live check after merge: send from the live site → the email's `From:` and the card's
  FROM show a real city (location is null everywhere off Vercel).
- The Messages panel does not show `notifiedAt` — an "email not sent" tag is a visible
  change; raise it with the owner (maybe with PF-131 Settings).
- No retry for a failed send: the message is safe in the panel and the log names it.
  Add a retry only if failures are ever seen.

### PF-123 live check (recorded on the PF-125 branch)
- PR #54 merged as a MERGE COMMIT (8 commits, owner's choice) and deployed 2026-10-21.
  Live: a message from the live site arrived in Gmail with `From:` "Colombo, Sri Lanka"
  (owner in Galle — IP geolocation names the ISP's city; explained, accepted). The card's
  FROM matches. CodeQL `js/bad-tag-filter` on a test regex fixed (`d3cf106`).

## PF-125 — Forgot password + reset by emailed code (2026-10-26, `feat/PF-125-forgot-password`)

Plan approved by the owner in chat, 2026-10-26 (industry standard asked for: OWASP
Forgot Password Cheat Sheet + NIST SP 800-63B). Owner chose 15-character minimum and the
leaked-password check.
- Backend NEW: `models/PasswordReset.js` (one row per user, HMAC of the code keyed with
  `JWT_SECRET`, `attempts`, TTL), `controllers/passwordResetController.js`,
  `utils/passwordPolicy.js` (15–64 chars, ≤72 bytes, no composition rules),
  `services/breachedPasswords.js` (HIBP range API, 5-char SHA-1 prefix, `Add-Padding`,
  3 s timeout, FAILS OPEN). Routes `POST /api/auth/password/forgot` (forgotLimiter 5/15 min)
  and `/password/reset` (resetLimiter 10/15 min). `set-admin-password.js` now uses the
  same policy (its test: `/at least 15/`).
- forgot: ALWAYS the same 200 body, and ALL account work (lookup, cooldown, row, email)
  runs in `waitUntil` AFTER the response — same answer AND same timing. 60 s cooldown per
  account; a new code deletes the old row. Code to the address typed (stored spelling).
- reset order: length rule (no guess spent) → user → atomic `$inc attempts` with
  `attempts < 5` in the QUERY (race-safe cap; a row at the cap matches nothing) → expiry,
  `sentTo`, code (`timingSafeEqual`) → HIBP (only after a right code: strangers never
  trigger an outbound call; a leaked password leaves the code alive) → `findOneAndDelete`
  (single use under a race) → `save()` (hash hook) → `revokeAllForUser` → "password
  changed" email. ONE message for every code failure. No session issued.
- Frontend NEW: `pages/AdminForgotPasswordPage.jsx` (two steps, reuses
  `AdminLoginPage.module.css` — new `.notice*`, `.assist`, `.textLink`, `.trouble`),
  `utils/resetError.js`, route `/admin/forgot-password` (lazy, above `/admin/*`),
  `authService.requestPasswordReset/resetPassword`. Login page: `Forgot password?` always;
  "Having trouble? RESET YOUR PASSWORD →" (`.troubleLink` = smaller `.back` pill, 10px /
  `6px 12px` → 30px tall, owner 2026-10-26) after 3 consecutive 401s (network errors and
  400s don't count); "Password changed" notice + address prefilled after a reset.
- Rejected/changed in recheck: (1) the `deleteOne` at the cap hid the `$lt` cap from
  every test (mutant survived) — deleted; the query cap alone is the guard. (2) HIBP
  first meant every anonymous wrong-code request called out (and E2E did too) — moved
  after the code check. (3) `resetError` 429 branch — the limiter's own sentence already
  reads well; deleted. (4) cooldown test polled a state the failure also satisfied —
  replaced by a settle window, mutation-tested.
- Tests: backend NEW `auth.passwordReset.test.js` (30), `passwordPolicy.test.js` (16);
  frontend NEW `AdminForgotPasswordPage.test.jsx`, `resetError.test.js`, +5 in
  `AdminLoginPage.test.jsx`; NEW `e2e/forgotPassword.spec.js` (mail is off in E2E — the
  code can't be read there). Mutants: backend 15/15 killed (cooldown, cap, cap−1, single
  use, sentTo, expiry, revoke, HIBP removed, HIBP before code, policy, compare, new code
  cancels…), frontend 3/3 (threshold 2 and 4, any failure counts). One no-op mutant
  discarded.
- Gate: backend 931 / 53 suites; frontend 2189 / 95 + lint + build; E2E 80 passed +
  1 flaky (footer PF-88 layout, unrelated, passed on retry).
- Browser (local E2E servers): link + 3-failure row dark; forgot page both steps dark +
  light; 375 px iframe → 0 horizontal overflow. ⚠️ The E2E run spends the authLimiter
  (10/15 min) — restart the local backend before a manual sign-in probe.

- **Gap 3 fixed here (owner, 2026-10-26): sign-in timing leak.** `authController.login`
  skipped bcrypt when no user matched, so an unknown address answered faster. Now
  `spendPasswordCheck` compares against a cost-12 dummy hash (made once). Measured on the
  local E2E server, 8 alternating samples each: WITHOUT the fix unknown 179 ms vs
  known-wrong 402 ms (gap 223 ms); WITH it 330 vs 321 ms (gap −9 ms = noise). Test asserts
  the WORK (a `$2?$12$` compare happens), not a stopwatch; mutants 2/2 (call removed,
  cost 12 → 4). Gate after: backend 933 / 53, frontend 2189 / 95.
- The other 4 auth gaps found 2026-10-26 have homes: passkeys PF-140 (after the domain;
  PF-139 is the owner's new epic), httpOnly cookie (Sprint 16 launch), Mongo-backed rate
  limiter PF-141 (Sprint 15), alerts/sessions PF-132/133.

- **Owner's manual check (2026-10-27) → three additions:**
  1. Read-back: step 2's banner says "If **<typed address>** can sign in here, a reset
     code is on its way…" (bold) so a typo shows; `requestPasswordReset` now resolves to
     nothing (the page no longer shows the server's sentence).
  2. NEW `services/alertEmail.js` `renderAlert({ tone, title, intro, highlight, details,
     note })` → `{ text, html }`: the SECURITY email template (owner asked for a separate,
     coloured one; the CONTACT email keeps its own). Tables + inline styles, navy
     `#14213D` header + `#FCA311` rule, tone pill + colour (`info` #B26B00 "SECURITY
     CODE", `warning` #B4231F "SECURITY ALERT"), code box, details rows, `<meta
     charset>` (a preview without it showed "â€”" for the dash). `escapeHtml` moved to
     `utils/escapeHtml.js`, shared with contactController.
  3. "Password changed" → first built to EVERY login address, then refined by the owner
     the same day: `[...new Set([user.email, sentTo])]` = the MAIN address + the one
     used; reset via main = main only. Subject "…changed using <address>". (The owner's
     "main got nothing" report was a test run before the change landed — the dev User's
     `updatedAt` predated it — and then the email was found; no bug.) Mutants 3/3 (only
     the used address, every address, main only).
  Tests: NEW `alertEmail.test.js` (6); reset suite 31. Mutants 2/2 (one recipient,
  no escaping). Gate: backend 940 / 54, frontend 2189 / 95. Previewed both emails in
  Chrome.

### Outstanding work added by PF-125
- Real-email check (owner's inbox): local first, then live after deploy.
- PF-124 must use `passwordProblem` + `isBreached` (and `revokeAllForUser`).

### PF-125 live check (recorded on the PF-131 branch)
- PR #60 merged as a MERGE COMMIT (`e1fdf81`, 9 commits) and deployed 2026-10-27.
  Live API: forgot → 200 with the same body for any address; an array body → 400; a wrong
  code → 400; a short password → 400; `Cache-Control: no-store`. The forgot page renders.
  The owner also checked the live site by hand: working.
- Mid-PR the audit job went red from NEW advisories → separate `fix/audit-2026-10-27`
  (PR #61, `422f700`: backend `overrides` zod ^4.6.6 — remove once @vercel/cli-config
  ships zod ≥ 4.6.6). PR checks run on the MERGE REF, so master's fix applied to #60
  without merging master in.
- CodeQL `js/insufficient-password-hash` on the HIBP SHA-1: owner dismissed #84 (false
  positive — SHA-1 is the k-anonymity API's format, not password storage), #83 (tests).

## PF-131 — Settings section: ACCOUNT nav group + Account card (2026-10-27, `feat/PF-131-settings`)

Design proposal first (the prototype has no Settings); owner chose in chat 2026-10-27:
**Account card only** (no "coming soon" cards) and **its own ACCOUNT group** under
MANAGE. Full reasoning: locked-decisions "PF-131". Report:
`new mds/Sprint 15/PF-131-settings-section.md`.

- Backend: `getMe` returns `addresses: [{ address, primary, google }]` (primary first).
  `googleIdentities` is `select: false`, so it is read beside the session
  (`Promise.all`); only the boolean leaves the server.
- Frontend: `NAV_ITEMS` item `settings` with `group: 'ACCOUNT'` (label rendered before
  it, `Fragment` per item); icon `\u2699\uFE0E` (bare U+2699 = colour emoji on Apple);
  `TAB_META.settings = 'ACCOUNT'`; `.navGroup` `composes: manage` (inherits the dark
  colour fix and the strip's `display: none`). NEW `AdminSettingsPanel` reads the cached
  `useMe()` — zero new requests; nothing address-shaped before `/auth/me`; older-backend
  fallback = primary alone. Methods derived: `Password`, + `Google` once any address is bound.
- No unsaved-changes registration / LoadError on this panel: read-only, and a failed
  `/auth/me` ends the session. PF-124 (form) / PF-132 (own query) bring them. Not a URL
  route — a tab like every panel.
- Recheck: `.filter((i) => i.sub)` survived mutation and guarded an impossible state
  (every identity is `$push`ed with its `sub`) → deleted. `<p>` moved out of the `<dl>`.
  The title/meta test scoped to the title row (ACCOUNT now appears twice).
- Tests: backend +4 (`auth.signedInAs.test.js`, `issueSession` — no login budget);
  AdminLayout updated (7 sections, group order, U+FE0E, guard asks for Settings); NEW
  `AdminSettingsPanel.test.jsx` (8); guard lists +2; E2E folded into "quick actions".
- Gate: frontend lint 0, **2205 / 96**, coverage 95.03 / 91.52 / 90.39 / 96.41, build OK;
  backend **945 / 54**, coverage 83.84 / 75.48 / 87.5 / 84.54. E2E `admin.spec.js` 13/13.
  Mutants: backend 5/5 (scratch copy) + the dead filter; frontend 9/9.
- Browser (Playwright screenshots, `portfolio_e2e`): dark + light, 1280 + 375; gear is a
  text glyph (24px); strip auto-scrolls Settings into view; 0px overflow at 375.
- ⚠️ Measurement note: a browser probe's failed sign-ins spend `authLimiter` (in-memory,
  per process) — restart the local E2E backend to reset it, never wait 15 min.

- **Owner addition (same day): "Signed in with".** "Sign-in methods" lists what the
  account CAN use; the owner asked to see what THIS session used. `Session.signInMethod`
  (enum, optional — expand-only, no migration), passed by both doors (`'password'` at
  login, `'google'` at the exchange), copied by `rotateSession`; `getMe` selects it and
  returns `signedInWith` (null for older sessions → the card shows no line). Tests: backend
  +3 (`auth.signedInAs.test.js`) + 1 assertion in `google.auth.test.js`; panel +5.
  Mutants 8/8 (each door swapped, rotation drops it, `/me` ignores / guesses it, select
  drops it, wrong label, line always shown). Gate: frontend 2210 / 96, backend 948 / 54. Screenshot: line shows.
  ⚠️ The owner's CURRENT live session predates the field → no line until the next sign-in.

### Outstanding work added by PF-131
- None new. Settings cards arrive with PF-124 / 132 / 133 / 134 / 135.

### PF-131 live check (recorded on the PF-124 branch)
- PR #63 merged as a MERGE COMMIT (`35d44e2`, 3 commits) and deployed 2026-10-27.
  Live: `/api/health` ok; `/auth/me` 401 + `no-store` without a token and with a bad one;
  `/admin` 200; the live AdminPage chunk contains the Settings panel. The owner signed
  out and in and confirmed Settings (and "Signed in with") on the live site.

## PF-124 — Change password in Settings: current password + emailed code (2026-10-27, `feat/PF-124-change-password`)

Plan approved in chat 2026-10-27 (owner asked "is this how industry does it?" → OWASP
re-authentication + step-up code, NIST 800-63B rules + change notice, OWASP sessions;
"new ≠ current" added from that check). Full reasoning: locked-decisions "PF-124".
Report: `new mds/Sprint 15/PF-124-change-password.md`.

- Backend: `POST /api/auth/password/change/code` `{ currentPassword, password }` and
  `POST /api/auth/password/change` `{ currentPassword, password, code }`, both
  `protect` → NEW `changeLimiter` (10 / 15 min, shared) → rules (`isString().bail()`) →
  handler, in `passwordResetController.js`. Order: current password (`proveAndCheck`) →
  `passwordProblem` → new ≠ current → (code step) `isBreached` → mail off = **503** →
  cooldown = **429** → code to `signedInAs` (session row; same "still an address" rule as
  `/auth/me`) → AWAITED send (a failure = **502**, row deleted so no cooldown). Change:
  the same checks again → `checkCode` → `isBreached` again → `claimCode` → `save()` →
  `revokeAllForUser(id, { except: req.auth.family })` → background alert to primary +
  `signedInAs`. Every refusal is **400, never 401** (api.js would end the session).
- NEW `services/passwordCodes.js` (`coolingDown`, `issueCode`, `checkCode`, `claimCode`,
  `MAX_ATTEMPTS`): the HMAC / guess cap / single use moved out of the reset controller,
  which now calls it (its suite passes unchanged).
- NEW `models/PasswordChange.js` = `PasswordReset.schema.clone()` — its OWN collection.
  ⚠️ Deviation from the plan's `purpose` field: with one row per user (`user` unique),
  the PUBLIC forgot form would delete a pending change code and start its cooldown; two
  collections make that impossible and need no index change or migration.
- Frontend: NEW `SettingsPasswordCard.jsx` (second Settings card). Step `passwords`
  (current + new + repeat, two eyes: current / new pair) → SEND CODE; step `code` →
  CHANGE PASSWORD, RESEND (60 s countdown, derived), CANCEL (back, passwords kept).
  `noValidate` + `useFormGuard` + `fieldProps`, banner `CHECK THE CHANGES AGAIN…`;
  server refusals in their own `bannerError` (`resetErrorMessage`); success →
  `showFlash(server message)` + form emptied. `useUnsavedChanges({ dirty, what: 'the
  password form' })` with NO save → Keep / Discard only. `authService`:
  `requestPasswordChangeCode`, `changePassword` (no token handling — this session lives).
- Shared, not a third copy: NEW `utils/passwordRules.js` (`MIN_LENGTH`, `RESEND_SECS`,
  `lengthOf`, `passwordChangeErrors`, `EMPTY_CHANGE`) — the forgot page imports it. The
  eye's CSS moved to `admin.module.css` (`.passwordWrap`, `.reveal`); the login module
  composes it; `.inputWithToggle` replaced by `.passwordWrap > input` (0,1,1), which
  wins over any sheet's `.input` whatever the load order (measured: login 52px, eye 40×40).
- **Owner addition (same day): the card FOLDS.** One line — `Password` · `CHANGE PASSWORD ▾`
  — that slides the form open (GitHub / Google settings pattern). WAI-ARIA disclosure:
  a real `<button aria-expanded aria-controls>` (its `::after` stretches over the row),
  the folded body `inert`; open → focus to Current password, fold → focus back to the
  button (only after the owner moved it, never on load). Folding a dirty form goes
  through `requestLeave` (Keep / Discard); success folds it. Slide = a one-row grid,
  `grid-template-rows: 0fr → 1fr` (.35s), no measured heights, no library; reduced
  motion via motion.css. Step 2's submit renamed **SAVE NEW PASSWORD** (the toggle owns
  "CHANGE PASSWORD"). Measured: body 0 → 174 (120 ms) → 302 px; reduced motion = 302 px
  at 40 ms. A surviving mutant (focus not returned on fold) → the success test now
  asserts focus lands on the toggle (focus was on the submit, inside the inert body).
- Recheck (screenshots): the length error repeated the hint → "Too short — at least 15
  characters."; the 503 sentence showed literal backticks → removed; the leave dialog
  read "Your password change has changes" → `what: 'the password form'`.
- Tests: NEW `auth.passwordChange.test.js` (31); NEW `SettingsPasswordCard.test.jsx`
  (19, 4 of them the fold) + `passwordRules.test.js` (11); `REBUILT_JSX` +1 (`SettingsPasswordCard.jsx`); Settings "only BUILT cards" test updated; E2E step
  folded into the Settings quick-action test (wrong current password → its sentence,
  still on Settings — no extra sign-in, nothing written).
- Browser (Playwright, `portfolio_e2e`): dark + light × 1280 + 375; real 400 (still
  signed in) and real 503 (mail off in e2e); step 2 via a routed answer only (the e2e
  password was never changed); 0px overflow; leave dialog Keep / Discard.

- Gate (first build): frontend 2240 / 98, backend 979 / 55; mutants backend 18/18, frontend
  13/13 + fold 7/7.
- **Gate (final, after the follow-up):** frontend lint 0, **2274 / 100**, coverage 95.08 /
  91.7 / 90.14 / 96.49, build OK; backend **1011 / 56**, coverage 84.65 / 76.07 / 88.07 /
  85.32. E2E admin + forgot **14 / 14**. Follow-up mutants: backend **23/23** (one survived
  first — "reset keeps other codes": the test re-signed-in, and a new session family is
  refused anyway → now asserts the row count), frontend **13/13** + forgot context 1/1.

- **Follow-up (owner, same day, before committing): speed, strength, reuse, code life.**
  Full reasoning: locked-decisions "PF-124 follow-up".
  - Backend: NEW `services/newPassword.js` `newPasswordProblem` (strength → reuse → leak;
    reuse ‖ leak) used by change, reset (after the code) and `admin:password`;
    `passwordPolicy.js` `contextWords` + `strengthProblem` (context rule, zxcvbn ≥ 4, lazy
    factory); `User.passwordHistory` / `passwordChangedAt`, `setPassword` (throws without
    the fields), `usedRecently` (text compare for a proved current), `hashPassword`,
    `$locals.passwordIsHash`; `PasswordReset` schema + `pendingHash` / `family`;
    `passwordCodes.dropAllCodes` + `issueCode(extra)`; change/code answers after the row,
    hash + email in `waitUntil` (failure deletes the row); change = `{ code }` only,
    family-bound. `bcryptjs` stays (native `bcrypt` measured: no gain on 1 vCPU).
  - Frontend: NEW `utils/passwordStrength.js` (lazy zxcvbn, same words/rule),
    `hooks/usePasswordStrength.js` (derived in render), `components/admin/PasswordStrength`
    (4 steps, `aria-live`); meter on the card and the forgot page; validator refuses
    `strength.problem`; step 2 sends `{ code }`. Guard lists +2.
  - Measured: SEND CODE 0.67 s (no history) / 1.15 s (full) vs ≈2.1 s + Gmail; step 2
    ~30 ms. zxcvbn = 3 lazy chunks (601 + 219 + 10 KB gz), 0 requests before typing.
  - Recheck: six `sendMail not called` assertions became vacuous with a background send →
    each now also asserts NO code row (the send cannot start without one); a context-word
    test and browser wait matched the HINT text, not the meter → both read
    `#settings-password-strength`; the browser's context case used a word not in the e2e
    About name → `parindra`. Doors voiding codes were only tested via the helper → two
    real-flow tests (reset voids change; change voids reset).
  - Owner: "same strategy for the login page's forgot password" — already true server-side
    (all rules in `resetPassword` via `newPasswordProblem`; email was always background) +
    the meter. **No hint text on the forgot page** (owner: "dont create any hints" there —
    a hint was added, then removed). Its context test reads `#reset-strength` (mutant
    "context rule off" fails it). Deliberate difference: signed out, the meter knows only
    the typed address; name + history are checked after the right code (no account oracle).

### Outstanding work added by PF-124
- **→ PF-133 (owner, 2026-10-27, folded in, no new ticket):** "Last changed" line on the Password
  card (`passwordChangedAt` exists) + HIBP leak check at sign-in that asks for a change if the
  current password appears in a new leak. Owner asked about bank-style rotation: NO rotation
  period (NIST SP 800-63B-4 forbids scheduled expiry; PCI DSS §8.3.9 only for password-only).
- Real-email check: ✅ **LOCAL passed 2026-10-27** (owner: the code arrived as planned and the
  password was changed with it). Still to do LIVE after deploy — code to the signed-in
  address, other device signed out, alert to the right pair.

### PF-124 live check (recorded on the PF-141 branch)
- PR #64 merged as a MERGE COMMIT (`ea836bf`, 3 commits) and deployed 2026-10-27 (deploy run
  40503141305, all four steps green). Live: `/api/health` ok (`portfolio_prod`);
  `/password/change/code` + `/password/change` → 401 + `no-store` without a token and with a
  bad one; forgot 200, same body; reset with an array → 400; an unknown address + a
  name-word password → the generic BAD_CODE (no account oracle); the live AdminPage chunk
  has `SAVE NEW PASSWORD` + `CHANGE PASSWORD`; index.html preloads no zxcvbn; the zxcvbn
  chunk is `immutable`. Local real-email check passed (owner). The LIVE real-email change
  was WAIVED by the owner (2026-10-27: "if it is working no need to test it again" — inbox
  full of test mail).

## PF-141 — Shared rate-limit counter in MongoDB (2026-10-27, `feat/PF-141-shared-rate-limit`)

Plan approved in chat; owner chose **all 9 limiters** (the recommended option) and asked
for a full explanation in the report + Handbook. Closes auth gap #4 and PF-120's accepted
risk "in-memory rate-limit store is per serverless instance".

- **Why:** express-rate-limit's default store counts in the memory of ONE instance. Vercel
  runs several, and a cold start empties memory, so "10 sign-ins / 15 min" was "10 per
  instance, per restart". Standards: OWASP API4:2023, OWASP Authentication Cheat Sheet,
  NIST SP 800-63B-4 §3.2.2 (limit failed attempts).
- **NEW `models/RateLimit.js`** — `{ _id: '<prefix>:<key>', hits, resetAt }`, TTL index on
  `resetAt` (GC only; the store compares `resetAt` itself). New collection → no migration;
  Mongoose `autoIndex` builds the TTL index like Session's (measured on portfolio_dev).
- **NEW `middleware/mongoRateLimitStore.js`** — express-rate-limit v8 Store (`init`, `get`,
  `increment`, `decrement`, `resetKey`, `localKeys: false`, `prefix`). `increment` = ONE
  atomic `findOneAndUpdate` upsert with an update PIPELINE (`updatePipeline: true` —
  Mongoose 9 refuses arrays without it); the window is decided by the DB clock `$$NOW`; a
  duplicate-key race on the first insert retries once. It calls `connectDB()` itself:
  `globalLimiter` runs before app.js's `connectDB()` middleware and connections use
  `bufferCommands: false`. Rejected `rate-limit-mongo` (brings its own `mongodb` driver;
  ours is held at ~7.5.0).
- **Wiring:** `store: new MongoStore('<name>')` on all 8 limiters in `rateLimiter.js` +
  `viewLimiter` in `blogRoutes.js`; one store instance per limiter (ERR_ERL_STORE_REUSE),
  unique prefix (ERR_ERL_DOUBLE_COUNT). Caps, windows, messages unchanged.
  `globalLimiter` → `passOnStoreError: true` (FAILS OPEN, so `/api/health` still answers
  during an outage); the 8 route limiters fail CLOSED (default).
- **`seed.js` also wipes `RateLimit`** — counts now survive a backend restart; one E2E run
  spends 9 of authLimiter's 10 (measured), so a local re-run without a reseed would 429.
- **Tests:** NEW `mongoRateLimitStore.test.js` (23): two separate limiter instances share
  one cap of 10 (6 + 4 → the 11th is 429 on BOTH) with a memory-store CONTROL (20 pass);
  20 concurrent increments = 20; window open / closed / end never moves; get; prefixes;
  decrement only inside the window; resetKey; dup-key retry; other errors thrown; TTL index;
  globalLimiter fails open; every route limiter + the blog view counter fail closed (doubles
  as the wiring guard); a cold instance connects itself. `refreshLimiter` / `googleLimiter`
  tests now connect + clear the test DB; stale "counter lives on the instance" comments fixed
  (those two, contactLimiter, auth.loginShape).
- **Mutants 12/12 killed** (scratch copy, `cmp`-checked): window check inverted, +1→+0, no
  connectDB, no retry, global fails closed, decrement ignores window, get ignores window,
  no prefix, forgot/view/auth lose their store, window end moves. The last one SURVIVED the
  first pass — two back-to-back hits share a millisecond — → new test with a window opened
  5 minutes earlier.
- **Real server (owner's `npm run dev` on 5050, portfolio_dev, fake IP via XFF):** forgot
  ×6 → 200 ×5, then 429; restart (watch) → still 429, `RateLimit-Remaining: 0` (a memory
  store would have reset); rows `forgot:203.0.113.41` + `global:203.0.113.41`, TTL index
  present. Cost: one increment = one DB round trip — laptop→Atlas 123 ms vs bare ping
  112 ms (median of 10); production is bom1 → Atlas Mumbai, to be measured live.
- **Gates:** backend 1034 / 57 suites (was 1011 / 56), coverage 84.83 / 76.19 / 88.28 /
  85.51, the three new/changed files 100 %; frontend `check` 2274 / 100; E2E admin +
  forgotPassword + contact **19 / 19** (servers started by hand — `dev:e2e` still broken).
- **Accepted:** a 429'd request still counts (express-rate-limit's behaviour with any
  store); IPv6 clients are keyed per /56 (express-rate-limit v8 default, e.g. `auth:::/56`).

### Outstanding work added by PF-141
- No test pins `seed.js`'s `RateLimit.deleteMany` (seed has no wipe-list test; a removed
  line shows up as a 429 on a local E2E re-run).
- Live: health ok + measure the per-request cost only. No forgot ×6 or any other check that
  could send mail (owner, 2026-10-27: inbox full; the shared count is proven locally).

### PF-141 live check (recorded on the PF-132 branch)
- PR #65 merged as a MERGE COMMIT (`545a2f0`, commits `888b42b` + `ff37b6e`) and deployed
  2026-10-27 (deploy run 40530605142, all four steps green). No email sent.
- `/api/health` ok (`portfolio_prod`). ~15 requests answered by DIFFERENT instance ids →
  the global `RateLimit-Remaining` fell by exactly 1 each time (100 → 85 → 84) — one shared
  count across instances, proven live.
- `/auth/refresh` with a fake token → 401 + `RateLimit-Remaining` 59/60; `/auth/me` → 401 +
  `no-store`.
- Cost: `/api/health` median ~0.30 s (0.24–0.63 s) ≈ PF-128's 0.25 s — the extra Mongo
  round trip (bom1 → Atlas Mumbai) is lost in the noise.
- PR body used `.github/pull_request_template.md` verbatim (owner correction).

## PF-132 — Active sessions + sign out everywhere (2026-10-29, `feat/PF-132-active-sessions`)

Plan approved in chat. Owner chose (1) the PASSWORD re-check before ending a session (OWASP
ASVS 5.0 V7.5.2) over a plain confirm, (2) PF-133's sign-in history to live INSIDE this
card later. Half of auth gap #5 (the other half, history + alerts, is PF-133).

- **Trace:** a family = one sign-in; rotation leaves exactly ONE live row per family, made
  at the last refresh → the list needs no new collection. `revokeAllForUser({ except })`
  (PF-124) already did "every other device"; `protect`'s `isFamilyLive` makes any revoke
  instant.
- **Backend:** `Session` + `startedAt` / `device` / `location` (optional, copied by
  rotation; no migration). NEW `utils/deviceLabel.js` (label only, hand-written — ua-parser
  v2 is AGPL). `issueSession(user, { … })` options object (3 callers + 2 tests).
  `listSessions` (live rows, `createdAt` then `_id` — a same-ms tie flaked 1 run in 4
  before the tiebreak), `revokeFamily` (user-scoped IN the query). NEW
  `controllers/sessionController.js` + 3 routes in `authRoutes.js`; NEW `sessionsLimiter`
  (10/15 min, added to the fail-closed `it.each`). Wrong password 400, this device 400,
  unknown/foreign 404, empty password "required" (skips bcrypt).
- **Frontend:** `authService.getSessions/endSession/endOtherSessions`, NEW
  `hooks/useSessions.js` (refetch on SETTLED), NEW `utils/sessionTimes.js` (nothing finer
  than 15 min), NEW `SettingsSessionsCard.jsx` + CSS in `AdminSettingsPanel.module.css`.
  `ConfirmDialog` gained `initialFocusRef`.
- **Tests:** backend NEW `sessions.routes.test.js` (27) + `deviceLabel.test.js` (18);
  frontend NEW `SettingsSessionsCard.test.jsx` (13, real TanStack, service mocked),
  `sessionTimes.test.js` (10), +1 ConfirmDialog, panel test lists 3 cards.
- **Mutants:** backend 16/16 killed (first pass 15/16 — "empty password allowed" survived
  because bcrypt also refuses '' → test pins the message); frontend 13/13 + 1 dead code
  found and DELETED (`Math.max(0, …)` in `activeText` — a negative age already lands in
  the "last 15 min" branch).
- **Gates:** backend 1080 / 59 suites (was 1034 / 57), coverage 85.1 / 76.85 / 88.66 /
  85.73; frontend `check` 2298 / 102 (was 2274 / 100); E2E admin + forgotPassword 14 / 14
  (servers by hand, `dev:e2e` still broken). E2E logins stored `Chrome on Windows` +
  `startedAt` (Playwright's Desktop Chrome UA), no location off Vercel.
- **Browser (owner's dev servers, portfolio_dev):** card lists 2 real sessions (both
  pre-PF-132 → "Unknown device", the current one took its start from its first rotation);
  dialog focuses the password; dark + light checked; 375 px iframe: page + card overflow 0,
  SIGN OUT wraps under the text. Nothing was signed out (the owner's real sessions).

- **Fold (owner, after the first build):** the card folds like Password — `MANAGE SESSIONS ▾`,
  same classes. Measured live: folded height 89 px = Password's 89 px; open slide 107 → 173
  → 247 → 286 → 304 → 309 px over ~0.35 s; dark + light. +3 fold tests (starts folded +
  inert, opens/folds with focus on the toggle, shares the classes); fold mutants 3/3.

- **Owner reported "password says wrong"** on sign-out-all: traced, NOT a bug. Dev and prod
  have separate passwords; the dev one was changed 2026-10-27 11:33 UTC (local PF-124 email
  test). Proved with a two-browser Playwright probe on the E2E servers: wrong → 400 "Your
  password is wrong.", right → 200, list → this device only, browser B → `/admin/login`.
  The owner then signed in by password and the others were gone.
- **Dialog buttons smaller, EVERY ConfirmDialog** (owner): 12px 20px / 11.5px → 8px 14px /
  11px, measured 36 px tall live (Projects delete confirm opened and CANCELLED).
- **CodeQL on PR #66: `js/sql-injection` (high) on `revokeFamily`** — `req.body.id` went
  into the filter as-is. Not reachable (the route's `isString().bail()` 400s an object;
  "an operator id" test), but the query must not lean on the route → `family: { $eq: family }`
  (Mongoose then throws CastError on an object). New service-level test calls `revokeFamily`
  with `{ $ne: 'x' }`; mutant without `$eq` ends every session → killed. Backend 1081/59.

### PF-132 live check (2026-10-29, after PR #66 → `9ee8b90`, deploy.yml success)
- `GET /api/health` 200, `database: portfolio_prod`. `GET /auth/sessions`, `POST
  /auth/sessions/revoke` and `/revoke-others` → 401 "not logged in" (routes live AND
  protected); control `GET /auth/no-such-route` → 404. No email sent. CodeQL alert #85
  closed by the `$eq` fix (`8df3f7d`).
- Signed-in card on prod: owner to open Settings → Sessions (read only; nothing signed out).


### Outstanding work added by PF-132
- Not tried end-to-end in a browser with TWO real devices (the owner's real sessions were
  not signed out); the API path is covered by `sessions.routes.test.js`. Owner can try:
  sign in in a private window → sign it out from Settings → it lands on login.
- iPadOS reports a Mac User-Agent → its sessions read "Safari on macOS" (no header says
  otherwise; client hints are Chromium-only).

## PF-133 — Sign-in history + new-device alerts + daily digest + leak check (2026-10-29, `feat/PF-133-sign-in-history`)

Plan approved in chat (plain words after the owner said the first draft was too technical).
Owner chose: alert email on a NEW device only (30-day window — owner asked if 90 was too long),
daily digest now (Vercel Cron, owner set `CRON_SECRET` Sensitive/Production 2026-10-29),
leaked-password warning = a banner on every admin page; history kept 90 days, the card shows
10 + SHOW MORE / SHOW LESS up to the 50 sent ("what if the card gets full?"). Closes auth gap #5
and PF-124's fold-in ("Last changed" + leak check at sign-in, no rotation).

- **Trace:** `login` / `googleExchange` / `googleCallback` (not_allowed) / `sendResetCode` /
  `resetPassword` / `changePassword` are every door; `deviceLabel` + `requestLocation` already
  made the PF-132 labels; `isBreached` (PF-125) already fails open; `renderAlert` is the template.
- **Backend:** NEW `models/SignInEvent.js` (kind `sign-in|reset-request|password-reset|password-change`,
  outcome `ok|failed`, `user` null for an unknown address, TTL 90 d on `createdAt`), NEW
  `services/signInLog.js` (`recordEvent` AWAITED — one insert on every path alike, never throws;
  `afterSignIn` in `waitUntil` = new-device email + leak check), NEW `controllers/digestController.js`
  + `routes/cronRoutes.js` (`GET /api/cron/digest`, Bearer `CRON_SECRET`, timing-safe, blank
  secret = off, claims failed rows by run id → exactly once, gives them back on a failed send,
  mail off claims nothing), `GET /api/auth/sign-ins` (own + `user: null` rows, newest 50) in
  `sessionController.js`. `User.passwordLeakedAt` (setPassword clears it; the flag is written
  only while the hash that signed in is still current). `/auth/me` + `passwordChangedAt`,
  `passwordLeaked` (boolean). `vercel.json` `crons` 02:30 UTC (08:00 Colombo). Seed clears
  the history. run-jest deletes `CRON_SECRET`; `.env.e2e` blanks it.
- **Deviation from the plan:** the plan put `recordEvent` in the background; it is AWAITED —
  a security log should be written reliably, and since every path (unknown address, wrong
  password, success) does the same one insert, the timing still says nothing.
- **"Not you? Do this now" (owner, after the first build, before any commit):** both emails get
  a numbered block — change password (Settings → Password), sign out unknown devices (Settings →
  Sessions), can't sign in → "Forgot password?" — plus an OPEN ADMIN button (`FRONTEND_URL/admin`).
  `renderAlert` gained `steps` + `action`; the button is dropped unless the url is http(s) (so a
  blank FRONTEND_URL → no button, steps stay). The history card says "Don't recognise a line?
  Change your password above, then sign out any device you don't know." under a non-empty list.
  Mutants 5/6 → the survivor showed `adminAction`'s own blank check duplicated the template's
  guard → DELETED; card line mutant killed.
- **⚠️ Found by the owner — tests were sending REAL mail (a bounce from admin@test.com).**
  `run-jest.js` DELETED `GMAIL_*`; app.js's `dotenv.config()` re-added them in every worker,
  so local runs had mail on with the real Gmail login since PF-123 (contact tests; now sign-in
  alerts to the test address). Fix: blank them (+ `CRON_SECRET`). NEW `mailOffInTests.test.js`,
  mutant "delete" killed. CI never affected (no `.env`).
- **Test infra:** NEW `setup/noLeakCheckCalls.js` (Jest `setupFiles`): a fetch to
  api.pwnedpasswords.com answers "not leaked" — every suite that signs in would otherwise call
  HIBP from the test machine. Other URLs untouched; a test can still spy on `fetch`.
- **Frontend:** `authService.getSignIns`, `useSignInHistory` + `SIGN_INS_KEY` (in `useSessions.js`),
  `SettingsSessionsCard` RECENT ACTIVITY (own LoadError, OK/FAILED badge — `.badgeFailed` =
  the row-danger pair, reader-local `formatSent`, lists `aria-labelledby` their headings),
  Password card `LAST CHANGED dd MMM yyyy` (visible folded) + invalidates ME + history after a
  change, NEW `PasswordLeakBanner.jsx` in `AdminLayout` (role=alert, CHANGE PASSWORD → `goTo`,
  so the unsaved-changes guard still asks). `adminFoundation` REBUILT_JSX + SessionsCard
  (missed in PF-132) + the banner.
- **Tests:** backend NEW `signInHistory.test.js` (34) + Google ok/refused rows + reset/change
  rows; frontend +5 activity, +2 Last changed, +invalidate check, +2 banner.
- **Mutants:** backend 25/26 (scratch copy). Survivor: `secret.length > 0` removed — EQUIVALENT
  over HTTP (Node trims a header's trailing space, so "Bearer " + empty secret cannot arrive);
  kept as defence in depth, test reworded. Frontend 12/12, files `cmp`-restored.
- **Gates:** frontend `check` 2317 / 102 (was 2298); backend **1124 / 61 suites** (was 1081 / 59), coverage 85.63 / 77.66 / 89.01 / 86.26; E2E admin +
  forgotPassword + contact 19/19 (servers by hand: `dotenv-cli/cli.js` direct, `CI=1`).
- **Browser (owner's dev servers, existing session — NO new sign-in, so no email):** 3 failed
  attempts made by curl (two wrong-password logins, one unknown-address forgot) show as FAILED
  rows; Last changed shows; dark + light checked. Leak banner not seen live (needs a leaked
  password) — covered by tests.

### PF-133 live check (2026-10-29, after PR #67 → `698a031`, deploy run 40921777161 success; recorded on the PF-142 branch)
- `GET /api/health` 200, `database: portfolio_prod`, served from `bom1`.
- `GET /api/auth/sign-ins` → 401 "not logged in", `Cache-Control: no-store`.
- `GET /api/cron/digest` → 401 "Not allowed." with NO header, a WRONG secret and a bare
  `Bearer`; `no-store`. Control `/api/auth/no-such-route` → 404; `/api/auth/me` → 401.
- No email sent. `CRON_SECRET` set by the owner in Vercel (Production, Sensitive) before merge.
- Owner after the merge: reset the PRODUCTION admin password (dev and prod differ by design) and
  put it in `backend/.env` as `Production_PW` → moved to the password manager on advice, the line
  deleted from `.env` (nothing read it; plain text loaded into every local process).
- Still to confirm: Vercel → Settings → Cron Jobs lists `/api/cron/digest`; the first digest.

### Outstanding work added by PF-133
- Live: after merge, `/api/auth/sign-ins` + `/api/cron/digest` → 401 unauthenticated (no email).
  One LOCAL real-email check of the new-device alert by the owner (never repeated live).
- Accepted risk: a distributed attacker could fill `signinevents` with junk attempts (per-IP
  limiters only slow it; TTL 90 d bounds it). Revisit if the M0 storage graph moves.
- Hobby cron runs "within the hour"; a missed day just folds into the next digest.

## PF-142 — Mobile pass (2026-10-29/30, `feat/PF-142-mobile-pass`)

Plan approved in chat (plain words). Owner: most visitors are on phones; buttons too big, footer
status box off-centre, admin "not friendly". Owner chose 44px buttons, hero pair side by side,
ticket PF-142; later asked to remove "DESIGNED & BUILT FROM SCRATCH", centre the admin header +
footer + content, centre the WHOLE public footer (screenshot at ~470px), redesign the phone menu
(chose "card list" of two drafts), hover/tap effects on the menu and a colour-changing ×.

- **Measured first (375px iframe probe):** hero CTAs 52–54px stacked; contact 49–51px; footer
  status 31px left / 16px right; admin header two rows (~150px), strip pills 2½ visible, stat cards
  full-width, 44–46px buttons.
- **ROOT CAUSE of the off-centre footer — a cascade bug, not a design choice:** Footer.module.css's
  `@media (max-width: 899px)` block sat ABOVE the base `.linkGroup` / `.column` / `.status` rules;
  equal specificity → the later base rule wins, so 4 phone declarations never applied since the
  2026-08 mobile pass (status right-aligned, link pair centred, column gap unchanged). mobile.test.js
  passed throughout — it reads what a @media DECLARES, not what applies. Block moved to the END
  (declarations proven identical, postcss diff). NEW `styles/__tests__/mediaOrder.test.js` walks
  EVERY sheet under src/ (proves it walks >30, self-tests the detector); red on the old footer.
  Only Footer had the bug.
- **Public (≤560px, each block LAST in its file):** hero `.ctaPrimary/.ctaSecondary` min-height 44,
  0 18px, 12px, row gap 10 → one line from 360px (wraps at 320); contact `.emailLink/.cvLink/
  .socialLink/.submit` 44px; whole footer centred (identity, brand row, pill, link PAIR as a group —
  columns stay left-aligned inside — status). Copyright → "© 2026 PARINDRA GALLAGE · ALL RIGHTS
  RESERVED" (unit test now anchored `^…$` — a string `toHaveTextContent` is a SUBSTRING match;
  E2E `exact: true`).
- **Phone menu = card list:** brand (not a link — PF-83's focusable count/order unchanged) + ×;
  one glass card, rows `01 ABOUT →` (number + arrow aria-hidden, link names unchanged), 52px rows,
  stagger via `kf-riseIn-portfolio` + `--i`; section being read marked `aria-current="location"`
  (`utils/nav.js currentSectionId`, measured once on open, top ≤ 35% of the screen); CONTACT
  full-width pill; theme + ADMIN; availability line from `About.availableForWork` (footer's rule).
  Hover/`:active`/`:focus-visible`: row tints, label slides 4px + accent, arrow nudges; × fills
  accent + glow + quarter turn; hamburger lines go accent, middle slides; pills press .97.
  `NavAnchor` passes `...rest`. Navbar tests now render inside a QueryClientProvider.
- **Admin (≤560px):** header ONE row (67px): CMS pill hidden, HOME / SIGN OUT 40px round icons
  with the word visually hidden — names stay EXACTLY "↗ HOME" / "⏻ SIGN OUT" (first attempt
  aria-hid the icon → E2E 4 red, name became "HOME"; reverted + unit test pins the names). Strip
  pills 40px, 8×12, 13px. Overview stats 2×2, JUMP BACK IN 2-col grid. `.panel` 16px; `.btnPrimary
  /.btnOutline/.btnDanger` min-height 44 / no vertical padding. Admin footer centred, two buttons
  share the row (tracking .05em keeps BACK TO HOME PAGE on one line from 320px), legal line gets
  64px under it so the fixed ↑ never covers the ©.
- **Gates:** frontend `check` 2327 / 104 (was 2317 / 102); E2E homepage + navigation + footer +
  admin + contact all green (admin 4/4 after the name fix). Backend untouched.
- **Browser:** 320/360/375/414/430/470/600/1280px, dark + light; every changed button 44.0px;
  no page overflow; desktop hero 54px and status card right-aligned unchanged. Tablet (600–899)
  status now hugs LEFT as originally designed (was right, by the same bug).
- **Incident (mine):** an E2E-frontend start ran in the wrong directory and launched a second
  BACKEND on 5050 — it failed on the busy port and idled; killed by PID after proving the owner's
  server (parent started 11:54) was untouched. Start E2E frontend with `npm --prefix`.

### Outstanding work added by PF-142
- Owner to check on a real phone (iOS Safari + Android Chrome): menu stagger, × hover = tap state.
- Tablet 600–899px not reviewed by the owner (only the fixed cascade changed there).

## PF-134 — The site logo: Orbit PG in the site's sky + favicon set (2026-10-30, `feat/PF-134-site-logo`)

**Re-scoped by the owner, 2026-10-30:** NOT an upload feature (the Sprint 15 plan's "logo +
favicon upload, 6 places, no splash flash, reset to default"). "A logo rarely changes", so it
ships as FILES; a later change is a file swap. The splash-flash problem therefore never exists.
The old "logo" was an AI-generated PHOTO of the owner in a VR headset — a blur at 16px, not
ownable (AI output has no copyright in the US), and the face already appears twice on the site.

- **Design round:** concepts page `new mds/Sprint 15/PF-134-logo-concepts.html` (artifact
  https://claude.ai/artifact/UYvANCdh99ahpTaG3emh9w): A monogram, B code mark, C Orbit PG, D Orbit
  PG in a real typeface, E the owner's VR-mask sketch. **Owner picked D with Rubik Dirt.**
  Velric (Mei Suseno) was tried and DROPPED: personal-use licence only.
- **The mark:** "PG" — Rubik Dirt glyph OUTLINES (Google Fonts, SIL OFL: logo use free, no font
  file shipped) — P in text colour, G in accent, an orbit passing behind then in front, a moon;
  set in a piece of the site's sky: night (`--ink`→`--navy`, stars `rgba(226,235,255)`, one amber)
  in dark, paper (`#FBF8F3`→`--ftr` tan, navy stars, accent `#7E4800`) in light.
- **Files:** `src/assets/logo-dark.svg`, `logo-light.svg` (NO rim — every frame on the site
  draws its own amber ring); `public/favicon-dark.svg` + `favicon-light.svg` (WITH rim),
  `favicon.ico` 16/32/48 (dark), `apple-touch-icon.png` 180 (dark on `#050609`). `index.html`
  links ico (`sizes="32x32"` so Chrome keeps the SVG) + `favicon-dark.svg` + the touch icon.
- **Tab icon follows the SITE toggle (owner, same day — first build followed the OS theme):**
  `utils/theme.js` `applyTheme()` sets the SVG icon link's href to `/favicon-${theme}.svg`; it runs
  on mount, toggle and cross-tab change. NOT in the head script (that would change its CSP hash in
  vercel.json + nginx.conf). Chrome checked: load/toggle/reload correct from both starting themes.
  The .ico (non-SVG browsers) stays dark; Safari may keep its own cached icon.
- **`hooks/useLogo.js`** — the ONE import of the logo files; returns the theme's src. One `<img>`
  per spot, so only the theme on screen downloads; no flash (head script sets `data-theme`,
  ThemeProvider's initial state reads it). Called in Splash, Navbar (+ MobileOverlay), Footer,
  AdminLayout, AdminFooter, BrandMark (login, forgot, LoadingScreen).
- **Deleted:** `src/assets/logo.webp`, `public/icons.svg` (zero consumers, hardcoded fills — see
  the PF-79/PF-86 notes; it is gone now).
- **Tests:** `hooks/__tests__/useLogo.test.jsx` (13): dark/light/toggle, light from the FIRST
  render; no `assets/logo` import outside the hook; each of the 6 files calls it; favicon files
  exist + linked; each `favicon-{theme}.svg` exists, is that sky, no `<script>`; theme.test.js +4
  (swap both ways, normalised name, .ico untouched, no link → no throw). Swap removed → 1 fails. Splash/Footer test wrappers gained
  `ThemeProvider`; Splash + Navbar src assertions → `logo-dark.svg`.
  **Mutations:** Footer importing a file directly → 2 fail; hook ignoring the theme → 2 fail.
- **Gates:** frontend `check` 105 files / 2345 tests (2340 before the tab-icon follow-up), lint 0, build OK (logo SVGs emitted hashed,
  30.9 KB each, ~14 KB gzip); backend 61 suites / 1124 tests.
- **Browser (Playwright on the owner's dev server, 1280 + 375px, dark + light):** splash, navbar,
  phone menu, footer, sign-in card all load the right file; 0 console errors. Admin header +
  footer NOT seen (needs a sign-in; same hook + same frames, unit-tested).
- Vercel/nginx serve the root favicon files as files (rewrite only when no file matches; the
  year-long immutable cache is `/assets/` only), so a future favicon change reaches visitors.

### Outstanding work added by PF-134
- Owner: look at the admin header/footer and the tab icon changing with the toggle on the live site.
- Safari / non-SVG browsers use the dark `.ico`; Safari may keep its own cached icon.
- At 16px the tab icon is a coloured disc with a hint of PG (accepted; letters read from 32px).
- Rubik Dirt's specks make each SVG ~31 KB; if it matters, a speck-free 16–44px variant.

### PF-134 live check (2026-10-30, after PR #69 → merge commit `572734f`; recorded on the PF-135 branch)
- Live site serves `favicon-dark.svg`, `favicon-light.svg`, `favicon.ico` and
  `apple-touch-icon.png` — all 200 with the right content types; the live bundle serves the
  hashed `logo-dark` / `logo-light` SVGs.
- Owner checked by hand on the live site: admin header + footer logo, and the tab icon changing
  with the site toggle — passed. That closes PF-134's first Outstanding item.

## PF-135 — Backup download + restore + Settings phone pass (2026-10-30, `feat/PF-135-backup-download`)

Plans approved in chat (plain words). Built as download only, then widened by the owner the same
day: restore in the same ticket (option 1), "fully professional, industry standard, no mistakes";
then (mid-build) every Settings card folds to one line and Settings gets a phone pass with small
buttons. Full reasoning + owner choices: locked-decisions "PF-135".

- **Backend:** `services/backupFile.js` (NEW — `buildBackup`, `validateBackup`, `restoreBackup`,
  `BACKED_UP`/`NEVER_BACKED_UP`, `VERSION`/`UPGRADES`); `controllers/backupController.js`
  (download + self-check, `/restore/check`, `/restore`, safety list + download);
  `routes/backupRoutes.js` (5 routes); `models/BackupSnapshot.js` (NEW); `middleware/upload.js`
  (`translateErrors` wrapper shared by `uploadSingle` + NEW `uploadBackup`);
  `middleware/rateLimiter.js` (`backupLimiter`, one counter for every backup route);
  `utils/passwordCheck.js` (moved from sessionController); `sessionService.signedInAddress`
  (moved from passwordResetController; its `Session` import removed); `SignInEvent.kind`
  + `backup-download` / `backup-restore`; digest names refused backup attempts separately.
- **Test infra:** `__tests__/setup/globalSetup.js` → `MongoMemoryReplSet` (one node, wiredTiger)
  — transactions need a replica set (Atlas is one). Full suite 277 s clean (was 303 s).
  **CI:** `ci.yml` e2e job starts `mongo:7 --replSet rs0` by a step (a `services:` container
  cannot take `--replSet`) + waits for `isWritablePrimary`; script proven locally in Docker
  (port 27117) + a real transaction committed on it. Other jobs unchanged (backend uses the
  in-memory set; migrations needs no transaction).
- **Found while building (each now pinned by a test):**
  (1) Blog `pre('validate')` regenerates the SLUG on any new document → restore would move a
  renamed post's URL; Mongoose `insertMany` does the same → rows go `hydrate` → driver insert.
  (2) `hydrate` alone keeps unknown fields (not strict) → strict `new Model().toObject()` first.
  (3) About's `toObject` virtuals (`hasAvatar`, `hasResume`, `id`) would be WRITTEN →
  `virtuals: false`; `__v: 0` restored. (4) Parallel reads on a transaction session are
  refused ("Only servers in a sharded cluster…") → sequential inside it. (5) Backup lists were
  in natural order (parallel `create` made tests flaky) → sorted by `_id`, files deterministic.
  (6) ConfirmDialog's text is a `<p>` → the restore summary list lives in `extra`.
- **Frontend:** `SettingsBackupCard.jsx` (download / restore / safety copies, folds),
  `PasswordConfirmForm.jsx` (shared with Sessions), `services/backupService.js` (multipart via
  `multipart()`, 60 s timeout on check/restore), `hooks/useBackup.js` (restore = cancel ALL then
  invalidate ALL), `utils/backupFile.js` (`backupFileName`, `backupPickProblem`, `saveJson`
  revoke after 40 s). Account card folds (VIEW DETAILS ▾, SIGNED IN AS … while folded);
  `sessionsBody` → shared `foldBody`; Recent activity labels for the 2 new kinds; phone block
  (LAST in AdminSettingsPanel.module.css): compact 36px buttons, 30px toggles, row buttons
  beside text.
- **Tests:** backend `backup.test.js` (13: download, self-check, migrations list, allow-list),
  `backup.restore.test.js` (42: round trip, back-to-backup, message merge, safety copies + undo
  + cap 3, check writes nothing, 24 refusal cases each on check AND restore with "nothing
  changed", 20-problem cap, unknown fields dropped, auth/limits/415/413, atomicity under a
  forced mid-write failure, 503 without transactions, event + email, VERSION guard, older DB
  accepted), `signInHistory.test.js` +2 (digest), `mongoRateLimitStore` +backupLimiter.
  Frontend `SettingsBackupCard.test.jsx` (22), `backupService.test.js` (4), `backupFile.test.js`
  (+4), `AdminSettingsPanel.test.jsx` (+2 fold), `SettingsSessionsCard.test.jsx` (+1 labels).
- **Mutations:** backend 35/35 killed (scratch copies; 2 media survivors on the first run →
  cases rewritten so each rule is the ONLY one that can refuse its case → killed).
  Frontend 20/20 (2 survivors → tests added: picker reset, history labels).
- **Gates:** frontend `check` 108 files / 2384 tests (was 105 / 2345), lint 0, build OK; backend
  63 suites / 1182 tests (was 61 / 1124), thresholds met; **full E2E 81/81 with `--retries=0`**,
  twice (admin.spec Settings test now downloads a real file and restores it; folds opened).
- **Real server (E2E DB, Atlas):** tampered file → 422 naming the `$set` key; edited counts →
  422; intact file → 200 in ~3.8 s locally (Colombo → Mumbai; ~26 sequential steps); a
  field-by-field diff of download → restore → download: 0 value differences (key order only).
- **Phone probe (Playwright, 375 + 320px, dark + light, all cards open):** no page or card
  overflow; toggles 30px, buttons 36px, eye buttons 40px.
- **Incident (mine, harmless):** an E2E assertion of 5 s timed out on the 4–5 s local restore →
  given 30 s with the reason in a comment; my probes spent the E2E sign-in budget twice →
  reseeded `portfolio_e2e` (the documented fix).

### PF-135 live check (2026-10-30, after PR #70 → merge `9418f6f`, deploy run 41051256345 success; recorded on the PF-136 branch)
- PR CI: E2E 81/81 on GitHub; the new replica-set step printed "Replica set primary ready" 13 s
  after start — its first real run.
- `GET /api/health` 200, `portfolio_prod`, served from `bom1`. All 5 backup routes → 401 "not
  logged in", `Cache-Control: no-store`; control `/api/backup/nope` → 404. No email sent by me.
- Live AdminPage chunk contains BACKUP & RESTORE, RESTORE FROM FILE, VIEW DETAILS, Safety copies.
- Owner on the live site: DOWNLOAD BACKUP (no "cannot be restored" box → production data passes
  every check, media in prod's folder), RESTORE of that same file, the one "restored" email —
  "ok all good". PF-135 DONE.

### Outstanding work added by PF-135
- PF-143 (Certificates) must put its model on `BACKED_UP` (+ a restore test) — the allow-list
  test fails until it does.
- A restore never deletes Cloudinary files → files only an older version used can be orphaned.
- `getUTCDate` mutant of the file name survives in a UTC zone (CI) — the test discriminates
  only off UTC.
- Prod CLOUDINARY_FOLDER ≠ dev's would make a prod backup unrestorable on dev (not a use case).

## PF-136 — Code-scanning cleanup: scan what ships (2026-10-30, `chore/PF-136-code-scanning-cleanup`)

Plan approved in chat (plain words). 59 open CodeQL alerts traced one by one:
- **54 in `docs/design/`** (the frozen prototype; zero imports from `frontend/src` /
  `backend/src` — the matches there are comments citing it) → `paths-ignore: docs/design` in
  `codeql.yml` (inline `config:` on the init step; validated with Ruby's YAML parser). Excluded,
  not dismissed one by one, so a future scan cannot recreate the noise. The workflow comment
  forbids adding a path to silence a finding in shipped code.
- **#65 `js/automatic-semicolon-insertion`** (`blogController.js` `module.exports = {…}`) →
  fixed: the `;`.
- **#66–#69 `js/superfluous-trailing-arguments`** (3 test files, `new StorageEvent(type,
  { key, newValue })`) → FALSE POSITIVE: the HTML standard constructor takes an eventInitDict.
  Dismissed by the owner in the Security tab, reason "False positive" + that explanation
  (verified via the API: all 4 `dismissed / false positive`).
- Standard: OWASP SAST guidance — scan what you ship, fix true findings, dismiss false
  positives WITH a written reason.
- Gates: frontend `check` 108 / 2384, backend 63 suites / 1182 — both unchanged, green.
- After merge: the next master scan closes the 54 + #65 → open alerts 0 (I check via the API).

# Moved verbatim from CLAUDE.md on 2026-10-08 — Project state, commands, architecture, environment

CLAUDE.md had regrown to 164,716 chars (the load warning fires at 40k). These
sections were moved here word-for-word, headings demoted one level; CLAUDE.md
now keeps a one-line rule per entry. Where an entry above says the same thing,
this copy is the newer wording.

### Project state

**Full ticket-by-ticket history is in `.claude/sprint-log.md`** — what each
`PF-NN` built, every sprint gate result, the re-pointing pass, the
owner-requested revision passes, and the Outstanding-work list. Read it
before touching an area a ticket has already been through; this section is
only the current position.

| Phase / sprint | Scope | State |
| --- | --- | --- |
| Phase 1 (PF-1 → PF-51) | the original site | complete |
| Sprint 9 (PF-52, PF-59 → PF-65) | API serves every Phase 2 field | merged |
| Sprint 10 — E6 (PF-66 → PF-74) | design system foundations | merged, PR #4 |
| Sprint 11 — E7 (PF-75 → PF-84) | chrome + Hero → Skills | merged, PR #5, `b8cef24` |
| Sprint 12 (PF-85 → PF-94) | Projects, Blog, Contact, Footer, cutover, a11y | merged, PR #6, `79835e0` |
| Sprint 13 — E8 (PF-95 → PF-106) | Blog | merged, PR #7, `9b2a1ad` |
| **Sprint 14 — E9 (PF-107 → PF-122)** | **Admin panel rebuild** | **IN PROGRESS** — PF-107 built 2026-09-12, PF-108, PF-109 and PF-110 built 2026-09-16, PF-111 built 2026-09-23, PF-112 built 2026-09-25, PF-113 built 2026-10-03, PF-114 built 2026-10-05, PF-115 built 2026-10-07, **PF-116 built 2026-10-08**; branch `sprint-14-admin_page_rebuild` |
| **Sprint 15 (PF-123 → PF-125)** | **Auth + email** — contact notification, credential editing, password reset | **planned 2026-09-12**, not started |

Numbering note: six Jira epics consumed PF-53–PF-58, so the jump from PF-52
to PF-59 is intentional.

#### Sprint 14 — the current sprint

**🔒 LOCKED 2026-09-08 · 9 Sep → 22 Sep · 15 items · 103 points · branch
`sprint-14-admin_page_rebuild`, cut from `master` at `d5cd8bd`.**

⚠️ **The branch is NOT named `sprint-14-admin`** — the sprint plan predicted
that name and the owner cut `sprint-14-admin_page_rebuild` instead, from
`d5cd8bd` rather than the predicted `9b2a1ad` (a later commit on `master`, so a
superset). Its upstream was verified correct on 2026-09-13: created from local
`HEAD`, so it never inherited Git's `autoSetupMerge` default, and
`branch.<name>.merge` points at itself rather than `master`. **A bare
`git push` from it goes to the right place** — which is the thing PF-75 got
wrong.

> **Goal.** The admin panel is a Phase 2 surface — readable in both themes,
> styled like the rest of the site, and safe to sign into and leave a session
> in — the last Phase 1 stylesheet is deleted, and every piece of content the
> public site renders, images included, is managed from it and provably
> matches what the panel shows.

**Full ticket set, with scope, traps and acceptance for each:
`new mds/E9/PF-107-121-sprint-14-plan.md`.** That file is the sprint's
authority; this table is the index.

| Ticket | Title | Pri | Pts |
| --- | --- | --- | --- |
| ~~PF-107~~ | Admin design foundations — shell chrome, token layer, shared patterns ✅ **BUILT 2026-09-12** | Highest | 8 |
| ~~PF-108~~ | Session handling — validate on entry, refresh, clean expiry ✅ **BUILT 2026-09-16** — ⚠️ re-decided mid-ticket: rotating refresh token, NOT a cookie | Highest | 8 |
| ~~PF-109~~ | `/admin/login` rebuilt in Phase 2 ✅ **BUILT 2026-09-16** — ⚠️ background re-decided: the SITE's ambient layer on login AND the shell, no aurora/scanline stage; `riseIn` split per screen | High | 5 |
| ~~PF-110~~ | `GET /api/dashboard/stats` + Overview panel rebuild ✅ **BUILT 2026-09-16** — seven-field response, not the plan's five; `/admin` mounts on 2 requests, was 5 | High | 5 |
| ~~PF-111~~ | Media pipeline — `publicId` everywhere, hard-delete on replace ✅ **BUILT 2026-09-23** — ⚠️ scope grew: delete-on-record-delete, and two live write holes closed | Highest | 8 |
| ~~PF-112~~ | About panel — rebuild, portrait upload, résumé card ✅ **BUILT 2026-09-25** — ⚠️ scope widened TWICE: everything STAGES (incl. the availability toggle), and then a second batch made the panel actually drive the public site (sidebar order, `name`/`title` dropped, location/email wired, dynamic social links). **~21 pts, not 8** | High | 8 |
| ~~PF-113~~ | Projects panel — rebuild, background image + opacity, tech chip picker ✅ **BUILT 2026-10-03** — ⚠️ scope widened by owner: project DRAFTS (title-only, hidden from the site) + REVERT; upload-only background (no URL box). **~12 pts, not 8**. **Batch 2 (same day, owner):** 4 MB uploads + browser resize, inline errors, drag-and-drop, `f_auto,q_auto` delivery, admin `★ FEATURED` pill on the home cards. Report + `Cloudinary-guide-how-your-images-work.pdf` in `new mds/E9/`. Committed in 7 section commits | High | 8 |
| ~~PF-114~~ | Skills panel — rebuild + editing ✅ **BUILT 2026-10-05** — ⚠️ scope widened by owner: skill EDIT incl. level, level DOTS + legend on the home page, owner-managed SECTIONS (`SkillCategory`), three-choice section delete, ◀ ▶ + drag-and-drop (cross-box). **~14 pts, not 5**. No drafts (owner) | Medium | 5 |
| ~~PF-115~~ | Blog + Messages panels restyled ✅ **BUILT 2026-10-07** — ⚠️ scope widened by owner: Blog DRAFTS (title-only, enforced by the MODEL on every path incl. `togglePublish`) + REVERT, checkbox → buttons; Messages STAR + client-side SEARCH (AND, highlighted) + ALL · UNREAD · STARRED, delete confirm. **~11 pts, not 5** | Medium | 5 |
| ~~PF-116~~ | Phase 1 cutover — `:root` deletion, font cutover, admin light theme ✅ **BUILT 2026-10-08** — ⚠️ scope SHRANK: the panel tickets had cleared admin; one site-wide Phase 1 reader was left (`ErrorBoundary`). Body → Space Grotesk, `line-height: 1.6` KEPT, `--acc2` DELETED, title → `Parindra Gallage — …` (owner). ~4 pts | Highest | 8 |
| ~~PF-117~~ | Admin responsive + state audit, both themes ✅ **BUILT 2026-10-11** | Medium | 6 |
| ~~PF-118~~ | Admin ↔ public-site parity audit ✅ **BUILT 2026-10-12** | Highest | 8 |
| ~~PF-119~~ | Google sign-in for `/admin` + production-standard auth ✅ **BUILT 2026-10-12** | High | 8 |
| ~~PF-120~~ | Security review and hardening ✅ **BUILT 2026-10-13** | High | 5 |
| ~~PF-121~~ | Sprint gate, PR, close ✅ **MERGED 2026-10-14** (PR #29, `d243464`) | Highest | 8 |
| ~~PF-122~~ | Owner email address consolidation → `pcgallege@gmail.com` ✅ absorbed into PF-119 | Medium | 3 |

⚠️ **Numbering is CONTIGUOUS — PF-107 → PF-121, no gaps.** An earlier draft
ended the sprint at PF-118 and, when three tickets were added, pushed the gate
to PF-122 rather than renumber them — leaving PF-118 as a hole. Closed by owner
decision on **2026-09-08**, while nothing existed in Jira and no code referenced
the numbers. The parity audit is **PF-118**, Google sign-in **PF-119**, security
**PF-120**, the gate **PF-121**.

⚠️ **103 points is ~1.6× the demonstrated velocity** (Sprint 13 shipped 65,
Sprint 11 shipped 46). A split to a Sprint 15 was offered and **declined by
the owner** — the scope is fixed deliberately. **If the sprint runs long, a
CONTENT ticket slips (PF-114, PF-115) — never PF-120 or PF-121.** In Sprint
13 the squeeze landed on the last two tickets, and here those are the
security pass and the gate.

##### ⚠️ THE DEPENDENCY SPINE IS INVERTED FROM WHAT `sprint-log.md` IMPLIES

**`global.css`'s `:root` can only be deleted once NOTHING reads it**, so
**PF-116 is the LAST styling ticket, not the first.** Every panel must be off
Phase 1 tokens before the cutover can land. Building it early fails with every
admin surface unstyled and no obvious cause.

```
PF-107 (foundations) ─┬─→ PF-109 login ──────────→ PF-119 Google sign-in
                      ├─→ PF-110 overview
                      ├─→ PF-112 about ──┐
                      ├─→ PF-113 projects┤
                      ├─→ PF-114 skills  ├─→ PF-116 cutover ─→ PF-117 audit ─┐
                      └─→ PF-115 blog/msg┘                                   │
PF-111 (media backend) ──→ PF-112, PF-113                                    │
PF-108 (session) ────────→ PF-109, PF-119                                    │
PF-118 (parity audit) ───────────────────────────────────────────────────────┤
PF-120 (security) ← needs PF-108, PF-111, PF-119 landed ─────────────────────┤
                                                                             └─→ PF-121 gate
```

**PF-118 is scheduled EARLY on purpose** — it is a diagnostic, and what it
finds should shape the panel tickets rather than arrive after them.

##### ▶ NEXT: owner picks — PF-117 is UNBLOCKED — and what to raise at the END of the sprint plan

- **PF-114 is BUILT (2026-10-05)** — see `sprint-log.md` and
  `new mds/E9/PF-114-skills-panel-sections-levels-reorder.md`. Skills took NO
  drafts, by owner decision.
- **The automation project is DONE (2026-10-05) — NO Jira ticket, by owner
  decision (recorded here, in the records and in memory instead):** in-memory tests + fast gate, the GitHub
  bots on `master`, GitHub Flow from Sprint 15. See "The GitHub bots" and
  "Branching" sections. Owner's PDF guide goes to `new mds/` (owner is adding
  content requests before it is written).
- **PF-115 is BUILT (2026-10-07)** — see `sprint-log.md` and
  `new mds/E9/PF-115-blog-messages-panels-drafts.md`. **Every admin panel is now
  Phase 2**, so PF-116 (the cutover) is unblocked; zero Phase 1 tokens/classes
  remain in `components/admin` outside comments (grep with a control, 2026-10-07).
- **PF-116 is BUILT (2026-10-08)** — see `sprint-log.md` and
  `new mds/E9/PF-116-phase1-cutover.md`. `global.css` is Tailwind's entry point
  only; body is Space Grotesk; zero Phase 1 tokens/classes anywhere in `src/`
  (guarded by `cutover.test.js`). PF-117 (audit) is unblocked.
  Remaining: PF-117, PF-118 (scheduled early, still not run), PF-119,
  PF-120, PF-121, PF-122. Sprint 14 tickets stay on `sprint-14-admin_page_rebuild`.
- **⚠️ `e2e/footer.spec.js:131` now fails 5/5 in isolation, on clean HEAD too**
  — not a flake any more. Needs a fix ticket before PF-121's gate (Outstanding).
- **⚠️ ASK THE OWNER ABOUT THE LIGHT-THEME UPGRADE at the end of the sprint plan**
  (the PF-121 gate / Sprint 15 planning). Owner, 2026-10-03: light mode is hard
  to read across the home page AND every admin panel; they want a whole sprint
  for it, discussed separately before anything is scoped. Do not start
  re-tuning light values unasked.
- **One small owner question is still open from PF-113:** keep the background
  block's status badge + `MAX 4 MB` caption? (The SESSION card was reworded in
  PF-115.)

##### 🎯 The four the owner named for master-level care (2026-09-08)

1. **The inverted spine above** — PF-116 last, not first.
2. **The featured-projects mismatch — RE-DECIDED 2026-09-16, no longer
   open for PF-118.** The slot rule stands (`order` picks the big card) and
   the owner added its second half: **every featured project carries the
   badge**, small cards included. Built in the 2026-09-16 fix batch. PF-118
   does not re-present the three options.
3. **OAuth account binding** (PF-119). `User.role` is `enum: ['admin']` and
   **no route reads it**, so any account that authenticates is full admin.
   An auto-provisioning callback makes **anyone with a Google account** an
   administrator. Allowlist of one; password login stays as a second door.
4. **Delete-on-replace across every media field** (PF-111) — owner's explicit
   requirement. Four fields store a bare URL with no `publicId`; `resume{}`
   is the one correct pattern. Risk is zero **today** and starts accruing the
   first time the repaired feature is used, which is this sprint.

##### Owner decisions taken at planning (2026-09-08)

- **Upload scope:** About portrait + project card backgrounds + résumé. Every
  replace **hard-deletes** the old Cloudinary file.
- **`Blog.coverImage` is DELETED** — a rolled-back idea, zero consumers, and
  the reason that API surface reads as broken. `Project.imageUrl` goes with
  it, also zero consumers.
- **The blog teaser's two theme-scoped photographs stay PERMANENT** — not
  uploadable. Upholds the 2026-09-07 locked decision.
- **Overview gets a real `GET /api/dashboard/stats`** — grepped first, nothing
  like it exists. ✅ Built by PF-110.
- **Auth gets full session handling** (PF-108) **and Google sign-in** (PF-119).
- **The résumé admin UI is BUILD, not polish** — the backend is complete and
  tested; there is no `type="file"` anywhere in `frontend/src`.

⚠️ **Ticket reports for this sprint go to `new mds/E9/`** — Epic 9. Same rule
as every sprint: OUTSIDE this repo, one folder per epic.

##### The starting state this sprint runs against

**`/admin/*` is the ONLY Phase 1 layout left.** Everything else — header
through footer, `/blog`, `/blog/:slug`, `NotFoundPage` — is Phase 2. Measured
inventory, 2026-09-08:

- **~1,900 lines of admin JSX styled entirely with inline `style={{}}`
  objects.** No Tailwind, no CSS modules, no `.module.css` under
  `components/admin/`. Hover and focus are dozens of `onMouseEnter` /
  `onBlur` handlers mutating `e.currentTarget.style`. An `INPUT` constant is
  copy-pasted into **five** files. ⚠️ **That clause is HISTORY, not the
  present** — PF-107 deleted all five and `adminFoundation.test.js` bans
  re-introducing them; zero matches remain. Read this whole list as the dated
  2026-09-08 inventory it is. ⚠️ It also under-reports the problem: some Phase 1
  tokens live in **inline JSX `style={{}}`**, which the stylesheet-parsing guard
  cannot see — which is how `AdminAboutPanel` blocked PF-116 with every guard
  green until PF-112.
- **Phase 1 token consumption:** `--font-mono` ×47, `--text-muted` ×40,
  `--border` ×32, `--accent` ×29, `--text-primary` ×16, `--text-body` ×16;
  plus `.glass` ×13, `.btn-outline` ×9, `.btn-primary` ×6, `.skeleton` ×6.
  Roughly 14 hardcoded `#f87171` / `#dc2626` reds that never flip.
- **`/admin` + `/admin/login` measure 1.11:1 in light** — invisible, since
  PF-67. The ground flips with the theme and the ink does not.
- **`keyframes/admin.css` is entirely DEAD** — `flt-admin`, `drift-admin`,
  `sheen-admin`, `auroraA`, `auroraB` have **zero JSX consumers** and **no
  `.kf-*` carriers in `animations.css`**. ⚠️ Add the carriers *before* any
  admin module names one, or it silently resolves to nothing.
- **Only ONE admin test exists** — `AdminBlogPanel.test.jsx`, 655 lines, ~45
  behavioural cases, no style assertions. It should survive a restyle
  unchanged; if it goes red, the restyle changed behaviour.
- **Finished backend with no UI:** `POST /api/upload` and both
  `/api/about/resume` routes (no `type="file"` anywhere), `PUT
  /api/skills/:id` (no service caller, no hook), `authService.getMe` (never
  called), `GET /api/projects/:id` + `useProject` (orphan).
- **Two live defects found while planning:** `AdminLayout.jsx:127` matches on
  `i.activeTab`, a property no nav item has — the clause is always
  `undefined` and only the fallback saves it; and `ProtectedRoute` captures
  `state.from` which `AdminLoginPage:29` then discards.
- **`aboutRoutes.js:16` runs `validate` BEFORE `protect`** — the same
  ordering PF-97 fixed in `blogRoutes.js`. An anonymous PUT with a bad body
  gets a 400 describing the schema instead of a 401.

#### What's ready to build with

All on `master`. Exact paths, because they are not guessable from ticket
names:

```
frontend/
  index.html                     FOUC guard (inline, runs pre-paint) + font <link>s
  src/
    main.jsx                     stylesheet import order is load-bearing, see below
    styles/
      global.css                 Tailwind's entry point ONLY since PF-116 —
                                 @import, @source not, @theme, root overflow.
                                 ⚠️ No visual value goes here; tokens.css wins
      tokens.css                 Phase 2 tokens, dual theme, Anton fallback @font-face
      keyframes/
        index.css                single import point — import this, not the parts
        base.css                 the 21 non-variant keyframes (+ dot-ok)
        portfolio.css            flt-portfolio  drift-portfolio  sheen-portfolio  riseIn-portfolio
        blog.css                 flt-blog  sheen-blog  riseIn-blog   (no drift — correct)
        admin.css                flt-admin  drift-admin  sheen-admin  riseIn-admin  auroraA  auroraB
                                 ⚠️ riseIn is PER-SCREEN since PF-109 — 16/22/18px;
                                 there is no bare `riseIn` or `.kf-riseIn` any more
      animations.css             the .kf-* carriers — see Silent failures
      motion.css                 reduced-motion layer — imported LAST, deliberately
      patterns.module.css        shared structural patterns, pulled in via composes:
    providers/                   ThemeProvider  MotionProvider  SplashProvider
                                 each with its context in a SEPARATE module
    hooks/                       useTheme  useReducedMotion  useSplashReady
                                 useSplashControls  useAbout/useBlog/useProjects/useSkills
                                 useVocabulary — PF-97: the tag/tech pool.
                                 ⚠️ useDeleteVocabulary invalidates the BLOG
                                 caches too; the delete cascades server-side
                                 useRecordView — PF-99. ⚠️ Invalidates
                                 NOTHING, deliberately: copying the other
                                 mutations would refetch the post being
                                 read on every page view
    components/
      motion/                    index.js barrel — Reveal, CountUp, Marquee
      ambient/                   index.js barrel — PageShell, StarfieldCanvas,
                                 CursorGlow, GrainOverlay
      splash/                    index.js barrel — Splash
      icons/                     BrandIcons.jsx — inline SVG on currentColor
      layout/                    Navbar ThemeToggle Footer SkipLink
                                 ScrollToTop ScrollToHash
      blog/                      PF-99: ViewCount — the per-post view counter.
                                 3 consumers (BlogPage, BlogSection,
                                 AdminBlogPanel). ⚠️ Renders NOTHING below
                                 one view, so an absent counter is the
                                 normal case, not a bug
    pages/
      BlogPostPage.jsx           PF-99: /blog/:slug. ⚠️ Uses NO Reveal —
                                 the prototype's reader has no data-reveal
                                 and animates the article once with riseIn
    utils/                       ALL React-free and directly unit-testable:
      theme.js                   normalise, readTheme, applyTheme, toggleLabel
      motion.js                  prefersReducedMotion, subscribe…
      nav.js                     navModel, isBlogPath, sectionHref
      splash.js                  shouldShowSplash()
      parallax.js                computeParallaxTransform()
      loginError.js              loginErrorMessage() — see Silent failures
      blogMeta.js                PF-98: formatMonth/formatReadTime — MOVED
                                 here from BlogSection.jsx once /blog became
                                 a second consumer. ⚠️ byRecency did NOT move
      aboutStats.js              2026-09-25: DEFAULT_STATS/statDelay/
                                 parseStatValue/statCards — the About
                                 section's stat cards, read from About.stats.
                                 ⚠️ Falls back to the built-in four on
                                 `undefined` ONLY; `[]` renders NOTHING, or a
                                 deleted card reappears
      social.js                  PF-112: socialEntries() — which social rows
                                 exist and in what order. ⚠️ An empty URL
                                 renders NOTHING, never a dead link
      blogForm.js                PF-97: postToForm/formToPayload/formErrors
                                 + tagList/hasTag/toggleTag/removeTag.
                                 ⚠️ emptySection()/emptyForm() are FACTORIES,
                                 not constants — a shared object hands every
                                 section the same arrays
```

⚠️ **`src/hooks/__tests__/` now exists** (PF-97, `useVocabulary.test.jsx`),
as does `src/components/admin/panels/__tests__/` (the first admin component
test). Both follow the per-module convention; neither existed before.

⚠️ **PF-107 (2026-09-12) added the admin foundation layer.** Everything below
is on `master`'s working tree, not yet committed:

```
frontend/src/styles/
  admin.module.css               THE shared admin layer — panel/card, every
                                 field variant, 7 button variants, chips,
                                 badges, list rows, empty states, skeletons,
                                 banners. ⚠️ Compose from this; adding a
                                 Phase 1 token to any admin stylesheet turns
                                 adminFoundation.test.js red (the token no
                                 longer exists since PF-116 — it resolves to
                                 nothing)
  __tests__/adminFoundation.test.js  postcss-parsed structural guards — **24
                                 cases as of PF-112**, not the 18 once written
                                 here. The count tracks PHASE_2_SHEETS, grown
                                 from 3 entries to 6. ⚠️ That list is EXPLICIT,
                                 not globbed: a sheet left out of it is silently
                                 exempt from the Phase-1-token guard.
                                 cutover.test.js (PF-116) now scans ALL of
                                 src/ as the backstop
frontend/src/components/admin/
  AdminLayout.jsx + .module.css  rebuilt shell. ⚠️ --admin-header-h is 67px,
                                 MEASURED — the reused 44px ThemeToggle is the
                                 tallest child, not the prototype's 40px logo
  AdminFooter.jsx + .module.css  NEW — the panel never had a footer
  AdminFlashContext.js           context in its own module, FAILS OPEN
  AdminFlashProvider.jsx         provider only — lint rule
  __tests__/AdminLayout.test.jsx 20 tests; the shell had none
frontend/src/hooks/
  useAdminFlash.js               raise the saved banner. ⚠️ read+write in ONE
                                 hook, unlike splash — every panel is a writer
  useMe.js                       the signed-in account. ⚠️ FIRST consumer of
                                 authService.getMe, which had none. retry:false
  useMessages.js                 extracted from AdminMessagesPanel. ⚠️ keeps
                                 the literal ['messages'] key so the sidebar
                                 badge and the panel SHARE one cache entry
```

⚠️ **PF-109 (2026-09-16) added `pages/AdminLoginPage.module.css`** (the
login card, registered in `adminFoundation.test.js`'s `PHASE_2_SHEETS`) and
the carriers `.kf-typeIn`, `.kf-floatY`, `.kf-ringPulse`, `.kf-barGrow`,
`.kf-sheen-admin`, `.kf-riseIn-{portfolio,blog,admin}`. `auroraA`/`auroraB`
still have **no carrier and no consumer** — the login's aurora stage was
replaced by the site's ambient layer (owner decision) — and
`flt-admin`/`drift-admin` have **no prototype source at all** and can never
acquire one. ⚠️ **Six admin-only keyframe bodies were WRONG until PF-109**
(`typeIn`, `floatY`, `ringPulse`, `sheen-admin`, `auroraA`, `auroraB`) —
each had zero consumers, so nothing on screen ever showed it. `scanline` is
still wrong for both screens and deliberately untouched (both consumers
removed by decision) — see Outstanding work.

⚠️ **PF-110 (2026-09-16) added the dashboard stats layer.** `backend/src/
controllers/dashboardController.js` + `routes/dashboardRoutes.js` —
`GET /api/dashboard/stats`, protected, seven counts in one call;
`frontend/src/services/dashboardService.js`, `hooks/useDashboardStats.js`
(`DASHBOARD_KEY = ['dashboard','stats']`), `utils/dashboard.js`
(`greetingFor`), and `components/admin/panels/AdminOverviewPanel.module.css`
(registered in `adminFoundation.test.js`). ⚠️ **The shell and the footer no
longer read any list hook** — badges, meta line and footer counts all come
from `useDashboardStats()`, and every count-changing mutation hook
invalidates `DASHBOARD_KEY` explicitly (`useDashboardStats.test.jsx` pins
which). A new create/delete mutation that forgets the line leaves the badges
stale for five minutes. ⚠️ `AdminPage`'s state is `{ tab, compose }` and
`AdminBlogPanel` takes `initialView` — that is how `+ NEW POST` opens the
editor.

⚠️ **PF-113 (2026-10-03) added the shared admin building blocks** — compose
from these, do not write a third copy:

```
frontend/src/components/admin/
  ConfirmDialog.jsx + .module.css    every admin delete confirm. Focus → CANCEL
  VocabularyPicker.jsx + .module.css the tag/tech chip picker (type prop)
  UploadPill.jsx                     the clipped-but-focusable file pill
  mediaBadge.js                      PENDING SAVE / REMOVE ON SAVE / LIVE / …
  DropZone.jsx                       batch 2 — drag-and-drop on an upload card
  panels/AdminProjectsPanel.module.css
frontend/src/hooks/useStagedFile.js  one staged upload slot (File | 'remove')
frontend/src/utils/mediaFile.js      imageSpec(), RESUME_SPEC, prepareFile() — the ONE
                                     pick/drop path; MAX_UPLOAD_MB = 4 (Vercel 4.5 MB)
frontend/src/utils/resizeImage.js    batch 2 — browser resize, ≤ 2400 px, WebP
frontend/src/utils/projectForm.js    the Projects form as data + draft rules
frontend/src/services/multipart.js   ⚠️ the Content-Type: undefined helper
```

`.uploadPill` / `.fileInput` moved into `admin.module.css`. All three new
sheets are in `adminFoundation.test.js`'s `PHASE_2_SHEETS`, and a new
`REBUILT_JSX` list guards the rebuilt components' SOURCE for Phase 1 tokens,
Phase 1 classes and `onMouseEnter` — the inline-style blind spot.

⚠️ **`/admin` and `/admin/login` mount the SITE's ambient layer** (PF-109):
`StarfieldCanvas` + `CursorGlow` + `GrainOverlay` as siblings of the shell,
and `.shell` paints NO background — an opaque one hides the canvas with no
error. `AdminLayout.test.jsx` guards both.

✅ **`/admin` is fully Phase 2 in both themes since PF-116 (2026-10-08)** —
every panel moved off Phase 1 in PF-107 → PF-115, and PF-116 deleted
`global.css`'s `:root` and switched the body font. The light theme is still the
one the owner finds hard to read site-wide — that is the separate light-theme
sprint, not a cutover leftover.

- **Motion primitives**: `import { Reveal, CountUp, Marquee } from
  '../components/motion'`. `Reveal` needs `type="up"|"pop"|"rise"|"left"`
  matched to the prototype's `data-reveal` for that element.
- **Tokens**: flat tokens + 5 channel triplets, dual-theme via
  `html[data-theme]`. `--acc2`/`--acc2rgb` were **DELETED in PF-116** (owner)
  — the prototype's pill was their only consumer, and no screen uses it.
- **Fonts**: `--font-display` (Anton 400 only), `--font-body` (Space
  Grotesk), `--font-mono` (JetBrains Mono), all in `tokens.css`, served
  from the Google Fonts CDN — there are no `.woff2` files in this repo.
- **35 keyframe definitions** — the design's **32 distinct keyframes,
  counted as 34 names** (`riseIn` once per screen since PF-109, the way
  `flt` always was), plus `dot-ok` (2026-08-29, the LIVE SITE dot), the
  only one with no prototype source. `keyframes.test.js` keeps it in a
  separate `ADDITIONS` list so the 34 still means the design's own set.
  There are **11** `flt`/`drift`/`sheen`/`riseIn` variants, not 12: the
  Blog prototype has no `drift`, so `drift-blog` does not exist and never
  should. ⚠️ Verify a keyframe against the prototype that OWNS it — six
  admin-only bodies shipped wrong for three sprints because they were
  transcribed by symmetry with the Portfolio screen.
- **Test helpers** live in `src/test/` — currently just `leadsWithIcon.js`.
  The bar for putting one there rather than duplicating per-file is that
  the *assertion itself* is subtle enough to need its reasoning written
  once.

### Commands

Everything runs from `frontend/` or `backend/` — there is **no root
package.json**.

#### Frontend (`frontend/`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server on :5173; proxies `/api` + `/uploads` → `backend:5000` |
| `npm run build` | Production build → `dist/` |
| `npm run lint` | ESLint over the whole package (flat config, `eslint.config.js`) |
| `npm run test` | Vitest **watch** |
| `npm run test:run` | Vitest once |
| **`npm run check`** | **The local fast gate** — lint `--max-warnings=0` + `test:coverage` + build, ~15 s |
| `npm run test:coverage` | Vitest once + v8 coverage (thresholds enforced in `vite.config.js`) |
| `npm run test:e2e` | Playwright; `e2e/global-setup.js` refuses to run unless the backend's DB name matches `/e2e\|test/i` |
| `npm run preview` | Serve `dist/` on :4173 — the production backend blocks this origin (CORS is exact-match); use `-- --port 5173` to verify against it |

Single test: `npx vitest run src/components/sections/__tests__/HeroSection.test.jsx`
or `npx vitest run -t "renders the marquee"`.

#### Backend (`backend/`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | `node --watch src/server.js` on :5050 (macOS AirPlay owns 5000). ⚠️ NOT nodemon since 2026-10-05 — removed with its `chokidar → braces` chain (GHSA-vfj7-8cjw-p6xm, NO patched version); `--watch` is built into Node ≥ 20.13 and restarts on changes to any file the server imports |
| `npm run dev:e2e` | same, env from `.env.e2e` — port 5055, `portfolio_e2e` |
| `npm start` | `node src/server.js` |
| `npm run seed` | **wipes** Project/Skill/Blog/About/**User** then reseeds from `src/seed.js` |
| `npm test` | Jest via `scripts/run-jest.js` — **never `npx jest`**. IN-MEMORY MongoDB, parallel workers, ~60 s |
| `npm run test:coverage` | Jest + coverage (thresholds in `package.json`), ~60 s — **the backend half of the fast gate** |
| `npm run test:atlas` | the same suite against a REAL server (`portfolio_test` on Atlas), one file at a time, ~10 min — rarely needed |

⚠️ **The tests use an IN-MEMORY MongoDB since 2026-10-05** (`mongodb-memory-server`,
pinned to 7.0.14 in `package.json` `config`). `src/__tests__/setup/globalSetup.js`
starts one server for the run; `setup/perWorkerDatabase.js` rewrites `MONGO_URI`
in EVERY worker to `portfolio_test_<JEST_WORKER_ID>`, so files run in parallel
without wiping each other — and the app's `connectDB()`, the test helper and the
migration tests' child processes all follow the one rewrite. ~10 min → ~60 s.
Proven by probe: connected to `127.0.0.1/portfolio_test_1` while `.env` named
Atlas `portfolio_dev`.

`scripts/run-jest.js` still forces `NODE_ENV=test` and rewrites `MONGO_URI`'s
database name to `portfolio_test` — now the FALLBACK guard, and the target of
`--atlas` / `TEST_MONGO_URI`, the only two ways to reach a real server. Bypassing
the wrapper still points the suite at whatever `backend/.env` names.

Single test: `npm test -- src/__tests__/blog.test.js` or
`npm test -- -t "increments views by one"`.

#### Migrations (`backend/src/migrations/`)

Numbered, idempotent, run in order, read `MONGO_URI` **directly** — point it
at the target database deliberately. Never edit one that has run in
production; write the next number.

⚠️ **THERE IS A RUNNER NOW (2026-09-26)** — prefer it over invoking a script
by hand, because only the runner records what was applied:

```bash
npm run migrate:status     # what has this database had applied? reads only
npm run migrate:dry        # dry-run everything pending
npm run migrate            # apply pending, and RECORD each one
npm run migrate:baseline   # record as applied WITHOUT running (one-time)
npm run migrate:verify     # prove every migration is safe to run twice
```

A **`migrations` collection** now tracks `{ name, checksum, appliedAt,
durationMs, baseline }` per database, so "did 008 run on prod?" is a query
rather than a memory. `portfolio_dev` is baselined; **production is NOT yet**.

⚠️ **The runner SPAWNS each migration as a child process, never `require()`s
it.** 003/004/005/006 capture `--dry-run` at MODULE SCOPE and 001 exports no
`run()`, so an importing runner would ignore the flag for four of them — a dry
run against production would WRITE. Do not "simplify" this to an import.

⚠️ **The checksum guard refuses to run at all** if an applied migration's file
has changed. That is the "never edit an applied migration" rule, enforced.

⚠️ **`migrate:verify` must never point at `portfolio_test`** — it seeds and
leaves data behind, which surfaces later as isolation residue in the Jest
suite. It refuses that name; CI uses `portfolio_ci`.

⚠️ **Migrations reach production through the DEPLOY PIPELINE now**, behind a
GitHub approval gate — not by hand before the PR. See
`.github/workflows/deploy.yml` and
`new mds/E9/ci-cd-and-migration-pipeline.md`.

⚠️ **EXPAND before the deploy, CONTRACT a release later.** Adding a field is
safe ahead of the code that reads it; removing one while old code still reads
it is an outage. The PR template asks which it is.

#### The gate — FAST locally, all SEVEN on GitHub (changed 2026-10-05)

**Owner decision, 2026-10-05:** work the industry way — seconds while building,
a fast gate before hand-off, the full gate on CI after a push. Made possible by
the in-memory test database; full record in `locked-decisions.md`.

**Before every hand-off — the fast gate (~1½ min, SIX of the seven):**

```bash
cd frontend && npm run check            # lint --max-warnings=0 + test:coverage + build
cd backend  && npm run test:coverage    # in-memory, parallel; runs every test
```

**On GitHub after every push to `sprint-*`** — `ci.yml` runs ALL SEVEN, and
`all-checks-pass` is what branch protection trusts. Nothing was dropped; E2E
moved to where it is cheap by default.

**Run E2E locally (`cd frontend && npm run test:e2e`) when** a ticket changes
page behaviour an E2E spec covers (navigation, splash, blog, contact, admin
login/overview, footer), or when CI's E2E job went red.

**Mutation testing** — for NEW guard logic only, and backend mutants in a
scratch copy, never the tree the dev server's `node --watch` is watching.

⚠️ **History — why the old rule existed, kept so it is not re-learned.** Until
2026-10-05 the rule was "run all SEVEN locally, in order": two holes were found
one sprint apart (`npm test` does not chain to E2E; `test:coverage` was missing
from the documented gate while CI ran it in both packages), and each time a
"full" local gate was green while CI was red. The fast gate keeps BOTH lessons —
coverage runs locally in both packages, and E2E is never skipped, only moved to
CI by default. What changed is the cost: the backend suite talked to Atlas over
the network (~10 min, twice) and now does not.

⚠️ **Backend branch coverage is the TIGHTEST margin in the project** —
66.66% against a 60% threshold at the time (72.26% as of 2026-10-05), the headroom where every other
metric sits 15–25 clear. It is the number most likely to cross unnoticed on
a backend change, and it is exactly the one the old five-command gate did
not run.

`frontend/coverage/` is **gitignored and untracked as of 2026-09-16** (pulled
forward from PF-121 at the owner's request, right after PF-108's commit). It
had been committed since Sprint 7, so every coverage run dirtied the tree with
~110 generated files. The report still lands on disk; git no longer sees it.

#### Docker & CI

`docker compose up` — frontend :5173, backend :5050→:5000, mongo :27017,
mongo-express :8081. Dev convenience only; production is Vercel + MongoDB
Atlas + Cloudinary.

CI (`.github/workflows/ci.yml`, Node 20) — **SIX jobs since 2026-09-26**:
`credential-scan`, **`audit`** (`npm audit --audit-level=high`, both packages),
**`migrations`** (applies every migration to a throwaway Mongo, then proves
idempotency), `frontend` (lint → test:run → coverage → build), `backend`
(Mongo 7 service, `test:coverage`), `e2e` (needs both). `all-checks-pass`
aggregates them and is the **single required check** for branch protection.

⚠️ **Triggers now include `sprint-*`** — CI used to run only on `master`/`main`,
so a sprint branch had NO checks until its PR opened.

⚠️ **A job added to `all-checks-pass`'s `needs:` must ALSO be added to the
`if` block inside it**, or it is silently optional: the gate reports success
while that job is red, and branch protection trusts the gate alone.

Also `.github/workflows/codeql.yml` (SAST, PR + weekly),
`.github/dependabot.yml`, `.github/pull_request_template.md`, and
`.github/workflows/deploy.yml` (the CD pipeline: plan → **approval gate** →
migrate → deploy → smoke test).

#### ⚠️ The GitHub bots — LIVE ON `master` since 2026-10-05 (automation project)

**Bots read the DEFAULT branch only.** Until 2026-10-05 `dependabot.yml` and
`codeql.yml` existed only on the sprint branch and did NOTHING. They reached
`master` through small PRs (#8, #19, #22, #23) — never by merging the sprint.
On `master` now: `ci.yml` (master's older 4-job version until Sprint 14 merges),
`codeql.yml`, `dependabot-automerge.yml`, `health-check.yml`, `dependabot.yml`,
the PR template, and `backend/scripts/smoke-test.js`. **`deploy.yml` is still
sprint-only** — it acts on every push to `master` and waits for the PF-121 merge.

| Bot | What it does | Guard |
| --- | --- | --- |
| **Dependabot** (alerts + security updates + weekly version PRs) | opens update PRs Mondays; groups split dev-tools / build / site-patch / site-minor; majors always single PRs | nothing merges without CI |
| **`dependabot-automerge.yml`** | owner's **industry-typical** policy: dev tools + Actions patch/minor AUTO; live-site packages **and build tools (vite, @vitejs)** patch AUTO, minor WAITS; majors and indirect deps WAIT; unknown groups REFUSED | "auto" = `gh pr merge --auto --squash` → merges only when **All Checks Pass** is green. Uses `pull_request_target` safely (never checks out PR code) |
| **`health-check.yml`** | hourly (`:17`) + "Run workflow" button: `smoke-test.js` against `vars.PRODUCTION_API_URL`, asserts `database === portfolio_prod` | read-only; GitHub emails the owner on failure; ⚠️ public-repo schedules auto-disable after 60 days without activity |
| **CodeQL** | security scan, every PR + weekly | — |
| ~~Claude bot~~ | **REMOVED by owner (PR #22)** — re-add any time with `/install-github-app` | — |

Repo settings flipped by the owner 2026-10-05: **Allow auto-merge** ON,
**Dependabot alerts + security updates** ON, **Automatically delete head
branches** ON. Branch protection on `master`: PR required, **0 approvals** (GitHub
never lets you approve your own PR), required check **All Checks Pass**. The
"master" RULESET exists but is **disabled** and targets nothing.

⚠️ **Auto-merged Dependabot PRs move `master` on their own** — #9 and #10 did on
2026-10-05 — so a long-lived branch drifts. **Sync it**: `git merge origin/master`,
keep the branch's `package.json` + apply master's bumps, **regenerate lockfiles
with `npm install` (never hand-edit)**, fast gate, commit. Done once
(`b15b42b`). ⚠️ "Dev tools never reach the site" is FALSE for **build tools**
— vite builds what ships — hence their live-site rule.

⚠️ **Open Dependabot PRs target OLD `master`** (pre-Sprint-14). Leave them
until PF-121; Dependabot rebases them onto the new `master` then. #15 (jsdom 30),
#16 (vitest 5) and #20 (backend-site-minor — DB connection "buffering timed out")
genuinely FAIL and are a follow-up ticket; #24–#27 are major Actions upgrades.

⚠️ **`deploy.yml` uses `cancel-in-progress: false`, the OPPOSITE of `ci.yml`** —
cancelling a deploy mid-migration leaves the database in an unknown state.

### Architecture

Two independent packages. The frontend reaches the backend only over
`/api/*` — dev via the Vite proxy, prod via `VITE_API_URL` on a **different
origin**.

#### Backend — Express 5 + Mongoose, serverless-shaped

`src/server.js` (local `listen`) and Vercel both import `src/app.js`.
Middleware order in `app.js` is load-bearing:

`helmet` → `cors(corsOptions)` → `globalLimiter` (100 req / 15 min / IP) →
`morgan` → JSON/urlencoded parsers (10 kb cap) → `/uploads` static →
`GET /api/health` → **`connectDB()` middleware** → routes → `notFound` →
multer-error translation → `errorHandler`.

- **`connectDB()` runs on every request**, ahead of all routes, caching the
  connection on `global` across warm invocations. `config/db.js`'s
  `assertExplicitDatabase()` throws if `MONGO_URI` has no database path —
  the driver would otherwise silently use a DB literally named `test`
  (PF-66). It never calls `process.exit`; a failed connect throws and the
  middleware turns it into a 500.
- **`/api/health` sits IN FRONT of that middleware** and swallows connect
  errors, returning 200 with `database: null`. A status-code monitor reads
  green during a DB outage — assert the `database` field instead.
- **Route → controller → model.** `routes/*Routes.js` wire
  `router.<verb>(path, [rules, validate], [protect], handler)`; controller
  functions and their express-validator rule arrays (e.g. `blogRules`) live
  together in `controllers/*Controller.js`.
- **`middleware/auth.js` `protect`** verifies the `Bearer` JWT and sets
  `req.user`. Public GETs are open; writes need `protect`. Admin list
  endpoints are `GET /<resource>/admin/all`.
- **`middleware/validate.js`** runs the rule array and 400s on failure.
- **`errorHandler` + `utils/AppError.js`** are the one funnel — throw
  `new AppError(msg, status)` or `next(err)`; never respond from a catch.
  Per-route rate limiters layer on top (blog view counter is 30/min).
- **Models** (`models/*.js`): User (bcrypt), Project, Skill (`order`), Blog
  (`sections[]`; `slug`, `readingTimeMinutes`, `publishedAt` derived in
  **two** hooks — `pre('insertMany')` on raw POJOs, then `pre('validate')`;
  read the PF-95 / PF-86 entries before touching them), About (a **single**
  document — bio, stats, `resume{url,publicId}`), Contact, Vocabulary,
  **SkillCategory** (PF-114 — owner-managed Skills sections; `Skill.category`
  stores its `key`; six defaults created LAZILY on first read of an EMPTY
  collection, which is safe only because deleting the LAST section is refused).
- **Uploads**: `middleware/upload.js` (multer, **4 MB**, memory) →
  `services/storage.js` → `config/cloudinary.js`. ⚠️ **4 MB is the ceiling —
  Vercel refuses request bodies over 4.5 MB, in production only** (PF-113
  batch 2). Image URLs come back as `…/upload/f_auto,q_auto/…`; nothing is
  passed at upload (upload-time `quality` INFLATED files — Silent failures). `isConfigured()` gates
  the résumé route with a clean 503; `POST /api/upload` has no such guard.
- **Four databases by convention** (see `.env.example`): `portfolio_prod`
  (Vercel), `portfolio_dev` (`backend/.env`), `portfolio_test` (`npm test`
  rewrite), `portfolio_e2e` (`.env.e2e`).

#### Frontend — React 19 + Vite SPA

Provider nest in `main.jsx`: `QueryClientProvider` (staleTime 5 min, retry
1, no refetch-on-focus) → `ThemeProvider` → `MotionProvider` → `App`.
`SplashProvider` is mounted lower, inside `HomePage`, so `/admin` and future
Blog routes never carry it.

Stylesheet import order in `main.jsx` is locked and breaks **silently** if
disturbed: `global.css` → `tokens.css` → `keyframes/index.css` →
`animations.css` → `motion.css` (last).

`App.jsx` — `BrowserRouter` with **three separate `<Routes>` blocks** so
chrome can be excluded per route: navbar (all routes except `/admin/*`),
`<main id="main-content">` (`/`, `/admin/login`, `/admin` + `/admin/*`
behind `ProtectedRoute`, `*` → `NotFoundPage`), footer (same exclusion).
`SkipLink` is the first child; `ScrollToTop` is last.

Data flow: component → `hooks/use*.js` (TanStack Query) →
`services/*Service.js` → `services/api.js` (one axios instance). The request
interceptor attaches `localStorage.portfolio_token`; the response
interceptor clears it and redirects to `/admin/login` on a 401 for admin
paths. `apiUrl()` is for URLs the browser fetches itself (anchor hrefs,
`<img src>`), which must be absolute in prod.

`HomePage` is the Phase 2 rebuild: ambient layer (`StarfieldCanvas`,
`CursorGlow`, `GrainOverlay`) + `Splash` gate + sections Hero → About →
Skills → Projects → Blog teaser → Contact, each wrapped in
`<ErrorBoundary>`. API-wired sections: Skills, Projects, Blog, Contact.
⚠️ **About is API-wired too as of 2026-09-25** — bio, stat cards, portrait,
availability line and email all read the About document, so "About and Hero
are transcribed static (PF-81)" is HISTORY. Hero stays static apart from
`availableForWork` and `hasResume`; its name, title and body copy are
literals by owner decision. `/admin/login` and the
`/admin` shell are Phase 2 (PF-107, PF-109) and mount the same ambient
layer; the Overview (PF-110), About (PF-112), Projects (PF-113) and Skills
(PF-114), Blog and Messages (PF-115) panels are Phase 2 — every admin panel.
⚠️ **The home Skills section is built from the owner's SECTIONS** (PF-114): one
box per `SkillCategory` holding ≥ 1 skill — PF-82's fixed five is HISTORY.

### Environment

**Everything runs on FREE TIERS** (owner, 2026-10-03): Vercel, MongoDB Atlas M0
(512 MB total), Cloudinary Free (25 credits/month; 1 credit = 1 GB storage OR
1 GB bandwidth OR 1,000 transformations). The owner will pay for a domain and
nothing else. **SSL is free on Vercel** with a custom domain. Weigh every design
against these limits and never propose a paid add-on as the fix. ⚠️ **Vercel
caps every request AND response body at 4.5 MB**, which is why uploads stop at
4 MB.

macOS, zsh. Use `brew`, `jq`, `sed -i ''` with the empty argument, `~` not
`%USERPROFILE%`.

Backend runs on **port 5050** — macOS AirPlay occupies 5000. Inside Docker the
internal target stays `backend:5000`.

E2E runs isolated: database `portfolio_e2e`, backend 5055, frontend 5174.

Prefer `lsof -sTCP:LISTEN -ti:PORT | xargs kill` over pattern-matched
`pkill`. **The `-sTCP:LISTEN` is not optional.** A bare `lsof -ti:PORT`
returns every process holding a socket on that port, clients included, not
just the listening server — so piping it to `kill` takes down whoever is
*connected* to your dev server along with the server. Concretely, a port
audit on 2026-08-18 found four PIDs on 5173/5174/5055/5050 but only three
listeners: the fourth was **Google Chrome** (PID 11172), holding
`[::1]:58572->[::1]:5173 (ESTABLISHED)` because a tab was open on the dev
server. `lsof -ti:5173 | xargs kill` would have killed the browser.
Re-running with `-sTCP:LISTEN` drops it and leaves exactly the three
servers. That same OR-vs-AND trap applies to `lsof`'s selectors generally:
`-p PID -iTCP` unions them and prints every process's TCP sockets — use
`-a` to intersect (`lsof -nP -a -p PID -iTCP`).

Backend tests live in `backend/src/__tests__/`. Run via `npm test`, never
`npx jest` — the wrapper rewrites the Mongo URI to `/portfolio_test`, which is
the only thing making `clearDB`'s wipe safe.

Frontend tests use **per-module `__tests__` directories** — `src/utils/`,
`src/styles/`, `src/providers/`, `src/hooks/`, `src/components/motion/`,
`src/components/ambient/`, `src/components/splash/`,
`src/components/layout/` and `src/components/sections/` each have their own.
Not a top-level `src/__tests__/`.

**Shared test HELPERS — as opposed to test files — live in
`src/test/`**, beside `setup.js`. There is exactly one so far:
`src/test/leadsWithIcon.js` (2026-08-29), used by four `__tests__`
files. The bar for putting one there rather than duplicating it
per-file, the way `localName`/`pick` are duplicated, is that the
ASSERTION itself is subtle enough to need its reasoning written once —
that helper exists because the obvious version of the check is silently
vacuous (see Silent failures). A plain convenience wrapper should still
be copied into the file that uses it.

⚠️ It is `leadsWithIcon.js`, not `.test.js`, and not under a
`__tests__/` directory. That matters beyond tidiness: `global.css`'s
`@source not` rules exclude exactly those two patterns from Tailwind's
scan, so a helper named either way would be excluded — but one named
like this is NOT, and any bare utility-looking token in it would be
emitted into the shipped stylesheet. Verified for this file by building
with and without it: **67,767 bytes either way**, so it leaks nothing.
Re-check that if a second helper lands here.

**One file deliberately breaks that convention**:
`styles/__tests__/revealTransition.test.js` (PF-93) reads every
`components/**/*.jsx` and every `*.module.css` under `src/`, because it is
a repo-wide structural guard rather than a module's own test — there is no
single module it belongs to. The PF-93 ticket placed it there. If a second
cross-cutting guard appears, this is the precedent to follow rather than
inventing a `src/__tests__/`.

#### ⚠️ Branching: GitHub Flow from Sprint 15 (owner, 2026-10-05)

**`master` is the only permanent branch** (production, protected). From Sprint 15:
**one short-lived branch per ticket** — `feat/PF-NN-…`, `fix/…`, `chore/…`,
`docs/…` — each with its own PR, CI and Vercel preview, **squash-merged** and
auto-deleted. A hotfix is the same flow from `master`. No `develop`/`release`
branches (Git Flow) — rejected as the older, heavier model. **Sprint 14 finishes
on its sprint branch** (no mid-sprint switch); jira sprints stay a planning
concept, not branch names.

**Work on a `master`-based branch WITHOUT leaving the sprint checkout:**
`git worktree add -b chore/x ../My_Portfolio-bots origin/master --no-track`
(`--no-track` = no inherited upstream; first push `-u`). Remove afterwards with
`git worktree remove`, then `git branch -D` — **`-D` is correct after a squash
merge** because squash makes a NEW commit, so `-d` cannot see it as merged.

**The first push of a new branch is always `git push -u origin <branch-name>`,
never a bare `git push`.** This is not style — PF-75 was pushed straight to
`master`, bypassing the sprint branch and its PR gate, and the cause is a
default that will repeat on every sprint branch created the same way.

Creating a branch from the remote-tracking ref (`git checkout -b sprint-N-x
origin/master`, or picking `origin/master` as the source in VS Code) triggers
Git's `branch.autoSetupMerge` default of `true`: branching from a
remote-tracking ref sets upstream automatically, so the new branch inherits
`branch.<name>.merge = refs/heads/master`. That reads as "my upstream is
master," and any push honouring it lands on `master`. VS Code's Git extension
pushes to the configured upstream refspec, so its push button does exactly
that with no warning. Verified on `sprint-11-main-page`, whose reflog reads
`branch: Created from origin/master`.

Sprint 9's and Sprint 10's branches were fine because their upstreams were set
by an actual `-u` publish. That is the habit to keep: `-u` on first push
overrides whatever upstream the branch inherited at creation, so it makes the
mistake impossible regardless of how the branch was created. Branching from
local `master` instead of `origin/master` also avoids it, but relies on
remembering at creation time rather than at push time.

Check with `git branch -vv` before pushing. The bracketed name is the upstream —
if it does not match the branch's own name, a push will go somewhere else.

After a push, confirm the remote actually moved: `git ls-remote --heads origin
<branch>` must match local `HEAD`. Compare them rather than assuming the push
landed because the command exited cleanly — that is exactly how PF-75 reached
`master` unnoticed. Claude does not run the push (see Working agreement), but
should offer this check when asked whether one landed.


### PF-136 live check (2026-10-30, after PR #71 → squash `07a4d36`; recorded on the PF-137 branch)
- master code scanning: **0 open** (65 fixed, 6 dismissed); CodeQL + deploy runs success.
- Owner dismissed CodeQL #66–69 (`StorageEvent` false positives) and Dependabot #62 `deepmerge`
  (low, dev-only via jest → jest-config, no patched version; `npm audit --omit=dev` = 0) as
  tolerable risk → **Security tab all zero** (Dependabot / code scanning / secret scanning).

## PF-137 — Blog `content` removal (contract migration 011) + auth & security post (012) (2026-10-30, `feat/PF-137-blog-content-removal`)

**What:** the CONTRACT half of PF-59. `Blog.content` (Phase 1's single Markdown string) leaves the
schema, the code and the data. Owner added mid-ticket: a full "Authentication and Security" blog
post, delivered by its OWN migration 012 (owner chose separate file + DRAFT).

- `migrations/011-blog-content-removal.js` — raw driver; classify each row OK / UNSET / BLOCKED.
  ⚠️ BLOCKED = non-blank `content` and no sections (content is the only copy): counted BEFORE any
  write; any BLOCKED → nothing written, `Refusing:` error, exit 1 (dry run too) → pipeline stops
  before Deploy. Blank content with no sections is unset (nothing to lose).
- `migrations/012-blog-post-auth-security.js` — one post, DRAFT (`published: false`,
  `publishedAt: null`), text INSIDE the file (the checksum covers only this file), slug + reading
  time (11 min) written as literals; upsert `$setOnInsert` keyed on slug + an existence check →
  NEVER overwrites a post at that URL (owner edits survive). Tags `Security`, `Authentication`
  upserted into the tag vocabulary. Every factual claim in the post was checked against the code
  (one fixed: there is no sign-up route).
- `models/Blog.js` — `content` path deleted (tombstone comment), fallback removed from reading time,
  the body validator and `applyDerivedFields`.
- `controllers/blogController.js` — body rule = sections only; `content: 0` projections and
  `.select('-content')` deleted (dead once 011 has run; the pipeline migrates before it deploys).
- `utils/blogQuery.js` — comments only. Not touched: migration 001 (ran in prod), frontend (no reader),
  `backupFile.js` (strict mode already drops `content` from old files — now pinned by a test).
- **Safe in one release:** the LIVE code already worked with no `content` on any row, so migrate-then-
  deploy has no window where old code needs the field.

**Tests:** new `011-…test.js` (11), `012-…test.js` (7); `blog.test.js` (fixtures → sections; content-only
publish refused AT THE DOOR — `Blog.create` spy, because rules and model give the same 400; a sent
`content` is never stored, read from the raw collection); `blog.sections-schema.test.js` (no path;
content is not a body); `blog.query.test.js` (deleted the "does not search content" case; list check →
`sections`); `backup.restore.test.js` (+1 old file with `content`).
**Mutation:** 011 — never-block, blank-as-text, refuse-after-write, dry-run-writes, controller accepts
content (survived until the spy was added), schema path re-added: all killed. 012 — overwrite, published,
reading-time formula, slug, dry-run writes: killed; `$set` vs `$setOnInsert` SURVIVES (equivalent under
sequential runs — the existence check runs first; `$setOnInsert` only matters in a race).
**Gates:** backend 1201 / 65 suites (was 1194 / 64), coverage 87.14 / 79.35 / 90.25 / 87.78; frontend
`npm run check` 2384 / 108 files, lint 0, build OK (no frontend change).
**Dev DB:** `migrate:dry` → 4 posts, 0 with content; `migrate` applied 011 + 012; second direct run of
each: all OK. `migrate:verify` not run locally (needs a throwaway DB — CI's migrations job runs it).
**E2E:** not run locally (`dev:e2e` broken locally, Outstanding PF-127); CI runs it on push.
**After merge:** pipeline Migrate shows 011's counts (expect Blocked: 0) — approve; the post appears in
Admin → Blog as a DRAFT for the owner to read and PUBLISH.

### PF-137 live check (2026-10-30, after PR #72 → squash `58337e4`; recorded on the PF-143 branch)
- Owner published the auth & security post in prod AND dev.
- `GET /api/health` ok, `portfolio_prod`. `GET /api/blog` → 5 posts, newest = the new post, NO
  `content` key on any row. `GET /api/blog/<slug>` 200, 17 sections, 11 min, tags Security +
  Authentication, `publishedAt` 2026-10-30T15:25:30Z, no `content`. No email sent by me. PF-137 DONE.

## PF-143 — Education + Certificates (2026-10-30/31, `feat/PF-143-education-certificates`)

**What (owner, 2026-10-30; plan `~/.claude/plans/no-need-to-add-nifty-hellman.md`):** a row under the
About photo + buttons — Education TIMELINE (left) + Certificates ROWS (right), TEXT ONLY, ≤6
certificates + VIEW ALL (always shown); `/certificates` = picture cards (supunsathsara.com's idea) →
a big view at `/certificates/<slug>`; two admin panels; every visible word editable. Owner chose:
no "in progress" status; two columns (from three samples); timeline + list style.

**Backend**
- `models/Education.js` (LinkedIn's fields), `models/Certificate.js` (slug from title+issuer, unique
  by suffix, REMADE on rename only while a draft), `models/fields.js` (monthYear "2025"/"2025-06",
  httpsUrl, pictureSlot). Drafts: `published` default FALSE; publish needs issuer+issued /
  degree+start (model rules). End ≥ start compared at the coarser precision.
- `controllers/entryController.js` — ONE factory for both lists: public GET (published, `publicCache`),
  `/admin/all`, create (order = end), update, delete (row then file), `PUT /reorder` (exactly the
  stored set — length AND found), picture upload/remove on a DEDICATED route (`/:id/image`,
  `/:id/proof`). Typed field allow-list (Skills' `skillPayload` rule) — picture/slug never writable.
- PDF → picture: uploaded as an Cloudinary IMAGE resource, delivered as `pg_1,f_auto,q_auto/….jpg`.
  MEASURED on the free account 2026-10-30: the `.pdf` itself 401 (PDF delivery off), page 1 200.
- `About` +7 section-text fields (defaults = frontend `SECTION_TEXT`, pinned by a test), rules in
  `aboutController`. Backup: both models on `BACKED_UP`/`LISTS`, `UNIQUE.certificates = slug`,
  **VERSION 2** with `UPGRADES[0]` (a v1 file restores with both lists empty). Dashboard stats +2
  fields (`education`, `certificates`) → NINE fields. Seed: demo rows (one draft certificate).

**Frontend**
- `sections/EducationCertificates.jsx` (inside `AboutSection`, after `.grid`); `pages/CertificatesPage.jsx`
  (lazy, ONE route `/certificates/:slug?` so the big view never remounts the grid). Big view: URL-driven
  dialog, root = backdrop, Esc/←→/Tab trap, close = Back if opened from the grid else REPLACE, ←→
  REPLACE, neighbours preloaded, page scroll locked. `nav.js` `isCertificatesPath` → sub-page nav
  (all sections incl. BLOG + CONTACT, ← GO BACK).
- Admin: `EntryListPanel.jsx` (shared: Section text card → About; the form; the list with ↑↓ + drag,
  staged until SAVE ORDER, reconciled with the live list; HOME badge on the first 6 published certs),
  `AdminEducationPanel` / `AdminCertificatesPanel` (config only), `MonthYearField` (month + year
  SELECTS). Unsaved guard: up to three parts; SAVE only when exactly one is pending; EDIT/CANCEL ask
  only when the FORM is dirty. `mediaFile.pictureOrPdfSpec` (`resizable` may now be a function).
  Nav: Education + Certificates after Blog. Backup card counts + "N education · N certificates".

**Tests:** backend `entries.routes.test.js` (new, 39), backup/dashboard updated (+v1 upgrade, +dup slug).
Frontend new: monthYear, sectionText (backend parity), entryForm, EducationCertificates,
CertificatesPage, AdminCertificatesPanel, AdminEducationPanel; nav/mediaFile/AboutSection/AdminLayout/
SettingsBackupCard updated; adminFoundation lists +5. E2E new `certificates.spec.js` (2, NO sign-in —
the authLimiter budget).
**Mutation:** backend 15 mutants → 4 survived at first: the reorder duplicate check was REDUNDANT
(deleted), extra-unknown-id / slug self-collision / backup duplicate slug were untested (tests added)
→ all killed. Frontend 12 → 1 survived (staged order dropping a new entry; test added) → killed.
**Gates:** backend 1242 / 66 (was 1201 / 65), cov 87.47 / 79.4 / 91.02 / 88.27; frontend 2458 / 115
(was 2384 / 108), lint 0, build OK; full E2E 83/83 locally (dev:e2e worked around:
`node node_modules/dotenv-cli/cli.js -e .env.e2e -- node src/server.js` + Vite on 5174, `CI=1`).
**Browser:** dark + light at 1710px, phone 388px iframe (no overflow; links/buttons 44px); big view
on phone. Admin panels NOT seen in a browser by me (sign-in needs the owner's password) → owner checks.
**Dev DB:** demo rows tagged `[PF-143 DEMO]` (2 education, 3 certificates, 2 Cloudinary files) left for
the owner's admin check; remove with the scratch script or delete in the panel.

### Outstanding work added by PF-143
- Admin panels' look checked only by unit tests + the owner (I cannot sign in).
- A visitor cannot DOWNLOAD a PDF certificate (free-tier PDF delivery is off) — only its picture
  and the issuer's verify link. Would need the résumé-style proxy if ever wanted.
- Education `proof` file has no page of its own; the home row links the picture/URL as "PROOF ↗".
  → **REMOVED 2026-10-31** (polish below): no proof at all.

### PF-143 polish — owner review of Education (2026-10-31, same branch, before the PR)
Owner tested on localhost and asked (each item theirs; recorded in locked-decisions PF-143 polish):
- **Removed:** education `skills`, `proofUrl`, `proof` file; Education's Section text card and the
  `educationHeading` About field (heading fixed: "education is education").
- **Logo (upload only):** `Education.logo` (pictureSlot), `PUT/DELETE /api/education/:id/logo`;
  `entryController` `allowPdf` (default false — a logo PDF is 415; certificates pass true). Home: a
  LIGHT disc (dark theme `#F6F3EC`, light `#FFF` + hairline), thin accent ring + soft glow, 44px
  (38px ≤560), beside degree/school; dot 11→7px, centred on the disc (`.step:has(.logo)`). Searching
  a school list was REJECTED after measuring: Hipo list has no Sri Lankan schools, Wikidata has them
  but almost no logos (P154), Clearbit's logo API is dead.
- **Website:** `Education.website` (httpsUrl); the school NAME and the LOGO open it in a new tab
  (the logo link is `aria-hidden` + `tabIndex -1` — one link per school for keyboard/SR).
- **Dates TYPED with suggestions** (`MonthYearField` rewritten: inputs + `<datalist>`, was selects):
  month accepts 6/06/jun/June/sept → JUN on leaving; red problem under the box on LEAVING (not while
  typing); "Month is optional" under the box (the select's "(optional)" was cut to "("). Education
  adds an optional DAY (Day · Month · Year): stored `YYYY-MM-DD`, shown "04 MAY 2008" (blog style);
  the day list offers only that month's days; leap years (÷4, not centuries unless ÷400) on both
  sides — backend `fields.isMonthYear` rejects 31 APR / 29 FEB 2025. A typo is passed up AS TYPED
  (`typedMonthYear`) so the save is refused, never silently dropped.
- **Required, said clearly:** Education school + start + end required on EVERY save (drafts too);
  degree optional (school becomes the title line). `*` via CSS `content: ' *' / ''` (empty alt — the
  name stays "School"), "* Indicates required", "This field is required." under the box, banner NAMES
  the fields (EntryListPanel only; other panels still count).
- **Order:** a NEW education entry is placed by date (end, then start; newest on top) — `isNewer`
  option; the order stays draggable; certificates still append.
- **Caption:** the picture block's caption follows `accept` (no "OR PDF" for a logo).
**Tests:** backend 1259 / 66 (entries 58 tests); frontend 2476 / 115; lint 0; build OK.
**Mutation:** day-in-month guard (backend) → 2 fail; the order shift on create → 2 fail; restored (cmp).
**Browser:** home row dark + light 1710px, 388px iframe (no overflow; disc 38px) with a TEMPORARY
data-URL logo on the demo rows (removed after). Admin form seen by the owner (works).
**Flake seen:** frontend coverage run timed out 2–10 tests when run in PARALLEL with the backend
suite (5 s userEvent tests, incl. untouched password tests); clean on rerun alone.

### PF-143 polish, round 2 — Certificates, hero, clean-up (2026-11-02, same branch, before the PR)
Owner asked (each item theirs; reasons in locked-decisions "PF-143 polish 2"):
- **/certificates on the site's ambient layer** (PageShell + StarfieldCanvas + CursorGlow + Grain, /blog's order).
- **No Section text for Certificates either** — every word fixed; deleted `utils/sectionText.js`
  (+ test), the six `certificates*` About fields + rules, and EntryListPanel's whole Section text
  card (no panel used it any more). REVERSES 2026-10-30 "every word editable".
- **Date boxes** say DD · MM · YYYY; Chrome RESERVES the datalist arrow's width even while hidden —
  measured; `.box::-webkit-calendar-picker-indicator { display:none }` + 10px side padding.
- **Certificate form:** title + issuer + issue date required on EVERY save (drafts too, Education's
  rule); dates `withDay`; optional `description` (≤1000, counter "n / 1000", shown in the big view,
  `white-space: pre-line`); caption names types "PNG, JPG/JPEG, WEBP OR PDF". Counters on
  Education's description/activities too (`textField({ max })`).
- **Tags = ONE per certificate, required** (owner: "one certificate can't have two pills"):
  `Certificate.tags` (list, validated 1..1, trimmed/deduped), own vocabulary type `cert`
  (separate from blog `tag`); picker `single` (picking another REPLACES); deleting a `cert` tag a
  certificate uses → 409 naming them (`keepOne`; impact returns `blocked`). Public: pills from the
  published certificates' tags, ONE at a time, `?tag=`, the picked one again / ALL / a tap on the
  page BACKGROUND (document listener, non-control targets inside the page) → all. Tags never
  printed on a card or in the big view. The issuer filter is gone.
- **Pins:** `Certificate.pinned`; admin switch (`toggleField`, `role="switch"`, stages until SAVE);
  public 📌 on a small light disc, card TOP-LEFT (owner moved it there, 22–24px); none on home.
- **Order:** pinned ALWAYS first, then the owner's drag order (`sort: { pinned:-1, order:1 }`);
  a new certificate is placed by issue date and never above a pin (`isNewer` pin-aware; the create
  placement now runs in the list's own sort and appends at max(order)+1); admin ↑ ↓ / drag stay
  inside the row's group (`config.group`, `clampDrop`) — a row can never cross the pinned line.
- **Cards:** picture edge to edge (√2 : 1, `cover`), details on their own lower half; label "VIEW".
- **Home row:** text a step smaller twice; disc 38px (34 ≤560), TOP-aligned (centred it sat 3.3px
  off the dot — measured); cert titles get a 44px tap area on phones (padding + negative margin).
- **Hero:** the three role pills → `TypingRoles` (5 roles incl. Tech Explorer, Problem Solver;
  prototype timings 85/2600/40/600 ms; waits for the splash; reduced motion = first role, no caret;
  SR hears the list once); white (dark) / `--navy` (light), thick `currentColor` caret; LOUD
  button on its own row under it.
- **Light paper** `--bg #EDE8DF → #F5F2EC` (+ the hero `.lightPlate` triplet) — the first
  light-theme UPGRADE before launch, by owner request.
- **Seed:** demo education/certificates only on throwaway DBs (`seedsDemoEntries`, same allowlist
  as the demo password) — "don't push this dummy data to production".
- **Backend clean-up** (owner: "unused API routes and code"): deleted `GET /api/projects/:id` (no
  site caller; Postman request removed); 9 exports nothing imported (blogQuery, passwordPolicy,
  fields, newPassword, backupFile); Mongoose deprecations → `returnDocument:'after'`
  (sessionService) and the test suites' `validateSync()` → `helpers/validationError.js` (await
  `validate()`); test output 0 warnings (was dozens). Migrations untouched (checksum guard).
- **Phone + both themes pass:** every changed screen at 388px dark + light — 0 overflow; fixed
  home title taps (20→44px) and picker chips (32→36px, shared with Blog/Projects).
**Tests:** backend 1273 / 66, 0 Mongoose warnings; frontend 2497 / 115; lint 0; build OK.
**Mutation (each caught, restored with cmp):** starfield on the page; typing splash gate + timer
cleanup; always-required issuer; keep-one-tag delete guard; pinned-first sort; pin-aware placement;
pinned-group move rule; background reset.
**Not run locally:** E2E (dotenv bin clash, Outstanding PF-127) — specs read; CI runs them.
**Dev data (owner's dev DB only):** `[PF-143 DEMO]` rows, `cert` tags, a pin — scratch scripts
`demo-rows.js remove`, `demo-tags.js remove`, `demo-pin.js unpin`.

### PF-143 live checks (recorded on the PF-144 branch)
- **Check 1 (mine, 2026-11-02, after PR #79 → merge `1537679`, CI + CodeQL + Deploy green; read-only,
  no email):** health → `portfolio_prod`; `/api/education`, `/api/certificates`, `/api/vocabulary/cert`
  = 0 items (no demo data); About has no `certificates*` fields; `GET /api/projects/:id` → 404;
  `PUT /certificates/reorder` unauthenticated → 401; home typing line live (5 roles), no pills;
  `/certificates` starfield + "No certificates to show yet.".
- **Check 2 (2026-11-02, end of day): Education PASSED on prod** — 4 real entries newest first
  (Westminster, IIT, NIBM, Mahinda College Galle), 4 logos load, 8 new-tab links, day dates, Mahinda
  = school as title, no overflow. **Certificates: 0 published on prod yet** → check cards / pills /
  pin / order once the owner publishes some (Outstanding work).
- Dev clean-up done 2026-11-02 (demo rows, tags, pin and their Cloudinary files removed).

## PF-144 — Projects rebuild: picture-on-top cards, a page per project, /projects with search (2026-11-03, `feat/PF-144-projects-rebuild`)

Owner (2026-10-30, ticketed 11-02, plan approved 11-03): text over a background picture "can't be
read" → picture ON TOP, words below (reference: pubuduishan.com — ideas only); each project its own
page; home VIEW ALL → `/projects` with search like `/blog`. Owner's answers: keep big card +
terminal; page = free sections like a blog post; a CATEGORY label on the picture; show dates, role,
client. Report: `new mds/Sprint 15/PF-144-projects-rebuild.md`.

**Backend**
- `models/sectionSchema.js` (NEW) — Blog's section shape as a factory `makeSectionSchema(ownerIsPublished)`;
  Blog passes `=== true`, Project `!== false`. Blog behaviour unchanged (its suites pass untouched).
- `models/Project.js` — `slug` (Certificate's rule: unique by `-2` suffix, remade on rename ONLY while
  a draft, sparse unique index), `sections[]` (≥1 when published), `categories` (≤1, list shape for
  the vocabulary cascade), `role` / `client` (≤80), `startedOn` / `endedOn` (`fields.monthYear`) +
  `ongoing` (end-before-start and ongoing+end refused). `description` stays = the card summary.
- `utils/projectQuery.js` (NEW) — `?q=` (title, summary, role, client, category, tech, every section),
  `?tech=` (repeat, ANDed, anchored), `?category=` (one); `escapeRegex` exported from `blogQuery.js`.
- `projectController.js` — list filters; `getProjectBySlug` → `{ project, prev, next, index, total }`,
  draft 404; `sanitiseProjectBody` drops `slug`. `projectRoutes.js` — `GET /:slug` with `publicCache`.
- Vocabulary type `category` (model enum + `TARGETS`, cascade strips like `tech`).
- Migration **013-project-pages** (EXPAND): slug + one `Description` section from `description` where
  missing; raw driver, idempotent, `planFor` pure + exported. Dev applied 2026-11-03 (4 updated; rerun
  0). **Production: runs through deploy.yml's Migrate gate.**
- Backup **VERSION 3**: `UPGRADES[1]` (2→3) applies 013's `planFor` to a v2 file's projects —
  without it every pre-PF-144 backup would be REFUSED ("a project needs a page").
- `seed.js` — categories + a Description section per project; vocabulary seeds `category`.

**Frontend**
- `components/admin/SectionsEditor.jsx` + `.module.css` (NEW) — Blog's editor extracted; Blog AND
  Projects use it. `blogForm.js` exports `sectionsToForm` / `sectionsPayload` / `sectionErrors`.
- Projects panel: Summary, Category (picker `single`), Role, Client, Started / Finished + Ongoing
  (`MonthYearField`), Sections (starter: Description / Key Features / Outcome & Impact), required `*`,
  "This field is required.", banner NAMES fields in screen order; "Background" → "Project picture",
  slider + `percentToOpacity` / `opacityToPercent` / `OPACITY_*` DELETED.
- `components/projects/ProjectCard.jsx` (NEW) — picture top (`pictureAt` → Cloudinary
  `c_limit,w_800|1200,f_auto,q_auto`), category + ★ FEATURED solid pills on it, 📅 date line, title
  (ONE stretched link), 2-line summary, role · client, VIEW PROJECT. `CalendarIcon` added to icons.
- Home section: big card + terminal kept, ≤ 4 projects (`HOME_PROJECTS`), VIEW ALL PROJECTS → .
  `CardLayers`, `ProjectLinks`, numerals, scrim and their CSS DELETED.
- `pages/ProjectsPage.jsx` (`/projects`) — BlogPage's mechanics; CATEGORY (one) + TECH (AND) chip rows;
  styles COMPOSED from `BlogPage.module.css`. `pages/ProjectPage.jsx` (`/projects/:slug`) —
  BlogPostPage's reading view composed from its sheet + header facts, GitHub / LIVE SITE, big picture
  (16:9 reserved), Tech Stack. `nav.js` `isProjectsPath` (nav without PROJECTS, ← GO BACK).
- `useProjects(params)` keyed `['projects','list',params]`, `useProject(slug)` `['projects','page',slug]`.

**Verification:** backend 1320 / 68; frontend 2543 / 120; lint 0; build OK; **E2E 85 / 85 locally**
(new `e2e/projects.spec.js`, 2 tests). Mutation: backend 10/10 killed (scratch copy + green control),
frontend 13/13 killed (md5-checked restore). Browser (dev, temporary demo values removed after):
home / `/projects` / a project page — dark + light, 1459px + 375px frame, scrollWidth 367 (no overflow).
**Found in recheck:** the page's picture pushed the sections ~460px down on load → 16:9 reserved;
a panel test raced the refusal's deferred focus (now Summary, not GitHub URL, comes first) → waits for it.
Admin panel in the browser (owner signed in): picker said "No categorys" → `NOUNS[*].many`, test added;
EDIT on a migrated project opens clean (SAVE dim).

### Outstanding work added by PF-144
- CONTRACT (a release after 013 is live): unset `backgroundImage.opacity` from projects + drop the
  schema path (nothing reads it).
- The big card is taller than the terminal now, so the terminal panel stretches with empty space
  under its 8 lines (owner to judge on the live site).
- Owner to fill real categories, roles, clients, dates and page sections in the panel (prod); until
  then a migrated project shows its text twice (summary + Description section).
- PF-143: check certificates on prod once some are published.

### PF-144 part 2 — section pictures + smaller pills + forgiving search (2026-11-03, same branch)
Owner asked after part 1 (choices: ≤4 per section, optional caption, big view like Certificates that
closes on Esc / outside click, same ticket; pills too big; "full stack" found nothing; a mobile
pass in both themes; explain the upload security in plain English → new
`new mds/Sprint 15/Authentication-and-Security-Handbook-sources.md`).
- Backend: `sectionSchema` `{ withImages }` (images ≤4, pictures count as content); `Project.media`
  ledger; `POST /api/projects/:id/images` (protect → multer → magic bytes → 4 MB → ledger ceiling →
  upload → atomic capped `$push`); `attachSectionImages` (ledger-only, 400 on unknown),
  `sweepUnusedPictures` after save, delete destroys the ledger; `media`/`media.*` stripped.
  `utils/searchTerms.js` (escapeRegex moved here) used by `blogQuery` and `projectQuery`.
- Frontend: `SectionPictures` (staged picks via `prepareFile`, captions, ×, ≤4) in the shared
  `SectionsEditor`'s new `aboveBody` slot; panel save order (upload → one PUT; new = draft first;
  a failed upload keeps the rest staged and the uploaded ones swapped in); `ImageViewer`; ProjectPage
  figures with reserved width/height; 404 vs load failure; pills 10.5px / 6px 12px (phones 36px);
  search buttons 36px on phones.
- **Found in recheck:** (1) mutation: the "client cannot write the ledger" test passed with the
  strip removed — the sweep deleted the forged file → tests now pin "nothing destroyed" for both the
  top-level and the dotted form; (2) phone pass: search magnifier 16px tall → 36px; (3) a 429 showed
  "That project is not here" → split; (4) an old panel test grabbed "the first file input" → by id.
- Phone audit (375 / 390, dark + light, 5 pages): scrollWidth = viewport everywhere, no element past
  the edge. The audit itself hit the dev globalLimiter (429) — the limiter works.
- Mutation: backend 12/12 (control green), frontend 8/8.
- Session note: a scripted reload during an in-flight refresh sent two refreshes 90 ms apart → reuse
  detection revoked the dev family (PF-108 working as designed); owner re-signs in.
- **Phone pass, round 2 (fresh Vite on 5176 — the owner's 5173 served a STALE composed
  BlogPage sheet, the recorded trap):** filter chips became ONE swipeable line on phones
  (/projects `.chipList`; /blog `.chipList` is `display: contents` on desktop so its layout is
  unchanged); `.chipGroup { min-width: 0 }` — without it the line was 1756px and could not be
  swiped to its end (measured); search ×/magnifier 36px confirmed; big view `srcset`; the viewer is
  handed its OPENER (Safari does not focus a clicked button).
- **Real upload test (owner signed in, dev, Smart Campus API):** two pictures picked → staged →
  SAVE → in Cloudinary, url/size from Cloudinary's answer, caption kept → page shows them →
  big view (2 / 2, tall picture uncropped) → outside click closes, focus returns → both removed →
  SAVE → ledger `[]` and both Cloudinary URLs 404. Project left as it was.
  Found: the × and PENDING SAVE badge lost to the shared `.btnIcon` / `.badge` (equal weight,
  emitted later) → `.item .remove` / `.thumbWrap .badge`. Public GETs now `select('-media')`.
- **VIEW ALL PROJECTS / VIEW ALL CERTIFICATES (owner, 2026-11-03):** light orange glow + warm fill
  at rest (literal accent rgba — orange in both themes), stronger on hover. Checked dark + light.
- **E2E (local, 2026-11-03):** 83 passed + 2 flaky (13.6 min, usually ~3). Both flaky = "Tearing
  down context exceeded the test timeout" AFTER their assertions passed (homepage `?nosplash`,
  404 navbar — not PF-144 code). Cause measured: ffmpeg at 99% CPU — `video: 'retain-on-failure'`
  records EVERY test and teardown waits for the encode; on a loaded machine it outlasts 30 s.
  → Outstanding: consider `video: 'on-first-retry'` (records only a retried test) — owner's call.
- Project page: ← ALL PROJECTS (top + bottom) and LIVE SITE got the VIEW ALL glow (owner, 2026-11-03); checked dark + light.
- Light theme: VIEW ALL ×2, ← ALL PROJECTS, LIVE SITE switched to the dark accent #7E4800 (owner: too faint); checked in the browser.
- Phones: cards, pills and buttons one size smaller than laptop (owner, 2026-11-03); targets ≥ 32px; measured on a 390px frame, no overflow.
- **Owner-approved polish (2026-11-03, "all suggestions except certificates"):**
  (1) `BlogPostPage` — only a 404 says "That note is not here"; 429/5xx/network → "This note is not
  loading" + TRY AGAIN (ProjectPage's fix; 3 new tests); (2) terminal 8 → 14 static lines (API
  requests, `npm test`, caret on a fresh `$` prompt) — gap under it ~260 → ~110px at 1512px;
  (3) VIEW ON GITHUB joins the glow (dark + light); (4) Playwright `video: 'on-first-retry'`
  (was 'retain-on-failure') → full E2E **85/85 in 2.9 min** (was 13.6 min with 2 teardown flakes).
  Not done: owner's own content (5); the `backgroundImage.opacity` CONTRACT waits a release
  after 013 is live (expand/contract rule).
- **Plain error messages, site-wide (owner, 2026-11-03, added to PF-144):**
  `utils/friendlyError.js` (NEW) — ONE translator: offline / slow / busy (429) / our side (5xx,
  never the server's text) / session (401) / forbidden / not found / too big / file type /
  generic; the server's sentence only when `isPlain` (no `JARGON`). `mediaFile.messageFor`,
  `loginError`, `resetError`, Blog + Messages panels, VocabularyPicker and ContactSection all
  route through it. ~70 backend messages rewritten (AppError, limiters, model URL rules, backup
  problems — no field paths, "sign in" not "log in"). Fixed: ErrorBoundary printed the RAW JS
  error to readers; ProtectedRoute "THE SERVER DIDN'T ANSWER"; LoadError "CAN'T REACH THE SERVER";
  "could not be fetched"; a silent redirect to sign-in now says "Please sign in to continue."
  Guards: `backend/src/__tests__/plainMessages.test.js` (scans 200+ messages) and
  `utils/__tests__/friendlyError.test.js` (translator matrix + screen literals) — mutation 3/3.
  Gates: frontend 2601/122, backend 1359/71, E2E 85/85 (one spec updated to the new wording).
  Then (owner "yes fix that too"): `components/common/SectionLoadError` in Projects, Skills, Blog teaser and Education & Certificates (that one also fixed the `data = []` trap) — REVERSES PF-85's silent section; checked with a dead API in dark + light + 390px.
- **About / CV (owner: "what about the about section not loading?"):** About already falls back
  (bio, availability, email, portrait, stats) — verified in code. Two real gaps fixed:
  (1) `GET /api/resume` — DOWNLOAD CV is a plain link, so a failure was the BROWSER showing raw
  JSON; a browser (Accept: text/html) now gets a small plain page "The CV isn't available right
  now" + "← Back to the portfolio" (404/502/500), API clients still get JSON (3 tests);
  (2) `CV_EMPTY_TITLE` told VISITORS to "Upload a résumé in the admin panel" → "Ask me for my CV
  through the contact form". Found: **production has no résumé uploaded** (`/api/resume` 404);
  dev's résumé record points at a file storage cannot serve (502).
- **Live error-message demo (owner watched, 2026-11-03):** 404 page; missing project/post; empty
  search (/projects, /blog); contact form empty + bad email (nothing sent); no-connection copy on
  :5177 (home sections, TRY AGAIN, /projects, a project page, contact send, admin session check,
  sign-in); the CV link. **Found + fixed during it:** (1) `SectionLoadError` unmounted during a
  retry (TanStack reports a refetching no-data query as loading) so it never said "still" →
  `utils/queryState.js` `loadFailed` (errorUpdateCount + isFetching), re-shown live: "TRYING
  AGAIN…" → "still didn't load"; (2) footer ELSEWHERE was an empty heading without About →
  falls back to the fixed site email; (3) owner asked for a friendly CV page → NEW
  `/cv-unavailable` site page (NotFoundPage's look; `?reason=missing|later`), `GET /api/resume`
  sends a browser there with 303 when FRONTEND_URL is set (else the plain inline page).
- **One error card (owner: "font size too big … same look and feel … buttons too big … mobile is
  the most important … make the ! red"):** NEW `components/common/ErrorCard.jsx` (+ red mark) used
  by `ErrorPage` (404 + CV; `NotFoundPage.module.css` DELETED) and the page-level error panels of
  ProjectPage, BlogPostPage, ProjectsPage, BlogPage, CertificatesPage (all on `loadFailed`).
  `ErrorPage.module.css`: title 20px, body 14.5px, buttons 10.5px / 9px 15px; ≤560px card at the
  top (96px), stacked 36px buttons — measured at 390px: no overflow, buttons 36–37px, both
  themes. `.card` renamed `.errorCard` (collided with BlogPage's `.card` in a test).
  Handbook: `new mds/Sprint 15/Error-Handling-QA-Handbook.md` (theory, standards, our design,
  QA checklist, interview answers).
- **Certificate card pictures half-filled on the owner's phone (2026-11-03, prod):** `.picture`
  had `height: 100%` inside `.frame` (grid, `place-items: center`, height from `aspect-ratio`) —
  the percentage never resolved, the picture kept its own shape (prod, WebKit AND Chromium at
  390px: 275 / 526 / 528px tall in a 252px frame). Fix: `position: absolute; inset: 0` (frame is
  already `relative`). Re-measured 356×251 in 356×252 for all four, WebKit iPhone 13. Project
  cards (block frame) were never affected (measured). See silent-failures.
- **PR #80 CodeQL (2026-11-03):** `js/incomplete-url-substring-sanitization` on
  `utils/projectMeta.js` `pictureAt` — `src.includes('res.cloudinary.com')` matched the text
  anywhere. Now `new URL()` + exact `hostname` + `https:` (stored URLs are `secure_url`). Test with
  five trick addresses; mutation (back to `includes`) → 1 failed, restored.

### PF-144 live (recorded on the PF-138 branch)
- **2026-11-03:** PR #80 merged as merge commit `a765f25` (18 commits; CodeQL fix `6690950`).
  Deploy run 41668908355 green; the Migrate gate ran **013** on prod — slugs `personal-portfolio`,
  `cleardrivelk`, `smart-campus-api`, `life-below-water`; `GET /api/projects/personal-portfolio` 200.
- Owner filled Personal Portfolio on prod and uploaded the CV (`/api/resume` 200 PDF). The other
  three projects' content is still the owner's (Outstanding work).
- Final gates: frontend 2,611 / 124 files, backend 1,363 / 71 suites, E2E 85 / 85.
- **Owner gave PF-144 18 story points. TICKET CLOSED.**
- Leftovers moved to PF-138: CONTRACT `backgroundImage.opacity`, typo-tolerant search, picture
  reorder in a section. The terminal panel change moved to **Sprint 16** (owner, 2026-11-03): it
  becomes a PUBLIC analytics box built with the private Analytics dashboard.

## PF-138 — Sprint 15 gate + PF-144 leftovers (2026-11-03, `feat/PF-138-sprint-15-gate`)
Plan approved in chat (owner). Report: `new mds/Sprint 15/PF-138-sprint-15-gate.md`.
- **Typo-tolerant search** (`backend/src/utils/searchTerms.js`, shared by /projects and /blog): a word
  of 5–12 letters also matches anything ONE edit away (Damerau–Levenshtein 1: swap, missing, extra,
  wrong letter), separators still optional — "dokcer" → Docker, "nodjs" → Node.js. No Atlas Search.
  ⚠️ **ReDoS found in recheck:** the first version let two `GAP`s share a separator run (cubic:
  0.8 s on 1,600 chars of "- - -"). Fix: every gap FOLLOWS a required letter; the wrong/extra letter
  is `[^separators]`. Linear now (~0.1 ms on 16k). Guard: time test sized to FAIL in seconds
  (50 s measured on the mutant), not hang. Mutation 5/5. Route tests through real Mongo (projects + blog).
- **Picture reorder in a project section** (`components/admin/SectionPictures.jsx`): drag (mouse) +
  ← → buttons over the picture's top-left (30px, 36px ≤560). Staged: the form order IS the payload's,
  so dirty/REVERT work unchanged; reuses `moveId`/`dropId` from `utils/entryForm.js`. `<img
  draggable={false}>` — Chrome drags an img as a FILE, which the DropZone would stage. 6 panel tests
  (both drop halves, DragEvent polyfill). Mutation 3/4 (survivor: a lone picture `draggable` — harmless).
- **CONTRACT `backgroundImage.opacity`:** migration **014** (raw `$unset`, idempotent, picture
  untouched), path removed from `models/Project.js`, seed, and `sanitiseProjectBody` (now strips the
  WHOLE `backgroundImage` + every dotted path). An old backup with opacity restores WITHOUT it
  (`new Model(raw)` is strict). Mutation 4/4. Ran on `portfolio_dev` (status → dry → real: 4 unset).
- **+ NEW CERTIFICATE** in Overview's JUMP BACK IN (owner, mid-ticket: only that one — Education is
  rarely touched). Checked in the browser: opens "Add new certificate" at the top; dark + light;
  390px = 2-col grid, 44px, no overflow.
- **Moved to Sprint 16 (owner):** the home terminal panel becomes a PUBLIC analytics box built with
  the private Analytics dashboard (totals only; a country shows after 5+ visitors).
- **Gates (2026-11-03/04):** frontend `npm run check` 2,620 / 124 files, lint 0, build OK (was 2,611);
  backend `test:coverage` 1,388 / 72 suites (was 1,363 / 71), cov 87.97 / 79.46 / 91.71 / 88.62;
  E2E 85 / 85 locally (servers by hand: `dotenv-cli/cli.js -e .env.e2e` + Vite 5174, `CI=1`).
  Browser (dev, owner signed in): /projects?q=dokcer → the 2 Docker projects, /blog same 3 as
  "docker", "dcokr" → none; reorder by real mouse drag + ← → in dark and light, REVERT restored,
  nothing saved (dev API still 0 section pictures).
- **Still to do after merge + deploy:** Migrate gate runs 014 on prod; live checks of every Sprint 15
  feature (no emails); Sprint 15 close-out.
- **Owner's waiting items — checked by the owner, no problems (owner, 2026-11-04):** content of the
  other 3 projects; PF-142 on a real phone (iOS Safari + Android Chrome); Settings → Sessions on prod;
  the PF-137 auth & security post read and published; certificates published on prod. (Owner-reported;
  my post-deploy live sweep re-reads them, read-only.)
- **Owner additions, 2026-11-04 (same branch):**
  - **Phone search pill smaller, everywhere** ("reduce the search bar size a bit", then "a tiny bit"
    more, "apply everywhere"): /blog + /projects (one shared rule, `BlogPage.module.css` phone block)
    64px → 40px, buttons 36 → 30px; admin Messages search (`AdminMessagesPanel.module.css`, NEW
    phone block, LAST) 40px with or without the ×, × gets a 30px target. Measured at 320px, no overflow.
    ⚠️ The open dev page kept a STALE copy of the composes-shared sheet (documented trap) — measured
    on a fresh Vite on 5177.
  - **Theme toggle in the phone header, LEFT of the hamburger** (`Navbar.jsx` `.mobileBar`), the menu
    keeps its own. ≤768px only; header still 71px; desktop shows one toggle. Test: toggle is the
    hamburger's previous sibling; menu still has one.
  - Gates after: frontend 2,621 / 124, lint 0, build OK; E2E 85 / 85.

## Sprint 15 closed — PF-138 (owner, 2026-11-04)

**Closed by the owner, 2026-11-04.** GitHub Flow all sprint: one branch + PR per ticket.
- **Shipped:** speed (PF-127 caching/splitting, PF-128 region + CDN cache), PF-129 hero blend,
  PF-130 loading screens, PF-123 contact email (one mailer), PF-125 forgot password, PF-131
  Settings, PF-124 change password, PF-141 shared rate-limit counter, PF-132 active sessions,
  PF-133 sign-in history + alerts + leak check, PF-142 mobile pass, PF-134 logo, PF-135 backup +
  restore, PF-136 code-scanning clean-up, PF-137 blog `content` contract, PF-143 Education +
  Certificates, PF-144 projects rebuild + plain errors (18 SP), PF-138 gate (typo search, picture
  reorder, opacity contract 014, phone polish).
- **Last PR:** #81 → `master`, merge commit `a5acdb0`; every check green incl. `All Checks Pass`.
- **Final local gates (PF-138):** frontend 2,621 / 124, backend 1,388 / 72, E2E 85 / 85.
- **Owner's physical checks (2026-11-04):** all waiting items passed (see the PF-138 entry).
- **Not in Sprint 15, by plan → Sprint 16:** domain → httpOnly cookie, Gmail → Resend (to the
  standards), passkeys (PF-140), Analytics dashboard + the PUBLIC analytics box replacing the home
  terminal, project README, the Security and API/QA handbooks. Light-theme upgrade: after launch.
- **Local branches:** only `master` left (PF-138 branch deleted with `-d`, remote auto-deleted).

## Sprint 15 live read-through (2026-11-04, recorded on the PF-145 branch)

Read-only, curl only, no email. Health ok on `portfolio_prod`; 6 public GETs 200, CDN HIT on repeat ~0.2 s;
opacity gone; 4 project slugs; protected routes 401 + no-store; pages + icons 200; hashed assets immutable;
HSTS on both vercel.app hosts (re-check on the custom domain). PF-128's SAVE check needs the owner signed in:
still open. Dependabot #73–78 were red only on a stale 11-02 audit (`follow-redirects`).

## PF-145 — Visitor counter + privacy page (2026-11-04, `feat/PF-145-visitor-counter`)

**Built:** `POST /api/visits` → daily totals (`VisitTotal`), with `VisitorDay` + `VisitSalt` expiring at 48 h;
`visitLimiter`; `requestPlace`, `isBot`, `browserName`, `deviceType`; `VisitTracker` + `utils/visits.js`;
`pg-owner-device` mark; `/privacy`; footer `PRIVACY` line; `Contact me` on the page's Questions line. Decisions:
`locked-decisions.md` "PF-145". Traps: `silent-failures.md` "PF-145".

**Gates:** frontend `check` 2,660 / 127 files, coverage 93.76 / 89.88 / 89.71 / 95.55, build OK. Backend
`test:coverage` 1,470 / 73 suites, coverage 88.31 / 79.95 / 91.96 / 88.92, 410 s. Mutation 33/33 (15 + 18).
Browser: real page → 204 → rows in `portfolio_dev`, TTL indexes present, limiter row holds a hash; both themes;
390px iframe no overflow; owner mark 0 sends vs control 1.

**Not run:** E2E locally (`dev:e2e`, Outstanding PF-127). `footer.spec.js` was edited for the new line, so CI is
its first run. Live check after deploy: totals move in Atlas; signed-in browser adds nothing.

**Outstanding:** totals have no backup of their own (PF-149 to decide). Gmail line on /privacy changes with
PF-148. A `jest … searchTerms.test.js -t linear` process orphaned since ~2026-11-03 was found spinning at 100%
CPU (PID 51993); not started this session, reported to the owner, left running.

#### PF-146 — own web address, new name, slogan and logo · ✅ LIVE 2026-11-04

**Report: `new mds/Sprint 16/PF-146-custom-domain.md`.** Decisions: `locked-decisions.md` "PF-146". Traps: `silent-failures.md` "PF-146". Owner bought
`parindragallage.com` at Cloudflare; DNS lines added, all grey; certificates live (Let's Encrypt, TLS
1.3, HSTS `max-age=63072000` on site names, helmet's on the API); old Google URI kept, new one added.

- **Release 1, PR #84 `e26643a`, deployed:** CORS + `connect-src` accept the new names. Live check: both
  addresses get their own `Access-Control-Allow-Origin` on MISS and on HIT, `Vary: Origin`; lookalikes
  403. Password sign-in on the new address stays there (owner, 2026-11-04).
- **Release 2, PR #85 `83c71fc`, deployed on the second try:** merged before the settings were changed, so `deploy.yml`'s bundle check stopped the frontend (the guard worked; no visitor impact); settings changed, failed jobs re-run. API address
  moved, old address forwards 308, `robots.txt`, `GET /api/sitemap.xml`, preview card and tags; name,
  slogan, photo logo, tab icons, tablet header fix, `siteName.test.js`.
- **Gates before release 2's commits:** frontend `npm run check` 2,660 / 128 files; backend
  `test:coverage` 1,485 / 74. Mutation: 22 of 22 (address), 7 of 7 (name). E2E not run locally; CI runs it.
- **Browser:** header 71px, no overflow, 320–1440 on the home page and 769–1000 on `/blog`.
- **Release 3, PR #86 `8dde063`:** the live check found the old HOME page not forwarding (`/:path*`); now `/(.*)`. Gate: frontend 2,661; mutation 1 of 1.
- **Verified live 2026-11-04:** old `/`, `/?a=1` and deep links forward 308 keeping path and query; `www` 308; sitemap XML, 14 pages, no drafts; `robots.txt`, preview tags and image, tab icon; both deploy smoke tests. Owner: password and Google sign-in stay on the new address.
- **Not yet verified:** the hourly health check on the new address (its latest listed run predates the switch); LinkedIn's Post Inspector; the owner's after-switch list in Outstanding work.

#### PF-147 — refresh token in an httpOnly cookie, temporary failures stop signing out · LIVE 2026-11-05, PR #88 `f7254d8`

**Report: `new mds/Sprint 16/PF-147-safer-sign-in-cookie.md`.** Explained first: `PF-147-sign-in-cookie-explained.pdf`. Decisions:
`locked-decisions.md` "PF-147". Traps: `silent-failures.md` "PF-147". Branch `feat/PF-147-sign-in-cookie`.
**Gate:** frontend 2,690 tests, 130 files, branches 89.94%; backend 1,524, 75 suites, branches 80.21%; lint 0; build OK. **E2E 85/85**, locally
(`node node_modules/dotenv-cli/cli.js -e .env.e2e -- node src/server.js` + Vite on 5174, `CI=1`). **Mutants 53/53** caught after one test rewrite (33 backend, 20 frontend).
**Browser:** Chromium and WebKit via Playwright; owner shown it in Chrome. Live: owner confirmed Chrome and Safari, 2026-11-05.

#### PF-148 — email through Resend, to the standards · LIVE 2026-11-05, PR #89 `940d2a2`

**Report: `new mds/Sprint 16/PF-148-email-through-resend.md`.** Explained in the Deployment handbook sources. Decisions: `locked-decisions.md` "PF-148". Branch `feat/PF-148-resend`.
**Files:** `services/mailer.js`, `contactController.js`, `scripts/run-jest.js`, both `.env` examples, `PrivacyPage.jsx`, seven test suites.
**Gate:** frontend 2,690 tests, 130 files, branches 89.94%; backend 1,526, 75 suites, branches 80.23%; lint 0; build OK. **Mutants 7/7** caught. E2E not run locally (mail is off there); CI runs it.
**Browser:** privacy sentence checked in dark and light on the dev server, no sideways overflow. **Live setup, 2026-11-05:** domain Verified at Resend (Forge enabled, Tokyo); `dig` confirms CNAME `send.mail`, CNAME `rsend.mail`, TXT DKIM and `_dmarc` `p=none`. Owner reports the key is in Vercel; I can't read it. **Not yet proven:** a real send.

#### PF-140 — passkeys · LIVE 2026-11-05, PR #90 `3b24df2`

**Report: `new mds/Sprint 16/PF-140-passkeys.md`.** Explained in the Authentication & Security handbook sources. Decisions: `locked-decisions.md` "PF-140". Traps: `silent-failures.md` "PF-140". Branch `feat/PF-140-passkeys`. No migration.
**Files:** backend NEW `models/Passkey.js`, `models/PasskeyChallenge.js`, `services/passkeyService.js`, `controllers/passkeyController.js`, `__tests__/passkey.routes.test.js`, `__tests__/helpers/softAuthenticator.js`; changed `authController`, `authRoutes`, `rateLimiter`, `digestController`, `signInLog`, `Session`, `SignInEvent`, `backupFile`, `seed`. Frontend NEW `services/passkeyService.js`, `hooks/usePasskeys.js`, `utils/passkeyError.js`, `panels/SettingsPasskeysCard.jsx`, passkey suite in `e2e/admin.spec.js` (CI's credential scan allows the fixture password only there); changed `AdminLoginPage` + CSS, `AdminSettingsPanel` + CSS, `SettingsSessionsCard`, `api.js`, `BrandIcons`, `adminFoundation.test.js`. Libraries: `@simplewebauthn/server`, `@simplewebauthn/browser`.
**Gate:** backend 1,594 tests, 76 suites, branches 80.56%; frontend 2,740 tests, 133 files, branches 90.05%; lint 0; build OK. **E2E** 87/87 locally on the final code (`dev:e2e` worked around). **Mutants** backend 37/37 (33 on the first pass), frontend 25/25 (23 on the first pass).
**Browser:** Chromium via Playwright with a virtual authenticator: dark, light, 388 px, 320 px; no sideways overflow. A real fingerprint hasn't been tested by me; Safari and phones not run.

### Outstanding from PF-140

- **DONE, owner 2026-11-06:** "all checks pass i tested it manually and passkey is working". Browsers weren't named one by one in those words. Deploy success; health ok on `portfolio_prod`; `GET /api/auth/passkeys` 401 live, so the library loads on Vercel.
- **PF-153/PF-156:** reword the chapter's "we would" at PF-156. **After PF-140 closes:** remind the owner with the full list of sign-in tickets before the security handbook.
- **PF-152:** six new routes for the API docs; `login/*` need an allowed `Origin`.
- **Not built, by decision:** passkeys in the email box's autofill; renaming; closing the password door.
- **DMARC to `quarantine`** (PF-148): a date check after a few weeks of clean reports.

#### Long-post save fix (2026-11-06, shipped in PF-149's PR by the owner's choice)

**Found by the owner:** editing the security blog post answered "Something went wrong on our side", every time. **Cause:** the post is 14 KB and was inserted by migration 012, past the global 10 kb JSON limit; no edit could ever pass. body-parser's 413 isn't operational, so `errorHandler` turned it into a 500 in production. **Fix:** `middleware/bodyParsers.js`: POST and PUT of blog and projects skip the small parser and parse at 256 kb AFTER `protect`; everything else stays 10 kb; `entity.too.large` answers 413 in plain words. **Proof:** `bodyLimit.test.js`, plus the live post's real data through the real route (200, paragraph stored). Decision: `locked-decisions.md` "Long-post saves".


#### PF-149 — the private Analytics panel, plus admin phone sizes, shell and errors (2026-11-06, `feat/PF-149-analytics-panel`, in PR)

**Report: `new mds/Sprint 16/PF-149-analytics-panel.md`.** How it works: Deployment handbook sources, "PF-149". QA lessons and security table in their own sources. Decisions: `locked-decisions.md` "PF-149". Traps: `silent-failures.md` "PF-149". The PR also carries the long-post save fix and the PF-140 records (above), by the owner's choice.
**Built:** `GET /api/dashboard/audience` + `/growth`, `/live`, `/export`; `controllers/audienceController.js`; `models/LiveVisitor.js`; `section` totals, sent as one request (`SectionTracker`); `AdminAnalyticsPanel.jsx`, `AnalyticsCharts.jsx`, `utils/audienceStats.js`, `hooks/useAnalytics.js`; `--chart-1…6`. Shell: footer beside the rail. Phones ≤560: fields 40, text boxes 72, buttons 36, cards 12, field text 16px. Errors: `pages/RouteError.jsx`, `LoadError` with a reason, a boundary per panel, `adminErrors.test.js`. `WebSite` JSON-LD in `index.html`. `/privacy` words changed, owner-approved.
**Gate:** frontend 2,936 tests, 139 files, branches 89.94%; backend 1,682, 78 suites, branches 81.15%; lint 0; build OK. **E2E 87/87** locally, 3.4 min (servers by hand, `CI=1`). **Mutants:** 89 of 91 caught; 5 weak tests fixed, 1 line of dead code deleted, 1 change with no visible effect left (the growth query's extra rows are ignored). Long-post fix's own first full gate: 1,612 tests, 77 suites, passed.
**Browser:** Chrome, signed in, on `portfolio_dev` with demo rows, since removed (10 earlier rows restored). Totals matched direct aggregates: 3,964 and 10,159 for 30 days, 28,062 this year, 997 for 7 days. Real scroll: Hero +1, About +1, the others unchanged. Six panels at 1710 px: menu top 67 at both ends of the scroll, page ends at the footer, footer's left edge 236 = rail's right edge. Ten panels at 390 px: fields 40, text boxes 72, 16px, no sideways scroll. Dark and light. A real blocked file showed `RouteError`. The owner reviewed and approved.

### Outstanding from PF-149

- **Owner, after deploy:** test the password dots on a real iPhone. 16px text is my best guess at the cause; not reproduced. Request indexing in Search Console. Check Vercel's Usage page after a week against my estimates (4 CPU-hours is the limit to watch).
- **Check after deploy:** `livevisitors` TTL index on production; the panel shows real rows; `/privacy`'s new words.
- **Not tested for real:** a panel crash inside its boundary (guarded by a source test, not forced in a browser). 320 px was last measured before the final size tweaks.
- **PF-150:** the public box must not reuse these answers. **PF-152:** four new routes and the `sections` body for the API docs. **PF-156:** the Deployment handbook chapter; the owner also said the folder-structure handbook would suit it.
- **Long-post fix, after deploy:** remind the owner to paste the "What Comes Next" paragraph.

#### Engaged visits (2026-11-06, `fix/PF-149-engaged-visits`, after PR #91)

**Why:** first live day showed 39 of 69 visitors from US data-centre towns. **Built:** `countVisit`, `markEngaged`, `startEngagementClock` in `utils/visits.js`; `VisitTracker` and `SectionTracker` go through them. Decisions: `locked-decisions.md` "An engaged visit". Owner clears production's totals after this deploys (steps in chat: DOWNLOAD CSV, then `deleteMany` on `visittotals`, `visitordays`, `livevisitors`; never drop: the unique index). **Browser:** real page, owner mark removed then restored: no request before 10 s, one at 10.18 s, database +1.
**Gate:** frontend 2,948 tests, 139 files, branches 89.96%, lint 0, build OK. Backend code unchanged, not rerun. **E2E 87/87** locally, 3.3 min (an earlier run: 10 sign-in tests failed on `authLimiter` after an interrupted run spent the budget, 20 × 429 on `POST /api/auth/login`; reseeding `portfolio_e2e` cleared it). **Mutants** on the gate: 15 of 16 caught after one new test; the other swaps two lines with the same result.

#### PF-150 — the public numbers box replaces the terminal (2026-11-06, `feat/PF-150-public-numbers-box`, in PR)

**Report: `new mds/Sprint 16/PF-150-public-numbers-box.md`.** How each number is worked out: Deployment handbook sources, "PF-150" (owner asked for it beside the Analytics chapter). Decisions: `locked-decisions.md` "PF-150".
**Built:** `controllers/siteNumbersController.js`, `routes/siteNumbersRoutes.js`, `GET /api/site-numbers` (CDN-cached); `components/sections/SiteNumbersBox.jsx` + module, `hooks/useSiteNumbers.js`, `services/siteNumbersService.js`, `utils/siteNumbers.js`; one sentence on `/privacy`. **Deleted:** `TerminalPanel`, its CSS and tests, `[data-terminal]` in `tokens.css`. `kf-blink` stays (Hero). `.bigCardPlaceholder` 289 → 343 px (the real card at 388 px).
**Gate:** frontend 2,968 tests, 141 files, branches 90.02%, lint 0, build OK. Backend 1,704 tests, 79 suites, passed; one tie test added afterwards, its file then ran 22/22 (full suite not rerun). **E2E 88/88** locally, 3.5 min, after the added spec. **Mutants:** 40 of 40 caught; `tie order` survived at first because the fixture's rows happened to arrive sorted, so a test with 8 tied countries was added.
**Browser:** Chromium via Playwright on `portfolio_e2e`, demo rows through the real route, removed after (18 rows; left 0), then reseeded. Answer matched by hand: 1,299 visits, 7 countries with `(unknown)` left out, FR (4) hidden, DE (2 + 3) counted, invented path absent, 70 reads. 1459 px, dark and light: box 610×572 = card 610×572, tops level, no overflow; 529 for small, zero and failed. 388 and 320 px, dark and light: no sideways scroll. Contrast from real pixels: small text at least 5.19, big numbers at least 4.03 (lowest: light teal on its tint; the plain hue looked under 3 by estimate, so it was mixed before measuring).
**Not tested:** real phones, Safari, and the production CDN's real age (needs the deploy).

### Outstanding from PF-150

- **After deploy:** `curl -I https://api.parindragallage.com/api/site-numbers` twice: expect `x-vercel-cache: HIT` on the second. Check the box in both themes on a real phone.
- **Blog reads have fewer filters than visits (not changed here):** `PATCH /blog/:slug/view` has its limiter and one count per session, but no check for the owner's browser, Do Not Track or bots. So reads include the owner's own opens. Owner to decide; a fix belongs in PF-153.
- **A renamed project's slug** starts its view total again in the box (the old address no longer matches). Same as the panel's titles.
- **PF-152:** add `GET /api/site-numbers` to the API docs.
- **Owner's clearing at the end of PF-151:** the box then shows `0 VISITS` until visits arrive; reads stay.

#### PF-151 — seasonal effects (2026-11-06, `feat/PF-151-seasonal-effects`, in PR)

**Report: `new mds/Sprint 16/PF-151-seasonal-effects.md`.** Decisions: `locked-decisions.md` "PF-151". Traps: `silent-failures.md` "PF-151". Snow 1 Dec → 1 Jan, leaves + bats 31 Oct → 2 Nov, every year by itself; a Settings card (AUTOMATIC / SNOW NOW / HALLOWEEN NOW / OFF) overrides for every visitor.

- **Files:** `utils/seasonalEffect.js` (the one decision + the card's sentence), `components/ambient/SeasonalEffects.jsx` (gate, lazy, silent boundary), `SeasonalCanvas.jsx` + `.module.css` (lazy chunk, 3.56 kB), `admin/panels/SettingsSeasonalCard.jsx`; `About.seasonalEffect` + a rule in `aboutRules`; mounted in `HomePage.jsx` and a fourth `<Routes>` in `App.jsx`. No migration, no new request.
- **Numbers:** frontend 146 files / 3032 tests, lint clean, build OK; backend 79 suites / 1720 tests; E2E seasonal 6/6 after fixing two of my own test selectors, homepage + navigation + footer passed in the same run (38 specs: 36 passed, the 2 failures were those selectors). All frontend and backend mutants killed; four first attempts proved a vacuous test or an invalid mutant (see silent-failures).
- **Speed at 4× CPU throttle, headless, /blog, 4 s:** desktop 185 frames off → 176 snow / 175 leaves; phone 201 → 190; median 16.7 ms in every case. About 5% fewer frames on a slow machine, only while a season shows.
- **Browser:** both effects, both themes, desktop; phone width (iframe) with the menu covering the fall; admin shows none; `elementFromPoint` reaches the link. Local dev DB set back to `auto`.

- **Owner's changes after the first look (same day):** the admin panel too; crystal flakes and maple leaves from the owner's photos; more of everything (see `locked-decisions.md`). Flakes and leaves are now drawn once to a small canvas, then copied per frame. Chunk 5.45 kB. **Numbers now:** frontend 146 files / 3038 tests, lint clean, build OK; E2E seasonal + homepage + navigation + footer 38/38. Backend unchanged since its 1720 passed. New mutants killed (bat cap, bat removal, sprite rebuild, shell mount), one only after adding a test.
- **Speed after those changes, 4× CPU, headless with no GPU, on the E2E servers, a noisier run than the first:** desktop about 105 frames off → about 96 snow, 82–103 leaves; phone size about 135 → about 113. So 10–15% fewer frames while a season shows, more than the first version's 5%, because there is more on screen. Not yet felt on a real phone.

- **Owner's second round (same day):** admin = 96 px strip on the right; smaller leaves and flakes; random carved pumpkins. Chunk about 6.6 kB. **Numbers:** frontend 146 files / 3048 tests, lint clean, build OK, on the final 96 px strip; E2E seasonal + homepage + navigation + footer 38/38 before the last width change, which is CSS and counts only. Backend unchanged, last 1720 passed. Mutants killed, except `STRIP_SWAY`, which is cosmetic and left unpinned.
- **Speed at this version, same probe, public page:** desktop 181 frames off → 151–160 snow, 148–165 leaves; phone size 163–190 → 132–154 snow, 101–136 leaves. Median often moves from 16.7 to 33 ms. That is 10–30% fewer frames on a CPU slowed 4× with no GPU, noisy between runs, and worse than the earlier versions' numbers. **Must be judged on a real phone before merge.** First lever: `SNOW_COUNT` / `LEAF_COUNT`.

- **Owner's third round (same day):** strip 140 px, smaller pieces, stretch bug fixed (values in `locked-decisions.md`). **Numbers:** frontend 146 files / 3049 tests, lint clean, build OK; E2E seasonal 6/6; stretch mutant killed. Browser: strip 140 px wide with a 280 px surface at 2× (no stretch); leaves and pumpkins seen on /blog and in the strip; the new snow size not yet seen. Speed not re-measured since the second round's numbers.

- **Phone round (same day):** phone density, 1.5× cap, address-bar fix, shedding on slow devices, smaller pieces, fewer flakes, SAVE glow removed (values in `locked-decisions.md`). **Numbers:** frontend 146 files, all tests pass, lint clean, build OK; E2E seasonal + homepage + navigation + footer 38/38 before the final count change, seasonal 6/6 after it; all mutants killed, one only after adding a test. A full gate run timed out two `AdminProjectsPanel` tests at 5 s under machine load; that file passed 60/60 three times alone and in the next gate. Not changed here.
- **Final gates, on the owner's final values (snow 50 / 20):** frontend 146 files / 3060 tests; backend 79 suites / 1720 tests.
- **Phone speed could NOT be proved better:** baselines swung 170–244 frames between runs of the same code, so the probe is too noisy on this machine to compare. Measured facts only: 585×1266 surface at a 3× phone instead of 780×1688 (44% fewer pixels), far fewer pieces. A real phone is still the check.

### Outstanding from PF-151

- **Owner's look:** size and amount are still the owner's. Real phone not yet checked.
- **Password card's SAVE:** probably the same clipped glow; not checked on screen, not changed.
- **PF-152:** add `seasonalEffect` to `GET`/`PUT /api/about` in the API docs.
- **Live proof comes on 1 December** without anyone acting; the dates are proved by tests with fake dates only. After merge, SNOW NOW on production once, then back to AUTOMATIC, proves the rest.
- **Owner's clearing of production's counts is due now** (see PF-150's list above).

#### PF-153 — trustworthy numbers, the messages inbox, the open-items sweep (2026-11-07, `feat/PF-153-counting-and-sweep`, in PR)

PF-152 parked by the owner; this went first. **Report: `new mds/Sprint 16/PF-153-counting-inbox-sweep.md`.** How it works + the owner's SEO chapter: Deployment handbook sources. QA and security: their own sources. Decisions: `locked-decisions.md` "PF-153". Traps: `silent-failures.md` "PF-153". Migration 015.

**Built, backend:** `type: 'read'` on `POST /api/visits`, `ignoreOutsiders`, 20-per-network cap, `currentPath`; `services/visitTotals.js`; `Blog.oldSlugs` + forward in `getPostBySlug`, `rememberOldAddress`; `POST /api/contact/bulk`; `mostViewed.posts` from `read` rows; path limit 100 → 200 (a 150-character title's address fell into `(other)`). **Deleted:** `PATCH /blog/:slug/view`, `viewLimiter`, `incrementViews`, `dotenv-cli`.
**Built, frontend:** `afterVisibleTime` + `startReadClock` in `utils/visits.js`; forward in `BlogPostPage`, `forwarded` in `VisitTracker`; `UnreadDot`; `MessageView`, `MessageParts`, cards + bulk in `AdminMessagesPanel`; `useBulkMessages`; `emailNotSent`; `refetchOnWindowFocus: 'always'` ×2; /privacy rewritten. **Deleted:** `useRecordView`, `recordView`, `OLD_REFRESH_KEY`, 5 keyframes, the old addresses in CORS and `connect-src`.
**Fixed in tooling:** `dev:e2e` / `seed:e2e` run `node --env-file`; `node_modules/` in root `.gitignore`.

**Second round, owner 2026-11-07 ("fix all the things you found in this ticket"):** `POST /api/contact/:id/reply` + `MessageReply` + `replyLimiter` + `Contact.replies` (REPLY from the domain; absorbs the planned reply ticket); `utils/pageMeta.js` + `usePageMeta` (title, description, canonical, noindex, `Person` and `BlogPosting` data per page); `lastmod` and certificates in the sitemap; search hits below line 3 move the preview (`previewText`); `leavingRef` reset (the guard stayed off after a discard inside /admin, an old bug this ticket would have exposed); axe's 2 real contrast findings fixed; unused `about-portrait.png` deleted (2.4 MB in the repo, never in the bundle; the site loads a 314 KB WebP). **Not built: prerendering**, so link previews stay one card per site; raised with the owner.

**Gate:** frontend 3,144 tests, 147 files, branches 90.29%, lint 0, build OK. Backend 1,782 tests, 83 suites, branches 81.46%. **E2E 94/94** locally through the repaired `npm run dev:e2e`, 3.7 min, no retries on the final code. One earlier run failed `blog.spec.js:268` twice while my other jobs held load at 6.6 (`?q=doc`, keystrokes late); 30/30 and 94/94 once idle. Also found and fixed: `seasonal.spec.js` "OFF shows none" could finish before its stub answered, so it was both flaky and able to pass before the answer arrived. **Mutants:** 104 of 107 caught (first round 67/69, second 37/38). The 3 survivors change nothing visible: the clock's stop-first (both callers are idempotent), the read clock on an old address, and the canonical during a forward (the forward replaces it in the same step).
**Axe 4.10.2 (WCAG 2.0, 2.1, 2.2 A and AA), 22 scans, both themes:** home, /blog, a post, /projects, a project, /certificates, /privacy, 404; admin Overview, Messages with ticks, message view with reply form. First pass: 2 real findings. Final: all 22 clean. **Browser, second round:** 27 checks: one title, description and canonical per page; `noindex` on 404 and unknown post; Back restores; mail off says so and keeps the words; Esc with a typed reply asks; KEEP, DISCARD, guard still asks afterwards; sent path with the answer stubbed; 320, 388, 768 px, 16 px text on phones. **No real reply email has been sent:** one owner test is owed.
**Browser:** Chromium via Playwright on `portfolio_e2e`, demo rows through real routes, cleaned and reseeded: **153 checks passed.** Automation flag off, real browser name, control asserted. Left at about 5 s: no read. Stayed 6 s: exactly +1 on the post and the row, and the visit counted before 10 s. Owner mark, GPC, bot name: none. New session, same person: still 1. No Origin 204, foreign Origin 403, no rows. 25 invented browsers stop at the 20 share. Five cards all 240 px with a 1,000-character message. Dot: both places, animating, stays with one unread left, gone at zero, back on focus. Big view: arrows, Esc, Back, reload, delete → neighbour, confirm on top by `elementFromPoint`, Esc answers only the confirm. Search-hidden tick survived a bulk delete. Rename: reads moved whole, old link forwards, exactly 1 more view, old row 0, Back doesn't bounce. Six widths (320, 388, 600, 768, 899, 1440), dark and light: no sideways scroll, bar on screen, buttons on screen, 36 px; ≤388 fills the screen. /privacy: no sideways scroll at 320, 388, 1440, dark and light, read in light.
**Not tested:** real phones, Safari, tablets by hand; the CDN purge on a real rename (needs production); migration 015 on production (runs behind the deploy gate).

### PF-153: the outcome of every open item

| Item | Outcome |
| --- | --- |
| Blog reads skip owner, DNT, bots; engaged rule | **Fixed** |
| Two sources for posts | **Fixed:** one event, two stores |
| Renamed post's totals | **Fixed:** move; old links forward |
| Renamed project / certificate | **Fixed:** published ones are frozen; a draft's totals move too |
| Fake visits | **Reduced;** a perfect copy from many networks can't be stopped; owner told |
| Visits are not people (2 days, 2 devices, shared network, VPN) | **Can't be fixed without a tracking ID;** owner told; /privacy says numbers are approximate |
| `x-vercel-cache` HIT live (PF-150) | **Passed** 2026-11-07, by GET |
| Box on a real phone + Safari (PF-150) | **Owner** |
| `livevisitors` TTL index, panel real rows, Vercel Usage from 13 Nov, iPhone password dots (PF-149) | **Owner** |
| Panel crash forced for real (PF-149) | **Passed:** bad data on Analytics; shell stays, "SOMETHING WENT WRONG LOADING THIS SECTION" |
| 320 px remeasured (PF-149), tablet 600–899 (PF-142) | **Passed:** 10 panels at 320, 600, 768, 899 and 5 public pages at 600, 768, 899: no sideways scroll. Owner's own look at a tablet still open |
| Password card's SAVE glow (PF-151) | **Closed:** owner, "no password glows in the production" |
| PF-128 SAVE shows at once when signed in | **Owner** |
| Contract: old addresses, `OLD_REFRESH_KEY` | **Done;** Google's list is the **owner's** step |
| `dev:e2e` / `seed:e2e` (PF-127) | **Fixed,** proved by the full E2E through it with both ports free |
| Chunk failure after one reload (PF-127) | **Closed:** `RouteError` (PF-149) |
| "Email not sent" tag (PF-123) | **Built** |
| REPLY from the domain (PF-148, owner chose it 2026-11-05) | **Built here;** one real email is the owner's test |
| SEO: one title for every page, no canonical, no `lastmod` | **Fixed;** certificates added to the sitemap too |
| Search hit below a card's 3 lines | **Fixed** |
| SEO: link previews per page, server 301 for old post links | **Not built:** both need real HTML per page (prerendering); owner told |
| Picture badge + `MAX 4 MB` (PF-113) | **Closed:** owner kept both 2026-10-14 |
| Test video on retries | **Closed:** already `on-first-retry` |
| `scanline`, `auroraA/B`, `flt-admin`, `drift-admin` | **Deleted** |
| `sheen-admin` | **Closed:** the login uses it; its body was corrected in PF-109 |
| Two `onMouseEnter` handlers, dead `activeTab` clause | **Closed:** none left in `src/` |
| `admin.module.css` ×6, Vite proxy, `Vocabulary.order` | **Won't do** (reasons in `locked-decisions.md`) |
| `hasAvatar` | **Closed:** in use |
| Migrations 001–006 `--dry-run` at module scope | **Closed:** the runner spawns each; never edit one that ran |
| `POST /api/upload`, `PATCH /about/availability` no client | **Closed:** deleted in PF-120 |
| `aboutRoutes` validate before protect | **Closed:** fixed in PF-112 |
| Portrait with no `publicId`, migration 006 | **Closed:** prod migrated 2026-10-14 |
| Login placeholder's old address | **Closed:** gone from `src/` |
| Footer flakes `:38`, `:131` | **Closed for now:** not seen in any E2E run of this ticket; `retries: 1` remains |
| Five-command gate had no coverage | **Closed:** `npm run check`, CI |
| `ErrorBoundary` around blog pages | **Closed:** `RouteError` + boundaries |
| No automated responsive coverage | **Closed:** `mobile.test.js`, `adminPhoneSizes.test.js`, `mediaOrder.test.js` |
| `BLOG_ADMIN_KEY` clash, public list's `sections[]`, vacuous E2E, `test-results` tracked, `--acc2`, `.cardPlaceholder`, terminal ink | **Closed:** each gone or replaced in later tickets |
| Root `.gitignore` | **Fixed** |
| Contrast findings in Blog teaser, Contact, Footer (PF-87) | **Closed by measurement:** PF-91's fixes hold; axe found 2 other real ones (teaser numerals, post nav labels), now fixed |
| `/admin` light theme, disabled controls | **After launch** (owner's decision), bugs only |
| `about-portrait.png` 2.4 MB | **Deleted:** never in the bundle |
| LinkedIn URL, Cloudinary account, portrait framing, 2 project backgrounds, `samples` folder, hero re-upload | **Owner's list** |
| PF-92's production test message | **Owner** can delete it in the panel, now with SELECT |
| Secret scanning, branch protection, environment, Vercel git deploys | **Closed:** done with the pipeline (PF-126) |
| Dependabot majors, `mongodb` hold, `cookie` hold | **Stay held,** recorded in `dependabot.yml`; not launch blockers |
| DMARC to `quarantine` | **Date check** after a few weeks of clean reports |
| Real fingerprint, two real devices in Sessions | **Owner tested passkeys** 2026-11-06; two-device sign-out still unproved by me |
| Back across documents, iPadOS labels, restore leaves Cloudinary orphans, certificate PDF download, no message pagination | **Known limits, accepted** |
| PF-152's API-doc items | **Stay with PF-152,** plus `read`, `bulk`, and the deleted route |
| Handbook rewording, full handbooks | **PF-156** |
| Visitor answers reach the panel too (Gmail + copy) | **After release** (owner, 2026-11-07); Cloudflare Email Routing recommended. All post-release work: `new mds/Sprint 16/After-Release-Plan.md` |


#### PF-154 — final check + launch, share card, SENT (2026-11-07, `feat/PF-154-launch`, building)

**Report: `new mds/Sprint 16/PF-154-final-check-and-launch.md`.** Decisions: `locked-decisions.md` "PF-154". Traps: `silent-failures.md` "PF-154". Requirement: `product-requirements.md` "Sent replies". Migration 016.

**Code half (built, gate green):**
- Share card + `|` titles: `frontend/index.html`, `utils/pageMeta.js` `pageTitle()`; pinned in `shareTags.test.js` (words, no "MERN"), `pageMeta.test.js`, `BlogPostPage.test.jsx`, `e2e/homepage.spec.js`.
- Release: `frontend/package.json` 1.0.0, root `CHANGELOG.md`, `docs/RUNBOOK.md`.
- SENT (owner asked mid-ticket, folded into PF-154): `models/SentReply.js`, `controllers/sentReplyController.js` (`GET /api/contact/sent`, `DELETE /sent/:id`, `POST /sent/bulk`, all `protect`, registered before `/:id`), `contactController` (`replyToMessage` records after the send, `recorded` flag; `withReplies` reads SENT for the inbox), `Contact.replies` dropped from the schema (data stays until the contract step), migration `016-sent-replies.js`, `services/backupFile.js` v4 (+ 3→4 upgrade, merge by message + time), `backupController` (`sentAdded`, alert row).
- Frontend: `AdminMessagesPanel` (INBOX | SENT switch, `?box=sent`), `SentRepliesPanel`, `SentReplyView`, `hooks/useViewDialog.js` (MessageView's keyboard/focus, now shared), `hooks/useMessages.js` (`SENT_KEY`, `useSentReplies`, delete hooks), `contactService` (`getSent`, `removeSent`, `removeSentMany`; `reply` returns `{ message, recorded }`), `utils/messageSearch.js` `sentMatches`, `panels/messageDot.js` (7 px), `AdminPage` (reload on SENT, leaving clears it), `SettingsBackupCard` (count + wording), `/privacy` wording.

**Numbers:** frontend `npm run check` 149 files / 3,176 tests; backend 85 suites / 1,810; E2E 94 passed. Mutation: backend 12/12 killed (scratch copy), frontend 11/11 (incl. AdminPage 2, /projects heading 1). Browser (portfolio_e2e, Chromium): 35/36 checks — 6 widths × 2 themes no overflow (after the `nowrap` fix), 7 px dots, sidebar 8 px, deleted-message note, OPEN THEIR MESSAGE, delete + confirm focus on CANCEL, bulk confirm, reload on SENT; the 36th was the by-design `/auth/me` 401 on reload.

**Go / no-go so far** (`new mds/Sprint 16/PF-154-go-no-go.md`): Lighthouse on live — /projects heading-order (98) FIXED (`ProjectCard` `titleAs`, h2 on /projects); /certificates CLS 0.93 phone (renders `null` while loading; /projects + /blog use 3 placeholder cards) and home phone speed 45 (the 4.5 s splash, locked) are the OWNER's call; headers + `/api/health` live PASS. **Owner, 2026-11-07: "do it in proper way"** → /certificates placeholder cards built (0.928 → 0.073, locally with devtools throttling; `CertificatesPage.test.jsx` + a mutant), splash left (repeat runs 92/97: the 45 was a one-off). My checks done in a real browser on `portfolio_e2e`: 10 panels × 2 widths × 2 themes 40/40; backup → change → restore 6/6 (v4 file holds SENT, deleted reply back, inbox kept, safety copy). Security handbook sources: "PF-154: the launch audit" chapter + checklist line.

**Launch half (owner steps, open):** go / no-go file, rollback rehearsal (confirm Hobby reach + domain auto-assign after a rollback, then update RUNBOOK §4.5), real iPhone/tablet, `v1.0.0` tag, Search Console sitemap, LinkedIn Post Inspector, announce.

### Outstanding work added by PF-154

- **CONTRACT for SENT (next release):** a migration that `$unset`s `contacts.replies` once 016 has run in production. Nothing reads it now.
- **`mongoRateLimitStore.test.js` TTL flake** (`silent-failures.md` "PF-154"): give the "closed window" row a `resetAt` the TTL monitor can't reach mid-test, or read with a retry-free design. Not a production bug.
- **No E2E spec covers Messages** (inbox or SENT): a real reply needs mail on, and E2E runs with mail off. A spec could seed SENT rows directly in `portfolio_e2e`, as the PF-154 browser check did.
- **RUNBOOK §4.5** stays marked "to confirm" until the rollback rehearsal measures it.

#### Fix on PF-151 — a hand-picked seasonal choice runs out (2026-12-10, `fix/seasonal-auto-return`)

**Report: `new mds/Sprint 16/PF-151-fix-seasonal-auto-return.md`.** Decision: `locked-decisions.md` "PF-151 — a hand-picked choice runs out". Snow did not start on 1 Dec 2026; the owner's live test on 10 Dec proved AUTOMATIC works and the live bundle matched the repo, so a manual choice had been left on. Now a manual choice lasts until the next season edge.
- Files: `backend/src/models/About.js` (`seasonalEffectSetAt`), `controllers/aboutController.js` (server stamps on every save carrying `seasonalEffect`; drops a client stamp), `frontend/src/utils/seasonalEffect.js` (`effectiveMode`, `nextEdge`, `seasonStatus` "until …"), `ambient/SeasonalEffects.jsx`, `admin/panels/SettingsSeasonalCard.jsx` (choice in force; reminder only when unstamped; one lede sentence) + their tests.
- Gates: frontend `npm run check` 3,204 tests (149 files) + lint + build; backend `test:coverage` 1,816 (85 suites). Mutants: frontend 11/11 killed (F7 survived at first → added the unreadable-stamp sentence test), backend 3/3 killed in a scratch copy. No real-browser check (no browser tool in that session); owner checks live after deploy.
- Step 0 of the 2026-12-09 plan: PF-154's deploy (f913766) ran all 4 jobs, migration 016 applied in production, so the CONTRACT for SENT may go ahead. Dependabot auto-merges (#98, #100, #104, #105) started no CI/deploy on master (GITHUB_TOKEN events trigger no workflows); they ship with the next merge.
- **Outstanding (added 2026-12-10):** Dependabot auto-merges never deploy (GITHUB_TOKEN). Fix = a GitHub App token in `dependabot-automerge.yml` (free, adds a secret); only with the owner's word.

#### Fix — dependency advisories + every open Dependabot update (2026-12-10, same branch/PR #120)

**Report: `new mds/Sprint 16/Fix-dependency-security-updates.md`.** Every PR was red on `Security - Dependency Audit` because of advisories already on master. Owner: do it all in this branch.
- Hold lifted: `mongoose ^9.13.4` (driver 7.9.1), direct `mongodb` dependency removed, `mongodb-memory-server ^12`, `scripts/run-jest.js` sets `--experimental-vm-modules`, ignore entries gone from `dependabot.yml` (`cookie` stays held).
- Covers #108 (jsdom 31; 7 transform assertions in CursorGlow/AboutSection/HeroSection tests), #113, #114, #116, #117, #118, #119.
- Gates: frontend `npm run check` 3,204 (149 files); backend `test:coverage` 1,816 (85 suites, 466 s); E2E 94 passed; `npm audit --audit-level=high` exit 0 on both sides.
- **Outstanding:** 18 moderate advisories in the backend, all in Jest's own tree (glob/minimatch); below the gate, never on the live site.

#### Fix — security alerts + auto-merge trigger + v1.0.1 (2026-12-16, `fix/security-alerts-automerge`)

**Report: `new mds/Sprint 16/Fix-security-alerts-and-automerge.md`.** Before it: the owner merged all 8 December Dependabot PRs (#122–#129; #121 superseded by #129), deploy `29dc50e` 4/4 green, smoke 6/6, helmet 9 headers checked live.
- `.github/workflows/dependabot-automerge.yml`: `pull_request_target` → `pull_request` (GitHub blocked the former 2026-12-02; every run `startup_failure` since 12-07).
- `backend/package.json` `overrides`: glob ^14.0.6, minimatch ^11.0.8 → Dependabot alerts #66 #76 #84 #85 (all dev-only, in Jest).
- `skillCategoryController.js` `slugify` end-trim `^-|-$` (CodeQL #87, unreachable in practice) + behaviour test; `ErrorBoundary.jsx` drops unused `state.error` (CodeQL #88).
- `docs/RUNBOOK.md` §4 rewritten from the 2026-12-12 rehearsal; `CHANGELOG.md` `[1.0.1]`; `frontend/package.json` 1.0.1.
- Gates: frontend `npm run check` 3,204 (149 files); backend `test:coverage` 1,817 (85 suites); `npm audit` 0 both sides; actionlint clean. E2E not run locally (nothing a spec covers changed; CI runs it).
- **Outstanding:** auto-merges still never DEPLOY (GITHUB_TOKEN) → GitHub App token, only with the owner's word. Remove the glob/minimatch overrides when Jest takes the fixes. Suggested: `/api/health` reports its commit (rehearsal gap).

#### Fix — CONTRACT for SENT: migration 017 (2026-12-17, `chore/sent-replies-contract`, owner: no ticket number)

**Report: `new mds/Sprint 16/Fix-sent-replies-contract.md`.** Closes PF-154's Outstanding "CONTRACT for SENT".
- `backend/src/migrations/017-contact-replies-removal.js`: `$unset contacts.replies`. Judges every entry by 016's key: in SENT → drop; not in SENT + 016 recorded → owner deleted it in SENT → drop; not in SENT + 016 NOT recorded → BLOCKED; text without a readable `sentAt` → BLOCKED (016 skipped it: only copy); no text → drop. Counts first; any BLOCKED → writes nothing, exit 1 (stops Deploy). One `BLOCKING` set drives rows AND refusal (mutant M4 found two definitions).
- `models/Contact.js` + `contactController.withReplies` comments; the stray-copy drop in `withReplies` stays (a DB that never ran 017).
- Tests: `017-contact-replies-removal.test.js` 15. Mutants 8/8 killed (M4 survived first → fixed). Backend `test:coverage` 1,832 (86 suites). Dry run on `portfolio_dev`: already clean. Frontend untouched.
- Production: the deploy's Plan job prints the dry run before the Migrate approval.

#### PF-155 — README gap fill (2026-12-17, same branch as the SENT contract, owner: "one PR, fewer pipeline runs")

**Report: `new mds/Sprint 16/PF-155-readme.md`.** The 12 gaps found 2026-12-09, all filled in `README.md`: live link + release/deploy/health/site/license badges; Screenshots (6 WebP in `docs/readme/`, 360 KB total; public pages from the LIVE site with reduced motion + `?nosplash=1`; 2 admin panels from `portfolio_e2e` demo data only, the script refuses another DB); Engineering highlights (2 approvals, expand→contract, auth standards, privacy, 3,204/1,832/94 tests, security automation, free tiers); Mermaid architecture with Cloudflare + Vercel; nginx/Dockerfile = local Docker only; Vite proxy = Docker only, else `VITE_API_URL`; env `TEST_MONGO_URI`, `CRON_SECRET`, `SEED_ADMIN_PASSWORD`; commands `dev:e2e`, `seed:e2e`, `test:watch`, `npm test` (watch), `test:e2e:ui`, `test:e2e:debug`; seed WIPES (exact list); `migrate:verify` refuses `portfolio_test` → `portfolio_ci`; tree adds `__tests__/`, `seed.js`, `assets/`, `lib/`, `test/`, `docs/readme/`, `postman/`, `.github/dependabot.yml`, `CHANGELOG.md`, `LICENSE` (+ fixed the misaligned `utils/` comment); Roadmap (After-Release Part 4, list only); Changelog section.
- **Left out on purpose:** `npm run test:ui` — `@vitest/ui` is not installed, so the script fails. ~~Outstanding: install it or delete the script.~~ **DELETED** 2026-12-18 in the CodeQL fix's clean-up.

## PF-152 — API documentation (2026-12-18, `feat/PF-152-api-docs`)

**Report: `new mds/Sprint 16/PF-152-api-documentation.md`.** Plan approved 2026-12-18; owner's choices: Swagger UI read-only · ALL routes listed (admin = padlock) · Postman GENERATED from the spec. Decisions: `locked-decisions.md` "PF-152". Traps: `silent-failures.md` "PF-152". Explanation belongs in **Handbook 1 only** (owner), written in Step 6 — not in this ticket.
- `backend/openapi/openapi.yaml` (new): OpenAPI 3.1, **105 operations** (100 router routes + `/api/health` + `/` + 3 docs routes), 18 tags (one per route file + System), shared `Error`/responses/schemas traced from controllers + models. Public ops say `security: []`; `bearerAuth` ⇔ `protect`; `refreshCookie` + `Origin` param on refresh/logout/passkey login; `cronSecret` on the digest. Blog/Projects `GET /{id}` takes the SLUG (OpenAPI allows one name per path position; described on the op).
- `backend/src/routes/index.js` (new): the `MOUNTS` table; `app.js` loops over it (same order). `routes/docsRoutes.js` (new): `/api/docs` (HTML, no inline script), `/api/docs/openapi.yaml`, `/api/docs/assets/:file` (3 named files only), all `publicCache`, mounted BEFORE `connectDB()`. `openapi/swagger-init.js`: `supportedSubmitMethods: []`. `/` now also answers `docs: '/api/docs'` (health.test updated).
- `backend/vercel.json`: `functions["api/index.js"].includeFiles` (spec + 2 Swagger files) — **unproven until the production curl** after deploy.
- Deps: `swagger-ui-dist` (prod; pulls `@scarf/scarf` → `scarfSettings.enabled: false` in package.json); dev `@redocly/openapi-core@^1` (2.x is ESM-only), `ajv`, `ajv-formats`. `openapi-to-postmanv2` tried and REMOVED (4 high audit advisories).
- `backend/scripts/build-postman.js` + `npm run docs:postman` → `postman/Portfolio-API.postman_collection.json` (v2.1, deterministic, 105 requests, 18 folders; sign-in requests save `accessToken`; `Origin: {{origin}}` where checked). Old `postman/collections/Portfolio API/` (22 stale requests) deleted with `rm`. `Local.environment.yaml` gains `origin`.
- `src/__tests__/openapi.test.js` (new, 31 tests): Redocly lint (0 errors, accepted warning kinds only); route set both ways from Express itself; mounted-router count = MOUNTS + 1; padlock ⇔ `protect`; explicit `security`; 400 wherever `validate` runs; tag/summary/operationId/2xx; request examples validate; no real mailbox/JWT/key/Mongo URI/Cloudinary account in the spec; Postman file == rebuilt; docs page + 404 for other files; contract check of 14 public GETs against a fully seeded DB (Ajv 2020, strict `additionalProperties`/`unevaluatedProperties`).
- Mutants 15/15 killed (scratch copy): dropped route, undocumented route, padlock removed (spec) / `protect` removed (route), required field never sent, undocumented field (plain + via `allOf` + optional `__v`), stale Postman, lost 400, router mounted outside the table, gmail address, JWT, example the schema rejects, Try-it-out on, public op without `security`, docs asset missing.
- Gates: backend `test:coverage` 1,863 (87 suites), 89.34/81.36/92.19/90.08; frontend `npm run check` 3,204 (149 files) + lint + build — first run 7 timeouts while the backend server + browser ran (contention), clean alone. `npm audit --audit-level=high` 0. Browser (local): 18 tags render, 0 Try-it-out buttons, CSP listener 0 violations with a control (inline script blocked AND reported).
- README (API docs + Postman), CHANGELOG `[Unreleased] Added`.

### Outstanding work added by PF-152

- **CodeQL #91 on PR #132** (`js/regex/missing-regexp-anchor`, warning): the leak test's URL-shaped regex had no anchor. A false alarm (it searches the whole file on purpose), fixed anyway: the media-store check is now a plain text search, its own test (32 tests); mutant M15 killed (16/16).
- **Production check after deploy:** `curl -s -o /dev/null -w '%{http_code} %{content_type}'` on `https://api.parindragallage.com/api/docs`, `/api/docs/openapi.yaml`, `/api/docs/assets/swagger-ui-bundle.js` — proves `includeFiles`.
- Admin answers are documented but NOT contract-checked (their own tests cover them); `getAnalytics` sub-objects are typed loosely (`object`).
- A link to the docs from the public site is a visual change — owner's call, not done.
- Handbook 1 chapter (Step 6): OpenAPI, Swagger UI, design-first, contract testing, the guard, the Postman generator.

### PF-152 merged + deployed (2026-12-18)

PR #132 squash-merged as `42aefa2`; deploy approved; production curl on the three docs addresses passed (`includeFiles` proven).

## Fix — 120 CodeQL alerts + unused-code clean-up (2026-12-18, `fix/codeql-rate-limit-alerts`)

**Report: `new mds/Sprint 16/Fix-codeql-alerts-and-cleanup.md`.** Found while writing Handbook 3: 120 OPEN high `js/missing-rate-limiting` alerts on master, all created by the 08:55Z scan right after PF-152 merged, across 14 route files. The global limiter covered every route (live `ratelimit-policy: 100;w=900` on `/api/skills` and POST `/api/backup`): CodeQL could not follow PF-152's `for (const [path, router] of MOUNTS) app.use(path, router)`. Decision: `locked-decisions.md` "PF-152" (the reversal). Trap: `silent-failures.md` "loop hides the limiter".
- `backend/src/app.js`: the loop → 17 explicit `app.use('/api/…', require('./routes/…'))` lines, same order and paths as before PF-152 (when CodeQL raised none).
- `backend/src/routes/index.js`: `MOUNTS` kept as the docs guard's list; header explains the two places.
- `openapi.test.js`: the count test → "app.js mounts exactly the routers in MOUNTS: same router, same path, same order" (router identity, Express 5 `layer.matchers[0]` for the path, docs router once). Mutants 4/4 killed (wrong path, swapped order, extra router, dropped line); the old count test would have missed the first two.
- **Clean-up (owner: "remove files or useless code blocks"), each with zero references:** `.postman/resources.yaml` (Postman app's workspace link), `postman/globals/workspace.globals.yaml` (empty), `frontend/src/data/projects.js` + `skills.js` (Phase-1 placeholders, unimported since PF-9), `frontend/README.md` (Vite template + stale badges), `docs/screenshots/` (Phase-1 image, 5.5 MB), `test:ui` script (no `@vitest/ui`), CSS `.retry` (CertificatesPage, left by PF-144), `.panelDashed` (admin.module), `.section-hero` + `.surface-inset` (patterns.module). Deleted with `rm`.
- **Audited and KEPT on purpose:** 5 consumer-less keyframes + `--ink`/`--grey` (the design's pinned set), `--chart-1/4/6` (dynamic `chartColour`), `@types/react*` (editor hints), exports used in-file/by tests, backend rest-destructuring strips; every dependency, asset, script, workflow, Docker/nginx file and migration is used. `docs/design/github.md` still names the deleted `data/*.js` — FROZEN, left as history.
- **Proof still owed:** the PR's CodeQL check (0 new `missing-rate-limiting`); after merge the 120 should close themselves — any left are dismissed on GitHub as false positives with this entry as the reason.


### CodeQL fix merged (2026-12-19)

PR #133 squash-merged as `aaca068`, deployed; all 120 CodeQL alerts closed by themselves (verified 2026-12-19; 0 open code-scanning and 0 open Dependabot alerts on 2026-12-23).

## Sprint 16 close — the last leftovers + v1.1.0 (2026-12-23, `chore/sprint-16-close`)

**Report: `new mds/Sprint 16/Sprint-16-close.md`.** Owner, 2026-12-23: "do all in one branch and one pr". Step 7 of the finish plan (Handbook 4 Parts 22.3 / 24.7 / 24.9 filled with the owner's answers, rebuilt) was done first, outside the repo. Traps: `silent-failures.md` "Sprint 16 close".
- **`/api/health` reports `commit`** (`VERCEL_GIT_COMMIT_SHA` first 7, else `null`): `app.js`, `openapi.yaml` (required, nullable), `health.test.js` +2 (both halves), `smoke-test.js` prints it in the deploy log (printed, not asserted: proven only after the first deploy), RUNBOOK §2 + §4 step 4 (the rehearsal gap: "the API does not report its version" is gone). Mutants 3/3 killed (8 chars, `|| null` dropped, wrong variable).
- **Robot merges deploy:** `dependabot-automerge.yml` gets a GitHub App token (`actions/create-github-app-token@v3`, `client-id`) when the Dependabot secrets `AUTOMERGE_APP_CLIENT_ID` + `AUTOMERGE_APP_PRIVATE_KEY` exist; else `GITHUB_TOKEN` as before. Found: #134–#138 (19–21 Dec) merged with no CI run on master and no deploy. Their code goes live with this PR's deploy. **Owner step:** create the App (Contents + Pull requests: read & write), install on the repo, add both Dependabot secrets.
- **Phone LCP (After-Release 5.2):** `index.html` preconnects the API (`%VITE_API_URL%`, `crossorigin`) and `res.cloudinary.com` (no `crossorigin`); guard `styles/__tests__/preconnect.test.js` (comments stripped; mutants 2/2). Measured A/B (local preview → production API, Lighthouse mobile, median of 3): `/projects` 3.35 → 3.19 s, `/certificates` 3.47 → 3.40 s. **Eager first pictures tried and REJECTED** (4.12 / 4.34 s, slower): reverted with their tests. Live before: /blog 3.90, /projects 4.08, /certificates 3.75 s. Still above 2.5 s; prerendering (After-Release 5.1) is the remaining big lever.
- **Clean-up (Handbook 5 findings):** deleted `utils/cn.js` + its test (0 consumers), `components/common/.gitkeep`, `services/.gitkeep` (folders hold files). New `utils/__tests__/queryState.test.js` (6 tests; mutants 4/4).
- **Last open items from PF-154's list, closed (owner: "check all the things and left overs are 100% done"):**
  - `mongoRateLimitStore.test.js` TTL flake: the file pauses MongoDB's TTL monitor (`setParameter ttlMonitorEnabled: false`, restored in `afterAll`), and the two other closed-window tests now assert the row is present. Control: with `ttlMonitorSleepSecs: 1` + a 2.5 s wait, the old setup FAILS (1 failed) and the new one passes 25/25; 3/3 clean runs as committed.
  - Messages E2E (none existed): folded into `admin.spec.js` "dashboard counts" (no extra sign-in — authLimiter budget): a real `POST /api/contact` with a unique token, then inbox search → OPEN → big view (`?message=`, name + full text) → Close → SENT box (`?box=sent`, region visible). Passed locally (10 s, mail off); control with a wrong token FAILS. A reply round trip still needs real mail (accepted, PF-154).
  - RUNBOOK §4.5 "to confirm": already resolved by the 12-12 rehearsal rewrite (no "to confirm" left).
- **express-rate-limit 8.7.6 warns its DEFAULT export is deprecated** (seen in the E2E server log): `rateLimiter.js` + the store test use `const { rateLimit } = require(...)`. Warning gone.
- **Handbooks:** H5 gains a "snapshot of 19 Dec" box + Part 24.5 (the 6 file changes, 717 → 715, tests 246 → 247; findings table has an Outcome column; checker: differs by exactly those 6). H4 24.9 marks the done items and the new numbers. Local `backend|frontend/.github/modernize/` hold a VS Code extension's `.gitignore` — left.
- **Checked and KEPT:** backend `overrides` glob/minimatch: Jest 30.5.2 (latest) still asks for glob ^13 / test-exclude glob ^10, so they stay until Jest moves.
- **Release:** `frontend/package.json` 1.1.0 (+ lock), `CHANGELOG.md` `[1.1.0] - 2026-12-23`. Owner tags `v1.1.0` on the merge commit after the deploy passes.
- Gates: backend `test:coverage` 87 suites / 1,866 tests, 89.37 / 81.37 / 92.19 / 90.12 (run took 484 s on a busy machine). Frontend `npm run check` before the speed change: 149 files / 3,205 tests, 94.23 / 90.18 / 90.11 / 95.78, lint 0, build OK. Final, with the speed change: 150 files / 3,207 tests, 94.24 / 90.20 / 90.11 / 95.78, lint 0, build OK. actionlint clean except its stale `create-github-app-token` input list (trap).

**Sprint 16 CLOSED 2026-12-23.** The project moves to maintenance: routine in Handbook 4 Part 22, future work in `new mds/Sprint 16/After-Release-Plan.md`.

### Outstanding work after Sprint 16 (all "Decide" items, owner's call; nothing from earlier lists is left open)
- Outside uptime monitor (owner sets it up; free; then RUNBOOK §1 names it).
- Phone LCP still 3.2–3.9 s on list pages → prerendering (After-Release 5.1).
- Remove the glob/minimatch overrides when Jest takes the fixes.
- Everything else: After-Release-Plan.md.
