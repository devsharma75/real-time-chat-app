const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all users except self
router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.id } }, 'username _id');
    res.json(users);
  } catch (e) {
    res.status(500).json({ message: 'Failed' });
  }
});

module.exports = router;
