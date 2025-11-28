const express = require('express');
const Kid = require('../models/Kid');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all kids for a parent
router.get('/', authenticateToken, async (req, res) => {
  try {
    const kids = await Kid.find({ parentId: req.user.userId });
    res.json(kids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a specific kid
router.get('/:kidId', authenticateToken, async (req, res) => {
  try {
    const kid = await Kid.findById(req.params.kidId);
    if (!kid) {
      return res.status(404).json({ message: 'Kid not found' });
    }
    res.json(kid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new kid
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, dateOfBirth, gender, height, weight, image, bloodType, allergies } = req.body;

    const kid = new Kid({
      parentId: req.user.userId,
      name,
      dateOfBirth,
      gender,
      height,
      weight,
      image,
      bloodType,
      allergies,
    });

    await kid.save();
    res.status(201).json({ message: 'Kid added successfully', kid });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update kid
router.put('/:kidId', authenticateToken, async (req, res) => {
  try {
    const kid = await Kid.findByIdAndUpdate(req.params.kidId, req.body, { new: true });
    res.json({ message: 'Kid updated successfully', kid });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete kid
router.delete('/:kidId', authenticateToken, async (req, res) => {
  try {
    await Kid.findByIdAndDelete(req.params.kidId);
    res.json({ message: 'Kid deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
