// PF-152 — the API docs guard. openapi/openapi.yaml is only worth anything
// while it tells the truth, and nothing else would notice when it stops:
//
//   1. the spec is valid OpenAPI 3.1 (Redocly's recommended rules, 0 errors);
//   2. the routes the server REALLY has and the ones the spec describes are
//      the same set, both ways — read from Express itself, not from source text;
//   3. a padlock in the docs ⇔ `protect` on the route;
//      a route with a `validate` step documents its 400;
//   4. every request example is a body the schema accepts;
//   5. public reads answer what their schemas say (a contract check against a
//      seeded database) — so the docs describe real answers, not just addresses;
//   6. the examples carry no real addresses, tokens or keys;
//   7. the committed Postman collection is the one the spec builds today.
const fs       = require('fs');
const path     = require('path');
const request  = require('supertest');
const Ajv2020  = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { lint, bundle, loadConfig } = require('@redocly/openapi-core');

const app          = require('../app');
const { MOUNTS }   = require('../routes');
const docsRouter   = require('../routes/docsRoutes');
const { protect }  = require('../middleware/auth');
const validate     = require('../middleware/validate');
const { buildCollection, render, OUT_FILE, SPEC_FILE } = require('../../scripts/build-postman');
const About       = require('../models/About');
const Blog        = require('../models/Blog');
const Project     = require('../models/Project');
const Skill       = require('../models/Skill');
const Vocabulary  = require('../models/Vocabulary');
const Education   = require('../models/Education');
const Certificate = require('../models/Certificate');
const { connectTestDB, clearDB, disconnectTestDB } = require('./helpers/db');

const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

// Warnings the project accepts, each for a reason (Redocly's "recommended"):
// a localhost server is the documented local setup; Google's two redirect
// routes have no 2xx by nature; a few always-200 routes have no 4xx; and
// Express answers /api/contact/sent/:id before /api/contact/:id/… by order.
const ACCEPTED_WARNINGS = new Set([
  'no-server-example.com', 'operation-2xx-response', 'operation-4xx-response', 'no-ambiguous-paths',
]);

let doc;      // the spec, $refs kept
let deref;    // the spec, every $ref replaced by what it names

beforeAll(async () => {
  const config = await loadConfig({});
  doc   = (await bundle({ ref: SPEC_FILE, config })).bundle.parsed;
  deref = (await bundle({ ref: SPEC_FILE, config, dereference: true })).bundle.parsed;
});

/** Express path → spec template with the names dropped: `/a/:id` → `/a/{}`. */
const shape = (p) => p.replace(/:\w+/g, '{}').replace(/\{\w+\}/g, '{}');
const join  = (base, p) => (p === '/' ? base : base + p);

/** Every route the app answers: `{ key: 'GET /api/blog/{}', handlers: [...] }`. */
function realRoutes() {
  const rows = [];
  const add = (fullPath, route) => {
    for (const method of Object.keys(route.methods)) {
      rows.push({ key: `${method.toUpperCase()} ${shape(fullPath)}`, handlers: route.stack.map((l) => l.handle) });
    }
  };
  for (const layer of app.router.stack) if (layer.route) add(layer.route.path, layer.route);
  for (const [base, router] of [...MOUNTS, ['/api/docs', docsRouter]]) {
    for (const layer of router.stack) if (layer.route) add(join(base, layer.route.path), layer.route);
  }
  return rows;
}

/** Every operation in the spec: `{ key, op }`. */
function specOperations(spec) {
  const rows = [];
  for (const [route, item] of Object.entries(spec.paths)) {
    for (const method of METHODS) if (item[method]) rows.push({ key: `${method.toUpperCase()} ${shape(route)}`, op: item[method] });
  }
  return rows;
}

