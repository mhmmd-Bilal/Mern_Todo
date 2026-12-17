import React, { useState } from "react";
import backendApi from "../axios";
import { useNavigate } from "react-router-dom";

function CreateTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await backendApi.post("/create", { title, description });

      navigate("/");
    } catch (error) {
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
