// backend/src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Middlewares de base
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================
// ROUTES
// ============================================

// Auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Dashboard routes
const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/api/dashboard', dashboardRoutes);

// Leave routes
const leaveRoutes = require('./routes/leaveRoutes');
app.use('/api/leaves', leaveRoutes);

// Document routes
const documentRoutes = require('./routes/documentRoutes');
app.use('/api/documents', documentRoutes);

// ✅ EMPLOYEE ROUTES (AJOUTER ICI)
const employeeRoutes = require('./routes/employeeRoutes');
app.use('/api/employees', employeeRoutes);


const multer = require('multer');

app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);

  if (err instanceof multer.MulterError || /non supporté|trop volumineux/i.test(err.message || '')) {
    return res.status(400).json({ success: false, message: err.message });
  }

  res.status(500).json({ success: false, message: 'Erreur interne du serveur' });
});

// ============================================
// ROUTE DE TEST
// ============================================
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API MEDD fonctionne' });
});

// ============================================
// GESTION DES ERREURS
// ============================================

// Route 404
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: `Route non trouvée: ${req.originalUrl}` 
  });
});

// Gestionnaire d'erreurs
app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Erreur interne du serveur' 
  });
});

module.exports = app;