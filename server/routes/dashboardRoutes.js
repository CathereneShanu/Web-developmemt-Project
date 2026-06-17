const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { statistics } = require('../controllers/dashboardController');

router.use(authenticateToken);
router.get('/statistics', statistics);

module.exports = router;
