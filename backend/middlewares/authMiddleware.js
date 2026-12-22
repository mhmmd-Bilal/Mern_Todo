import Users from "../models/userModel.js";
import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";

// Runs BEFORE protected routes. Reads the JWT cookie, finds the user,
// and puts it on req.user so controllers know who is asking.
const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.todoToken;

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }

  try {
    const decoded = jwt.verify(token, "key");
    const user = await Users.findById(decoded.userId).select("-password");
    req.user = user
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token failed");
  }

  // Token was valid but the user was deleted.
  if (!req.user) {
    res.status(401);
    throw new Error("Not authorized, user not found");
  }

  next();
});

export { protect };
