// backend/src/controllers/authController.js
const jwt = require('jsonwebtoken');
const { User, Employee } = require('../models');
const logger = require('../config/logger');

const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      role: user.role, 
      employee_id: user.employee_id 
    },
    process.env.JWT_SECRET || 'medd_secret_key_2026',
    { expiresIn: process.env.JWT_EXPIRE || '24h' }
  );
};

// ============================================
// REGISTER
// ============================================
const register = async (req, res) => {
  try {
    const { email, password, role, employee_id, full_name } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cet email est déjà utilisé' 
      });
    }

    // Vérifier si l'employé existe
    if (employee_id) {
      const employee = await Employee.findByPk(employee_id);
      if (!employee) {
        return res.status(404).json({ 
          success: false, 
          message: 'Employé non trouvé' 
        });
      }
    }

    // Créer l'utilisateur
    const user = await User.create({
      email,
      password,
      role: role || 'user',
      employee_id: employee_id || null
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        employee_id: user.employee_id,
        token
      }
    });
  } catch (error) {
    logger.error('❌ Register error:', error);
    console.error('❌ Register error:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        success: false, 
        message: error.errors.map(e => e.message).join(', ') 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Erreur lors de l\'inscription' 
    });
  }
};

// ============================================
// LOGIN
// ============================================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔐 Tentative de connexion:', email);

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email et mot de passe requis' 
      });
    }

    // Rechercher l'utilisateur
    const user = await User.findOne({
      where: { email, is_active: true },
      include: [{ 
        model: Employee, 
        as: 'employee',
        attributes: ['id', 'im', 'full_name', 'fonction', 'direction']
      }]
    });

    if (!user) {
      console.log('❌ Utilisateur non trouvé:', email);
      return res.status(401).json({ 
        success: false, 
        message: 'Email ou mot de passe incorrect' 
      });
    }

    console.log('✅ Utilisateur trouvé:', user.email);
    console.log('🔐 Vérification du mot de passe...');

    // Vérifier le mot de passe
    const isValid = await user.comparePassword(password);
    console.log('🔐 Mot de passe valide ?', isValid);

    if (!isValid) {
      console.log('❌ Mot de passe incorrect');
      return res.status(401).json({ 
        success: false, 
        message: 'Email ou mot de passe incorrect' 
      });
    }

    // Mettre à jour la dernière connexion
    await user.update({ 
      last_login: new Date()
    });

    const token = generateToken(user);

    console.log('✅ Connexion réussie pour:', email);

    res.json({
      success: true,
      message: 'Connexion réussie',
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        employee_id: user.employee_id,
        employee: user.employee ? {
          id: user.employee.id,
          im: user.employee.im,
          full_name: user.employee.full_name,
          fonction: user.employee.fonction,
          direction: user.employee.direction
        } : null,
        token
      }
    });
  } catch (error) {
    logger.error('❌ Login error:', error);
    console.error('❌ Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Erreur lors de la connexion' 
    });
  }
};

// ============================================
// GET CURRENT USER (me)
// ============================================
const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ 
        model: Employee, 
        as: 'employee',
        attributes: ['id', 'im', 'full_name', 'fonction', 'direction', 'corps', 'categorie', 'grade']
      }],
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Utilisateur non trouvé' 
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    logger.error('❌ Get me error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la récupération des informations' 
    });
  }
};

// ============================================
// LOGOUT
// ============================================
const logout = async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Déconnexion réussie'
    });
  } catch (error) {
    logger.error('❌ Logout error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la déconnexion' 
    });
  }
};

// ============================================
// CHANGE PASSWORD
// ============================================
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Mot de passe actuel et nouveau mot de passe requis' 
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Le nouveau mot de passe doit contenir au moins 6 caractères' 
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Utilisateur non trouvé' 
      });
    }

    const isValid = await user.comparePassword(currentPassword);
    if (!isValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Mot de passe actuel incorrect' 
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe modifié avec succès'
    });
  } catch (error) {
    logger.error('❌ Change password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors du changement de mot de passe' 
    });
  }
};

// ============================================
// REFRESH TOKEN
// ============================================
const refreshToken = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Utilisateur non trouvé' 
      });
    }

    const token = generateToken(user);

    res.json({
      success: true,
      data: { token }
    });
  } catch (error) {
    logger.error('❌ Refresh token error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors du rafraîchissement du token' 
    });
  }
};

// ============================================
// FORGOT PASSWORD
// ============================================
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email requis' 
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.json({
        success: true,
        message: 'Si cet email existe, un lien de réinitialisation a été envoyé'
      });
    }

    // Ici vous enverriez un email avec un token de réinitialisation
    // Pour l'instant, on simule

    res.json({
      success: true,
      message: 'Si cet email existe, un lien de réinitialisation a été envoyé'
    });
  } catch (error) {
    logger.error('❌ Forgot password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la demande de réinitialisation' 
    });
  }
};

// ============================================
// RESET PASSWORD
// ============================================
const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Token et nouveau mot de passe requis' 
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Le mot de passe doit contenir au moins 6 caractères' 
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'medd_secret_key_2026');
    } catch (error) {
      return res.status(400).json({ 
        success: false, 
        message: 'Token invalide ou expiré' 
      });
    }

    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Utilisateur non trouvé' 
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe réinitialisé avec succès'
    });
  } catch (error) {
    logger.error('❌ Reset password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la réinitialisation du mot de passe' 
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
  logout,
  changePassword,
  refreshToken,
  forgotPassword,
  resetPassword
};