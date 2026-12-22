const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  console.log("Auth hit");
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded);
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
