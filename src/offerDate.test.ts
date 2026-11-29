import { describe, expect, it } from 'vitest';
import { parseOfferUpdatedAt } from './offerDate';

describe('parseOfferUpdatedAt', () => {
  it('preserves an explicit UTC timezone', () => {
    expect(parseOfferUpdatedAt('2026-11-29T05:30:44.233Z').toISOString())
      .toBe('2026-11-29T05:30:44.233Z');
  });

  it('preserves an explicit positive or negative offset', () => {
    expect(parseOfferUpdatedAt('2026-11-29T12:30:00+07:00').toISOString())
      .toBe('2026-11-29T05:30:00.000Z');
    expect(parseOfferUpdatedAt('2026-11-29T00:30:00-05:00').toISOString())
      .toBe('2026-11-29T05:30:00.000Z');
  });

  it('treats a timestamp without a timezone as UTC', () => {
    expect(parseOfferUpdatedAt('2026-11-29T05:30:44.2331484').toISOString())
      .toBe('2026-11-29T05:30:44.233Z');
  });

  it('keeps UTC date boundaries when the timestamp crosses midnight', () => {
    const now = Date.parse('2026-11-30T00:30:00Z');
    const updatedAt = parseOfferUpdatedAt('2026-11-29T23:30:00');

    expect(updatedAt.toISOString()).toBe('2026-11-29T23:30:00.000Z');
    expect(Math.round((now - updatedAt.getTime()) / 3_600_000)).toBe(1);
  });
});
