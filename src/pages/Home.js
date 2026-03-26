import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home({ products }) {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const add = (p) => {
    const exist = cart.find(i => i.id === p.id);
    if (exist) {
      setCart(cart.map(i =>
        i.id === p.id
          ? { ...i, qty: i.qty + 1, total: (i.qty + 1) * p.price }
          : i
      ));
    } else {
      setCart([...cart, { ...p, qty: 1, total: p.price }]);
    }
  };

  const remove = (p) => {
    const exist = cart.find(i => i.id === p.id);
    if (exist.qty === 1) {
      setCart(cart.filter(i => i.id !== p.id));
    } else {
      setCart(cart.map(i =>
        i.id === p.id
          ? { ...i, qty: i.qty - 1, total: (i.qty - 1) * p.price }
          : i
      ));
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="header">
        <div className="logo">🌿 FreshCart</div>
        <button onClick={() => navigate("/cart", { state: { cart } })}>
          🛒 {cart.length}
        </button>
      </div>

      <div className="container">

        <input
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid">
          {filtered.map(p => {
            const item = cart.find(i => i.id === p.id);

            return (
              <div className="product" key={p.id}>
                <img
                  src={p.images[0] || "https://via.placeholder.com/150"}
                  alt={p.name}
                />

                <h4>{p.name}</h4>
                <p>₹{p.price}</p>

                {!item ? (
                  <button onClick={() => add(p)}>Add</button>
                ) : (
                  <div className="qty">
                    <button onClick={() => remove(p)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => add(p)}>+</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Home;