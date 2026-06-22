// frontend/src/pages/Employees/EmployeeList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import employeeService from '../../services/employeeService';
import notificationService from '../../services/notificationService';
import EmployeeImportExport from './EmployeeImportExport';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EmployeeList = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
    limit: 10
  });

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      let response;
      
      if (searchQuery.trim() !== '') {
        response = await employeeService.searchEmployees(searchQuery);
        if (Array.isArray(response)) {
          setEmployees(response);
          setPagination({ total: response.length, page: 1, totalPages: 1, limit: response.length });
        } else if (response && Array.isArray(response.data)) {
          setEmployees(response.data);
        } else {
          setEmployees([]);
        }
      } else {
        response = await employeeService.getAllEmployees();
        console.log('📄 Réponse employés:', response);
        
        if (response && response.data && Array.isArray(response.data)) {
          setEmployees(response.data);
          if (response.pagination) {
            setPagination(response.pagination);
          }
        } else if (Array.isArray(response)) {
          setEmployees(response);
        } else {
          setEmployees([]);
        }
      }
    } catch (error) {
      console.error("❌ Erreur lors de la récupération des agents :", error);
      notificationService.error("Impossible de charger la liste du personnel.");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchEmployees();
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleDelete = async (id, fullName) => {
    if (window.confirm(`Voulez-vous vraiment retirer l'agent ${fullName} des effectifs du Ministère ?`)) {
      try {
        await employeeService.deleteEmployee(id);
        notificationService.success("L'agent a été retiré avec succès.");
        fetchEmployees();
      } catch (error) {
        console.error("❌ Erreur de suppression :", error);
        notificationService.error("Impossible de supprimer cet agent.");
      }
    }
  };

  // ✅ Fonction pour afficher le genre avec une icône
  const renderGender = (gender) => {
    if (gender === 'M') return '👨 Masculin';
    if (gender === 'F') return '👩 Féminin';
    if (gender === 'Autre') return '🧑 Autre';
    return '—';
  };

  return (
    <div className="employee-list-page" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main, #333)', margin: '0 0 5px 0' }}>
          Gestion du Personnel (Effectifs MEDD)
        </h2>
        <p style={{ margin: '0', color: '#777', fontSize: '13px' }}>
          Recherche, inscription, modification et import de fichiers de données des agents.
        </p>
      </div>

      <EmployeeImportExport onRefreshList={fetchEmployees} />

      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="🔍 Rechercher un agent par son Nom Complet ou son Numéro Matricule (IM)..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}
        />
      </div>

      {loading ? (
        <LoadingSpinner message="Synchronisation de la liste des agents..." />
      ) : (
        <div style={{ overflowX: 'auto', backgroundColor: 'var(--bg-card, #fff)', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
                <th style={thStyle}>Matricule (IM)</th>
                <th style={thStyle}>Nom Complet</th>
                <th style={thStyle}>Genre</th> {/* ✅ Nouvelle colonne */}
                <th style={thStyle}>Fonction</th>
                <th style={thStyle}>Direction</th>
                <th style={thStyle}>Corps / Catégorie</th>
                <th style={thStyle}>Date d'Entrée</th>
                <th style={{...thStyle, textAlign: 'center'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '30px', color: '#999', fontStyle: 'italic' }}>
                    Aucun agent trouvé correspondant à vos critères de recherche.
                  </td>
                </tr>
              ) : (
                employees.map((employee) => (
                  <tr key={employee.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={tdStyle}><strong>{employee.im}</strong></td>
                    <td style={{...tdStyle, fontWeight: '600', color: '#1b5e20'}}>{employee.full_name}</td>
                    <td style={tdStyle}>{renderGender(employee.gender)}</td> {/* ✅ Affichage du genre */}
                    <td style={tdStyle}>{employee.fonction || 'Non spécifiée'}</td>
                    <td style={tdStyle}>{employee.direction || '—'}</td>
                    <td style={tdStyle}>{employee.corps || '—'} (Cat. {employee.categorie || '—'})</td>
                    <td style={tdStyle}>
                      {employee.date_entree 
                        ? new Date(employee.date_entree).toLocaleDateString('fr-FR') 
                        : '—'}
                    </td>
                    <td style={{...tdStyle, textAlign: 'center'}}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button 
                          onClick={() => navigate(`/employees/edit/${employee.id}`)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#1a3a5c',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#2a5298';
                            e.target.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#1a3a5c';
                            e.target.style.transform = 'scale(1)';
                          }}
                          title="Modifier l'agent"
                        >
                          ✏️ Modifier
                        </button>
                        <button 
                          onClick={() => handleDelete(employee.id, employee.full_name)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#c82333';
                            e.target.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#dc3545';
                            e.target.style.transform = 'scale(1)';
                          }}
                          title="Supprimer l'agent"
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {!searchQuery && pagination.totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
          <span style={{ padding: '8px 16px', color: '#666' }}>
            Page {pagination.page} / {pagination.totalPages} ({pagination.total} agents)
          </span>
        </div>
      )}
    </div>
  );
};

const thStyle = {
  padding: '14px 16px',
  fontWeight: '600',
  color: '#555',
  fontSize: '13px',
  textTransform: 'uppercase'
};

const tdStyle = {
  padding: '14px 16px',
  color: 'var(--text-main, #333)',
  verticalAlign: 'middle'
};

export default EmployeeList;