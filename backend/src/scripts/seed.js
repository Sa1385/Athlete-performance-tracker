const mongoose = require('mongoose');
const User = require('../models/User');
const Workout = require('../models/Workout');

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/athlete-tracker');
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Workout.deleteMany({});
        console.log('Cleared existing data');

        // Create sample users
        const athlete1 = await User.create({
            name: 'John Runner',
            email: 'john@example.com',
            password: 'password123',
            role: 'ATHLETE',
        });

        const athlete2 = await User.create({
            name: 'Sarah Cyclist',
            email: 'sarah@example.com',
            password: 'password123',
            role: 'ATHLETE',
        });

        const coach = await User.create({
            name: 'Coach Mike',
            email: 'coach@example.com',
            password: 'password123',
            role: 'COACH',
        });

        console.log('Created sample users');

        // Create sample workouts for athlete1
        const workoutTypes = ['Running', 'Cycling', 'Gym', 'Swimming', 'Yoga', 'HIIT'];
        const today = new Date();

        for (let i = 0; i < 20; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);

            const type = workoutTypes[Math.floor(Math.random() * workoutTypes.length)];
            const duration = Math.floor(Math.random() * 90) + 20;
            const distance = type === 'Running' || type === 'Cycling' ? Math.random() * 20 + 2 : 0;
            const calories = Math.floor(duration * 8 + Math.random() * 100);

            await Workout.create({
                user: athlete1._id,
                type,
                durationMinutes: duration,
                distanceKm: parseFloat(distance.toFixed(2)),
                caloriesBurned: calories,
                notes: `${type} session - felt great!`,
                date,
            });
        }

        // Create some workouts for athlete2
        for (let i = 0; i < 10; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i * 2);

            await Workout.create({
                user: athlete2._id,
                type: 'Cycling',
                durationMinutes: Math.floor(Math.random() * 60) + 30,
                distanceKm: parseFloat((Math.random() * 30 + 10).toFixed(2)),
                caloriesBurned: Math.floor(Math.random() * 500) + 300,
                notes: 'Morning ride',
                date,
            });
        }

        console.log('Created sample workouts');
        console.log('Seeding complete!');
        console.log('---');
        console.log('Sample login credentials:');
        console.log('Athlete: john@example.com / password123');
        console.log('Athlete: sarah@example.com / password123');
        console.log('Coach: coach@example.com / password123');

        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();
