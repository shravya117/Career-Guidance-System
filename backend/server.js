const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config(); // For loading environment variables

const app = express();
const port = process.env.PORT || 5001; // Use a different port number if 5000 is in use

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' })); // Configure CORS; default to allowing all origins
app.use(express.json()); // Parse JSON request bodies

// Connect to MongoDB using environment variable for connection string
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Define routes
app.get('/', (req, res) => {
  res.send('Welcome to the Career Guidance API');
});

// Example route for career path exploration
app.get('/api/career-paths', (req, res) => {
  res.json([
    { id: 1, name: 'Software Developer', description: 'Develop and maintain software applications.' },
    { id: 2, name: 'Data Scientist', description: 'Analyze and interpret complex data.' }
  ]);
});

// Example route for personality tests
app.post('/api/personality-test', (req, res) => {
  const { answers } = req.body;
  res.json({ result: 'Based on your answers, a suitable career path is Data Scientist.' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
