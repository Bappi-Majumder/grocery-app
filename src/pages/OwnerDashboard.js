import React, { useState } from "react";

function OwnerDashboard({ products, setProducts }) {

  const [tempProducts, setTempProducts] = useState(products);

  const handleChange = (i, field, value, imgIndex = null) => {
    const updated = [...tempProducts];

    if (field === "name" || field === "price") {
      updated[i][field] = field === "price" ? Number(value) : value;
    } else {
      updated[i].images[imgIndex] = value;
    }

    setTempProducts(updated);
  };

  // 🔥 SAVE BUTTON
  const handleSave = () => {
    setProducts(tempProducts);
    localStorage.setItem("products", JSON.stringify(tempProducts));
    alert("Changes Saved ✅");
  };

  // 🔥 ADD NEW PRODUCT
  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      name: "New Item",
      price: 0,
      images: ["", "", ""]
    };

    setTempProducts([...tempProducts, newProduct]);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Owner Dashboard</h2>

      <button onClick={addProduct}>➕ Add Product</button>
      <br /><br />

      {tempProducts.map((item, i) => (
        <div key={item.id} style={{ border: "1px solid", margin: "10px", padding: "10px" }}>

          <input
            value={item.name}
            onChange={(e) => handleChange(i, "name", e.target.value)}
          />

          <input
            value={item.price}
            onChange={(e) => handleChange(i, "price", e.target.value)}
          />

          {item.images.map((img, idx) => (
            <div key={idx}>
              <input
                placeholder="Image URL"
                value={img}
                onChange={(e) => handleChange(i, "image", e.target.value, idx)}
              />
              {img && <img src={img} width="100" />}
            </div>
          ))}
        </div>
      ))}

      <br />
      <button onClick={handleSave} style={{ padding: "10px", background: "green", color: "white" }}>
        💾 Save Changes
      </button>
    </div>
  );
}

export default OwnerDashboard;