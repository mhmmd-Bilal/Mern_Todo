import express from "express";

const routes = express.Router();

import {
  getTodoById,
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";

// http://localhost:4000/api/todosq
routes.get("/", getTodos);

// http://localhost:4000/api/todos/create
routes.post("/create", createTodo);

// http://localhost:4000/api/todos/74632746934783
routes.get("/:id", getTodoById);

routes.patch("/update", updateTodo);

routes.delete("/delete",deleteTodo)

export default routes;
