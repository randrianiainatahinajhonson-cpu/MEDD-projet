const DateFormatter = require('../formatDate');

// Dates are built with numeric components so the tests are timezone-independent:
// both construction and the getters used by the formatters operate in local time.
describe('DateFormatter.formatFrench', () => {
  it('returns empty string for falsy input', () => {
    expect(DateFormatter.formatFrench(null)).toBe('');
    expect(DateFormatter.formatFrench(undefined)).toBe('');
    expect(DateFormatter.formatFrench('')).toBe('');
  });

  it('formats a date as full French weekday, day, month and year', () => {
    // 2024-01-15 is a Monday
    expect(DateFormatter.formatFrench(new Date(2024, 0, 15))).toBe('lundi 15 janvier 2024');
  });

  it('formats the last month of the year', () => {
    // 2023-12-25 is a Monday
    expect(DateFormatter.formatFrench(new Date(2023, 11, 25))).toBe('lundi 25 décembre 2023');
  });

  it('formats a Sunday correctly (day index 0)', () => {
    // 2024-06-30 is a Sunday
    expect(DateFormatter.formatFrench(new Date(2024, 5, 30))).toBe('dimanche 30 juin 2024');
  });
});

describe('DateFormatter.formatShort', () => {
  it('returns empty string for falsy input', () => {
    expect(DateFormatter.formatShort(null)).toBe('');
    expect(DateFormatter.formatShort(undefined)).toBe('');
    expect(DateFormatter.formatShort('')).toBe('');
  });

  it('formats a date as DD/MM/YYYY with zero padding', () => {
    expect(DateFormatter.formatShort(new Date(2024, 0, 5))).toBe('05/01/2024');
  });

  it('formats double-digit day and month without extra padding', () => {
    expect(DateFormatter.formatShort(new Date(2024, 10, 23))).toBe('23/11/2024');
  });
});
