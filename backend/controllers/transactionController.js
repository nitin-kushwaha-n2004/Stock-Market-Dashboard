const Transaction = require('../models/Transaction');
const User = require('../models/User');

// @desc  Submit buy/sell request
// @route POST /api/transactions
const createTransaction = async (req, res) => {
  const { symbol, type, quantity, price } = req.body;
  try {
    const user = await User.findById(req.user.id);
    const transaction = await Transaction.create({
      user: req.user.id,
      userName: user.name,
      symbol,
      type,
      quantity,
      price,
      status: 'pending',
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get user's transaction history
// @route GET /api/transactions/my
const getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get all transactions (admin)
// @route GET /api/transactions/all
const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Approve or reject transaction (admin)
// @route PUT /api/transactions/:id/status
const updateTransactionStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    transaction.status = status;
    await transaction.save();
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTransaction, getMyTransactions, getAllTransactions, updateTransactionStatus };
