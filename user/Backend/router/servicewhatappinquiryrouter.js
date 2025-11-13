const express = require("express");
const router = express.Router();
const Inquiry = require("../model/servicewhatappinquiry");

router.post("/new", async (req, res) => {
  const { service } = req.body;
  try {
    const newInquiry = new Inquiry({ service });
    await newInquiry.save();
    res.status(201).json({ message: "Inquiry saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save inquiry" });
  }
});

module.exports = router;
