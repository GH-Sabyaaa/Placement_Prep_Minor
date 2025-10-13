const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  company: { type: String, required: true },
  experience: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Interview", interviewSchema);
