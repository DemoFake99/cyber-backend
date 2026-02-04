const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("Cybersecurity Simulation Backend (MySQL) Running");
});


app.post("/phishing-log", async (req, res) => {
  try {
    const { type, username } = req.body; // 'time' is no longer needed from the body

    const query = "INSERT INTO phishing_logs (attack_type, username_masked, event_time) VALUES (?, ?, NOW())";
    await pool.execute(query, [type, username]);

    res.json({ message: "Phishing event logged successfully" });
  } catch (err) {
    console.error("DB Error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/phishing-logs", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM phishing_logs ORDER BY event_time DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 MySQL Backend running on port ${PORT}`);
});