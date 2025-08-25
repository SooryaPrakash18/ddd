const express = require('express');
const router = express.Router();
const CricketTeam = require('../models/CricketTeam');

// Get all teams
router.get('/', async (req, res) => {
  try {
    const teams = await CricketTeam.find();
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a team
router.post('/', async (req, res) => {
  try {
    const team = new CricketTeam(req.body);
    await team.save();
    res.status(201).json(team);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a team
router.put('/:id', async (req, res) => {
  try {
    const team = await CricketTeam.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }
    res.json(team);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a team
router.delete('/:id', async (req, res) => {
  try {
    const team = await CricketTeam.findByIdAndDelete(req.params.id);
    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }
    res.json({ message: 'Team deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;