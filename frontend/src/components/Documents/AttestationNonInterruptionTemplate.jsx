// src/components/documents/AttestationNonInterruptionTemplate.jsx
import React from 'react';
import DocumentHeader from '../common/DocumentHeader';
import { formatDate, getGender } from '../../utils/DocumentUtils';
import '../common/documents.css';

/**
 * Attestation de Non-Interruption de Service — MEDD / DRH
 *
 * Champs attendus dans data.employee :
 *   im, full_name, corps, grade, fonction, direction,
 *   date_entree, [gender | genre | sexe] (optionnel)
 *
 * Champ optionnel :
 *   data.document_reference  →  numéro de référence
 */
const AttestationNonInterruptionTemplate = ({ data }) => {
  const employee  = data?.employee || {};
  const reference = data?.document_reference || null;
  const civilite  = getGender(employee);   // 'Monsieur' | 'Madame' | 'M./Mme'
  const today     = new Date();

  return (
    <div className="a4-document">

      {/* ── En-tête officielle ────────────────────────────── */}
      <DocumentHeader showSFGC={false} />

      {/* ── Référence (optionnelle) ───────────────────────── */}
      {reference && (
        <p className="doc-reference">N° {reference}</p>
      )}

      {/* ── Titre ─────────────────────────────────────────── */}
      <div className="doc-title">
        <h2>Attestation de Non-Interruption de Service</h2>
      </div>

      {/* ── Corps ─────────────────────────────────────────── */}
      <div className="doc-body">

        <p>
          Je, soussigné(e), <strong>Directeur des Ressources Humaines</strong> du
          Ministère de l'Environnement et du Développement Durable, atteste par la
          présente que&nbsp;:
        </p>

        <p>
          <strong>
            {civilite}{' '}
            {employee.full_name || '..................................................'}
          </strong>,{' '}
          IM n°&nbsp;<strong>{employee.im || '...................'}</strong>,
          titulaire du corps des&nbsp;
          <strong>
            {employee.corps || '..................................................'}
          </strong>,
          grade&nbsp;<strong>{employee.grade || '...................'}</strong>,
          affecté(e) à&nbsp;
          <strong>
            {employee.direction || '..................................................'}
          </strong>{' '}
          en qualité de&nbsp;
          <strong>{employee.fonction || '...................'}</strong>,
          a accompli son service de manière continue et sans interruption depuis sa
          prise de service effective le&nbsp;
          <strong>{formatDate(employee.date_entree)}</strong> jusqu'à ce jour.
        </p>

        <p>
          En foi de quoi, la présente attestation lui est délivrée pour servir et
          valoir ce que de droit.
        </p>

      </div>

      {/* ── Zone de signature ─────────────────────────────── */}
      <div className="doc-footer">
        <div className="doc-signature-block">
          <p className="signature-place-date">
            Nanisana, le {formatDate(today)}
          </p>
          <p className="signature-title">
            Le Directeur des Ressources Humaines
          </p>
          {/* Espace réservé — signature manuscrite + tampon officiel */}
          <div className="signature-zone" />
        </div>
      </div>

    </div>
  );
};

export default AttestationNonInterruptionTemplate;