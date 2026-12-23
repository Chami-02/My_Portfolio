const { rateLimit } = require('express-rate-limit');   // named: the default export is deprecated in 8.x, gone in 9
const MongoStore = require('./mongoRateLimitStore');

// PF-141 — every limiter counts in MongoDB (`new MongoStore('<name>')`), not
// in this instance's memory: Vercel runs several instances and a cold start
// forgets, so a memory cap was a per-instance, per-restart cap. Each limiter
// needs its OWN store instance (express-rate-limit refuses a shared one).

/**
 * Applied to ALL routes in app.js.
 * Allows 100 requests per IP per 15-minute window.
 *
 * ⚠️ SKIPPED ENTIRELY UNDER `NODE_ENV=test`, and that is load-bearing for
 * CI rather than a convenience.
 *
 * The Playwright suite drives the real frontend against a real backend from
 * ONE IP. A homepage load fires four queries — blog, projects, skills and
 * about (Contact) — and TanStack Query's `retry: 1` makes a rejected request
 * cost two, so 100 requests is a budget of roughly 25 homepage loads for a
 * 72-test suite. Exhaustion was structural, not marginal: runs logged 27-32
 * `429`s each.
 *
 * What made it survive a whole sprint is that a 429 is INVISIBLE to most of
 * the suite — every section renders its error state and nothing asserted the
 * data, so the run stayed green while large parts of the page were blank.
 * It only became a red job when PF-106's spec needed a link that exists only
 * on a successful fetch.
 *
 * ⚠️ And the local run does NOT reproduce it. `express-rate-limit`'s window
 * opens on the first request and resets 15 minutes later. CI starts the
 * backend fresh, so the whole 4-minute suite sits inside one window that
 * never rolls; locally the server has usually been up a while and a boundary
 * often falls mid-run, silently refilling the budget. Identical suite, green
 * or red depending on server uptime — which is why the 429 count drifted
 * between runs and why "it passes locally" proved nothing.
 *
 * The predicate is `NODE_ENV` rather than a new env var deliberately:
 * `backend/.env.e2e` and the CI e2e job BOTH already set `NODE_ENV=test`, so
 * one line covers local and CI with nothing to keep in sync. A
 * `RATE_LIMIT_MAX` would have needed setting in two places, and the one that
 * gets forgotten fails silently — exactly the shape of the bug being fixed.
 *
 * Production and development are untouched; the limit visitors get is
 * unchanged.
 *
 * ⚠️ Consequence, accepted: Jest also runs with `NODE_ENV=test`, so the
 * global limiter is now unreachable from the backend suite. That costs
 * nothing today — no test asserted 429 behaviour before this change either.
 * A future test that wants to exercise it must call `rateLimit` directly
 * rather than going through `app`.
 */
// PF-145 — the visitor counter has its own limiter (`visitLimiter`). Counted
// here too, every page a visitor opens would spend the budget the site itself
// needs, and this limiter's row would keep their IP address for the count that
// promises not to.
const skipGlobalLimiter = (req) => process.env.NODE_ENV === 'test'
  || (req.method === 'POST' && req.path === '/api/visits');

const globalLimiter = rateLimit({
  store:          new MongoStore('global'),
  windowMs:       15 * 60 * 1000,  // 15 minutes in milliseconds
  max:            100,              // Max requests per IP per window
  standardHeaders: true,           // Send RateLimit-* headers to client
  legacyHeaders:  false,
  skip:           skipGlobalLimiter,
  // PF-141 — FAILS OPEN. This limiter runs before `/api/health`, which must
  // still answer 200 with `database: null` during an outage (health-check.yml
  // reads it). The per-route limiters keep the default and fail closed: their
  // routes need the database anyway.
  passOnStoreError: true,
  message: {
    status:  'fail',
    message: "You're going a little fast. Please wait a few minutes and try again.",
  },
});

/**
 * Stricter limiter for the login endpoint.
 * Allows only 10 login attempts per IP per 15 minutes.
 * Used in authRoutes.js (Sprint 6, PF-34).
 *
 * ⚠️ NOT skipped in test, deliberately. `e2e/admin.spec.js` logs in a
 * handful of times against a cap of 10 and has never tripped it, so there is
 * no problem to solve — and a brute-force ceiling is worth keeping live in
 * the one suite that drives the real login form.
 */
