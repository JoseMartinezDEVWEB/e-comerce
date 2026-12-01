const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');

/**
 * @route POST /api/auth/register-owner
 * @description Ruta para el registro de nuevos dueños (solo ADMIN).
 */
router.post('/register-owner', authenticateToken, authorizeRoles('ADMIN'), authController.registerOwner);

/**
 * @route POST /api/auth/register
 * @description Ruta para el registro de nuevos usuarios.
 */
router.post('/register', authController.register);

/**
 * @route POST /api/auth/login
 * @description Ruta para el inicio de sesión.
 */
router.post('/login', authController.login);

module.exports = router;
