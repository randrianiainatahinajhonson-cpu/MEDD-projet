import { describe, it, expect } from 'vitest';
import { formatDate, formatDateFR, getGender } from '../DocumentUtils';

const PLACEHOLDER = '...................';

describe('DocumentUtils.formatDate', () => {
  it('returns the placeholder for falsy input', () => {
    expect(formatDate(null)).toBe(PLACEHOLDER);
    expect(formatDate(undefined)).toBe(PLACEHOLDER);
    expect(formatDate('')).toBe(PLACEHOLDER);
  });

  it('formats an ISO date string to DD/MM/YYYY', () => {
    expect(formatDate('2024-03-07')).toBe('07/03/2024');
  });

  it('strips the time portion of an ISO datetime string', () => {
    expect(formatDate('2024-03-07T13:45:00Z')).toBe('07/03/2024');
  });

  it('formats a valid Date object with the fr-FR locale', () => {
    expect(formatDate(new Date(2024, 2, 7))).toBe('07/03/2024');
  });

  it('returns the placeholder for an invalid Date object', () => {
    expect(formatDate(new Date('not-a-date'))).toBe(PLACEHOLDER);
  });

  it('returns the raw string when it is not in ISO form', () => {
    expect(formatDate('07/03/2024')).toBe('07/03/2024');
  });

  it('returns the placeholder when the value is truthy but empties out', () => {
    // "T" splits into an empty leading segment before the time separator
    expect(formatDate('T')).toBe(PLACEHOLDER);
  });

  it('exposes formatDateFR as an alias of formatDate', () => {
    expect(formatDateFR).toBe(formatDate);
  });
});

describe('DocumentUtils.getGender', () => {
  it('detects feminine markers', () => {
    expect(getGender({ gender: 'F' })).toBe('Madame');
    expect(getGender({ genre: 'féminin' })).toBe('Madame');
    expect(getGender({ sexe: 'Mme' })).toBe('Madame');
    expect(getGender({ gender: '2' })).toBe('Madame');
  });

  it('detects masculine markers', () => {
    expect(getGender({ gender: 'M' })).toBe('Monsieur');
    expect(getGender({ genre: 'homme' })).toBe('Monsieur');
    expect(getGender({ sexe: '1' })).toBe('Monsieur');
  });

  it('is case- and whitespace-insensitive', () => {
    expect(getGender({ gender: '  MADAME ' })).toBe('Madame');
  });

  it('falls back to the neutral form when unknown or missing', () => {
    expect(getGender({ gender: 'x' })).toBe('M./Mme');
    expect(getGender({})).toBe('M./Mme');
    expect(getGender()).toBe('M./Mme');
  });
});
