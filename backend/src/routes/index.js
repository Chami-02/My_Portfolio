// PF-152 — every API router and the address it answers at, in ONE list.
//
// app.js mounts them in this order, after the database middleware. The API
// docs guard (__tests__/openapi.test.js) reads the same list, so it compares
// the routes the server REALLY has with the ones openapi/openapi.yaml
// describes. A router mounted anywhere else would escape that check, and the
// guard counts the app's mounted routers to catch exactly that.
//
// Order matters only where two prefixes could overlap; none do today.
const MOUNTS = [
  ['/api/projects',         require('./projectRoutes')],
  ['/api/skills',           require('./skillRoutes')],
  ['/api/skill-categories', require('./skillCategoryRoutes')], // PF-114 — owner-managed sections
  ['/api/contact',          require('./contactRoutes')],
  ['/api/blog',             require('./blogRoutes')],
  ['/api/about',            require('./aboutRoutes')],
  ['/api/auth',             require('./authRoutes')],
  ['/api/resume',           require('./resumeRoutes')],        // PF-60 — public CV download
  ['/api/vocabulary',       require('./vocabularyRoutes')],
  ['/api/dashboard',        require('./dashboardRoutes')],     // PF-110 — admin counts, one call
  ['/api/backup',           require('./backupRoutes')],        // PF-135 — the Settings backup download
  ['/api/cron',             require('./cronRoutes')],          // PF-133 — the daily digest (Vercel Cron)
  ['/api/education',        require('./educationRoutes')],     // PF-143
  ['/api/certificates',     require('./certificateRoutes')],   // PF-143
  ['/api/visits',           require('./visitRoutes')],         // PF-145 — the visitor counter
  ['/api/sitemap.xml',      require('./sitemapRoutes')],       // PF-146 — the page list for search engines
  ['/api/site-numbers',     require('./siteNumbersRoutes')],   // PF-150 — the home page's public totals
];

module.exports = { MOUNTS };
