const express = require('express');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Health check (important for K8s)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

module.exports = app;

