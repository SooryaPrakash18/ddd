const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cricketTeamRoutes = require('./routes/cricketTeams');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Debug middleware
app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/mern-cricket', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err.message));

// Routes
app.use('/api/cricketTeams', cricketTeamRoutes);

// Test route
app.get('/api/test', (req, res) => res.send('API is working'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));