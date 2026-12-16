// Migration 017 — the CONTRACT half of PF-154: `contacts.replies` leaves the data.
// What matters besides the unset: a reply that exists ONLY in the old array is
// never deleted (the run refuses and writes nothing), a reply the owner deleted
// in SENT does not survive in the old copy, and a rerun changes nothing.

const mongoose = require('mongoose');
const { run, judge } = require('../migrations/017-contact-replies-removal');
const { connectTestDB, clearDB, disconnectTestDB } = require('./helpers/db');

const runMigration = async (...argv) => {
  const original = process.argv;
  process.argv = ['node', 'script', ...argv];
  try {
    await run();
  } finally {
    process.argv = original;
    await connectTestDB();
  }
};

let logSpy;
beforeAll(connectTestDB);
beforeEach(() => { logSpy = jest.spyOn(console, 'log').mockImplementation(() => {}); });
afterEach(async () => {
  logSpy.mockRestore();
  await connectTestDB();
  await clearDB();
});
afterAll(async () => {
  await connectTestDB();
  await disconnectTestDB();
});

const contacts = () => mongoose.connection.collection('contacts');
const sent = () => mongoose.connection.collection('sentreplies');
const migrations = () => mongoose.connection.collection('migrations');
const T1 = new Date('2026-11-02T00:00:00Z');
const T2 = new Date('2026-11-03T00:00:00Z');
const log = () => logSpy.mock.calls.flat().join('\n');

const copyRan = () => migrations().insertOne({ name: '016-sent-replies.js', checksum: 'x', durationMs: 1 });

/** Ada's two replies are both in SENT; Grace never had any. */
const seedCopied = async () => {
  const { insertedIds } = await contacts().insertMany([
    { name: 'Ada', email: 'ada@example.com', message: 'Are you free?',
      replies: [{ message: 'Yes.', sentAt: T1 }, { message: 'Still yes.', sentAt: T2 }] },
    { name: 'Grace', email: 'grace@example.com', message: 'Hello there!' },
  ]);
  await sent().insertMany([
    { contact: insertedIds[0], message: 'Yes.', sentAt: T1 },
    { contact: insertedIds[0], message: 'Still yes.', sentAt: T2 },
  ]);
  return insertedIds;
};

it('--dry-run reports and writes nothing', async () => {
  await copyRan();
  await seedCopied();
  await runMigration('--dry-run');
  expect(log()).toMatch(/WOULD/);
  expect((await contacts().findOne({ name: 'Ada' })).replies).toHaveLength(2);
});

it('removes the old arrays once every reply is in SENT, and touches nothing else', async () => {
  await copyRan();
  await seedCopied();
  await runMigration();
  const ada = await contacts().findOne({ name: 'Ada' });
  expect(ada).not.toHaveProperty('replies');
  expect(ada).toMatchObject({ name: 'Ada', email: 'ada@example.com', message: 'Are you free?' });
  expect(await sent().countDocuments()).toBe(2);
  expect(await contacts().countDocuments()).toBe(2);
});

it('a rerun finds nothing and changes nothing', async () => {
  await copyRan();
  await seedCopied();
  await runMigration();
  await runMigration();
  expect(log()).toMatch(/already clean/);
  expect(await contacts().countDocuments({ replies: { $exists: true } })).toBe(0);
});

it('a reply the owner deleted in SENT does not survive in the old copy', async () => {
  await copyRan();
  const adaId = (await seedCopied())[0];
  await sent().deleteOne({ contact: adaId, sentAt: T2 });
  await runMigration();
  expect(await contacts().findOne({ name: 'Ada' })).not.toHaveProperty('replies');
  expect(await sent().countDocuments()).toBe(1);
});

it('REFUSES when a reply is not in SENT and 016 never ran here; nothing changes', async () => {
  await seedCopied();
  await contacts().updateOne({ name: 'Grace' }, { $set: { replies: [{ message: 'Hi Grace.', sentAt: T1 }] } });
  await expect(runMigration()).rejects.toThrow(/Refusing: 1 reply is stored ONLY.*016-sent-replies\.js is not recorded/);
  expect((await contacts().findOne({ name: 'Ada' })).replies).toHaveLength(2);   // nothing written, not even the safe row
  expect((await contacts().findOne({ name: 'Grace' })).replies).toHaveLength(1);
});

it('REFUSES a reply whose only copy has no readable send time, even after 016', async () => {
  await copyRan();
  await seedCopied();
  await contacts().updateOne({ name: 'Grace' }, { $set: { replies: [{ message: 'Words 016 skipped.' }] } });
  await expect(runMigration()).rejects.toThrow(/Refusing: 1 reply is stored ONLY/);
  expect((await contacts().findOne({ name: 'Ada' })).replies).toHaveLength(2);
});

it('--dry-run refuses too, so the pipeline sees it before the real run', async () => {
  await contacts().insertOne({ name: 'Lin', email: 'lin@example.com', message: 'Hi', replies: [{ message: 'Only here.' }] });
  await expect(runMigration('--dry-run')).rejects.toThrow(/Refusing/);
});

it('an empty array, and entries with no text, are dropped without fuss', async () => {
  await contacts().insertMany([
    { name: 'Empty', email: 'e@example.com', message: 'Hi', replies: [] },
    { name: 'Blank', email: 'b@example.com', message: 'Hi', replies: [{ message: '   ', sentAt: T1 }, null] },
  ]);
  await runMigration();
  expect(await contacts().countDocuments({ replies: { $exists: true } })).toBe(0);
});

describe('judge', () => {
  const id = new mongoose.Types.ObjectId();
  const inSent = new Set([`${id}|${T1.toISOString()}`]);
  it.each([
    [{ message: 'Yes.', sentAt: T1 }, true, 'copied'],
    [{ message: 'Yes.', sentAt: T2 }, true, 'deleted-in-sent'],
    [{ message: 'Yes.', sentAt: T2 }, false, 'never-copied'],
    [{ message: 'Yes.' }, true, 'only-copy'],
    [{ message: 'Yes.', sentAt: new Date('nope') }, true, 'only-copy'],
    [{ message: '', sentAt: T1 }, false, 'empty'],
    [null, false, 'empty'],
  ])('%o with 016 ran=%s → %s', (reply, ran, expected) => {
    expect(judge(id, reply, inSent, ran)).toBe(expected);
  });
});
