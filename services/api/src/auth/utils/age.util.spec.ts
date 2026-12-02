import { checkAgeEligibility, isAdult, MAX_AGE, MIN_AGE } from './age.util';

const today = new Date('2026-12-01T12:00:00.000Z');

describe('isAdult', () => {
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

describe('checkAgeEligibility', () => {
  it('expose les bornes 18 et 30', () => {
    expect(MIN_AGE).toBe(18);
    expect(MAX_AGE).toBe(30);
  });

  it('accepte le jour des 18 ans et refuse la veille', () => {
    expect(checkAgeEligibility('2008-12-01', today)).toBe('ELIGIBLE');
    expect(checkAgeEligibility('2008-12-02', today)).toBe('UNDERAGE');
  });

  it('accepte 30 ans révolus, y compris la veille du 31e anniversaire', () => {
    expect(checkAgeEligibility('1996-12-01', today)).toBe('ELIGIBLE');
    expect(checkAgeEligibility('1995-12-02', today)).toBe('ELIGIBLE');
  });

  it('refuse dès le 31e anniversaire', () => {
    expect(checkAgeEligibility('1995-12-01', today)).toBe('OVERAGE');
    expect(checkAgeEligibility('1980-05-10', today)).toBe('OVERAGE');
  });

  it('traite les dates invalides, mal formées ou futures comme UNDERAGE', () => {
    expect(checkAgeEligibility('2008-02-31', today)).toBe('UNDERAGE');
    expect(checkAgeEligibility('2027-01-01', today)).toBe('UNDERAGE');
    expect(checkAgeEligibility('abc', today)).toBe('UNDERAGE');
  });
});
