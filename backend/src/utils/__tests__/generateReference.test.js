const ReferenceGenerator = require('../generateReference');

describe('ReferenceGenerator.generate', () => {
  const originalRandom = Math.random;
  afterEach(() => {
    Math.random = originalRandom;
    jest.useRealTimers();
  });

  it('builds a reference with the mapped prefix, date and 3-digit random suffix', () => {
    Math.random = () => 0.123; // -> Math.floor(0.123 * 1000) = 123
    jest.useFakeTimers().setSystemTime(new Date(2024, 2, 7)); // 07 March 2024

    const ref = ReferenceGenerator.generate('CERTIFICAT_ADMIN', 42, 2024);
    expect(ref).toBe('CA-0703' + '24-123');
  });

  it('maps each known document type to its prefix', () => {
    Math.random = () => 0;
    jest.useFakeTimers().setSystemTime(new Date(2024, 0, 1));

    expect(ReferenceGenerator.generate('CERTIFICAT_ADMIN', 1, 2024)).toMatch(/^CA-/);
    expect(ReferenceGenerator.generate('PRISE_SERVICE', 1, 2024)).toMatch(/^PS-/);
    expect(ReferenceGenerator.generate('NON_INTERRUPTION', 1, 2024)).toMatch(/^NI-/);
  });

  it('falls back to the DOC prefix for unknown document types', () => {
    Math.random = () => 0;
    jest.useFakeTimers().setSystemTime(new Date(2024, 0, 1));
    expect(ReferenceGenerator.generate('UNKNOWN_TYPE', 1, 2024)).toMatch(/^DOC-/);
  });

  it('zero-pads the random suffix to 3 digits', () => {
    Math.random = () => 0.005; // -> 5
    jest.useFakeTimers().setSystemTime(new Date(2024, 0, 1));
    expect(ReferenceGenerator.generate('CERTIFICAT_ADMIN', 1, 2024)).toMatch(/-005$/);
  });

  it('uses only the last two digits of the year', () => {
    Math.random = () => 0;
    jest.useFakeTimers().setSystemTime(new Date(1999, 0, 1));
    expect(ReferenceGenerator.generate('CERTIFICAT_ADMIN', 1, 1999)).toContain('99-');
  });

  it('defaults the year to the current year when omitted', () => {
    Math.random = () => 0;
    jest.useFakeTimers().setSystemTime(new Date(2030, 4, 9)); // 09 May 2030
    const ref = ReferenceGenerator.generate('CERTIFICAT_ADMIN', 1);
    expect(ref).toBe('CA-090530-000');
  });
});

describe('ReferenceGenerator.formatOfficial', () => {
  it('appends the default ministry and department', () => {
    expect(ReferenceGenerator.formatOfficial('CA-070324-123')).toBe('CA-070324-123/MEDD/SG/DRH');
  });

  it('accepts a custom ministry and department', () => {
    expect(ReferenceGenerator.formatOfficial('REF', 'MIN', 'DEP')).toBe('REF/MIN/DEP');
  });
});
