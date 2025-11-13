const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String, // "India" or "World"
    enum: ['India', 'World'],
    required: true
  }
},{ timestamps: true })

module.exports = mongoose.model("destination", DestinationSchema);