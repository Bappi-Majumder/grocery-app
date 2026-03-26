import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [newPass, setNewPass] = useState("");
  const navigate = useNavigate();

  const handleReset = () => {
    const saved = JSON.parse(localStorage.getItem("user"));
    saved.pass = newPass;
    localStorage.setItem("user", JSON.stringify(saved));
    alert("Password Reset ✅");
    navigate("/");
  };

  return (
    <div style={style}>
      <h2>Reset Password</h2>
      <input type="password" onChange={(e)=>setNewPass(e.target.value)} />
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

const style = { textAlign:"center", marginTop:"100px", background:"lightgreen", padding:"30px" };

export default ForgotPassword;