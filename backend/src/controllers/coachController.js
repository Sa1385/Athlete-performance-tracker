const User = require('../models/User');
const CoachAthlete = require('../models/CoachAthlete');
const Workout = require('../models/Workout');

// @desc    Assign an athlete to a coach
// @route   POST /api/v1/coaches/assign-athlete
// @access  Private (Coach only)
const assignAthlete = async (req, res) => {
    const { athleteEmail } = req.body;

    if (req.user.role !== 'COACH') {
        return res.status(403).json({ message: 'Only coaches can assign athletes' });
    }

    try {
        const athlete = await User.findOne({ email: athleteEmail, role: 'ATHLETE' });

        if (!athlete) {
            return res.status(404).json({ message: 'Athlete not found' });
        }

        // Check if already assigned
        const existingAssignment = await CoachAthlete.findOne({
            coach: req.user.id,
            athlete: athlete._id,
        });

        if (existingAssignment) {
            return res.status(400).json({ message: 'Athlete already assigned' });
        }

        const assignment = await CoachAthlete.create({
            coach: req.user.id,
            athlete: athlete._id,
        });

        res.status(201).json({
            message: 'Athlete assigned successfully',
            athlete: {
                _id: athlete._id,
                name: athlete.name,
                email: athlete.email,
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all athletes assigned to a coach
// @route   GET /api/v1/coaches/athletes
// @access  Private (Coach only)
const getAthletes = async (req, res) => {
    if (req.user.role !== 'COACH') {
        return res.status(403).json({ message: 'Only coaches can view assigned athletes' });
    }

    try {
        const assignments = await CoachAthlete.find({ coach: req.user.id }).populate(
            'athlete',
            'name email'
        );

        const athletes = assignments.map((a) => a.athlete);
        res.status(200).json(athletes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard summary for a specific athlete
// @route   GET /api/v1/coaches/athletes/:athleteId/dashboard
// @access  Private (Coach only)
const getAthleteDashboard = async (req, res) => {
    if (req.user.role !== 'COACH') {
        return res.status(403).json({ message: 'Only coaches can view athlete dashboards' });
    }

    const { athleteId } = req.params;

    try {
        // Verify the coach has access to this athlete
        const assignment = await CoachAthlete.findOne({
            coach: req.user.id,
            athlete: athleteId,
        });

        if (!assignment) {
            return res.status(403).json({ message: 'You are not authorized to view this athlete' });
        }

        const workouts = await Workout.find({ user: athleteId });

        const totalWorkouts = workouts.length;
        const totalDuration = workouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);
        const totalDistance = workouts.reduce((acc, curr) => acc + (curr.distanceKm || 0), 0);

        // Last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const recentWorkouts = workouts.filter((w) => new Date(w.date) >= sevenDaysAgo);
        const recentDuration = recentWorkouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);

        res.status(200).json({
            totalWorkouts,
            totalDuration,
            totalDistance,
            recentDuration,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    assignAthlete,
    getAthletes,
    getAthleteDashboard,
};
