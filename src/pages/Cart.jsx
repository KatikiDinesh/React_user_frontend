import React, { useState, useEffect } from "react";
import { getCart, removeFromCart, updateQty } from "../utils/cartUtils";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const navigate = useNavigate();

  // 🔹 Read current state from localStorage
  useEffect(() => {
    const locked = localStorage.getItem("cartLocked") === "true";
    const activeOrder = localStorage.getItem("activeOrder");
    setIsLocked(locked || !!activeOrder);
    setCart(getCart());
  }, []);

  // 🔹 Listen for cart unlock from OrderStatus
  useEffect(() => {
    const handleStorageChange = () => {
      const locked = localStorage.getItem("cartLocked") === "true";
      const activeOrder = localStorage.getItem("activeOrder");
      setIsLocked(locked || !!activeOrder);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleQty = (id, qty) => {
    updateQty(id, qty);
    setCart(getCart());
  };

  const handleDelete = (id) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price?.toString().replace(/[^0-9]/g, ""));
    return sum + price * item.quantity;
  }, 0);

  // ✅ If an order is active → show message
  if (isLocked) {
    return (
      <div className="cartPage">
        <h1>Your order is in progress…</h1>
        <p style={{ color: "green" }}>
          Check status in the floating Order Tracker →
        </p>
      </div>
    );
  }

  // ✅ Default active cart view
  return (
    <div className="cartPage">
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <h3>No items found</h3>
      ) : (
        cart.map((item) => (
          <div className="cartCard" key={item._id}>
            <img
              src={`http://localhost:4000/uploads/${item.image}`}
              className="cartImg"
              alt={item.productName}
            />
            <h3>{item.productName}</h3>

            <input
              type="number"
              value={item.quantity}
              min={1}
              onChange={(e) => handleQty(item._id, +e.target.value)}
            />

            <p>₹{item.price * item.quantity}</p>

            <button onClick={() => handleDelete(item._id)}>Remove</button>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <>
          <h2>Total: ₹{total}</h2>
          <button className="checkoutBtn" onClick={() => navigate("/checkout")}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
