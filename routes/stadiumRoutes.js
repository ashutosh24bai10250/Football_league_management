const express = require('express');
const router = express.Router();
const { createStadium, getStadiums, getStadiumById, updateStadium, deleteStadium } = require('../controllers/stadiumController');

router.post('/', createStadium);
router.get('/', getStadiums);
router.get('/:id', getStadiumById);
router.put('/:id', updateStadium);
router.delete('/:id', deleteStadium);

module.exports = router;