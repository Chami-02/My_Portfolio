// frontend/src/utils/__tests__/queryState.test.js
//
// PF-144 — loadFailed(): "did this section's data fail to load?" It had no
// test of its own (found by Handbook 5's file inventory, Sprint 16 close).
// The retry case is the reason the helper exists: a failed query that is
// fetching again reports isError false, and must still count as failed.
import { describe, it, expect } from 'vitest';
import { loadFailed } from '../queryState';

describe('loadFailed', () => {
  it('is true when the query failed and has no data', () => {
    expect(loadFailed({ data: undefined, isError: true })).toBe(true);
  });

  it('stays true while retrying after a failure (isError is false then)', () => {
    expect(loadFailed({ data: undefined, isError: false, isFetching: true, errorUpdateCount: 1 }))
      .toBe(true);
  });

  it('is false on a first load that has never failed', () => {
    expect(loadFailed({ data: undefined, isError: false, isFetching: true, errorUpdateCount: 0 }))
      .toBe(false);
  });

  it('is false once there is data, even if a later refetch failed', () => {
    expect(loadFailed({ data: [], isError: true, errorUpdateCount: 2 })).toBe(false);
  });

  it('is false when it is neither in error nor fetching', () => {
    expect(loadFailed({ data: undefined, isError: false, isFetching: false, errorUpdateCount: 3 }))
      .toBe(false);
  });

  it('is false when there is no query at all', () => {
    expect(loadFailed(undefined)).toBe(false);
  });
});
