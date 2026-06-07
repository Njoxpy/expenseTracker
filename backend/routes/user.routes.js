const express = require("express");
const router = express.Router();

// login
router.post("/signin", (req, res) => {
  res.status(201).json({ message: "Login sucesfuly" });
});

//
router.post("/signup", (req, res) => {
  res.status(201).json({ message: "sign up" });
});

module.exports = router;
