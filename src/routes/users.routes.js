const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const User = require("../models/User");

router.get("/me", auth, async (req, res) => {
  const u = await User.findById(req.user._id).select("-password");
  res.json(u);
});

module.exports = router;
