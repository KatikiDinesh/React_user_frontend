import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../helpers/ApiPath";
import { addToCart } from "../utils/cartUtils";

export default function CategoryPage() {
  const { category } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, [category]);

  const fetchItems = async () => {
    const res = await fetch(`${API_URL}/product/all`);
    const data = await res.json();

    const filtered = data.products.filter((p) =>
      p.productName?.toLowerCase().includes(category.toLowerCase()) ||
      p.description?.toLowerCase().includes(category.toLowerCase())
    );

    setItems(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>{category.toUpperCase()}</h2>

      {items.length === 0 && (
        <p style={{ textAlign: "center" }}>No items found!</p>
      )}

      <div className="menu-grid">
        {items.map((item) => (
          <div key={item._id} className="menu-card">

            {item.image && (
              <img
                src={`${API_URL}/uploads/${item.image}`}
                alt={item.productName}
                className="menu-img"
              />
            )}

            <h3 className="menu-title">{item.productName}</h3>
            <p className="menu-price">₹{item.price}</p>

            <button
  onClick={() => {
    addToCart(item);

    // ✅ update floating bar
    window.dispatchEvent(new Event("storage"));

    alert("Added to Cart ✅");
  }}
>
  Add to Cart
</button>


          </div>
        ))}
      </div>
    </div>
  );
}
