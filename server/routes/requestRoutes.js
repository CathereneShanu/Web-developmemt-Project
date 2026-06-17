const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { getRequests, getRequest, addRequest, updateRequest, deleteRequest } = require('../controllers/requestController');

router.use(authenticateToken);
router.get('/', getRequests);
router.get('/:id', getRequest);
router.post('/', addRequest);
router.put('/:id', updateRequest);
router.delete('/:id', deleteRequest);

module.exports = router;
