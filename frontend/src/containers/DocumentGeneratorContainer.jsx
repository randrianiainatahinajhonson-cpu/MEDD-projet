import React, { useState, useCallback, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { documentApi, employeeApi } from '../services/api';
import DocumentSelector from '../components/DocumentSelector';
import EmployeeSearch from '../components/EmployeeSearch';
import DocumentPreview from '../components/DocumentPreview';
import toast from 'react-hot-toast';

export default function DocumentGeneratorContainer() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [documentType, setDocumentType] = useState('certificat_admin');
  const [generatedDocument, setGeneratedDocument] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Recherche intelligente
  useEffect(() => {
    if (debouncedSearch.length >= 2) {
      employeeApi.search(debouncedSearch).then(res => setSearchResults(res.data));
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearch]);

  // Génération automatique dès sélection employé + type document
  useEffect(() => {
    if (selectedEmployee && documentType) {
      generateDocument();
    }
  }, [selectedEmployee, documentType]);

  const generateDocument = async () => {
    setIsGenerating(true);
    try {
      const res = await documentApi.generate({
        documentType,
        employeeId: selectedEmployee.id,
        issueDate: new Date().toISOString().split('T')[0]
      });
      setGeneratedDocument(res.data.data);
      toast.success(`Document ${res.data.data.reference_number} généré`);
    } catch (err) {
      toast.error('Erreur génération : ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    const printWindow = window.open(generatedDocument.pdf_path, '_blank');
    printWindow.print();
  };

  const handleDownloadPDF = () => {
    window.open(generatedDocument.pdf_path, '_blank');
  };

  return (
    <div className="vertical-layout">
      <EmployeeSearch 
        value={searchTerm} 
        onChange={setSearchTerm}
        results={searchResults}
        onSelect={setSelectedEmployee}
        selected={selectedEmployee}
      />
      
      {selectedEmployee && (
        <DocumentSelector value={documentType} onChange={setDocumentType} />
      )}
      
      <div className="preview-area">
        {isGenerating && <div className="spinner">Génération en cours...</div>}
        {generatedDocument && (
          <DocumentPreview 
            document={generatedDocument} 
            employee={selectedEmployee}
          />
        )}
      </div>
      
      {generatedDocument && (
        <div className="action-bar">
          <button onClick={handlePrint} className="btn-print">🖨️ Imprimer</button>
          <button onClick={handleDownloadPDF} className="btn-pdf">📥 Télécharger PDF</button>
          <button onClick={() => documentApi.duplicate(generatedDocument.id)} className="btn-duplicate">📑 Dupliquer</button>
        </div>
      )}
    </div>
  );
}