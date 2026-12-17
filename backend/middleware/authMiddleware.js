const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware to verify JWT token and attach the logged-in user to req.user
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Expect header format: "Bearer <token>"
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please log in first.",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify token using our JWT_SECRET from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from database without the password field
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Token is invalid.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please log in again.",
    });
  }
};

// Middleware to allow only Admin users to access certain routes
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Access denied. Admin privileges required.",
  });
};

module.exports = { protect, adminOnly };
