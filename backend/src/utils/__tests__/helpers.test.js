const { formatDate, formatDateTime, generateRandomString } = require('../helpers');

describe('helpers.formatDate', () => {
  it('returns empty string for falsy input', () => {
    expect(formatDate(null)).toBe('');
    expect(formatDate(undefined)).toBe('');
    expect(formatDate('')).toBe('');
  });

  it('formats a date using the fr-FR locale (DD/MM/YYYY)', () => {
    expect(formatDate(new Date(2024, 0, 5))).toBe('05/01/2024');
  });
});

describe('helpers.formatDateTime', () => {
  it('returns empty string for falsy input', () => {
    expect(formatDateTime(null)).toBe('');
    expect(formatDateTime('')).toBe('');
  });

  it('includes both the date and the time components', () => {
    const result = formatDateTime(new Date(2024, 0, 5, 14, 30, 0));
    expect(result).toContain('05/01/2024');
    expect(result).toMatch(/14[:h ]?30/);
  });
});

describe('helpers.generateRandomString', () => {
  const originalRandom = Math.random;
  afterEach(() => {
    Math.random = originalRandom;
  });

  it('returns an uppercase alphanumeric string', () => {
    const s = generateRandomString();
    expect(s).toBe(s.toUpperCase());
    expect(s).toMatch(/^[A-Z0-9]*$/);
  });

  it('slices the requested number of characters from the random source', () => {
    // 0.5 -> "0.i" in base36, substring(2, 2 + length) yields "I".
    Math.random = () => 0.5;
    expect(generateRandomString(8)).toBe('I');
  });

  it('respects a custom length when the random source is long enough', () => {
    Math.random = () => 0.123456789; // long base36 fraction
    expect(generateRandomString(4)).toHaveLength(4);
  });

  it('produces different values across calls', () => {
    const a = generateRandomString();
    const b = generateRandomString();
    // Extremely unlikely to collide; guards against a constant implementation.
    expect(a).not.toBe(b);
  });
});
