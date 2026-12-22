import Users from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";

// POST /api/users -> create a new account
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await Users.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Never save the plain password: hash it first.
  const salt = await bcrypt.genSalt(10);
  const encryptedPassword = await bcrypt.hash(password, salt);

  const user = await Users.create({
    name,
    email,
    password: encryptedPassword,
  });

  // Send back only safe fields (not the password hash).
  res.status(201).json({ name: user.name, email: user.email, id: user._id });
});

// POST /api/users/auth -> log in, put the JWT in a cookie
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await Users.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign({ userId: user._id }, "key", { expiresIn: "30d" });

  // httpOnly = JavaScript in the browser can't read the cookie (safer).
  res.cookie("todoToken", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.json({
    message: "Login Success",
    data: {
      name: user.name,
      email: user.email,
      id: user._id,
    },
  });
});

// POST /api/users/logout -> clear the cookie
const logoutUser = (req, res) => {
  res.cookie("todoToken", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.json({ message: "logout success" });
};

export { registerUser, loginUser, logoutUser };
