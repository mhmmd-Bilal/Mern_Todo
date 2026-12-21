// ============================================================
// CreateTodo.jsx  ->  A form to make a NEW todo.
// Type a title + description, press Create, go back home.
// ============================================================
import React, { useState } from "react";
// useNavigate = a hook that lets us change the page from code.
import { useNavigate } from "react-router-dom";
import { useCreateTodoMutation } from "../slices/todoApiSlice";

function CreateTodo() {
  // useState = a box that stores a value. When it changes, the page redraws.
  // The inputs below read from these and write to them on every key press.
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  // A mutation hook does NOT run by itself. It gives us a function to call later.
  // createTodo({ title, description }) sends: POST /api/todos/create
  const [createTodo] = useCreateTodoMutation();

  // Runs when the form is submitted ("Create" button).
  const submitHandler = async (e) => {
    // Stop the browser's default form behaviour (reloading the whole page).
    e.preventDefault();
    try {
      // await = wait for the server to answer.
      // .unwrap() = return the real answer, or throw so catch() runs.
      await createTodo({ title, description }).unwrap();

      // No refetch() needed: "invalidatesTags" in todoApiSlice tells the
      // home page list that it is old, so it reloads itself.
      navigate("/");
    } catch (error) {
      // Print the error in the browser console (F12) so you can see what failed.
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>New Todo</h1>
        <button className="btn" onClick={() => navigate("/")}>
          ← Back
        </button>
      </div>

      <form className="form card" onSubmit={submitHandler}>
        <input
          className="field"
          type="text"
          placeholder="Title"
          aria-label="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="field"
          placeholder="Description"
          aria-label="Description"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button className="btn btn-primary" type="submit">
          Create
        </button>
      </form>
    </div>
  );
}

export default CreateTodo;
