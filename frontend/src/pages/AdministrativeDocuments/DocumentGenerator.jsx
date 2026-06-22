// frontend/src/pages/AdministrativeDocuments/DocumentGenerator.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import employeeService from '../../services/employeeService';
import documentService from '../../services/documentService';
import notificationService from '../../services/notificationService';
import DocumentPreview from '../../components/DocumentPreview';

const DocumentGenerator = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [documentType, setDocumentType] = useState('CERTIFICAT_ADMINISTRATIF');
  const [generating, setGenerating] = useState(false);
  const [generatedDocument, setGeneratedDocument] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [searching, setSearching] = useState(false);

  const documentTypes = [
    { id: 'CERTIFICAT_ADMINISTRATIF', label: 'Certificat Administratif', description: 'Fiche complète de l\'agent', icon: '📜' },
    { id: 'ATTESTATION_NON_INTERRUPTION', label: 'Attestation de Non-Interruption', description: 'Continuité de service', icon: '📋' },
    { id: 'ATTESTATION_PRISE_SERVICE', label: 'Attestation de Prise de Service', description: 'Prise de fonction officielle', icon: '✅' },
    { id: 'CERTIFICAT_CONGE', label: 'Certificat de Validation de Congé', description: 'Validation de congé', icon: '📅' }
  ];

  // ✅ RECHERCHE AVEC DEBOUNCE - CORRECTION ICI
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 1) {
        try {
          setSearching(true);
          console.log('🔍 Recherche:', searchQuery);
          
          const results = await employeeService.searchEmployees(searchQuery);
          console.log('📥 Résultats bruts:', results);
          
          // ✅ CORRECTION : Extraire le tableau de la réponse
          if (results && results.data && Array.isArray(results.data)) {
            setEmployees(results.data);
            console.log('✅ Employés trouvés:', results.data.length);
          } else if (Array.isArray(results)) {
            setEmployees(results);
          } else {
            setEmployees([]);
          }
        } catch (error) {
          console.error("❌ Erreur recherche agents :", error);
          notificationService.error("Erreur lors de la recherche de l'agent.");
          setEmployees([]);
        } finally {
          setSearching(false);
        }
      } else {
        setEmployees([]);
      }
    }, 300);
    
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) {
      notificationService.warning("Veuillez d'abord sélectionner un agent.");
      return;
    }
    try {
      setGenerating(true);
      notificationService.info("Génération du document en cours...");
      
      const response = await documentService.generateDocument(
        selectedEmployee.id,
        documentType,
        { leave_id: null }
      );
      
      console.log('📄 Document généré:', response);
      
      // ✅ Vérifier la structure de la réponse
      if (response && response.data) {
        setGeneratedDocument(response.data);
      } else if (response && response.id) {
        setGeneratedDocument(response);
      } else {
        setGeneratedDocument(response);
      }
      
      setShowPreview(true);
      notificationService.success("Document généré avec succès !");
    } catch (error) {
      console.error("❌ Erreur génération document :", error);
      const errorMsg = error.response?.data?.message || error.message || "Erreur lors de la génération.";
      notificationService.error(errorMsg);
    } finally {
      setGenerating(false);
    }
  };

  const handleNewDocument = () => {
    setGeneratedDocument(null);
    setShowPreview(false);
    setSelectedEmployee(null);
    setSearchQuery('');
    setEmployees([]);
  };

  return (
    <div className="document-generator-page" style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main, #333)', margin: '0 0 6px 0' }}>
          📄 Générateur de Documents Administratifs
        </h2>
        <p style={{ margin: '0', color: '#666', fontSize: '13.5px' }}>
          Sélectionnez un agent et un type de document pour générer automatiquement la pièce administrative.
        </p>
        {user && (
          <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#888' }}>
            Connecté en tant que : <strong>{user.email}</strong> ({user.role})
          </p>
        )}
      </div>

      {showPreview && generatedDocument ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0 }}>📄 Aperçu du document</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleNewDocument} style={{ padding: '8px 16px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer' }}>
                ✕ Nouveau document
              </button>
            </div>
          </div>
          <DocumentPreview document={generatedDocument} employee={selectedEmployee} documentType={documentType} />
        </div>
      ) : (
        <div style={{ backgroundColor: 'var(--bg-card, #fff)', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#444' }}>
                Étape 1 : Sélectionner l'agent *
              </label>
              
              {selectedEmployee ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', backgroundColor: '#e8f5e9', border: '1px solid #2e7d32', borderRadius: '6px' }}>
                  <div>
                    <span style={{ fontSize: '15px', fontWeight: '600', color: '#1b5e20' }}>{selectedEmployee.full_name}</span>
                    <div style={{ fontSize: '12px', color: '#555', marginTop: '3px' }}>
                      IM : <strong>{selectedEmployee.im}</strong> | Fonction : {selectedEmployee.fonction || 'Agent'} | Direction : {selectedEmployee.direction || 'MEDD'}
                    </div>
                  </div>
                  <button type="button" onClick={() => setSelectedEmployee(null)} style={{ backgroundColor: 'transparent', border: 'none', color: '#d32f2f', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
                    ✕ Changer
                  </button>
                </div>
              ) : (
                <>
                  <input 
                    type="text" 
                    placeholder="Rechercher par nom ou matricule (IM)..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    style={{ 
                      width: '100%', 
                      padding: '12px', 
                      borderRadius: '4px', 
                      border: '1px solid #ccc', 
                      fontSize: '14px', 
                      boxSizing: 'border-box' 
                    }} 
                  />
                  
                  {searching && (
                    <div style={{ padding: '8px', color: '#666', fontSize: '13px' }}>
                      ⏳ Recherche en cours...
                    </div>
                  )}
                  
                  {!searching && employees.length > 0 && (
                    <ul style={{ 
                      position: 'absolute', 
                      top: '100%', 
                      left: 0, 
                      right: 0, 
                      backgroundColor: '#fff', 
                      border: '1px solid #ccc', 
                      borderRadius: '4px', 
                      zIndex: 100, 
                      padding: 0, 
                      margin: '4px 0 0 0', 
                      listStyle: 'none', 
                      maxHeight: '200px', 
                      overflowY: 'auto', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)' 
                    }}>
                      {employees.map((emp) => (
                        <li 
                          key={emp.id} 
                          onClick={() => { 
                            setSelectedEmployee(emp); 
                            setEmployees([]); 
                            setSearchQuery(''); 
                          }} 
                          style={{ 
                            padding: '12px 16px', 
                            cursor: 'pointer', 
                            borderBottom: '1px solid #eee', 
                            color: '#333', 
                            fontSize: '13.5px',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                          <strong>IM {emp.im}</strong> — {emp.full_name}
                          <span style={{ color: '#888', fontSize: '12px', marginLeft: '8px' }}>{emp.direction || 'MEDD'}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  {!searching && searchQuery.trim().length > 1 && employees.length === 0 && (
                    <div style={{ padding: '8px', color: '#999', fontSize: '13px' }}>
                      Aucun agent trouvé
                    </div>
                  )}
                </>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#444' }}>
                Étape 2 : Choisir le type de document *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                {documentTypes.map((type) => (
                  <label 
                    key={type.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '12px 16px', 
                      border: documentType === type.id ? '2px solid #2e7d32' : '1px solid #ddd', 
                      backgroundColor: documentType === type.id ? '#f1f8e9' : 'transparent', 
                      borderRadius: '6px', 
                      cursor: 'pointer', 
                      transition: 'all 0.15s ease' 
                    }}
                  >
                    <input 
                      type="radio" 
                      name="document_type" 
                      value={type.id} 
                      checked={documentType === type.id} 
                      onChange={(e) => setDocumentType(e.target.value)} 
                      style={{ marginRight: '12px' }} 
                    />
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '14px' }}>{type.icon} {type.label}</div>
                      <div style={{ fontSize: '11px', color: '#666' }}>{type.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '10px', paddingTop: '15px', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                type="button" 
                onClick={() => navigate('/dashboard')} 
                style={{ padding: '10px 18px', backgroundColor: '#f5f5f5', color: '#333', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}
              >
                Annuler
              </button>
              <button 
                type="submit" 
                disabled={generating || !selectedEmployee} 
                style={{ 
                  padding: '10px 24px', 
                  backgroundColor: !selectedEmployee ? '#aaa' : '#2e7d32', 
                  color: '#fff', 
                  border: 'none', 
                  borderRadius: '4px', 
                  fontWeight: '600', 
                  cursor: !selectedEmployee ? 'not-allowed' : 'pointer', 
                  fontSize: '14px', 
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)' 
                }}
              >
                {generating ? '⏳ Génération...' : '⚙️ Générer le document'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default DocumentGenerator;