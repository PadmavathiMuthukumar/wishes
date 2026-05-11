import React, { useState } from "react";
import "../styles/login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // YOUR SECRET VALUES
    const correctUsername = "thangame";
    const correctPassword = "11May"; // We will check case-insensitively

    if (
      username.trim().toLowerCase() === correctUsername.trim().toLowerCase() &&
      password.trim().toLowerCase() === correctPassword.trim().toLowerCase()
    ) {
      setError("");

      // Swipe down automatically
      const wishPage = document.getElementById("wish-section");
      if (wishPage) {
        wishPage.scrollIntoView({ behavior: "smooth" });
      }

      // Play background song
      const audio = document.getElementById("anniversary-audio");
      if (audio) {
        audio.play().catch(err => console.log("Audio playback failed:", err));
      }
    } else {
      setError("Wrong Secret Details 💔");
    }
  }

  return (
    <div className="login-page">
      {/* Big Background Heart */}
      <div className="big-background-heart"></div>

      {/* Hearts */}
      <div className="floating-heart heart1">❤️</div>
      <div className="floating-heart heart2">💖</div>
      <div className="floating-heart heart3">💕</div>
      <div className="floating-heart heart4">💗</div>
      <div className="floating-heart heart5">💞</div>

      {/* Login Box */}
      <div className="login-container glass-panel">
        <h1 className="login-title">
          Welcome Love 💖
        </h1>

        <p className="login-subtitle">
          Unlock Your Memories
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Special Name"
            className="login-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Special Date"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-button">
            Unlock ✨
          </button>
        </form>

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;