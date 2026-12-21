import express from "express";
import { loginUser, logoutUser, registerUser } from "../controllers/userController.js";

const userRoutes = express.Router();

userRoutes.post("/", registerUser);

userRoutes.post("/auth", loginUser);

userRoutes.post("/logout",logoutUser)

export default userRoutes;
