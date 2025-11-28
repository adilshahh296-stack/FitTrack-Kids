const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const kidRoutes = require('./routes/kids');
const waterRoutes = require('./routes/water');
const sleepRoutes = require('./routes/sleep');
const medicineRoutes = require('./routes/medicine');
const notificationRoutes = require('./routes/notifications');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/kids', kidRoutes);
app.use('/api/health/water', waterRoutes);
app.use('/api/health/sleep', sleepRoutes);
app.use('/api/health/medicine', medicineRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
