import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import logo from "../../Assets/seekrightlogo.jpg";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState(""); // changed from email to username (matches backend)
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:3001/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      // ✅ If successful
      console.log("Login success:", data);
      localStorage.setItem("token", data.token);
      localStorage.setItem("db_name", data.user.db_name);
      localStorage.setItem("user", JSON.stringify(data.user));
      onLogin(data.user); 
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to connect to server");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="SeekRight Logo" className="login-logo" />

        <h2 className="login-title">SeekRight Dashboard</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
