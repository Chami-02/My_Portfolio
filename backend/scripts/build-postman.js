#!/usr/bin/env node
// PF-152 — builds the Postman collection from openapi/openapi.yaml.
//
//   npm run docs:postman      (from backend/)
//
// Writes postman/Portfolio-API.postman_collection.json (Postman Collection
// v2.1, which Postman, Insomnia, Bruno and Newman all import). The output is
// DETERMINISTIC — no random ids, no dates — so src/__tests__/openapi.test.js
// can rebuild it in memory and fail when the committed file is stale.
//
// Postman's own converter (openapi-to-postmanv2) was tried first: it pulled in
// four HIGH audit advisories, which would fail CI's audit job. The format is
// simple enough that this file does the job with no extra package.
const fs   = require('fs');
const path = require('path');

const SPEC_FILE = path.join(__dirname, '..', 'openapi', 'openapi.yaml');
const OUT_FILE  = path.join(__dirname, '..', '..', 'postman', 'Portfolio-API.postman_collection.json');
const SCHEMA_V21 = 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json';
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

/** The spec as a plain object, $refs left in place (Redocly parses the YAML). */
async function loadSpec(file = SPEC_FILE) {
  const { bundle, loadConfig } = require('@redocly/openapi-core');
  const config = await loadConfig({});
  const { bundle: doc } = await bundle({ ref: file, config });
  return doc.parsed;
}

/** Follow one local `$ref` ("#/components/…") to what it names. */
const resolve = (doc, node) => {
  let seen = 0;
  while (node && node.$ref) {
    if (++seen > 20) throw new Error(`$ref loop at ${node.$ref}`);
    node = node.$ref.slice(2).split('/').reduce((at, key) => at?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], doc);
  }
  return node;
};

/**
 * A sample value for a schema: its example, else the first enum value, else a
 * placeholder by type. Objects get their REQUIRED properties only, so a sample
 * body is the smallest one the API accepts.
 */
function sample(doc, schema, depth = 0) {
  schema = resolve(doc, schema) ?? {};
  if (schema.example !== undefined) return schema.example;
  if (schema.const !== undefined) return schema.const;
  if (schema.enum) return schema.enum[0];
  if (schema.allOf) {
    const merged = schema.allOf.map((s) => resolve(doc, s));
    const props = Object.assign({}, ...merged.map((s) => s.properties), schema.properties);
    const required = [...new Set([...merged.flatMap((s) => s.required ?? []), ...(schema.required ?? [])])];
    return sample(doc, { type: 'object', properties: props, required }, depth);
  }
  const type = Array.isArray(schema.type) ? schema.type.find((t) => t !== 'null') : schema.type;
  if (depth > 4) return null;
  switch (type) {
    case 'object': {
      const out = {};
      for (const key of schema.required ?? []) out[key] = sample(doc, schema.properties?.[key], depth + 1);
      return out;
    }
    case 'array':   return schema.minItems ? [sample(doc, schema.items, depth + 1)] : [];
    case 'integer':
    case 'number':  return schema.minimum ?? 1;
    case 'boolean': return true;
    case 'string':
      if (schema.format === 'email') return 'owner@example.com';
      if (schema.format === 'password') return '<password>';
      return '';
    default:        return null;
  }
}

const param = (doc, p) => resolve(doc, p);

