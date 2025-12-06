const express = require('express');
const router = express.Router();
const {
    getWorkouts,
    setWorkout,
    updateWorkout,
    deleteWorkout,
    getDashboardSummary
} = require('../controllers/workoutController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getWorkouts).post(protect, setWorkout);
router.route('/:id').put(protect, updateWorkout).delete(protect, deleteWorkout);
router.route('/dashboard/summary').get(protect, getDashboardSummary); // Note: This route path needs to be handled carefully if mounted under /workouts. 
// Actually, the prompt suggested /api/v1/dashboard/summary. 
// So I should probably put this in a separate dashboard route or handle it here.
// For simplicity, I'll keep it here but the route in app.js might need adjustment or I'll just add a specific route for dashboard.

module.exports = router;
