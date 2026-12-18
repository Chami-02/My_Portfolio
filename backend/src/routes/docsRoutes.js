// PF-152 — the readable API docs at /api/docs (Swagger UI), and the spec they
// read. Mounted BEFORE connectDB() in app.js: nothing here touches the
// database, so the docs open during an outage, like /api/health.
//
// Every file is read once, at start-up, into memory. Helmet's default CSP
// allows scripts from this origin only, so the page loads Swagger UI from
// here (never a CDN) and has no inline script: its settings live in
// openapi/swagger-init.js.
//
// Only the three files the page needs are served, by name. Serving the whole
// swagger-ui-dist folder would also publish its demo page, which points at the
// public Petstore example API.
const fs     = require('fs');
const path   = require('path');
const router = require('express').Router();

const { publicCache } = require('../middleware/cache'); // PF-128

const SPEC_DIR = path.join(__dirname, '..', '..', 'openapi');
const read     = (file) => fs.readFileSync(file);

const SPEC = read(path.join(SPEC_DIR, 'openapi.yaml'));

const ASSETS = {
  'swagger-ui.css':       { type: 'text/css; charset=utf-8',        body: read(require.resolve('swagger-ui-dist/swagger-ui.css')) },
  'swagger-ui-bundle.js': { type: 'text/javascript; charset=utf-8', body: read(require.resolve('swagger-ui-dist/swagger-ui-bundle.js')) },
  'swagger-init.js':      { type: 'text/javascript; charset=utf-8', body: read(path.join(SPEC_DIR, 'swagger-init.js')) },
};

const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Parindra Gallage — API documentation</title>
  <link rel="stylesheet" href="/api/docs/assets/swagger-ui.css">
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="/api/docs/assets/swagger-ui-bundle.js"></script>
  <script src="/api/docs/assets/swagger-init.js"></script>
</body>
</html>
`;

router.get('/', publicCache, (_req, res) => {
  res.type('html').send(PAGE);
});

router.get('/openapi.yaml', publicCache, (_req, res) => {
  // application/yaml is YAML's registered media type (RFC 9512).
  res.type('application/yaml; charset=utf-8').send(SPEC);
});

router.get('/assets/:file', publicCache, (req, res, next) => {
  const asset = Object.hasOwn(ASSETS, req.params.file) ? ASSETS[req.params.file] : null;
  if (!asset) return next(); // → notFound's 404
  res.type(asset.type).send(asset.body);
});

module.exports = router;
