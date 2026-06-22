import React, { useState } from 'react';
import employeeService from '../../services/employeeService';
import notificationService from '../../services/notificationService';

const EmployeeImportExport = ({ onRefreshList }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [importing, setImporting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // État initial aligné sur les colonnes de la table Sequelize du backend
  const [formData, setFormData] = useState({
    full_name: '',
    im: '',
    fonction: '',
    grade: '',
    direction: '',
    indice: '',
    corps: '',
    category: '',
    date_entree: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Traitement du fichier Excel et envoi en Multipart FormData au backend
  const handleExcelImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImporting(true);
      notificationService.info("Analyse et importation du fichier Excel en cours...");
      
      await employeeService.importExcel(file);
      
      notificationService.success("La base du personnel a été mise à jour avec succès via Excel !");
      onRefreshList(); // Actualise le grand tableau des agents
      e.target.value = null; // Reset le champ fichier
    } catch (error) {
      console.error("Erreur d'importation Excel :", error);
      notificationService.error(error.response?.data?.message || "Échec de l'importation du fichier Excel.");
    } finally {
      setImporting(false);
    }
  };

  // Exportation de la base de données au format Excel (Traitement du flux Blob)
  const handleExcelExport = async () => {
    try {
      notificationService.info("Génération du fichier d'exportation...");
      const blobData = await employeeService.exportToExcel();
      
      const url = window.URL.createObjectURL(new Blob([blobData]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Personnel_MEDD_${new Date().getFullYear()}.xlsx`);
      document.body.appendChild(link);
      link.click();
      
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      notificationService.success("Exportation Excel téléchargée.");
    } catch (error) {
      console.error("Erreur d'exportation Excel :", error);
      notificationService.error("Impossible d'exporter la liste du personnel.");
    }
  };

  // Soumission du formulaire d'ajout d'un nouvel agent (Champs Sequelize)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Validation rapide du Matricule (IM)
    if (!formData.im || formData.im.trim() === '') {
      notificationService.warn("Le numéro matricule (IM) est obligatoire.");
      return;
    }

    try {
      setSubmitting(true);
      await employeeService.createEmployee(formData);
      
      notificationService.success(`L'agent ${formData.full_name} a été enregistré au MEDD.`);
      setShowAddModal(false);
      onRefreshList(); // Recharger la table principale
      
      // Réinitialisation du formulaire
      setFormData({
        full_name: '',
        im: '',
        fonction: '',
        grade: '',
        direction: '',
        indice: '',
        corps: '',
        category: '',
        date_entree: ''
      });
    } catch (error) {
      console.error("Erreur d'ajout d'employé :", error);
      notificationService.error(error.response?.data?.message || "Erreur lors de l'enregistrement de l'agent.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="employee-actions-panel" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
      
      {/* Bouton d'ouverture du formulaire d'ajout */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="btn btn-primary"
        style={{ padding: '10px 20px', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}
      >
        ➕ Ajouter un Nouvel Agent
      </button>

      {/* Zone Import / Export Excel */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <label 
          className={`btn btn-outline ${importing ? 'disabled' : ''}`}
          style={{ padding: '10px 20px', border: '1px solid #0288d1', color: '#0288d1', borderRadius: '6px', fontWeight: '500', cursor: importing ? 'not-allowed' : 'pointer', display: 'inline-block' }}
        >
          {importing ? 'Importation...' : '📥 Importer Excel'}
          <input 
            type="file" 
            accept=".xlsx, .xls" 
            onChange={handleExcelImport} 
            disabled={importing} 
            style={{ display: 'none' }} 
          />
        </label>

        <button 
          onClick={handleExcelExport}
          className="btn btn-secondary"
          style={{ padding: '10px 20px', backgroundColor: '#607d8b', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '500', cursor: 'pointer' }}
        >
          📤 Exporter la Base
        </button>
      </div>

      {/* MODAL STRUCTUREL D'AJOUT NOUVEL EMPLOYÉ */}
      {showAddModal && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="modal-content" style={{ backgroundColor: 'var(--bg-card, #fff)', padding: '30px', borderRadius: '8px', width: '550px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0px 4px 20px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              Enregistrement d'un nouvel agent (MEDD Nanisana)
            </h3>
            
            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Nom Complet *</label>
                <input type="text" name="full_name" value={formData.full_name} onChange={handleInputChange} required style={inputStyle} placeholder="Ex: RANDRIANIAINA Tahina" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Numéro Matricule (IM) *</label>
                  <input type="text" name="im" value={formData.im} onChange={handleInputChange} required style={inputStyle} placeholder="Ex: 412345" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Date d'entrée au Ministère</label>
                  <input type="date" name="date_entree" value={formData.date_entree} onChange={handleInputChange} required style={inputStyle} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Fonction</label>
                  <input type="text" name="fonction" value={formData.fonction} onChange={handleInputChange} style={inputStyle} placeholder="Ex: Développeur Logiciel" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Direction d'Attachement</label>
                  <input type="text" name="direction" value={formData.direction} onChange={handleInputChange} style={inputStyle} placeholder="Ex: DRH / SFGC" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Corps de métier</label>
                  <input type="text" name="corps" value={formData.corps} onChange={handleInputChange} style={inputStyle} placeholder="Ex: Ingénieur d'Études" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Grade</label>
                  <input type="text" name="grade" value={formData.grade} onChange={handleInputChange} style={inputStyle} placeholder="Ex: Échelon 2" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Catégorie</label>
                  <input type="text" name="category" value={formData.category} onChange={handleInputChange} style={inputStyle} placeholder="Ex: VIII" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px' }}>Indice</label>
                  <input type="number" name="indice" value={formData.indice} onChange={handleInputChange} style={inputStyle} placeholder="Ex: 650" />
                </div>
              </div>

              {/* Barre d'actions du Modal */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary" style={{ padding: '8px 16px', background: '#e0e0e0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Annuler
                </button>
                <button type="submit" disabled={submitting} className="btn btn-success" style={{ padding: '8px 16px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  {submitting ? 'Enregistrement...' : 'Enregistrer Agent'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '8px 12px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  fontSize: '14px',
  boxSizing: 'border-box',
  marginTop: '3px'
};

export default EmployeeImportExport;