import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';

const ReceiptGenerator = ({ students, fees, institution }) => {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedFee, setSelectedFee] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  const paidFees = fees.filter(fee => fee.status === 'paid');
  const studentFees = paidFees.filter(fee => fee.studentId === selectedStudent);

  useEffect(() => {
    if (selectedStudent && selectedFee) {
      const student = students.find(s => s.id === selectedStudent);
      const fee = fees.find(f => f.id === selectedFee);
      
      if (student && fee) {
        setReceiptData({
          student,
          fee,
          receiptNumber: `REC-${(fees.filter(f => f.status === 'paid').length + 1).toString().padStart(3, '0')}`,
          date: new Date().toLocaleDateString('fr-FR')
        });
      }
    }
  }, [selectedStudent, selectedFee, students, fees]);

  const generatePDF = () => {
    if (!receiptData) return;

    const doc = new jsPDF();
    
    // Ajouter le contenu du reçu au PDF
    doc.setFontSize(20);
    doc.text(institution.name, 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(institution.address, 105, 30, { align: 'center' });
    doc.text(`Tél: ${institution.phone} | Email: ${institution.email}`, 105, 36, { align: 'center' });
    
    doc.setFontSize(16);
    doc.text('REÇU DE PAIEMENT', 105, 50, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Numéro de reçu: ${receiptData.receiptNumber}`, 20, 70);
    doc.text(`Date d'émission: ${receiptData.date}`, 20, 78);
    doc.text(`Étudiant: ${receiptData.student.name}`, 20, 86);
    doc.text(`Programme: ${receiptData.student.program}`, 20, 94);
    doc.text(`Description: ${receiptData.fee.description}`, 20, 102);
    doc.text(`Montant payé: ${receiptData.fee.amount.toFixed(2)} MGA`, 20, 110);
    doc.text(`Mode de paiement: Carte bancaire`, 20, 118);
    
    doc.text('Merci pour votre confiance!', 105, 140, { align: 'center' });
    doc.text('Ce reçu est une preuve de paiement valide.', 105, 148, { align: 'center' });
    
    // Sauvegarder le PDF
    doc.save(`reçu_${receiptData.receiptNumber}_${receiptData.student.name.replace(/\s+/g, '_')}.pdf`);
    
    alert('Reçu généré et téléchargé avec succès!');
  };

  return (
    <div className="page-full">
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Générer un Reçu</h3>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div className="form-group">
              <label htmlFor="receipt-student">Étudiant</label>
              <select
                id="receipt-student"
                className="form-control"
                value={selectedStudent}
                onChange={(e) => {
                  setSelectedStudent(e.target.value);
                  setSelectedFee('');
                }}
                required
              >
                <option value="">Sélectionnez un étudiant</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.program}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="receipt-fee">Frais Payés</label>
              <select
                id="receipt-fee"
                className="form-control"
                value={selectedFee}
                onChange={(e) => setSelectedFee(e.target.value)}
                required
                disabled={!selectedStudent}
              >
                <option value="">Sélectionnez des frais</option>
                {studentFees.map(fee => (
                  <option key={fee.id} value={fee.id}>
                    {fee.description} - {fee.amount.toFixed(2)} MGA
                  </option>
                ))}
              </select>
            </div>
          </div>
        </form>
      </div>

      {receiptData && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Aperçu du Reçu</h3>
          </div>
          <div className="receipt">
            <div className="receipt-header">
              <h2>{institution.name}</h2>
              <p>Centre de Formation Professionnelle</p>
              <p>{institution.address}</p>
              <p>Tél: {institution.phone} | Email: {institution.email}</p>
            </div>
            <div className="receipt-body">
              <div className="receipt-row">
                <div className="receipt-label">Numéro de Reçu:</div>
                <div>{receiptData.receiptNumber}</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Date d'émission:</div>
                <div>{receiptData.date}</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Étudiant:</div>
                <div>{receiptData.student.name}</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Programme:</div>
                <div>{receiptData.student.program}</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Description:</div>
                <div>{receiptData.fee.description}</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Montant payé:</div>
                <div>{receiptData.fee.amount.toFixed(2)} MGA</div>
              </div>
              <div className="receipt-row">
                <div className="receipt-label">Mode de paiement:</div>
                <div>Carte bancaire</div>
              </div>
            </div>
            <div className="receipt-footer">
              <p>Merci pour votre confiance !</p>
              <p>Ce reçu est une preuve de paiement valide.</p>
            </div>
          </div>
          <div className="receipt-actions">
            <button onClick={generatePDF} className="btn btn-success">
              Télécharger en PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiptGenerator;