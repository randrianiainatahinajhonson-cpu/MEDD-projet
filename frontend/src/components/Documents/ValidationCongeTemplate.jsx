// src/components/documents/ValidationCongeTemplate.jsx
import React from 'react';
// ✅ Chemin corrigé vers DocumentHeader
import DocumentHeader from '../common/DocumentHeader';
// ✅ Chemin corrigé vers documentUtils
import { formatDateFR } from '../../utils/DocumentUtils';
// ✅ Chemin corrigé vers documents.css
import '../common/documents.css';

/**
 * Certificat de Validation de Congé — MEDD / DRH / SFGC
 *
 * Champs attendus dans data.employee :
 *   im, full_name, corps, grade, indice, fonction,
 *   direction, [gender | genre | sexe] (optionnel)
 *
 * Champs attendus dans data.options.leave :
 *   type, duration_days, start_date, end_date
 *
 * Champ optionnel :
 *   data.document_reference  →  numéro de référence (affiché avant "/MEDD/DRH/SFGC")
 */
const ValidationCongeTemplate = ({ data }) => {
  const employee  = data?.employee        || {};
  const leave     = data?.options?.leave  || {};
  const reference = data?.document_reference || null;
  const today     = new Date();

  return (
    <div className="a4-document">

      {/* ── En-tête officielle (avec ligne SFGC) ─────────── */}
      <DocumentHeader showSFGC />

      {/* ── Référence (optionnelle) ───────────────────────── */}
      {reference && (
        <p className="doc-reference">
          N° {reference}/MEDD/DRH/SFGC
        </p>
      )}

      {/* ── Titre ─────────────────────────────────────────── */}
      <div className="doc-title">
        <h2>Certificat de Validation de Congé</h2>
      </div>

      {/* ── Corps ─────────────────────────────────────────── */}
      <div className="doc-body">

        <p>
          Je, soussigné(e), <strong>Directeur des Ressources Humaines</strong> du
          Ministère de l'Environnement et du Développement Durable, certifie que&nbsp;:
        </p>

        {/* Tableau des champs — alignement colon parfait */}
        <table className="doc-fields">
          <tbody>
            <tr>
              <td className="field-label">Nom et Prénoms</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.full_name || '..................................................................'}
                </strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Numéro Matricule (IM)</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>{employee.im || '......................'}</strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Corps</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.corps || '..................................................................'}
                </strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Grade</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>{employee.grade || '......................'}</strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Indice</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>{employee.indice || '......................'}</strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Fonction</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.fonction || '..................................................................'}
                </strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Direction d'affectation</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.direction || '..................................................................'}
                </strong>
              </td>
            </tr>
          </tbody>
        </table>

        <p>
          A été autorisé(e) à bénéficier d'un congé de type&nbsp;
          <strong>{leave.type || '...................'}</strong> pour une durée
          de&nbsp;<strong>{leave.duration_days || '......'} jour{leave.duration_days > 1 ? 's' : ''}</strong>{' '}
          ouvrables, prenant effet du&nbsp;
          <strong>{formatDateFR(leave.start_date)}</strong> jusqu'au&nbsp;
          <strong>{formatDateFR(leave.end_date)}</strong> inclus.
        </p>

        <p>
          En foi de quoi, le présent certificat est établi et délivré à l'intéressé(e)
          pour servir et valoir ce que de droit.
        </p>

      </div>

      {/* ── Zone de signature ─────────────────────────────── */}
      <div className="doc-footer">
        <div className="doc-signature-block">
          <p className="signature-place-date">
            Nanisana, le {formatDateFR(today)}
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

export default ValidationCongeTemplate;