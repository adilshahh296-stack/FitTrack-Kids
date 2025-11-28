const mongoose = require('mongoose');

const mealTrackerSchema = new mongoose.Schema(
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
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'snack'],
      required: true,
    },
    foodItems: {
      type: [String],
    },
    calories: {
      type: Number,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    time: {
      type: String,
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MealTracker', mealTrackerSchema);
