const mongoose = require('mongoose');

const kidSchema = new mongoose.Schema(
  {
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    age: {
      type: Number,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
    height: {
      type: Number, // in cm
    },
    weight: {
      type: Number, // in kg
    },
    image: {
      type: String, // URL or base64
    },
    bloodType: {
      type: String,
    },
    allergies: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Kid', kidSchema);
