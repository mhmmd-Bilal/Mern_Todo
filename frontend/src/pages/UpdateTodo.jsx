import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UpdateTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Update Todo</h1>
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
