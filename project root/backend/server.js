const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./db");

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// Routes
app.use("/api/auth", require("./auth"));
app.use("/api/tasks", require("./tasks"));
app.use("/api/reminders", require("./reminders"));
app.use("/api/sos", require("./sos"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
