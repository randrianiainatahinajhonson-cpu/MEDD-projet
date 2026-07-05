const constants = require('../constants');

describe('constants', () => {
  it('exposes the expected document types', () => {
    expect(constants.DOCUMENT_TYPES).toEqual({
      CERTIFICAT_ADMIN: 'administrative',
      PRISE_SERVICE: 'prise_service',
      NON_INTERRUPTION: 'non_interruption',
      CONGE_VALIDATION: 'conge_validation'
    });
  });

  it('exposes the leave statuses', () => {
    expect(constants.LEAVE_STATUS).toEqual({
      PENDING: 'pending',
      APPROVED_BY_RH: 'approved_by_rh',
      VALIDATED: 'validated',
      REJECTED: 'rejected',
      CANCELLED: 'cancelled'
    });
  });

  it('exposes the user roles', () => {
    expect(Object.values(constants.USER_ROLES)).toEqual(
      expect.arrayContaining(['admin', 'rh', 'directeur', 'user'])
    );
  });

  it('exposes an A4 PDF config with background printing enabled', () => {
    expect(constants.PDF_CONFIG.format).toBe('A4');
    expect(constants.PDF_CONFIG.printBackground).toBe(true);
    expect(constants.PDF_CONFIG.margin).toEqual({
      top: '2cm',
      bottom: '2cm',
      left: '2cm',
      right: '2cm'
    });
  });
});
