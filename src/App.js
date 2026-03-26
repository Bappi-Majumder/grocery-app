import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerLogin from "./pages/OwnerLogin";
import OwnerDashboard from "./pages/OwnerDashboard";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import Orders from "./pages/Orders";

function App() {

  const defaultProducts = [
    {
      id: 1,
      name: "Milk",
      price: 50,
      images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"]
    },
    {
      id: 2,
      name: "Rice",
      price: 80,
      images: ["https://images.unsplash.com/photo-1604908176997-431c7a9d6c63"]
    }
  ];

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products"));
    if (saved) setProducts(saved);
    else {
      setProducts(defaultProducts);
      localStorage.setItem("products", JSON.stringify(defaultProducts));
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/owner-login" element={<OwnerLogin />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard products={products} setProducts={setProducts} />} />
        <Route path="/home" element={<Home products={products} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;