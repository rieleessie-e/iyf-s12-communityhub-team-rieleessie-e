const express = require('express');
const router = express.Router();

const postsRoutes = require('./posts');
const usersRoutes = require('./users');
const profileRoutes = require('./profile');

router.use('/posts', postsRoutes);
router.use('/users', usersRoutes);
router.use('/profile', profileRoutes);

router.use('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = router;
