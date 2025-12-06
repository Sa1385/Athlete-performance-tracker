const Workout = require('../models/Workout');

// @desc    Get workouts
// @route   GET /api/v1/workouts
// @access  Private
const getWorkouts = async (req, res) => {
    const { from, to, type, page = 1, limit = 10 } = req.query;

    const query = { user: req.user.id };

    if (from && to) {
        query.date = { $gte: new Date(from), $lte: new Date(to) };
    }

    if (type) {
        query.type = type;
    }

    try {
        const workouts = await Workout.find(query)
            .sort({ date: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const count = await Workout.countDocuments(query);

        res.status(200).json({
            workouts,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Set workout
// @route   POST /api/v1/workouts
// @access  Private
const setWorkout = async (req, res) => {
    if (!req.body.type || !req.body.durationMinutes) {
        res.status(400).json({ message: 'Please add type and duration' });
        return;
    }

    try {
        const workout = await Workout.create({
            user: req.user.id,
            type: req.body.type,
            durationMinutes: req.body.durationMinutes,
            distanceKm: req.body.distanceKm,
            caloriesBurned: req.body.caloriesBurned,
            notes: req.body.notes,
            date: req.body.date || Date.now(),
        });

        res.status(200).json(workout);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update workout
// @route   PUT /api/v1/workouts/:id
// @access  Private
const updateWorkout = async (req, res) => {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
        res.status(400).json({ message: 'Workout not found' });
        return;
    }

    // Check for user
    if (!req.user) {
        res.status(401).json({ message: 'User not found' });
        return;
    }

    // Make sure the logged in user matches the workout user
    if (workout.user.toString() !== req.user.id) {
        res.status(401).json({ message: 'User not authorized' });
        return;
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
        }
    );

    res.status(200).json(updatedWorkout);
};

// @desc    Delete workout
// @route   DELETE /api/v1/workouts/:id
// @access  Private
const deleteWorkout = async (req, res) => {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
        res.status(400).json({ message: 'Workout not found' });
        return;
    }

    // Check for user
    if (!req.user) {
        res.status(401).json({ message: 'User not found' });
        return;
    }

    // Make sure the logged in user matches the workout user
    if (workout.user.toString() !== req.user.id) {
        res.status(401).json({ message: 'User not authorized' });
        return;
    }

    await workout.deleteOne();

    res.status(200).json({ id: req.params.id });
};

// @desc    Get dashboard summary
// @route   GET /api/v1/dashboard/summary
// @access  Private
const getDashboardSummary = async (req, res) => {
    try {
        const workouts = await Workout.find({ user: req.user.id });

        const totalWorkouts = workouts.length;
        const totalDuration = workouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);
        const totalDistance = workouts.reduce((acc, curr) => acc + (curr.distanceKm || 0), 0);

        // Last 7 days stats
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const recentWorkouts = workouts.filter(w => new Date(w.date) >= sevenDaysAgo);
        const recentDuration = recentWorkouts.reduce((acc, curr) => acc + curr.durationMinutes, 0);

        res.status(200).json({
            totalWorkouts,
            totalDuration,
            totalDistance,
            recentDuration
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getWorkouts,
    setWorkout,
    updateWorkout,
    deleteWorkout,
    getDashboardSummary
};
