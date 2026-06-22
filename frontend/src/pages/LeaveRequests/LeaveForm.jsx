import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import leaveService from '../../services/leaveService';
import employeeService from '../../services/employeeService';
import notificationService from '../../services/notificationService';

const LeaveForm = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    type: 'Annuel',
    start_date: '',
    end_date: '',
    reason: ''
  });

  // Recherche dynamique de l'agent (Nom ou IM) pour lier la demande
  useEffect(() => {
    const searchAgent = async () => {
      if (searchQuery.trim().length > 1) {
        try {
          const res = await employeeService.searchEmployees(searchQuery);
          setEmployees(res);
        } catch (err) {
          console.error(err);
        }
      } else {
        setEmployees([]);
      }
    };
    const delay = setTimeout(searchAgent, 300);
    return () => clearTimeout(delay);
  }, [searchQuery]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) {
      notificationService.warn("Veuillez obligatoirement sélectionner un agent du MEDD.");
      return;
    }

    try {
      setSubmitting(true);
      // Injection de l'ID de l'employé sélectionné au format snake_case de Sequelize
      await leaveService.createLeaveRequest({
        employee_id: selectedEmployee.id,
        ...formData
      });
      notificationService.success(`Demande de congé enregistrée pour ${selectedEmployee.full_name}.`);
      navigate('/leaves');
    } catch (error) {
      notificationService.error(error.response?.data?.message || "Échec de la soumission.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="leave-form-page" style={{ padding: '24px', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Nouvelle Demande de Congé — MEDD</h2>
      
      <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', backgroundColor: 'var(--bg-card, #fff)', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        
        {/* Recherche et Sélection de l'Agent */}
        <div style={{ position: 'relative' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px' }}>Rechercher l'Agent (Nom ou IM) *</label>
          {selectedEmployee ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: '#e8f5e9', border: '1px solid #2e7d32', borderRadius: '4px' }}>
              <span><strong>IM {selectedEmployee.im}</strong> - {selectedEmployee.full_name}</span>
              <button type="button" onClick={() => setSelectedEmployee(null)} style={{ background: 'none', border: 'none', color: '#d32f2f', cursor: 'pointer', fontWeight: 'bold' }}>Changer</button>
            </div>
          ) : (
            <>
              <input type="text" placeholder="Entrez le nom ou le numéro matricule..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={inputStyle} />
              {employees.length > 0 && (
                <ul style={{ position: 'absolute', top: '100%', left: 0, right: 0, backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px', zIndex: 10, padding: 0, margin: '5px 0 0 0', listStyle: 'none', maxHeight: '150px', overflowY: 'auto', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  {employees.map(emp => (
                    <li key={emp.id} onClick={() => { setSelectedEmployee(emp); setEmployees([]); setSearchQuery(''); }} style={{ padding: '10px', cursor: 'pointer', borderBottom: '1px solid #eee', color: '#333' }} className="search-item">
                      IM {emp.im} - {emp.full_name} ({emp.direction})
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {/* Type de congé */}
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px' }}>Type de congé</label>
          <select name="type" value={formData.type} onChange={handleInputChange} style={inputStyle}>
            <option value="Annuel">Congé Annuel</option>
            <option value="Maladie">Congé de Maladie</option>
            <option value="Maternité">Congé de Maternité</option>
            <option value="Exceptionnel">Permission Exceptionnelle</option>
          </select>
        </div>

        {/* Dates */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px' }}>Date de début *</label>
            <input type="date" name="start_date" value={formData.start_date} onChange={handleInputChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px' }}>Date de fin *</label>
            <input type="date" name="end_date" value={formData.end_date} onChange={handleInputChange} required style={inputStyle} />
          </div>
        </div>

        {/* Motif */}
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px' }}>Motif / Justification</label>
          <textarea name="reason" value={formData.reason} onChange={handleInputChange} rows="3" style={inputStyle} placeholder="Détails optionnels..."></textarea>
        </div>

        {/* Boutons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
          <button type="button" onClick={() => navigate('/leaves')} style={{ padding: '10px 16px', backgroundColor: '#e0e0e0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Annuler</button>
          <button type="submit" disabled={submitting} style={{ padding: '10px 16px', backgroundColor: '#2e7d32', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            {submitting ? 'Envoi...' : 'Soumettre la demande'}
          </button>
        </div>
      </form>
    </div>
  );
};

const inputStyle = { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px', boxSizing: 'border-box' };

export default LeaveForm;