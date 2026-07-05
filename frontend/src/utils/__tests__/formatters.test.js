import { describe, it, expect } from 'vitest';
import { formatDateFR, capitalizeWords, formatDocumentType } from '../formatters';

describe('formatDateFR', () => {
  it('returns an em dash for falsy input', () => {
    expect(formatDateFR(null)).toBe('—');
    expect(formatDateFR(undefined)).toBe('—');
    expect(formatDateFR('')).toBe('—');
  });

  it('formats a valid date in long French form', () => {
    // built from numeric components to stay timezone-independent
    const result = formatDateFR(new Date(2026, 5, 15));
    expect(result).toBe('15 juin 2026');
  });

  it('returns the original string when it is not a valid date', () => {
    expect(formatDateFR('pas une date')).toBe('pas une date');
  });
});

describe('capitalizeWords', () => {
  it('returns an empty string for falsy input', () => {
    expect(capitalizeWords('')).toBe('');
    expect(capitalizeWords(null)).toBe('');
    expect(capitalizeWords(undefined)).toBe('');
  });

  it('capitalizes the first letter of each word and lowercases the rest', () => {
    expect(capitalizeWords('jean RAKOTO')).toBe('Jean Rakoto');
    expect(capitalizeWords('RANDRIA hery')).toBe('Randria Hery');
  });

  it('handles a single word', () => {
    expect(capitalizeWords('madagascar')).toBe('Madagascar');
  });
});

describe('formatDocumentType', () => {
  it('maps known document codes to their readable labels', () => {
    expect(formatDocumentType('CERTIFICAT_ADMINISTRATIF')).toBe('Certificat Administratif');
    expect(formatDocumentType('ATTESTATION_NON_INTERRUPTION')).toBe(
      'Attestation de Non-Interruption de Service'
    );
    expect(formatDocumentType('ATTESTATION_PRISE_SERVICE')).toBe(
      'Attestation de Prise de Service'
    );
    expect(formatDocumentType('VALIDATION_CONGE')).toBe('Certificat de Validation de Congé');
  });

  it('returns the raw code when it is unknown', () => {
    expect(formatDocumentType('INCONNU')).toBe('INCONNU');
  });
});
