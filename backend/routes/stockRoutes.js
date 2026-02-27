const express = require('express');
const router = express.Router();
const { getStockQuote, getStockHistory, searchStock } = require('../controllers/stockController');
const { protect } = require('../middleware/authMiddleware');

router.get('/quote/:symbol', protect, getStockQuote);
router.get('/history/:symbol', protect, getStockHistory);
router.get('/search/:keyword', protect, searchStock);

module.exports = router;
