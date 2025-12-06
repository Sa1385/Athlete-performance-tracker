const mongoose = require('mongoose');

const coachAthleteSchema = mongoose.Schema(
    {
        coach: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        athlete: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

// Ensure a coach can only have one assignment per athlete
coachAthleteSchema.index({ coach: 1, athlete: 1 }, { unique: true });

module.exports = mongoose.model('CoachAthlete', coachAthleteSchema);
