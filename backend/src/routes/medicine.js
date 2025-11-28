const express = require('express');
const Medicine = require('../models/Medicine');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Add medicine schedule
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { kidId, medicineName, dose, unit, frequency, scheduleTime, startDate, endDate, reason } = req.body;

    const medicine = new Medicine({
      kidId,
      parentId: req.user.userId,
      medicineName,
      dose,
      unit,
      frequency,
      scheduleTime,
      startDate,
      endDate,
      reason,
    });

    await medicine.save();
    res.status(201).json({ message: 'Medicine schedule added', medicine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get medicines for a kid
router.get('/:kidId', authenticateToken, async (req, res) => {
  try {
    const medicines = await Medicine.find({ kidId: req.params.kidId }).sort({ createdAt: -1 });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark medicine as taken
router.put('/:medicineId/taken', authenticateToken, async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.medicineId,
      {
        taken: true,
        lastTakenDate: new Date(),
      },
      { new: true }
    );
    res.json({ message: 'Medicine marked as taken', medicine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete medicine
router.delete('/:medicineId', authenticateToken, async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.medicineId);
    res.json({ message: 'Medicine deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
