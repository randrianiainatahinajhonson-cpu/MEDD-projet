// backend/src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const multer = require('multer');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// Middlewares de base
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================
// ROUTE DE TEST
// ============================================
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API MEDD fonctionne' });
});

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

// Employee routes
const employeeRoutes = require('./routes/employeeRoutes');
app.use('/api/employees', employeeRoutes);

// ============================================
// GESTION DES ERREURS
// ============================================

// Route 404 (must come after all valid routes)
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: `Route non trouvée: ${req.originalUrl}` 
  });
});

// Multer-specific error handler, then fall through to generic handler
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ success: false, message: err.message });
  }
  if (/non supporté|trop volumineux/i.test(err.message || '')) {
    return res.status(400).json({ success: false, message: err.message });
  }
  next(err);
});

// Generic error handler
app.use(errorHandler);

module.exports = app;