// ============================================================
// UpdateTodo.jsx  ->  Edit ONE todo.
// Steps: 1) read the id from the URL  2) load that todo
//        3) fill the form with its old values  4) save changes
// ============================================================
import React, { useEffect, useState } from "react";
// useParams = reads values from the URL. Route is "/update/:id", so we get { id }.
import { useNavigate,useParams } from "react-router-dom";
import { useGetTodoByIdQuery, useUpdateTodoMutation } from "../slices/todoApiSlice";

function UpdateTodo() {

  // URL /update/6650abc...  ->  id = "6650abc..."
  const {id} = useParams()

  // useState = a box that stores a value. When it changes, the page redraws.
  // [value, setValue] -> read with "title", change with setTitle("new text").
  // They start empty; useEffect below fills them once the todo loads.
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const navigate = useNavigate();

  // A query hook runs BY ITSELF when the page opens.
  // We pass the id, so it sends: GET /api/todos/<id>
  // data = the one todo object (undefined until the server answers). Renamed to "todo".
  const { data: todo } = useGetTodoByIdQuery(id);

  // A mutation hook gives a function to call LATER (on submit).
  // updateTodo({...}) sends: PATCH /api/todos/update with the data in the body.
  const [updateTodo] = useUpdateTodoMutation();

  // useEffect(fn, [todo]) = run fn every time "todo" changes.
  // At first todo is undefined (still loading) -> the "if" skips.
  // When the server answers, todo has data -> copy it into the form boxes.
  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
      // ?? false = if isCompleted is missing (null/undefined), use false instead.
      setIsCompleted(todo.isCompleted ?? false);
    }
  }, [todo]);

  // Runs when the form is submitted ("Save Changes" button).
  const submitHandler = async (e) => {
    // Stop the browser's default form behaviour (reloading the whole page).
    e.preventDefault();
    try {
      // Send the new values. The backend finds the todo using "id" from the body.
      // .unwrap() = return the real answer, or throw so catch() runs.
      await updateTodo({ id, title, description, isCompleted }).unwrap();
      // Go back to the home page. The list there reloads itself (tags).
      navigate("/");
    } catch (error) {
      // Print the error in the browser console (F12) so you can see what failed.
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Update Todo</h1>
        <button className="btn" onClick={() => navigate("/")}>
          ← Back
        </button>
      </div>

      {/* onSubmit = call submitHandler when the form is sent (button click or Enter key). */}
      <form className="form card" onSubmit={submitHandler}>
        {/* "Controlled input": value comes from state, onChange writes the new text back to state. */}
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

        {/* Checkbox uses "checked" (true/false) instead of "value", and e.target.checked to read it. */}
        <label className="checkbox">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
          />
          Completed
        </label>

        <button className="btn btn-primary" type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default UpdateTodo;
