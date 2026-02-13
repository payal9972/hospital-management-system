import React, { useState } from "react";
import "./Auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    // ✅ HARD-CODED ADMIN CREDENTIALS
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "/dashboard";   // ✅ redirect HERE
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default Login;