const authLimiter = rateLimit({
  store:    new MongoStore('auth'),
  windowMs: 15 * 60 * 1000,
  max:      10,
  message: {
    status:  'fail',
    message: 'Too many sign-in attempts. Please wait 15 minutes and try again.',
  },
});

/**
 * Limiter for `POST /api/auth/refresh` (PF-108).
 *
 * ⚠️ Deliberately NOT `authLimiter`. A refresh is not a guess at a password;
 * it happens silently every time a 15-minute access token dies during
 * normal use, and a working session would lock itself out against a cap of
 * 10. A refresh token cannot be brute-forced at any rate this server could
 * serve (32 random bytes), so the cap here is about abuse of the endpoint,
 * not credential stuffing. 60 per 15 minutes is four times what one tab
 * refreshing on schedule could ever need.
 *
 * Live under `NODE_ENV=test` like `authLimiter` and for the same reason: the
 * behaviour is asserted directly in the backend suite.
 */
const refreshLimiter = rateLimit({
  store:           new MongoStore('refresh'),
  windowMs:        15 * 60 * 1000,
  max:             60,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many attempts. Please wait 15 minutes and try again.',
  },
});

/**
 * Limiter for the three Google sign-in routes (PF-119), shared between them.
 *
 * Its own policy, not `authLimiter`: a Google sign-in is not a password
 * guess — the proof happens at Google — and one attempt costs THREE requests
 * here (start, callback, exchange), so 10 would allow barely three tries.
 * 30 per 15 minutes is ten sign-ins. What it bounds is abuse: every `start`
 * writes a row, and every `callback` makes an outbound call to Google.
 *
 * Live under `NODE_ENV=test` like `authLimiter` and `refreshLimiter`, and
 * asserted directly in the backend suite.
 */
const googleLimiter = rateLimit({
  store:           new MongoStore('google'),
  windowMs:        15 * 60 * 1000,
  max:             30,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many Google sign-in attempts. Please wait 15 minutes and try again.',
  },
});

/**
 * Limiter for the public contact form, `POST /api/contact` (PF-120).
 *
 * Before this the form had only `globalLimiter`: one IP could store about 100
 * messages every 15 minutes, and PF-123 turns every stored message into an
 * EMAIL, which a free mail quota would not survive. 5 per hour is more than
 * any real visitor sends.
 *
 * `skipFailedRequests`: only a message that was actually STORED counts. A 400
 * (empty field, bad address) stores nothing and sends nothing, so it should
 * not cost a visitor who is fixing a typo one of their five.
 *
 * Live under `NODE_ENV=test` like the other per-route limiters. The suites
 * stay inside it: contact.test.js stores three messages, E2E stores one.
 */
const contactLimiter = rateLimit({
  store:              new MongoStore('contact'),
  windowMs:           60 * 60 * 1000,
  max:                5,
  skipFailedRequests: true,
  standardHeaders:    true,
  legacyHeaders:      false,
  message: {
    status:  'fail',
    message: 'You have sent several messages already. Please try again in an hour.',
  },
});

/**
 * Limiters for the forgot-password routes (PF-125).
 *
 * `forgotLimiter` — `POST /api/auth/password/forgot`. Every accepted request
 * may send an email, so this bounds mail (with the per-account 60 s cooldown
 * in the controller). 5 per 15 minutes is more than a real reset ever needs.
 *
 * `resetLimiter` — `POST /api/auth/password/reset`, where a code is guessed.
 * Each code also dies after 5 wrong guesses (the controller), so this cap is
 * about one IP cycling through fresh codes, not one code.
 *
 * Neither is `authLimiter`: a reset is its own door, and sharing a budget
 * would let a few failed sign-ins block the very reset they lead to.
 * Both live under `NODE_ENV=test`, asserted directly in the backend suite.
 */
const forgotLimiter = rateLimit({
  store:           new MongoStore('forgot'),
  windowMs:        15 * 60 * 1000,
  max:             5,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many reset attempts. Please wait 15 minutes and try again.',
  },
});

