const mongoose = require('mongoose');

const workoutSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        type: {
            type: String,
            required: [true, 'Please add a workout type'],
            enum: ['Running', 'Cycling', 'Gym', 'Swimming', 'Yoga', 'HIIT', 'Other'],
        },
        durationMinutes: {
            type: Number,
            required: [true, 'Please add duration in minutes'],
        },
        distanceKm: {
            type: Number,
            default: 0,
        },
        caloriesBurned: {
            type: Number,
            default: 0,
        },
        notes: {
            type: String,
        },
        date: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Workout', workoutSchema);
