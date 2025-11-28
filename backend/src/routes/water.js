const express = require('express');
const WaterTracker = require('../models/WaterTracker');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Add water intake
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { kidId, amount } = req.body;

    const waterRecord = new WaterTracker({
      kidId,
      parentId: req.user.userId,
      amount,
      date: new Date(),
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    });

    await waterRecord.save();
    res.status(201).json({ message: 'Water intake recorded', waterRecord });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get water intake for a kid (last 7 days)
router.get('/:kidId', authenticateToken, async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const waterRecords = await WaterTracker.find({
      kidId: req.params.kidId,
      date: { $gte: sevenDaysAgo },
    }).sort({ date: -1 });

    res.json(waterRecords);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete water record
router.delete('/:recordId', authenticateToken, async (req, res) => {
  try {
    await WaterTracker.findByIdAndDelete(req.params.recordId);
    res.json({ message: 'Water record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
