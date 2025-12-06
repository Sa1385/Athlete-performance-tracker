const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { protect } = require('./middleware/authMiddleware');
const { getDashboardSummary } = require('./controllers/workoutController');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/workouts', require('./routes/workoutRoutes'));
app.use('/api/v1/coaches', require('./routes/coachRoutes'));

// Dashboard route (separate from workouts resource)
app.get('/api/v1/dashboard/summary', protect, getDashboardSummary);


app.get('/', (req, res) => {
    res.send('Athlete Performance Tracker API is running');
});

module.exports = app;
