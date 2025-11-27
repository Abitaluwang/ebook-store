import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("author"); // default role
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!name) {
      alert("Please enter your name");
      return;
    }

    // Save user to localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({ name, role })
    );
    
// Trigger Navbar to re-read user
window.dispatchEvent(new Event("userChanged"));

    // Redirect to home page
    navigate("/");
    // Optionally reload Navbar by triggering state change (handled in Navbar)
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>Role: </label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="author">Author</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit" style={{ marginTop: "1rem" }}>
          Login
        </button>
      </form>
    </div>
  );
}
