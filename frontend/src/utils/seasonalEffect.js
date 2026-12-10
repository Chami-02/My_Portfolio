// frontend/src/utils/seasonalEffect.js

/**
 * PF-151 — which seasonal effect shows, and the sentence that says so. The site
 * and the Settings card both read this file, so they cannot disagree.
 *
 * Owner, 2026-11-06: snow 1 December → 1 January, Halloween 31 October →
 * 2 November, both days included, every year with nobody touching anything.
 *
 * The date is the VISITOR's own calendar, like every date on the site (locked,
 * 2026-10-14) — `getMonth`/`getDate`, never the UTC forms.
 *
 * Fix, 2026-12-10: a hand-picked choice (SNOW / HALLOWEEN / OFF) lasts only
 * until the next season edge, then AUTOMATIC takes over again by itself. In
 * 2026 a choice left on after a November test stopped snow starting on
 * 1 December. `setAt` is when the choice was saved; the server stamps it
 * (`About.seasonalEffectSetAt`). A choice with no stamp (saved before this fix)
 * keeps the old behaviour and lasts until it is changed.
 */

/** ⚠️ Mirrored by `seasonalEffect` in `backend/src/models/About.js`. */
export const SEASONAL_MODES = Object.freeze(['auto', 'snow', 'halloween', 'off']);

const OCTOBER = 9;
const NOVEMBER = 10;
const DECEMBER = 11;
const JANUARY = 0;

const isSnowSeason = (now) =>
  now.getMonth() === DECEMBER || (now.getMonth() === JANUARY && now.getDate() === 1);

const isHalloweenSeason = (now) =>
  (now.getMonth() === OCTOBER && now.getDate() === 31)
  || (now.getMonth() === NOVEMBER && now.getDate() <= 2);

/**
 * The first moment a season starts or ends AFTER `date`, at local midnight:
 * 31 Oct and 3 Nov (Halloween), 1 Dec and 2 Jan (snow). Kept in step with the
 * two season tests above.
 */
function nextEdge(date) {
  const y = date.getFullYear();
  const edges = [
    new Date(y, JANUARY, 2),
    new Date(y, OCTOBER, 31),
    new Date(y, NOVEMBER, 3),
    new Date(y, DECEMBER, 1),
    new Date(y + 1, JANUARY, 2),
  ];
  return edges.find((edge) => edge > date);
}

/** The saved stamp as a Date, or null when there is none or it is unreadable. */
function stampOf(setAt) {
  if (setAt == null) return null;
  const date = new Date(setAt);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * The choice that is really in force: a hand-picked one turns back into
 * `auto` once a season edge has passed since it was saved. A missing or
 * unknown mode counts as `auto`, so a backend from before this field (or a
 * failed load) still follows the dates.
 */
export function effectiveMode(mode, now = new Date(), setAt = null) {
  if (!SEASONAL_MODES.includes(mode) || mode === 'auto') return 'auto';
  const stamp = stampOf(setAt);
  if (stamp && now >= nextEdge(stamp)) return 'auto';
  return mode;
}

/** `'snow' | 'halloween' | null`. */
export function activeEffect(mode, now = new Date(), setAt = null) {
  const inForce = effectiveMode(mode, now, setAt);
  if (inForce === 'snow' || inForce === 'halloween') return inForce;
  if (inForce === 'off') return null;
  if (isSnowSeason(now)) return 'snow';
  if (isHalloweenSeason(now)) return 'halloween';
  return null;
}

/** The last day a hand-picked choice lasts, as "1 January"; null with no stamp. */
function lastDayOf(setAt) {
  const stamp = stampOf(setAt);
  if (!stamp) return null;
  const edge = nextEdge(stamp);
  const last = new Date(edge.getFullYear(), edge.getMonth(), edge.getDate() - 1);
  return last.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
}

/** What visitors see right now, in the owner's plain words. */
export function seasonStatus(mode, now = new Date(), setAt = null) {
  const inForce = effectiveMode(mode, now, setAt);
  const until = inForce === 'auto' ? null : lastDayOf(setAt);

  if (inForce === 'snow') {
    return until
      ? `Snow is showing to every visitor until ${until}. Then it goes back to Automatic.`
      : 'Snow is showing to every visitor, whatever the date.';
  }
  if (inForce === 'halloween') {
    return until
      ? `Leaves and bats are showing to every visitor until ${until}. Then it goes back to Automatic.`
      : 'Leaves and bats are showing to every visitor, whatever the date.';
  }
  if (inForce === 'off') {
    return until
      ? `Off. Nothing is showing until ${until}. Then it goes back to Automatic.`
      : 'Off. Nothing is showing, even during the seasons.';
  }

  const effect = activeEffect('auto', now);
  if (effect === 'snow') return 'Automatic. Snow is showing until 1 January.';
  if (effect === 'halloween') return 'Automatic. Leaves and bats are showing until 2 November.';
  // Only 3–30 November is closer to snow; from 2 January on, Halloween is next.
  return now.getMonth() === NOVEMBER
    ? 'Automatic. Nothing is showing today. Snow starts on 1 December.'
    : 'Automatic. Nothing is showing today. Leaves and bats start on 31 October.';
}
