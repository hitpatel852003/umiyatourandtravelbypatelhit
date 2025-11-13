const mongoose = require("mongoose");

const servicewhatappinquirySchema = new mongoose.Schema({
  service: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ServiceWhatAppInquirySchema", servicewhatappinquirySchema);
