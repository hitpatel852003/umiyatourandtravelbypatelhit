const mongoose = require('mongoose');

const packeageDetilSchema = mongoose.Schema({
  package: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'package',
    required: true
  },
  image: {
    type: String,
    required : true
  },
  description: {
    type: String
  },
  itinerary: {
    type: [String] // e.g., ["Day 1: Arrival", "Day 2: City tour", ...]
  },
  inclusions: {
    type: [String] // e.g., ["Hotel", "Breakfast"]
  },
  exclusions: {
    type: [String] // e.g., ["Airfare"]
  },
  notes: {
    type: String
  }
}, { timestamps: true })

module.exports = mongoose.model('packageDetils', packeageDetilSchema);