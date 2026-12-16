#!/usr/bin/env node
// backend/src/migrations/017-contact-replies-removal.js
//
// The CONTRACT half of PF-154: PF-153's `contacts.replies` arrays leave the data.
//
// ── WHY THIS EXISTS ─────────────────────────────────────────────────────────
// PF-153 kept each reply inside the message it answered. PF-154 moved replies
// to their own SENT record (`sentreplies`); migration 016 copied the old ones
// across (EXPAND), the schema path is gone, and nothing has read the arrays
// since. This removes what is left, so a field no code knows about cannot come
// back through a backup or a probe. 016 ran in production on 2026-11-07.
//
// ── ⚠️ Unlike 014, an array entry CAN be the only copy of something ─────────
// Each reply is judged against SENT by 016's own key (message + moment sent):
//   • in SENT                          → a copy; safe to drop.
//   • readable, NOT in SENT, 016 ran   → 016 copied it and the owner later
//                                        deleted it in SENT (SENT rows are
//                                        deletable, PF-154); the old copy must
//                                        not outlive that choice → drop.
//   • readable, NOT in SENT, 016 NOT recorded as applied → BLOCKED: this
//                                        database never had the copy made.
//   • text but no readable `sentAt`    → BLOCKED: 016 skipped it, so this is
//                                        the only copy of words the owner sent.
//   • no text at all                   → nothing to keep → drop.
// Every row is counted FIRST; one BLOCKED entry and the run writes nothing and
// fails (exit 1), which stops the deploy pipeline before Deploy (011's rule).
//
// Raw driver throughout (migration 007's rule) — the model no longer has the
// path, and `.save()` cannot remove a field; `$unset` can.
//
// Idempotent: a second run finds no `replies` anywhere and reports OK.
//
// Usage:
//   node src/migrations/017-contact-replies-removal.js --dry-run
//   node src/migrations/017-contact-replies-removal.js

require('dotenv').config();
const mongoose = require('mongoose');
const { databaseNameFrom } = require('../config/db');

// Read inside run(), not at module scope — see 007 for the trap.
const isDryRun = () => process.argv.includes('--dry-run');

const COPY_MIGRATION = '016-sent-replies.js';

// 016's key, exactly.
const keyOf = (contactId, sentAt) => `${contactId}|${new Date(sentAt).toISOString()}`;

/**
 * What one stored reply is, for the decision above.
 * @returns {'copied'|'deleted-in-sent'|'never-copied'|'only-copy'|'empty'}
 */
function judge(contactId, reply, inSent, copyRan) {
  const hasText = Boolean(reply) && typeof reply.message === 'string' && reply.message.trim() !== '';
  if (!hasText) return 'empty';
  if (!(reply.sentAt instanceof Date) || Number.isNaN(reply.sentAt.getTime())) return 'only-copy';
  if (inSent.has(keyOf(contactId, reply.sentAt))) return 'copied';
  return copyRan ? 'deleted-in-sent' : 'never-copied';
}

const BLOCKING = new Set(['only-copy', 'never-copied']);

async function run() {
  const DRY_RUN = isDryRun();
  const targetDb = databaseNameFrom(process.env.MONGO_URI);

  console.log('');
  console.log(`Target database: ${targetDb ?? '(none — MONGO_URI has no database name)'}`);
  console.log(`Mode:            ${DRY_RUN ? 'DRY RUN — writes nothing' : 'LIVE — will write'}`);
  if (!DRY_RUN && targetDb === 'portfolio_prod') {
    console.log('⚠️  This is a REAL RUN against portfolio_prod.');
  }
  console.log('─'.repeat(56));

  await mongoose.connect(process.env.MONGO_URI);
  try {
    const db = mongoose.connection;
    const contacts = db.collection('contacts');
    const copyRan = Boolean(await db.collection('migrations').findOne({ name: COPY_MIGRATION }));
    const docs = await contacts
      .find({ replies: { $exists: true } }, { projection: { name: 1, replies: 1 } })
      .toArray();
    const inSent = new Set((await db.collection('sentreplies')
      .find({ contact: { $in: docs.map((d) => d._id) } }, { projection: { contact: 1, sentAt: 1 } })
      .toArray()).map((r) => keyOf(r.contact, r.sentAt)));

    const toUnset = [];
    const counts = { copied: 0, 'deleted-in-sent': 0, empty: 0, 'only-copy': 0, 'never-copied': 0 };
    console.log(`\nMessages still carrying the old replies (016 recorded as applied: ${copyRan ? 'yes' : 'NO'})`);
    for (const doc of docs) {
      const verdicts = (Array.isArray(doc.replies) ? doc.replies : []).map((r) => judge(doc._id, r, inSent, copyRan));
      for (const v of verdicts) counts[v] += 1;
      const blocked = verdicts.filter((v) => BLOCKING.has(v));
      if (blocked.length > 0) {
        console.log(`  ⛔ BLOCKED  ${doc._id}  "${doc.name}"  ${blocked.join(', ')}`);
      } else {
        console.log(`  ${DRY_RUN ? '🔎 WOULD  ' : '✏️  UNSET '}  ${doc._id}  "${doc.name}"  replies (${verdicts.join(', ') || 'empty array'}) → unset`);
        toUnset.push(doc._id);
      }
    }
    if (docs.length === 0) console.log('  (none — already clean)');

    // ONE definition of "blocked" (BLOCKING) for the rows and the refusal alike.
    const blockedEntries = [...BLOCKING].reduce((n, v) => n + counts[v], 0);
    console.log('\n' + '─'.repeat(56));
    console.log(
      `Messages: ${docs.length}   Unset: ${toUnset.length}   Blocked entries: ${blockedEntries}\n` +
      `Replies: in SENT ${counts.copied}, deleted in SENT ${counts['deleted-in-sent']}, ` +
      `empty ${counts.empty}, only copy ${counts['only-copy']}, never copied ${counts['never-copied']}`
    );

    // Counted BEFORE any write, so a refusal leaves every row as it was.
    if (blockedEntries > 0) {
      throw new Error(
        `Refusing: ${blockedEntries} repl${blockedEntries === 1 ? 'y is' : 'ies are'} stored ONLY in a message's old ` +
        `\`replies\`${copyRan ? '' : ` (${COPY_MIGRATION} is not recorded as applied)`}. Nothing was changed. ` +
        'Run 016, or copy them into SENT by hand, then run this again.'
      );
    }

    if (!DRY_RUN && toUnset.length > 0) {
      await contacts.updateMany({ _id: { $in: toUnset } }, { $unset: { replies: '' } });
    }
    if (DRY_RUN) console.log('\nDRY RUN — no changes were written.');
    console.log('');
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  run().catch((err) => {
    console.error('\n💥 Migration failed:', err.message);
    process.exit(1);
  });
}

module.exports = { run, judge };
