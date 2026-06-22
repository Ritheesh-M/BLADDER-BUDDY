const express = require("express");
const router = express.Router();

let cycles = [];

// Add cycle
router.post("/add", (req, res) => {
  const cycle = req.body;
  cycles.push(cycle);
  res.json({ message: "Cycle added", cycle });
});

// Get cycles
router.get("/history", (req, res) => {
  res.json(cycles);
});

module.exports = router;