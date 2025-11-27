import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthorLogin() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple validation (no backend for now)
    if (name === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    // TEMP: Fixed login (You can replace later)
   if (name === "author" && password === "12345") {
  localStorage.setItem(
    "user",
    JSON.stringify({ name: "Author", role: "author" })
  );

  window.dispatchEvent(new Event("userChanged"));
  navigate("/author-dashboard");
} else {
  alert("Invalid credentials");
}

  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-xl shadow-lg w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Author Login</h2>

        <input
          type="text"
          placeholder="Author Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded mt-2"
        >
          Login
        </button>
      </form>
    </div>
  );
}
