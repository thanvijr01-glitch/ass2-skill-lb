const express = require('express');
const User = require('../models/User');
const { verifyToken, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Admin: Get all users
router.get('/', verifyToken, isAdmin, async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin: Delete any user
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});

// Student: View own profile
router.get('/me', verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
});

// Student: Update own profile
router.put('/me', verifyToken, async (req, res) => {
  const { name, email } = req.body;
  const updated = await User.findByIdAndUpdate(
    req.user.id, { name, email }, { new: true }
  ).select('-password');
  res.json(updated);
});

module.exports = router;