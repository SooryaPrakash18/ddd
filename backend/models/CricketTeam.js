const mongoose = require('mongoose');

const cricketTeamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  coach: {
    type: String,
    required: true,
    trim: true,
  },
  captain: {
    type: String,
    required: true,
    trim: true,
  },
});

module.exports = mongoose.model('CricketTeam', cricketTeamSchema);