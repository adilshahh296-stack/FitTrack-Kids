const mongoose = require('mongoose');

const waterTrackerSchema = new mongoose.Schema(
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
    amount: {
      type: Number, // in ml
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    time: {
      type: String, // HH:MM format
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WaterTracker', waterTrackerSchema);