/** One operation → one Postman request. */
function requestItem(doc, route, method, op, inherited) {
  const params = [...inherited, ...(op.parameters ?? [])].map((p) => param(doc, p));
  const security = (op.security ?? []).flatMap(Object.keys);
  const segments = route.split('/').filter(Boolean).map((s) => s.replace(/^\{(.+)\}$/, ':$1'));

  const header = params.filter((p) => p.in === 'header')
    .map((p) => ({ key: p.name, value: p.name === 'Origin' ? '{{origin}}' : String(sample(doc, p.schema)) }));

  const request = {
    method: method.toUpperCase(),
    header,
    url: {
      raw: `{{baseUrl}}/${segments.join('/')}`,
      host: ['{{baseUrl}}'],
      path: segments,
      ...(params.some((p) => p.in === 'query') && {
        query: params.filter((p) => p.in === 'query').map((p) => ({
          key: p.name,
          value: String(p.schema?.example ?? p.schema?.enum?.[0] ?? sample(doc, p.schema?.items ?? p.schema) ?? ''),
          ...(p.description && { description: p.description }),
          disabled: !p.required,
        })),
      }),
      ...(params.some((p) => p.in === 'path') && {
        variable: params.filter((p) => p.in === 'path').map((p) => ({
          key: p.name,
          value: String(p.schema?.example ?? p.schema?.enum?.[0] ?? ''),
          ...(p.description && { description: p.description }),
        })),
      }),
    },
    ...(op.description && { description: op.description.trim() }),
  };

  if (security.includes('bearerAuth')) {
    request.auth = { type: 'bearer', bearer: [{ key: 'token', value: '{{accessToken}}', type: 'string' }] };
  } else if (security.includes('cronSecret')) {
    request.auth = { type: 'bearer', bearer: [{ key: 'token', value: '{{cronSecret}}', type: 'string' }] };
  } else {
    request.auth = { type: 'noauth' };
  }

  const body = resolve(doc, op.requestBody);
  const json = body?.content?.['application/json'];
  const form = body?.content?.['multipart/form-data'];
  if (json) {
    let value = json.example ?? sample(doc, json.schema);
    // The sign-in request reads the local environment's seeded account.
    if (op.operationId === 'login') value = { email: '{{adminEmail}}', password: '{{adminPassword}}' };
    request.header.push({ key: 'Content-Type', value: 'application/json' });
    request.body = { mode: 'raw', raw: JSON.stringify(value, null, 2), options: { raw: { language: 'json' } } };
  } else if (form) {
    const props = resolve(doc, form.schema).properties ?? {};
    request.body = {
      mode: 'formdata',
      formdata: Object.entries(props).map(([key, s]) => (s.format === 'binary'
        ? { key, type: 'file', src: [] }
        : { key, type: 'text', value: String(sample(doc, s)) })),
    };
  }

  const item = { name: op.summary, request };

  // Any answer that carries a session keeps its access token for the next
  // request — sign in once, then every padlocked request just works.
  const ok = resolve(doc, op.responses?.['200']);
  const okSchema = ok?.content?.['application/json']?.schema;
  if (okSchema?.$ref === '#/components/schemas/Session') {
    item.event = [{
      listen: 'test',
      script: {
        type: 'text/javascript',
        exec: [
          "const body = pm.response.json();",
          "if (body.accessToken) pm.collectionVariables.set('accessToken', body.accessToken);",
        ],
      },
    }];
  }
  return item;
}

/** The whole collection, one folder per tag, in the spec's tag order. */
function buildCollection(doc) {
  const folders = new Map((doc.tags ?? []).map((t) => [t.name, { name: t.name, description: t.description, item: [] }]));
  for (const [route, pathItem] of Object.entries(doc.paths)) {
    for (const method of METHODS) {
      const op = pathItem[method];
      if (!op) continue;
      const tag = op.tags?.[0];
      if (!folders.has(tag)) throw new Error(`${method.toUpperCase()} ${route}: tag "${tag}" is not in the spec's tags list`);
      folders.get(tag).item.push(requestItem(doc, route, method, op, pathItem.parameters ?? []));
    }
  }
  return {
    info: {
      name: doc.info.title,
      description:
        `Generated from backend/openapi/openapi.yaml (version ${doc.info.version}) by ` +
        '`npm run docs:postman` — never edit this file by hand.\n\n' +
        'Set `baseUrl` (default: local), run **Auth → Sign in with email and password**, ' +
        'and every padlocked request then uses the saved `accessToken`.',
      schema: SCHEMA_V21,
    },
    variable: [
      { key: 'baseUrl',     value: 'http://localhost:5050', description: 'The API host, with no path.' },
      { key: 'origin',      value: 'http://localhost:5173', description: 'Sent as Origin where the API checks it. Production: https://parindragallage.com' },
      { key: 'accessToken', value: '',                      description: 'Saved by every sign-in and refresh request.' },
      { key: 'cronSecret',  value: '',                      description: 'Only for Cron → digest. Never commit a real value.' },
    ],
    item: [...folders.values()].filter((f) => f.item.length > 0),
  };
}

const render = (collection) => `${JSON.stringify(collection, null, 2)}\n`;

async function main() {
  const doc = await loadSpec();
  fs.writeFileSync(OUT_FILE, render(buildCollection(doc)));
  const count = Object.values(doc.paths).reduce((n, item) => n + METHODS.filter((m) => item[m]).length, 0);
  console.log(`Wrote ${path.relative(process.cwd(), OUT_FILE)} — ${count} requests.`);
}

if (require.main === module) {
  main().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { loadSpec, buildCollection, render, OUT_FILE, SPEC_FILE };
