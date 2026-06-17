const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { getInventory, getInventoryByGroup, addInventory, updateInventory, deleteInventory } = require('../controllers/inventoryController');

router.use(authenticateToken);
router.get('/', getInventory);
router.get('/group/:bloodGroup', getInventoryByGroup);
router.post('/', addInventory);
router.put('/:id', updateInventory);
router.delete('/:id', deleteInventory);

module.exports = router;
