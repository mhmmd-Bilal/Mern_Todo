import express from "express";

const routes = express.Router();

import {
  getTodoById,
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";
import { protect } from "../middlewares/authMiddleware.js";

// http://localhost:4000/api/todos
routes.get("/", protect, getTodos);

// http://localhost:4000/api/todos/create
routes.post("/create", protect, createTodo);

// http://localhost:4000/api/todos/74632746934783
routes.get("/:id", protect, getTodoById);

routes.patch("/update", protect, updateTodo);

routes.delete("/delete", protect, deleteTodo);

export default routes;
