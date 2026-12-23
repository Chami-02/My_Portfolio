const request = require('supertest');
const app     = require('../app');

describe('GET /api/health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('returns the current environment', async () => {
    const res = await request(app).get('/api/health');
    expect(res.body.env).toBe('test');
  });

  // Sprint 16 close — the live commit. Both halves pinned: present on Vercel,
  // null elsewhere (never `undefined`, which JSON would silently drop).
  describe('commit', () => {
    const saved = process.env.VERCEL_GIT_COMMIT_SHA;
    afterEach(() => {
      if (saved === undefined) delete process.env.VERCEL_GIT_COMMIT_SHA;
      else process.env.VERCEL_GIT_COMMIT_SHA = saved;
    });

    it('reports the first 7 characters of the deployed commit', async () => {
      process.env.VERCEL_GIT_COMMIT_SHA = '0ecc5bd5e2a4b1c9d8f7a6b5c4d3e2f1a0b9c8d7';
      const res = await request(app).get('/api/health');
      expect(res.body.commit).toBe('0ecc5bd');
    });

    it('reports null when not running on Vercel', async () => {
      delete process.env.VERCEL_GIT_COMMIT_SHA;
      const res = await request(app).get('/api/health');
      expect(res.body).toHaveProperty('commit', null);
    });
  });

  it('returns a timestamp', async () => {
    const res = await request(app).get('/api/health');
    expect(res.body.timestamp).toBeDefined();
    expect(new Date(res.body.timestamp)).toBeInstanceOf(Date);
  });
});

describe('GET / (the bare API host)', () => {
  it('says what it is instead of a 404', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', service: 'portfolio-api', health: '/api/health', docs: '/api/docs' });
  });
});

describe('GET /api/nonexistent', () => {
  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.status).toBe('fail');
    expect(res.body.message).toMatch(/Route not found/i);
  });
});