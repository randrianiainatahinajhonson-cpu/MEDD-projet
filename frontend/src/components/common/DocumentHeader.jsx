// src/components/documents/common/DocumentHeader.jsx
import React from 'react';
import logoMadagascar from '../../assets/images/logo-madagascar.png';
import logoMedd from '../../assets/images/logo-medd.png';
import './documents.css';

/**
 * En-tête officielle commune à tous les documents MEDD/SFGC.
 *
 * @param {boolean} showSFGC
 *   true  → affiche la ligne "Service de la Formation et de la Gestion des Carrières"
 *   false → affiche uniquement la Direction des Ressources Humaines
 */
const DocumentHeader = ({ showSFGC = false }) => (
  <header className="doc-header">
    <div className="doc-header-row">

      {/* Logo gauche — Armoiries de la République de Madagascar */}
      <div className="doc-header-logo-left">
        <img
          src={logoMadagascar}
          alt="Armoiries de la République de Madagascar"
        />
      </div>

      {/* Texte central — hiérarchie institutionnelle */}
      <div className="doc-header-center">
        <p className="republic-name">REPOBLIKAN'I MADAGASIKARA</p>
        <p className="republic-motto">Fitiavana – Tanindrazana – Fandrosoana</p>
        <hr className="header-separator" />
        <p className="ministry-name">
          Ministère de l'Environnement et du Développement Durable
        </p>
        <p className="drh-name">Direction des Ressources Humaines</p>
        {showSFGC && (
          <p className="sfgc-name">
            Service de la Formation et de la Gestion des Carrières
          </p>
        )}
      </div>

      {/* Logo droit — MEDD */}
      <div className="doc-header-logo-right">
        <img src={logoMedd} alt="Logo du Ministère de l'Environnement et du Développement Durable" />
      </div>

    </div>

    {/* Filet double séparateur sous l'en-tête */}
    <hr className="header-bottom-line" />
  </header>
);

export default DocumentHeader;