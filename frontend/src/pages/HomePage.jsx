// ============================================================
// HomePage.jsx  ->  The first page. Shows ALL todos and lets you
// go to Create / Update, or Delete a todo.
// ============================================================
import React from "react";
// useNavigate = a hook that lets us change the page from code, e.g. navigate("/create").
import { useNavigate } from "react-router-dom";
// The ready-made hooks from our todo API file.
import { useGetTodosQuery, useDeleteTodoMutation } from "../slices/todoApiSlice";
import { useDispatch } from "react-redux";
import { useLogoutMutation } from "../slices/userApiSlice";
import { logout } from "../slices/authSlice";
import { apiSlice } from "../slices/apiSlice";

function HomePage() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [logoutApi] = useLogoutMutation();

  // Clear the cookie on the server, forget the user, and wipe cached todos
  // so the next person who logs in doesn't see this user's list.
  const logoutHandler = async () => {
    try {
      await logoutApi().unwrap();
    } catch (error) {
      console.log(error);
    }
    dispatch(logout());
    dispatch(apiSlice.util.resetApiState());
    navigate("/login");
  };

  // useGetTodosQuery() runs AUTOMATICALLY when the page opens.
  // It asks the backend for all todos (GET /api/todos).
  // It gives back an object; we only take "data" and rename it to "todos".
  //   data      = the array of todos (undefined while still loading)
  // It also has isLoading, isError, refetch... if you ever need them.
  // Because of "tags" in todoApiSlice, this list reloads BY ITSELF
  // after you create, update or delete a todo.
  const { data: todos } = useGetTodosQuery();

  // A mutation hook does NOT run by itself. It gives us a function to call later.
  // [deleteTodo] = take the first item of the array: the "trigger" function.
  // Calling deleteTodo(id) sends: DELETE /api/todos/delete?id=...
  const [deleteTodo] = useDeleteTodoMutation();

  // Runs when the Delete button is clicked.
  // async/await = wait for the server to answer before going to the next line.
  const deleteHandler = async (id) => {
    try {
      // .unwrap() = give us the real server answer,
      // OR throw an error so the catch block below runs.
      await deleteTodo(id).unwrap();
    } catch (error) {
      // If anything went wrong, print it in the browser console (F12).
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Todos</h1>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => navigate("/create")}>
            + Create Todo
          </button>
          <button className="btn" onClick={logoutHandler}>
            Logout
          </button>
        </div>
      </div>

      {/* todos?.length -> the "?." means: if todos is still undefined (loading), don't crash. */}
      {todos?.length === 0 && <p className="empty">No todos yet. Create one to get started.</p>}

      {/* .map() = loop over the array and return one card for each todo. */}
      {todos?.map((todo) => (
        // key = a unique id React needs to track each item in a list.
        // style={{ ... }} = an INLINE style. Outer { } = "JavaScript here",
        // inner { } = a normal JS object of CSS properties (written in camelCase).
        // condition ? valueIfTrue : valueIfFalse  -> pick a style based on isCompleted.
        <div
          className="card"
          key={todo._id}
          style={{
            opacity: todo.isCompleted ? 0.6 : 1, // faded look when done
            borderLeft: todo.isCompleted ? "4px solid green" : "4px solid transparent", // green bar when done
          }}
        >
          {/* Draw a line through the title when the todo is completed. */}
          <h2 style={{ textDecoration: todo.isCompleted ? "line-through" : "none" }}>
            {todo.title}
          </h2>
          <p>{todo.description}</p>

          {/* && = show the label ONLY when isCompleted is true. */}
          {todo.isCompleted && (
            <p style={{ color: "green", fontWeight: "bold" }}>✔ Completed</p>
          )}

          <div className="actions">
            {/* Go to the update page with this todo's id in the URL, e.g. /update/6650abc... */}
            <button className="btn" onClick={() => navigate(`/update/${todo._id}`)}>Update</button>
            {/* Arrow function () => ... so it runs ON CLICK, not immediately when the page draws. */}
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
