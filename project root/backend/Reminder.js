const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String },
  reminderTime: { type: Date, required: true },
  recurring: { type: Boolean, default: false },
  interval: { type: String, enum: ["daily", "weekly", "monthly"] }, // if recurring
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Reminder", ReminderSchema);