
const express = require('express');
const router = express.Router();

const postsRoutes = require('./posts');
const usersRoutes = require('./users');

router.use('/posts', postsRoutes);
router.use('/users', usersRoutes);

router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'KaziConnect API is running'
    });
});

module.exports = router;
