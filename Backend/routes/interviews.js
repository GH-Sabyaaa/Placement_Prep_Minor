const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");
const auth = require("../middleware/auth");

// Add interview experience
router.post("/", auth, async (req, res) => {
  try {
    const interview = new Interview(req.body);
    await interview.save();
    res.json(interview);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all experiences
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find().sort({ date: -1 });
    res.json(interviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
