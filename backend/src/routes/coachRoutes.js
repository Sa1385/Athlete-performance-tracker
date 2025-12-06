const express = require('express');
const router = express.Router();
const {
    assignAthlete,
    getAthletes,
    getAthleteDashboard,
} = require('../controllers/coachController');
const { protect } = require('../middleware/authMiddleware');

router.post('/assign-athlete', protect, assignAthlete);
router.get('/athletes', protect, getAthletes);
router.get('/athletes/:athleteId/dashboard', protect, getAthleteDashboard);

module.exports = router;
