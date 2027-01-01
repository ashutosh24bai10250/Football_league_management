const express = require('express');
const router = express.Router();
const { createCoach, getCoaches, getCoachById, updateCoach, deleteCoach } = require('../controllers/coachController');

router.post('/', createCoach);
router.get('/', getCoaches);
router.get('/:id', getCoachById);
router.put('/:id', updateCoach);
router.delete('/:id', deleteCoach);

module.exports = router;