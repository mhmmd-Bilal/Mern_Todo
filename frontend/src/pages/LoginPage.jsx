import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../slices/userApiSlice";
import { setCredentials } from "../slices/authSlice";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // isLoading = true while the request is on its way (used to disable the button).
  const [login, { isLoading }] = useLoginMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      // Remember the user in Redux + localStorage, then go to the todo list.
      dispatch(setCredentials(res.data));
      navigate("/");
    } catch (err) {
      // err.data.message = the message our backend errorHandler sent.
      setError(err?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Login</h1>
      </div>

      <form className="form card" onSubmit={submitHandler}>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          className="field"
          type="email"
          placeholder="Email"
          aria-label="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="field"
          type="password"
          placeholder="Password"
          aria-label="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary" type="submit" disabled={isLoading}>
          Login
        </button>

        <p>
          No account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
