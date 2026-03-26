import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cart = state?.cart || [];

  const total = cart.reduce((a, b) => a + b.total, 0);

  const loadRazorpay = () => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => openRazorpay();
    document.body.appendChild(script);
  };

  const openRazorpay = () => {
    const options = {
      key: "YOUR_KEY_ID_HERE", // 🔥 replace this
      amount: total * 100, // paise
      currency: "INR",
      name: "FreshCart",
      description: "Order Payment",

      handler: function (response) {
        // ✅ Payment success
        saveOrder();
        navigate("/success");
      },

      prefill: {
        name: "Customer",
        email: "test@gmail.com",
        contact: "9999999999"
      },

      theme: {
        color: "#1db954"
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const saveOrder = () => {
    const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: total,
      date: new Date().toLocaleString()
    };

    localStorage.setItem("orders", JSON.stringify([...oldOrders, newOrder]));
  };

  return (
    <div className="container">

      <div className="card">
        <h2>Total ₹{total}</h2>

        <button onClick={loadRazorpay}>
          Pay Now (Secure)
        </button>

      </div>

    </div>
  );
}

export default Payment;