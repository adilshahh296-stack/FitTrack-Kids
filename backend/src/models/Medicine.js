const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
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
    medicineName: {
      type: String,
      required: true,
    },
    dose: {
      type: String,
      required: true,
    },
    unit: {
      type: String, // mg, ml, tablet, etc.
    },
    frequency: {
      type: String, // daily, twice daily, weekly, etc.
    },
    scheduleTime: {
      type: [String], // Array of times in HH:MM format
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    reason: {
      type: String,
    },
    sideEffects: {
      type: String,
    },
    taken: {
      type: Boolean,
      default: false,
    },
    lastTakenDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);