describe('openapi.yaml is a valid OpenAPI 3.1 description', () => {
  it('has no lint errors, and only the accepted kinds of warning', async () => {
    const problems = await lint({ ref: SPEC_FILE, config: await loadConfig({}) });
    const shown = (p) => `${p.ruleId}: ${p.message} (${p.location?.[0]?.pointer})`;
    expect(problems.filter((p) => p.severity === 'error').map(shown)).toEqual([]);
    expect(problems.filter((p) => !ACCEPTED_WARNINGS.has(p.ruleId)).map(shown)).toEqual([]);
  });

  it('is version 3.1', () => {
    expect(doc.openapi).toMatch(/^3\.1\./);
  });
});

describe('the spec and the server describe the same routes', () => {
  it('app.js mounts exactly the routers in MOUNTS: same router, same path, same order', () => {
    // app.js mounts each router by name (CodeQL can't follow a loop — see
    // routes/index.js), so the list and the server could drift apart. A
    // router mounted in app.js but missing from MOUNTS would answer requests
    // while escaping every check below; one at a different path would be
    // checked against the wrong addresses.
    const mounted = app.router.stack
      .filter((layer) => layer.handle?.stack && !layer.route && layer.handle !== docsRouter);
    expect(mounted.map((layer) => layer.handle)).toEqual(MOUNTS.map(([, router]) => router));
    MOUNTS.forEach(([base], i) => {
      // Express 5's own matcher for the mount path: matches the base and below
      expect(mounted[i].matchers[0](`${base}/x`)).toMatchObject({ path: base });
    });
    // …and the docs router is the only other one, mounted once.
    expect(app.router.stack.filter((layer) => layer.handle === docsRouter)).toHaveLength(1);
  });

  it('has no route without docs and no docs without a route', () => {
    const real = new Set(realRoutes().map((r) => r.key));
    const documented = new Set(specOperations(doc).map((r) => r.key));
    expect([...real].filter((k) => !documented.has(k)).sort()).toEqual([]);
    expect([...documented].filter((k) => !real.has(k)).sort()).toEqual([]);
    expect(real.size).toBeGreaterThanOrEqual(105);
  });

  it('marks a route as needing sign-in exactly when the server protects it', () => {
    const ops = new Map(specOperations(doc).map((r) => [r.key, r.op]));
    const wrong = realRoutes()
      .filter(({ key, handlers }) => {
        const padlock = (ops.get(key)?.security ?? []).some((s) => 'bearerAuth' in s);
        return padlock !== handlers.includes(protect);
      })
      .map((r) => r.key);
    expect(wrong).toEqual([]);
  });

  it('says outright when a route is public (security: [])', () => {
    const silent = specOperations(doc).filter(({ op }) => !Array.isArray(op.security)).map((r) => r.key);
    expect(silent).toEqual([]);
  });

  it('documents the 400 of every route that validates its input', () => {
    const ops = new Map(specOperations(doc).map((r) => [r.key, r.op]));
    const missing = realRoutes()
      .filter(({ key, handlers }) => handlers.includes(validate) && !ops.get(key)?.responses?.['400'])
      .map((r) => r.key);
    expect(missing).toEqual([]);
  });
});

describe('every operation is complete', () => {
  it('has one known tag, a summary, a unique id and a success answer', () => {
    const tags = new Set(doc.tags.map((t) => t.name));
    const ids = new Set();
    const problems = [];
    for (const { key, op } of specOperations(doc)) {
      if (op.tags?.length !== 1 || !tags.has(op.tags[0])) problems.push(`${key}: tag`);
      if (!op.summary) problems.push(`${key}: summary`);
      if (!op.operationId || ids.has(op.operationId)) problems.push(`${key}: operationId`);
      ids.add(op.operationId);
      if (!Object.keys(op.responses ?? {}).some((code) => /^[23]\d\d$/.test(code))) problems.push(`${key}: no 2xx/3xx`);
    }
    expect(problems).toEqual([]);
  });

  it('gives request examples the schema accepts', () => {
    const ajv = addFormats(new Ajv2020({ strict: false, allErrors: true }));
    const bad = [];
    for (const { key, op } of specOperations(deref)) {
      const json = op.requestBody?.content?.['application/json'];
      if (json?.example === undefined) continue;
      if (!ajv.validate(json.schema, json.example)) bad.push(`${key}: ${ajv.errorsText()}`);
    }
    expect(bad).toEqual([]);
  });
});

