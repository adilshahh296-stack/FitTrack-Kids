const express = require('express');
const SleepTracker = require('../models/SleepTracker');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Add sleep record
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { kidId, bedTime, wakeTime, quality, notes } = req.body;

    const bedTimeDate = new Date(bedTime);
    const wakeTimeDate = new Date(wakeTime);
    const duration = (wakeTimeDate - bedTimeDate) / (1000 * 60); // in minutes

    const sleepRecord = new SleepTracker({
      kidId,
      parentId: req.user.userId,
      bedTime: bedTimeDate,
      wakeTime: wakeTimeDate,
      duration,
      quality,
      notes,
    });

    await sleepRecord.save();
    res.status(201).json({ message: 'Sleep record added', sleepRecord });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get sleep records for a kid (last 30 days)
router.get('/:kidId', authenticateToken, async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const sleepRecords = await SleepTracker.find({
      kidId: req.params.kidId,
      bedTime: { $gte: thirtyDaysAgo },
    }).sort({ bedTime: -1 });

    res.json(sleepRecords);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update sleep record
router.put('/:recordId', authenticateToken, async (req, res) => {
  try {
    const sleepRecord = await SleepTracker.findByIdAndUpdate(req.params.recordId, req.body, {
      new: true,
    });
    res.json({ message: 'Sleep record updated', sleepRecord });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
