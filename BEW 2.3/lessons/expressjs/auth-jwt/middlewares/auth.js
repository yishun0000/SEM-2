const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) {
      throw new Error("No user found");
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ error: "Not authorized" });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findById(req, user);
    if (!user) {
      throw new Error("User not found");
    }
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
