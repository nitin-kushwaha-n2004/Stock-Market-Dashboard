const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  getProfile,
  getAllUsers,
  requestPasswordReset,
  resetPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.post('/signup', signup);
router.post('/login', login);
router.post('/forgot-password', requestPasswordReset);
router.post('/reset-password', resetPassword);
router.get('/profile', protect, getProfile);
router.get('/users', protect, admin, getAllUsers);

module.exports = router;
