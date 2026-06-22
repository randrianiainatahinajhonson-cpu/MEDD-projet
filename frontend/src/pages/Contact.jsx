// src/pages/Contact.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth'; // ✅ Utiliser useAuth

const Contact = () => {
  const { user } = useAuth(); // ✅ Plus besoin de useContext

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-primary, #1a2a3a)', margin: '0 0 8px 0' }}>
          Contact
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted, #6b7280)', fontSize: '15px' }}>
          Ministère de l'Environnement et du Développement Durable
        </p>
      </div>

      <div style={{ backgroundColor: 'var(--bg-card, #ffffff)', padding: '32px', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          <div style={{ padding: '20px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📍</div>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-primary, #1a2a3a)' }}>Adresse</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary, #4b5563)', lineHeight: '1.6' }}>
              Ministère de l'Environnement<br />et du Développement Durable<br />Nanisana, Antananarivo<br />Madagascar
            </p>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📞</div>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-primary, #1a2a3a)' }}>Téléphone</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary, #4b5563)', lineHeight: '1.6' }}>
              <strong>Standard :</strong> +261 34 12 345 67<br />
              <strong>DRH :</strong> +261 34 23 456 78<br />
              <strong>Service RH :</strong> +261 34 34 567 89
            </p>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📧</div>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-primary, #1a2a3a)' }}>Email</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary, #4b5563)', lineHeight: '1.6' }}>
              <strong>Général :</strong> contact@medd.gov<br />
              <strong>DRH :</strong> drh@medd.gov<br />
              <strong>Support :</strong> support@medd.gov
            </p>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--bg-secondary, #f8f9fa)', borderRadius: '8px' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>🕐</div>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-primary, #1a2a3a)' }}>Horaires d'ouverture</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary, #4b5563)', lineHeight: '1.6' }}>
              <strong>Lundi - Jeudi :</strong> 8h00 - 17h00<br />
              <strong>Vendredi :</strong> 8h00 - 16h00<br />
              <strong>Week-end :</strong> Fermé
            </p>
          </div>
        </div>

        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color, #e5e7eb)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted, #6b7280)' }}>
            Pour toute assistance technique, veuillez contacter le support.
          </p>
          {user && (
            <div style={{ padding: '8px 16px', backgroundColor: 'var(--bg-secondary, #f3f4f6)', borderRadius: '8px', fontSize: '13px', color: 'var(--text-secondary, #4b5563)' }}>
              👤 {user.email}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;