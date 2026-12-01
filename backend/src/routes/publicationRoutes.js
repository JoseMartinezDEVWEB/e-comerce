const express = require('express');
const router = express.Router();
const publicationController = require('../controllers/publicationController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');

/**
 * @route GET /api/publications
 */
router.get('/', publicationController.getPublications);

/**
 * @route POST /api/publications
 */
router.post('/', authenticateToken, authorizeRoles('ADMIN', 'OWNER'), publicationController.createPublication);

module.exports = router;
