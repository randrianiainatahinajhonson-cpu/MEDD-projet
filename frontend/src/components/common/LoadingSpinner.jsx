import React from 'react';

/**
 * LoadingSpinner - Indicateur de chargement global et contextuel
 * @param {string} message - Texte d'accompagnement adapté à l'action en cours
 */
const LoadingSpinner = ({ message = "Chargement des données ministérielles..." }) => {
  return (
    <div style={spinnerWrapperStyle}>
      {/* Anneau de chargement animé */}
      <div style={spinnerStyle}></div>
      
      {/* Note d'information contextuelle */}
      <p style={messageStyle}>
        {message}
      </p>

      {/* Injection locale de l'animation de rotation pour éviter les dépendances externes */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

/* ==========================================================================
   ARCHITECTURE DES STYLES EN LIGNE (Maintainable CSS-in-JS)
   ========================================================================== */

const spinnerWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 20px',
  width: '100%',
  minHeight: '200px',
  boxSizing: 'border-box'
};

const spinnerStyle = {
  width: '42px',
  height: '42px',
  border: '4px solid var(--border-color, #e0e0e0)',
  borderTop: '4px solid var(--primary-color, #2e7d32)', /* Rappel du Vert MEDD */
  borderRadius: '50%',
  animation: 'spin 0.85s linear infinite',
  marginBottom: '16px'
};

const messageStyle = {
  margin: 0,
  fontSize: '13.5px',
  fontWeight: '500',
  color: 'var(--text-muted, #666666)',
  textAlign: 'center',
  letterSpacing: '0.2px'
};

export default LoadingSpinner;