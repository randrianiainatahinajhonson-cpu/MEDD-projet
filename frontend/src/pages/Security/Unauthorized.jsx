import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '60px 24px', textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
      <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛑</div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#d32f2f', margin: '0 0 10px 0' }}>
        Accès Non Autorisé
      </h2>
      <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
        Vos privilèges de session actuels ne vous permettent pas d'accéder à cette zone ou de générer ces actes administratifs confidentiels du Ministère.
      </p>
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ padding: '10px 20px', backgroundColor: '#607d8b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
      >
        Retour au Tableau de Bord
      </button>
    </div>
  );
};

export default Unauthorized;