describe('the examples give nothing away', () => {
  const text = () => fs.readFileSync(SPEC_FILE, 'utf8');

  it('names no real mailbox — example.com only', () => {
    const addresses = text().match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? [];
    expect(addresses.filter((a) => !/@example\.com$/i.test(a))).toEqual([]);
  });

  it('holds no token, key or connection string', () => {
    const leaks = [
      /eyJ[\w-]{10,}\.[\w-]{10,}/,          // a JWT
      /\bre_[A-Za-z0-9]{16,}/,              // a Resend API key
      /mongodb(\+srv)?:\/\//i,              // a database address
      /\b[A-Fa-f0-9]{40,}\b/,               // a long hex secret
    ].filter((pattern) => pattern.test(text()));
    expect(leaks.map(String)).toEqual([]);
  });

  it('names no media-store address (it would give away the account)', () => {
    // A plain text search, not a regex: a URL-shaped regex without anchors is
    // what CodeQL's js/regex/missing-regexp-anchor flags (alert #91).
    expect(text().toLowerCase()).not.toContain('res.cloudinary.com/');
  });
});

describe('the Postman collection', () => {
  it('is the one the spec builds today (run `npm run docs:postman`)', () => {
    expect(fs.readFileSync(OUT_FILE, 'utf8')).toBe(render(buildCollection(doc)));
  });

  it('has one request per operation, and signed-in requests use the saved token', () => {
    const collection = buildCollection(doc);
    const requests = collection.item.flatMap((folder) => folder.item);
    expect(requests).toHaveLength(specOperations(doc).length);
    const me = requests.find((r) => r.request.url.raw === '{{baseUrl}}/api/auth/me');
    expect(me.request.auth).toEqual({ type: 'bearer', bearer: [{ key: 'token', value: '{{accessToken}}', type: 'string' }] });
    const login = requests.find((r) => r.request.url.raw === '{{baseUrl}}/api/auth/login');
    expect(login.event[0].script.exec.join('\n')).toContain("pm.collectionVariables.set('accessToken'");
    expect(login.request.body.raw).toContain('{{adminPassword}}');
  });
});

describe('the docs page', () => {
  it('serves the page, the spec and only the three files it needs', async () => {
    const page = await request(app).get('/api/docs');
    expect(page.status).toBe(200);
    expect(page.type).toBe('text/html');
    expect(page.text).toContain('/api/docs/assets/swagger-init.js');
    expect(page.text).not.toMatch(/<script>(?!<\/script>)/); // no inline script: the CSP allows none

    const spec = await request(app).get('/api/docs/openapi.yaml');
    expect(spec.status).toBe(200);
    expect(spec.type).toBe('application/yaml');
    expect(spec.text).toBe(fs.readFileSync(SPEC_FILE, 'utf8'));

    for (const file of ['swagger-ui.css', 'swagger-ui-bundle.js', 'swagger-init.js']) {
      expect((await request(app).get(`/api/docs/assets/${file}`)).status).toBe(200);
    }
    expect((await request(app).get('/api/docs/assets/index.html')).status).toBe(404);
    expect((await request(app).get('/api/docs/assets/..%2Fpackage.json')).status).toBe(404);
  });

  it('keeps Swagger UI read-only — no "Try it out"', () => {
    const init = fs.readFileSync(path.join(path.dirname(SPEC_FILE), 'swagger-init.js'), 'utf8');
    expect(init).toMatch(/supportedSubmitMethods:\s*\[\]/);
  });
});

