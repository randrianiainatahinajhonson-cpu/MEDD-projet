// backend/server.js
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const app = require('./src/app');
const { sequelize, testConnection } = require('./src/config/database');
const logger = require('./src/config/logger');

const PORT = process.env.PORT || 5000;

// Créer les dossiers d'upload
const uploadDirs = [
  path.join(__dirname, 'src/uploads'),
  path.join(__dirname, 'src/uploads/certificates'),
  path.join(__dirname, 'src/uploads/temp')
];

uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Dossier créé: ${dir}`);
  }
});

const startServer = async () => {
  try {
    console.log('🔄 Connexion à la base de données...');
    await testConnection();
    console.log('✅ Connexion à la base de données établie');
    
    // ✅ Désactiver les contraintes FK temporairement
    console.log('🔄 Désactivation des contraintes FK...');
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
    
    console.log('🔄 Synchronisation des modèles...');
    await sequelize.sync({ alter: true });
    console.log('✅ Base de données synchronisée');
    
    // ✅ Réactiver les contraintes FK
    console.log('🔄 Réactivation des contraintes FK...');
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

    // ✅ Démarrer le serveur
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
      console.log(`📁 Certificats: src/uploads/certificates`);
      console.log(`✅ API disponible sur http://localhost:${PORT}/api`);
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    logger.error('❌ Failed to start server:', error);
    
    // Réactiver les contraintes en cas d'erreur
    try {
      await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
    } catch (fkError) {
      logger.error('Failed to re-enable foreign key checks:', fkError);
      console.error('❌ CRITICAL: Could not re-enable FOREIGN_KEY_CHECKS:', fkError.message);
    }
    
    process.exit(1);
  }
};

startServer();