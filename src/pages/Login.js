import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const login = () => {
    const saved = JSON.parse(localStorage.getItem("user"));
    if (!saved) return alert("Register first");

    if (saved.user === user && saved.pass === pass) {
      navigate("/home");
    } else alert("Wrong credentials");
  };

  return (
    <div>
      <div className="header">
        <div className="logo">🌿 FreshCart</div>
      </div>

      <div className="container">
        <div className="card">
          <h2>Login</h2>

          <input placeholder="Email / Phone" onChange={(e)=>setUser(e.target.value)} />
          <input type="password" placeholder="Password" onChange={(e)=>setPass(e.target.value)} />

          <button onClick={login}>Login</button>

          <p><a href="/register">Register</a></p>
          <p><a href="/owner-login">Owner Login</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;