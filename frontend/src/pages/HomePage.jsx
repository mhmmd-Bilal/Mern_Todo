import React, { useEffect, useState } from "react";
import backendApi from "../axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [todos, setTodos] = useState([]);

  const navigate = useNavigate();

  const getTodos = async () => {
    try {
      let data = await backendApi.get();

      setTodos(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const deleteHandler = async (id) => {
    try {
      await backendApi.delete("/delete", {
        params: { id },
      });
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Todos</h1>
        <button className="btn btn-primary" onClick={() => navigate("/create")}>
          + Create Todo
        </button>
      </div>
      

      {todos?.length === 0 && <p className="empty">No todos yet. Create one to get started.</p>}

      {todos?.map((todo) => (
        <div className="card" key={todo._id}>
          <h2>{todo.title}</h2>
          <p>{todo.description}</p>
          <div className="actions">
            <button className="btn" onClick={() => navigate(`/update/${todo._id}`)}>Update</button>
            <button className="btn btn-danger" onClick={() => deleteHandler(todo._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HomePage;
