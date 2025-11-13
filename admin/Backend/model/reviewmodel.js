const mongoose = require('mongoose');

const reviewschem = mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  image: { type: String, required: true },
  avatar: { type: String, required: true },
  review: { type: String, required: true },
  rating: { type: Number, required: true }
})

module.exports = mongoose.model("review", reviewschem)