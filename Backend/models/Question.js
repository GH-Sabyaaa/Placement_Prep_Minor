const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  status: { type: String, enum: ["solved", "unsolved"], default: "unsolved" },
});

module.exports = mongoose.model("Question", questionSchema);
