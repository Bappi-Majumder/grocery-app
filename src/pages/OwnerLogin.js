import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function OwnerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const saved = JSON.parse(localStorage.getItem("owner"));

    if (!saved) {
      localStorage.setItem("owner", JSON.stringify({ email, password }));
      alert("Owner account created ✅");
      navigate("/owner-dashboard");
      return;
    }

    if (saved.email === email && saved.password === password) {
      navigate("/owner-dashboard");
    } else {
      alert("Wrong credentials ❌");
    }
  };

  return (
    <div className="container">
      {/* HEADER */}
      <div className="header">
        <h2>🌿 FreshCart</h2>
      </div>

      {/* CARD */}
      <div className="card">
        <h3>Owner Login</h3>
        <p className="subtitle">Secure admin access</p>

        <label>Email Address</label>
        <input
          type="text"
          placeholder="owner@freshcart.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="row">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="/owner-forgot">Forgot password?</a>
        </div>

        <button onClick={handleLogin}>
          🔐 Sign In to Dashboard
        </button>
      </div>
    </div>
  );
}

export default OwnerLogin;