import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    localStorage.setItem("user", JSON.stringify({ user, pass }));
    alert("Registered ✅");
    navigate("/");
  };

  return (
    <div style={style}>
      <h2>Register</h2>

      <input placeholder="Email / Phone" onChange={(e)=>setUser(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e)=>setPass(e.target.value)} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

const style = { textAlign:"center", marginTop:"100px", background:"lightgreen", padding:"30px" };

export default Register;