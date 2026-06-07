const express = require("express");
const { Signin, Signup } = require("../controllers/user.controller");
const router = express.Router();

// login
router.post("/signin", Signin);

//
router.post("/signup", Signup);

module.exports = router;
