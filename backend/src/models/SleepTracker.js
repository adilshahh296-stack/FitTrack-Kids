const mongoose = require('mongoose');

const sleepTrackerSchema = new mongoose.Schema(
  {
    kidId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Kid',
      required: true,
    },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bedTime: {
      type: Date,
      required: true,
    },
    wakeTime: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number, // in minutes
    },
    quality: {
      type: String,
      enum: ['poor', 'fair', 'good', 'excellent'],
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SleepTracker', sleepTrackerSchema);
