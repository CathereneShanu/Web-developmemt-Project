const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const { getDonors, getDonor, addDonor, updateDonor, deleteDonor } = require('../controllers/donorController');

router.use(authenticateToken);
router.get('/', getDonors);
router.get('/:id', getDonor);
router.post('/', addDonor);
router.put('/:id', updateDonor);
router.delete('/:id', deleteDonor);

module.exports = router;
