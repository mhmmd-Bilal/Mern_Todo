import Users from "../models/userModel.js";
import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  const token = req.cookies?.todoToken;

  if (!token) {
    return res.status(401).json({ message: "token not found" });
  }

  try {
    const decoded = jwt.verify(token, "key");
    const user = await Users.findById(decoded.userId).select("-password");

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({ message: "token not valid" });
  }
};

export { protect };
