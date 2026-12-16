/*
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API running");
});


module.exports = app;

*/

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    message: "Homelab Dashboard API is running",
    timestamp: new Date().toISOString(),
  });
});

module.exports = app;
