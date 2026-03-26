import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Cart() {
  const { state } = useLocation();
  const cart = state?.cart || [];
  const navigate = useNavigate();

  const total = cart.reduce((a,b)=>a+b.total,0);

  return (
    <div>
      <div className="header">
        <div className="logo">Cart</div>
      </div>

      <div className="container">

        {cart.map((i,idx)=>(
          <div className="card" key={idx}>
            {i.name} - {i.qty} x ₹{i.price} = ₹{i.total}
          </div>
        ))}

        <h3>Total ₹{total}</h3>

        <button onClick={()=>navigate("/payment",{state:{cart}})}>
          Proceed to Payment
        </button>

      </div>
    </div>
  );
}

export default Cart;