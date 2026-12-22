import Todos from "../models/todoModel.js";
import asyncHandler from "express-async-handler";

// asyncHandler = if anything inside throws, the error goes to errorHandler
// automatically, so we don't need try/catch in every controller.
// req.user comes from the "protect" middleware (the logged-in user).

// GET /api/todos -> only the logged-in user's todos
const getTodos = asyncHandler(async (req, res) => {
  const todos = await Todos.find({user : req.user._id});
  res.json(todos);
});

// POST /api/todos/create
const createTodo = asyncHandler(async (req, res) => {
  const todo = await Todos.create({
    user: req.user._id,
    title: req.body.title,
    description: req.body.description,
  });

  res.status(201).json(todo);
});

// GET /api/todos/:id -> searching by _id AND user stops people reading other users' todos
const getTodoById = asyncHandler(async (req, res) => {
  const todo = await Todos.findOne({ _id: req.params.id, user: req.user._id });

  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }

  res.json(todo);
});

// PATCH /api/todos/update
const updateTodo = asyncHandler(async (req, res) => {
  const { title, description, isCompleted, id } = req.body;

  const todo = await Todos.findOneAndUpdate(
    { _id: id, user: req.user._id },
    { title, description, isCompleted },
  );

  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }

  res.json({ message: "updated" });
});

// DELETE /api/todos/delete?id=...
const deleteTodo = asyncHandler(async (req, res) => {
  const todo = await Todos.findOneAndDelete({
    _id: req.query.id,
    user: req.user._id,
  });

  if (!todo) {
    res.status(404);
    throw new Error("Todo not found");
  }

  res.json({ message: "deleted" });
});

export { getTodos, getTodoById, createTodo, updateTodo, deleteTodo };
