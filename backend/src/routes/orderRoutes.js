const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/orderController');
const { optionalAuthenticateToken } = require('../middlewares/authMiddleware');

router.post('/', optionalAuthenticateToken, createOrder);

module.exports = router;
