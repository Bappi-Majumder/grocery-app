import React from "react";

function Orders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="container">

      <div className="card">
        <h2>Your Orders</h2>

        {orders.length === 0 && <p>No orders yet</p>}

        {orders.map(order => (
          <div key={order.id} className="card">
            <p><b>Date:</b> {order.date}</p>
            <p><b>Total:</b> ₹{order.total}</p>

            {order.items.map((item, i) => (
              <p key={i}>
                {item.name} x {item.qty}
              </p>
            ))}
          </div>
        ))}

      </div>

    </div>
  );
}

export default Orders;