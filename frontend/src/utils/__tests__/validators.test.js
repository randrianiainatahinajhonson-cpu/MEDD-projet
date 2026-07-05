import { describe, it, expect } from 'vitest';
import { validateEmail, validateIM, validateLeaveDates } from '../validators';

describe('validateEmail', () => {
  it('accepts a well-formed email', () => {
    expect(validateEmail('agent@medd.mg')).toBe(true);
    expect(validateEmail('First.Last@sub.domain.org')).toBe(true);
  });

  it('is case-insensitive', () => {
    expect(validateEmail('AGENT@MEDD.MG')).toBe(true);
  });

  it('rejects malformed emails', () => {
    expect(validateEmail('not-an-email')).toBe(false);
    expect(validateEmail('missing@domain')).toBe(false);
    expect(validateEmail('@nolocal.com')).toBe(false);
    expect(validateEmail('spaces in@email.com')).toBe(false);
    expect(validateEmail('')).toBe(false);
  });
});

describe('validateIM', () => {
  it('accepts numeric matricules of length 5 to 8', () => {
    expect(validateIM('12345')).toBe(true);
    expect(validateIM('12345678')).toBe(true);
    expect(validateIM(123456)).toBe(true);
  });

  it('trims surrounding whitespace before validating', () => {
    expect(validateIM('  12345  ')).toBe(true);
  });

  it('rejects too short or too long matricules', () => {
    expect(validateIM('1234')).toBe(false);
    expect(validateIM('123456789')).toBe(false);
  });

  it('rejects non-numeric matricules', () => {
    expect(validateIM('12a45')).toBe(false);
    expect(validateIM('abcde')).toBe(false);
  });

  it('rejects empty / missing values', () => {
    expect(validateIM('')).toBe(false);
    expect(validateIM(null)).toBe(false);
    expect(validateIM(undefined)).toBe(false);
  });
});

describe('validateLeaveDates', () => {
  it('accepts an end date after the start date', () => {
    expect(validateLeaveDates('2024-01-01', '2024-01-10')).toBe(true);
  });

  it('accepts an end date equal to the start date', () => {
    expect(validateLeaveDates('2024-01-01', '2024-01-01')).toBe(true);
  });

  it('rejects an end date before the start date', () => {
    expect(validateLeaveDates('2024-01-10', '2024-01-01')).toBe(false);
  });

  it('rejects missing dates', () => {
    expect(validateLeaveDates(null, '2024-01-01')).toBe(false);
    expect(validateLeaveDates('2024-01-01', null)).toBe(false);
    expect(validateLeaveDates('', '')).toBe(false);
  });
});
