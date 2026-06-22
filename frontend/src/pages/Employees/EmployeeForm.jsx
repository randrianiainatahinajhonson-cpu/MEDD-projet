// frontend/src/pages/Employees/EmployeeForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import employeeService from '../../services/employeeService';
import notificationService from '../../services/notificationService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EmployeeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    im: '',
    full_name: '',
    gender: '',
    email: '',
    phone: '',
    corps: '',
    categorie: 'VIII',
    grade: '',
    fonction: '',
    direction: '',
    indice: '',
    date_entree: '',
    status: 'active'
  });

  // Charger les données de l'employé en mode édition
  useEffect(() => {
    if (isEditMode) {
      const fetchEmployee = async () => {
        try {
          setLoading(true);
          const response = await employeeService.getEmployeeById(id);
          const employee = response.data || response;
          
          setFormData({
            im: employee.im || '',
            full_name: employee.full_name || '',
            gender: employee.gender || '',
            email: employee.email || '',
            phone: employee.phone || '',
            corps: employee.corps || '',
            categorie: employee.categorie || 'VIII',
            grade: employee.grade || '',
            fonction: employee.fonction || '',
            direction: employee.direction || '',
            indice: employee.indice || '',
            date_entree: employee.date_entree ? employee.date_entree.split('T')[0] : '',
            status: employee.status || 'active'
          });
        } catch (error) {
          console.error('❌ Erreur chargement employé:', error);
          notificationService.error('Impossible de charger les informations de l\'employé');
          navigate('/employees');
        } finally {
          setLoading(false);
        }
      };

      fetchEmployee();
    }
  }, [id, isEditMode, navigate]);

  // Gérer les changements des champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.im || !formData.full_name || !formData.date_entree) {
      notificationService.warning('Veuillez remplir tous les champs obligatoires (*)');
      return;
    }

    // ✅ Validation de l'email : si présent, doit être valide
    if (formData.email && !formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      notificationService.warning('Veuillez saisir un email valide');
      return;
    }

    try {
      setSubmitting(true);

      // ✅ Nettoyer les données : envoyer null au lieu de chaîne vide
      const cleanedData = {
        im: formData.im.trim(),
        full_name: formData.full_name.trim(),
        gender: formData.gender || null,
        email: formData.email || null,
        phone: formData.phone || null,
        corps: formData.corps || null,
        categorie: formData.categorie || 'VIII',
        grade: formData.grade || null,
        fonction: formData.fonction || null,
        direction: formData.direction || null,
        indice: formData.indice || null,
        date_entree: formData.date_entree,
        status: formData.status || 'active'
      };

      console.log('📤 Données envoyées:', cleanedData);

      let response;
      if (isEditMode) {
        response = await employeeService.updateEmployee(id, cleanedData);
        notificationService.success('Employé mis à jour avec succès !');
      } else {
        response = await employeeService.createEmployee(cleanedData);
        notificationService.success('Employé créé avec succès !');
      }

      console.log('📄 Réponse:', response);
      navigate('/employees');
    } catch (error) {
      console.error('❌ Erreur:', error);
      const message = error.response?.data?.message || 'Erreur lors de l\'enregistrement';
      notificationService.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  // Annuler
  const handleCancel = () => {
    navigate('/employees');
  };

  if (loading) {
    return <LoadingSpinner message="Chargement des informations de l'employé..." />;
  }

  return (
    <div className="employee-form-page" style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main, #333)', margin: '0 0 5px 0' }}>
          {isEditMode ? '✏️ Modifier l\'employé' : '➕ Ajouter un nouvel employé'}
        </h2>
        <p style={{ margin: '0', color: '#777', fontSize: '13px' }}>
          {isEditMode ? 'Mettez à jour les informations de l\'agent' : 'Saisissez les informations du nouvel agent'}
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{
        backgroundColor: 'var(--bg-card, #fff)',
        padding: '24px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
      }}>
        
        {/* Informations personnelles */}
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1a3a5c', marginBottom: '16px', borderBottom: '2px solid #e5e7eb', paddingBottom: '8px' }}>
          Informations personnelles
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* IM - Obligatoire */}
          <div>
            <label style={labelStyle}>Matricule (IM) *</label>
            <input
              type="text"
              name="im"
              value={formData.im}
              onChange={handleChange}
              disabled={isEditMode}
              style={isEditMode ? {...inputStyle, backgroundColor: '#f5f5f5'} : inputStyle}
              required
            />
            {isEditMode && <small style={{ color: '#999' }}>Le matricule ne peut pas être modifié</small>}
          </div>

          {/* Nom complet - Obligatoire */}
          <div>
            <label style={labelStyle}>Nom complet *</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          {/* Genre */}
          <div>
            <label style={labelStyle}>Genre</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Sélectionner</option>
              <option value="M">Masculin (M)</option>
              <option value="F">Féminin (F)</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          {/* Email - Optionnel avec validation */}
          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              placeholder="exemple@domaine.com"
            />
            <small style={{ color: '#999' }}>Optionnel</small>
          </div>

          {/* Téléphone */}
          <div>
            <label style={labelStyle}>Téléphone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              style={inputStyle}
              placeholder="034 00 000 00"
            />
            <small style={{ color: '#999' }}>Optionnel</small>
          </div>
        </div>

        {/* Informations professionnelles */}
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1a3a5c', margin: '20px 0 16px 0', borderBottom: '2px solid #e5e7eb', paddingBottom: '8px' }}>
          Informations professionnelles
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Corps</label>
            <input
              type="text"
              name="corps"
              value={formData.corps}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Catégorie</label>
            <select
              name="categorie"
              value={formData.categorie}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="I">I</option>
              <option value="II">II</option>
              <option value="III">III</option>
              <option value="IV">IV</option>
              <option value="V">V</option>
              <option value="VI">VI</option>
              <option value="VII">VII</option>
              <option value="VIII">VIII</option>
            </select>
          </div>

          <div>
            <label style={labelStyle}>Grade</label>
            <input
              type="text"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Fonction</label>
            <input
              type="text"
              name="fonction"
              value={formData.fonction}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Direction</label>
            <input
              type="text"
              name="direction"
              value={formData.direction}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Indice</label>
            <input
              type="text"
              name="indice"
              value={formData.indice}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Date d'entrée et statut */}
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1a3a5c', margin: '20px 0 16px 0', borderBottom: '2px solid #e5e7eb', paddingBottom: '8px' }}>
          Informations administratives
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Date d'entrée *</label>
            <input
              type="date"
              name="date_entree"
              value={formData.date_entree}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Statut</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
              <option value="retired">Retraité</option>
              <option value="suspended">Suspendu</option>
            </select>
          </div>
        </div>

        {/* Boutons d'action */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end',
          marginTop: '24px',
          paddingTop: '20px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <button
            type="button"
            onClick={handleCancel}
            style={{
              padding: '10px 24px',
              backgroundColor: '#f5f5f5',
              color: '#333',
              border: '1px solid #ccc',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: '10px 24px',
              backgroundColor: submitting ? '#9e9e9e' : '#2e7d32',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            {submitting ? '⏳ Enregistrement...' : (isEditMode ? '💾 Mettre à jour' : '➕ Ajouter')}
          </button>
        </div>
      </form>
    </div>
  );
};

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: '600',
  marginBottom: '5px',
  color: '#444'
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '14px',
  boxSizing: 'border-box'
};

export default EmployeeForm;