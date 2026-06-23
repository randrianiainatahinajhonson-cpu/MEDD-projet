// src/components/documents/CertificatAdministratifTemplate.jsx
import React from 'react';
// ✅ Chemin corrigé vers DocumentHeader
import DocumentHeader from '../common/DocumentHeader';
// ✅ Chemin corrigé vers documentUtils
import { formatDateFR } from '../../utils/DocumentUtils';
// ✅ Chemin corrigé vers documents.css
import '../common/documents.css';

/**
 * Certificat Administratif — MEDD / Direction des Ressources Humaines
 *
 * Champs attendus dans data.employee :
 *   im, full_name, corps, categorie, grade, indice,
 *   fonction, direction, date_entree
 *
 * Champ optionnel :
 *   data.document_reference  →  numéro de référence (ex. "2024/001")
 */
const CertificatAdministratifTemplate = ({ data }) => {
  const employee  = data?.employee || {};
  const reference = data?.document_reference || null;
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
        <h2>Certificat Administratif</h2>
      </div>

      {/* ── Corps ─────────────────────────────────────────── */}
      <div className="doc-body">

        <p>
          Je, soussigné(e), <strong>Directeur des Ressources Humaines</strong> du
          Ministère de l'Environnement et du Développement Durable, certifie que les
          renseignements ci-après concernant l'agent désigné sont conformes aux
          registres administratifs de la Direction&nbsp;:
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
              <td className="field-label">Catégorie</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>{employee.categorie || '......................'}</strong>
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
              <td className="field-label">Fonction occupée</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.fonction || '..................................................................'}
                </strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Direction / Service</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>
                  {employee.direction || '..................................................................'}
                </strong>
              </td>
            </tr>
            <tr>
              <td className="field-label">Date d'entrée en service</td>
              <td className="field-sep">:</td>
              <td className="field-value">
                <strong>{formatDateFR(employee.date_entree)}</strong>
              </td>
            </tr>
          </tbody>
        </table>

        <p>
          Le présent certificat est délivré à l'intéressé(e) pour servir et valoir
          ce que de droit.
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

export default CertificatAdministratifTemplate;