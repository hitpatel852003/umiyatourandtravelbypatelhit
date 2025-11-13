const mongoose = require('mongoose');

const packageDetailSchema = new mongoose.Schema({
  packageId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'package', 
    required: true 
  },
  image: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    trim: true 
  },
  itinerary: { 
    type: [String], 
    default: [] 
  }, // e.g., ["Day 1: Arrival", "Day 2: City tour"]
  inclusions: { 
    type: [String], 
    default: [] 
  }, // e.g., ["Hotel", "Breakfast"]
  exclusions: { 
    type: [String], 
    default: [] 
  }, // e.g., ["Airfare"]
  notes: { 
    type: String, 
    trim: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('packageDetails', packageDetailSchema);
