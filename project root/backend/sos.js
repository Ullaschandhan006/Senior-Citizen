const express = require("express");
const router = express.Router();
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

router.post("/", verifyToken, (req, res) => {
  // In a real app, this could send an email, SMS, or alert to caregivers
  console.log(`SOS Alert from user ${req.user.username} (ID: ${req.user.id})`);
  res.json({ message: "SOS alert sent. Help is on the way!" });
});

module.exports = router;