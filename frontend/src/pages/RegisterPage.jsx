import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../slices/userApiSlice";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password }).unwrap();
      // Account created -> send the user to log in.
      navigate("/login");
    } catch (err) {
      setError(err?.data?.message || "Register failed");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Register</h1>
      </div>

      <form className="form card" onSubmit={submitHandler}>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          className="field"
          type="text"
          placeholder="Name"
          aria-label="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          Register
        </button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
