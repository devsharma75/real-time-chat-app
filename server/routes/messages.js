const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get messages between logged in user and :userId
router.get('/with/:userId', auth, async (req, res) => {
  try {
    const me = req.user.id;
    const other = req.params.userId;
    const messages = await Message.find({
      $or: [
        { from: me, to: other },
        { from: other, to: me }
      ]
    }).sort('createdAt');
    res.json(messages);
  } catch (e) {
    res.status(500).json({ message: 'Failed to load messages' });
  }
});

module.exports = router;