const resetLimiter = rateLimit({
  store:           new MongoStore('reset'),
  windowMs:        15 * 60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many reset attempts. Please wait 15 minutes and try again.',
  },
});

/**
 * Limiter for the signed-in password change (PF-124), shared by its two
 * routes (`/password/change/code` and `/password/change`). Both are behind
 * `protect`, so this is not about strangers: it bounds guesses at the CURRENT
 * password by someone holding a stolen session, and the code emails a
 * session can trigger. One change takes two requests; 10 per 15 minutes
 * leaves room for typos and a resend.
 */
const changeLimiter = rateLimit({
  store:           new MongoStore('change'),
  windowMs:        15 * 60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many password change attempts. Please wait 15 minutes and try again.',
  },
});

/**
 * Limiter for signing other devices out (PF-132), shared by
 * `/sessions/revoke` and `/sessions/revoke-others`. Behind `protect` like
 * `changeLimiter`, and for the same reason: each request checks the current
 * password, so this bounds guesses by someone holding a stolen session. The
 * session LIST (`GET /sessions`) is not limited here — it checks nothing.
 */
const sessionsLimiter = rateLimit({
  store:           new MongoStore('sessions'),
  windowMs:        15 * 60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many sign-out attempts. Please wait 15 minutes before trying again.',
  },
});

/**
 * Limiters for passkeys (PF-140).
 *
 * `passkeyLimiter`: the two public sign-in routes. One real sign-in spends two,
 * and a passkey is not a guess at a password (the attacker needs the device),
 * so it has Google's budget rather than `authLimiter`'s.
 *
 * `passkeyChangeLimiter`: adding and removing. Behind `protect`, like
 * `sessionsLimiter` and for the same reason: two of the three routes check the
 * current password, so this bounds guesses by someone holding a stolen session.
 */
const passkeyLimiter = rateLimit({
  store:           new MongoStore('passkey'),
  windowMs:        15 * 60 * 1000,
  max:             30,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many passkey attempts. Please wait 15 minutes before trying again.',
  },
});

const passkeyChangeLimiter = rateLimit({
  store:           new MongoStore('passkey-change'),
  windowMs:        15 * 60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many passkey changes. Please wait 15 minutes before trying again.',
  },
});

/**
 * Limiter for the backup download (PF-135). Behind `protect`, like
 * `sessionsLimiter` and for the same reason: each request checks the current
 * password, so this bounds guesses by someone holding a stolen session.
 */
const backupLimiter = rateLimit({
  store:           new MongoStore('backup'),
  windowMs:        15 * 60 * 1000,
  max:             10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: 'Too many backup attempts. Please wait 15 minutes before trying again.',
  },
});

/**
 * Limiter for the visitor counter, `POST /api/visits` (PF-145). One page view
 * is one request; 120 per 15 minutes leaves room for a whole office behind one
 * address. It bounds how fast one source can write, not how much (the daily row
 * cap in visitController does that).
 *
 * ⚠️ Keyed on `req.visitorSource`, a SCRAMBLED form of the address, because
 * this row is stored: the raw address here would break what the privacy page
 * says about the count. It leaves out the User-Agent on purpose — a script
 * changing that header on every request must still land in one bucket.
 */
// PF-153 — the free mail plan has a daily limit, and a stolen session must not be
// able to spend it. 30 an hour is far more than one person answers messages.
const replyLimiter = rateLimit({
  store:           new MongoStore('reply'),
  windowMs:        60 * 60 * 1000,
  max:             30,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: "You've sent a lot of replies. Please wait a while and try again.",
  },
});

const visitLimiter = rateLimit({
  store:           new MongoStore('visit'),
  windowMs:        15 * 60 * 1000,
  max:             120,
  keyGenerator:    (req) => req.visitorSource,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    status:  'fail',
    message: "You're going a little fast. Please wait a few minutes and try again.",
  },
});

module.exports = { skipGlobalLimiter, replyLimiter, visitLimiter, globalLimiter, authLimiter, refreshLimiter, googleLimiter, contactLimiter, forgotLimiter, resetLimiter, changeLimiter, sessionsLimiter, backupLimiter, passkeyLimiter, passkeyChangeLimiter };