// ── 5. Contract check: public reads answer what the docs say ─────────────────
describe('public reads match their documented answers', () => {
  beforeAll(connectTestDB);
  afterAll(async () => {
    await clearDB();
    await disconnectTestDB();
  });

  // Every optional field filled, so a schema that forgot one fails.
  beforeAll(async () => {
    await clearDB();
    await About.create({
      socialExtra: [{ label: 'Repo', url: 'https://example.com/repo' }],
      stats: [{ label: 'Projects', value: '5+' }],
      seasonalEffect: 'snow',
      seasonalEffectSetAt: new Date(),
    });
    const section = { heading: 'Why', body: ['A paragraph.'], bullets: ['A bullet.'] };
    await Blog.create([
      { title: 'First post', excerpt: 'One.', sections: [section], tags: ['Node.js'], published: true, readingTimeOverride: 3 },
      { title: 'Second post', excerpt: 'Two.', sections: [section], tags: ['Testing'], published: true },
    ]);
    await Project.create({
      title: 'Example project', description: 'A project.', githubUrl: 'https://github.com/example/p',
      liveUrl: 'https://example.com', tech: ['React'], categories: ['Web'], role: 'Developer', client: 'Self',
      startedOn: '2025-01', endedOn: '2025-06', published: true, featured: true,
      sections: [{ ...section, images: [{ url: 'https://example.com/a.webp', publicId: 'p/a', caption: 'A', width: 10, height: 10 }] }],
    });
    await Skill.create({ name: 'React', category: 'frontend', level: 'advanced', order: 1 });
    await Vocabulary.create([{ type: 'tag', value: 'Node.js' }, { type: 'tech', value: 'React' }]);
    await Education.create({ school: 'Example University', degree: 'BSc', fieldOfStudy: 'CS', start: '2023', end: '2027', published: true });
    await Certificate.create({ title: 'Example cert', issuer: 'Example', issued: '2026-01', tags: ['Cloud'], published: true, pinned: true });
  });

  const ajv = addFormats(new Ajv2020({ strict: false, allErrors: true }));
  const schemaOf = (route, method = 'get', code = '200') =>
    deref.paths[route][method].responses[code].content['application/json'].schema;

  it.each([
    ['/api/health',            '/api/health'],
    ['/',                      '/'],
    ['/api/about',             '/api/about'],
    ['/api/blog',              '/api/blog'],
    ['/api/blog/{id}',         '/api/blog/first-post'],
    ['/api/projects',          '/api/projects'],
    ['/api/projects/{id}',     '/api/projects/example-project'],
    ['/api/skills',            '/api/skills'],
    ['/api/skill-categories',  '/api/skill-categories'],
    ['/api/vocabulary/{type}', '/api/vocabulary/tag'],
    ['/api/vocabulary/{type}', '/api/vocabulary/tech?inUse=true'],
    ['/api/education',         '/api/education'],
    ['/api/certificates',      '/api/certificates'],
    ['/api/site-numbers',      '/api/site-numbers'],
  ])('%s — GET %s', async (route, url) => {
    const res = await request(app).get(url);
    expect(res.status).toBe(200);
    const valid = ajv.validate(schemaOf(route), res.body);
    expect(valid ? 'matches' : ajv.errorsText(ajv.errors, { separator: '\n' })).toBe('matches');
  });

  it('the seeded lists are not empty (else the checks above prove nothing)', async () => {
    for (const url of ['/api/blog', '/api/projects', '/api/skills', '/api/education', '/api/certificates']) {
      expect((await request(app).get(url)).body.data.length).toBeGreaterThan(0);
    }
  });

  it('a public error answers in the documented Error shape', async () => {
    const res = await request(app).get('/api/blog/no-such-post');
    expect(res.status).toBe(404);
    expect(ajv.validate(schemaOf('/api/blog/{id}', 'get', '404'), res.body)).toBe(true);
  });
});
