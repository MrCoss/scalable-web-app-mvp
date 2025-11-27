import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.warn("❌ No Auth Header Found");
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      console.warn("❌ Token missing after split");
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("🔐 Decoded token:", decoded);

    const userId = decoded.id || decoded._id;
    req.user = await User.findById(userId).select("-password");

    if (!req.user) {
      console.warn("❌ Token decoded but user not found in DB");
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (err) {
    console.error("🔥 Auth middleware error:", err.message);
    return res.status(401).json({ message: "Token failed or expired" });
  }
};
