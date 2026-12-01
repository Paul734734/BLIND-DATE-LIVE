import { isAdult } from './age.util';

describe('isAdult', () => {
  const today = new Date('2026-12-01T12:00:00.000Z');

  it('accepts a person who has turned 18', () => {
    expect(isAdult('2008-12-01', today)).toBe(true);
  });

  it('rejects a person who is still 17', () => {
    expect(isAdult('2008-12-02', today)).toBe(false);
  });

  it('rejects impossible and future dates', () => {
    expect(isAdult('2008-02-31', today)).toBe(false);
    expect(isAdult('2027-01-01', today)).toBe(false);
  });
});
