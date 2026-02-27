const express = require('express');
const router = express.Router();
const { createTransaction, getMyTransactions, getAllTransactions, updateTransactionStatus } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.post('/', protect, createTransaction);
router.get('/my', protect, getMyTransactions);
router.get('/all', protect, admin, getAllTransactions);
router.put('/:id/status', protect, admin, updateTransactionStatus);

module.exports = router;
