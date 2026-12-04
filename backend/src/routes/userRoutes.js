const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getMe,
  updateMe,
  getUserPosts
} = require('../controllers/userController');
const router = express.Router();
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);
router.get('/:id/posts', getUserPosts);
module.exports = router;
