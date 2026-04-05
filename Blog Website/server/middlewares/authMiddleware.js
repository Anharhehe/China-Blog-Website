const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header("x-auth-token");

    if (!token) {
      return res.status(401).json({ message: "Authorization denied" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user
    const user = await User.findById(decoded.id)
      .select("-password -__v");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Check user status
    if (user.status !== "active") {
      return res.status(403).json({ message: "Account is inactive" });
    }

    // Attach user to request
    req.user = user;
    next();

  } catch (error) {
    console.error("Authentication Error:", error);
    res.status(401).json({ 
      message: "Invalid token",
      error: error.message 
    });
  }
};

module.exports = authenticate;