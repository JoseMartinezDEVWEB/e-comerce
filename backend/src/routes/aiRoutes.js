const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// Ruta principal para el chat de IA
router.post('/chat', aiController.processChat);

module.exports = router;
