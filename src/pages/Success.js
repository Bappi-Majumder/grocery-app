import React from "react";
import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();

  return (
    <div className="container">

      <div className="card" style={{ textAlign: "center" }}>
        <h1>✅ Order Placed Successfully</h1>

        <p>Your order is confirmed!</p>

        <button onClick={() => navigate("/home")}>
          Go to Home
        </button>

        <br /><br />

        <button onClick={() => navigate("/orders")}>
          View Orders
        </button>
      </div>

    </div>
  );
}

export default Success;