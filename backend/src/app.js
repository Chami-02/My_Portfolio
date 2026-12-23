require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const morgan     = require('morgan');
const helmet     = require('helmet');
const multer     = require('multer');
const { MAX_UPLOAD_BYTES } = require('./middleware/upload');
const mongoose   = require('mongoose');

const corsOptions        = require('./config/corsOptions');
const connectDB          = require('./config/db');
const { globalLimiter }  = require('./middleware/rateLimiter');
const notFound           = require('./middleware/notFound');
const errorHandler       = require('./middleware/errorHandler');
const { noStore, purgeOnWrite } = require('./middleware/cache');
const { parseJson }      = require('./middleware/bodyParsers');

const app = express();

app.set('trust proxy', 1);
// ── Security middleware ── ORDER MATTERS ──────────────────────────────────────
app.use(helmet());                               // Set secure HTTP headers first
app.use(cors(corsOptions));                      // CORS — before any routes
app.use(globalLimiter);                          // Rate limiting — before routes
app.use(
  morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined')
);                                               // Request logging
app.use(parseJson);                              // Parse JSON bodies (limit size; long posts: bodyParsers.js)
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(noStore);                                // PF-128 — nothing is cached unless a route opts in

// ── Health check ─────────────────────────────────────────────────────────────
// This endpoint is used by Docker, Railway, and our CI pipeline
app.get('/api/health', async (_req, res) => {
  // PF-66 — Playwright's global-setup hits this route as its very first
  // request against a cold server, before any other route has triggered the
  // connectDB() middleware below. Connect here so `database` is populated on
  // that first hit. A DB outage must NOT fail this check — Docker/Railway
  // restart the process on a failed health check, and restarting does not
  // fix a downed database — so connection errors are swallowed and reported
  // as `database: null` rather than a non-200 response.
  let database = null;
  try {
    await connectDB();
    database = mongoose.connection.name || null;
  } catch (_err) {
    // swallowed — see comment above
  }

  res.json({
    status:    'ok',
    env:       process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    database,
    // Sprint 16 close — WHICH version is live, so a rollback or a deploy can
    // be checked from the address bar. Vercel sets this system variable on
    // every deployment; locally and in tests it is absent → null. The short
    // 7-character form is what GitHub shows next to each commit.
    commit:    process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || null,
  });
});
// The bare host answers too, so opening the API's address in a browser shows
// what it is instead of a 404. No database call: like /api/health it must
// answer during an outage, and it sits before the connectDB() middleware.
app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'portfolio-api', health: '/api/health', docs: '/api/docs' });
});

// PF-152 — the API docs page. Before connectDB() for the same reason as the
// health check: it reads only files, so it must open during a database outage.
app.use('/api/docs', require('./routes/docsRoutes'));

app.use(async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use(purgeOnWrite);                           // PF-128 — a signed-in SAVE clears the CDN copy

// ── API Routes ────────────────────────────────────────────────────────────────
// ⚠️ One line per router, by name — never a loop over a list. PF-152 looped
// over routes/index.js's MOUNTS, and GitHub's code scanner (CodeQL) could no
// longer follow the routers back to app.use(globalLimiter) above: it raised
// 120 "missing rate limiting" alerts for routes that were limited all along.
// A new router goes HERE and in MOUNTS (the API docs guard's list);
// __tests__/openapi.test.js fails until the two agree: router, path, order.
app.use('/api/projects',         require('./routes/projectRoutes'));
app.use('/api/skills',           require('./routes/skillRoutes'));
app.use('/api/skill-categories', require('./routes/skillCategoryRoutes')); // PF-114 — owner-managed sections
app.use('/api/contact',          require('./routes/contactRoutes'));
app.use('/api/blog',             require('./routes/blogRoutes'));
app.use('/api/about',            require('./routes/aboutRoutes'));
app.use('/api/auth',             require('./routes/authRoutes'));
app.use('/api/resume',           require('./routes/resumeRoutes'));        // PF-60 — public CV download
app.use('/api/vocabulary',       require('./routes/vocabularyRoutes'));
app.use('/api/dashboard',        require('./routes/dashboardRoutes'));     // PF-110 — admin counts, one call
app.use('/api/backup',           require('./routes/backupRoutes'));        // PF-135 — the Settings backup download
app.use('/api/cron',             require('./routes/cronRoutes'));          // PF-133 — the daily digest (Vercel Cron)
app.use('/api/education',        require('./routes/educationRoutes'));     // PF-143
app.use('/api/certificates',     require('./routes/certificateRoutes'));   // PF-143
app.use('/api/visits',           require('./routes/visitRoutes'));         // PF-145 — the visitor counter
app.use('/api/sitemap.xml',      require('./routes/sitemapRoutes'));       // PF-146 — the page list for search engines
app.use('/api/site-numbers',     require('./routes/siteNumbersRoutes'));   // PF-150 — the home page's public totals

// ── Error handling ── MUST BE LAST ───────────────────────────────────────────
app.use(notFound);      // Catch any unmatched routes and create a 404 AppError

// Multer error translation (PF-63). A backstop, not the primary path: every
// route today goes through `uploadSingle`, which already converts MulterErrors
// into AppErrors with the right status. This catches a route that uses multer
// directly and would otherwise surface an unhelpful 500.
app.use((err, _req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        status:  'fail',
        // Derived, not typed: this said "5 MB" after the limit had moved.
        message: `File is too large — maximum ${MAX_UPLOAD_BYTES / 1024 / 1024} MB`,
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        status: 'fail', message: 'Only one file may be uploaded at a time',
      });
    }
    return res.status(400).json({ status: 'fail', message: err.message });
  }
  next(err);
});

app.use(errorHandler);  // Handle ALL errors passed via next(err)

module.exports = app;
