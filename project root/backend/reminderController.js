const Reminder = require("./Reminder");
const jwt = require("jsonwebtoken");

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Access denied" });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: "Invalid token" });
  }
};

exports.getReminders = [verifyToken, async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.user.id });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}];

exports.createReminder = [verifyToken, async (req, res) => {
  try {
    const { title, description, reminderTime, recurring, interval } = req.body;
    const reminder = await Reminder.create({
      user: req.user.id,
      title,
      description,
      reminderTime,
      recurring,
      interval
    });
    res.json({ message: "Reminder created", reminder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}];

exports.updateReminder = [verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const reminder = await Reminder.findOneAndUpdate(
      { _id: id, user: req.user.id },
      updates,
      { new: true }
    );
    if (!reminder) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder updated", reminder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}];

exports.deleteReminder = [verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const reminder = await Reminder.findOneAndDelete({ _id: id, user: req.user.id });
    if (!reminder) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}];