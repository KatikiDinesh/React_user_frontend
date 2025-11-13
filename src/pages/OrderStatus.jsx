import React, { useEffect, useState } from "react";
import { API_URL } from "../helpers/ApiPath";


export default function OrderStatus() {
  const [order, setOrder] = useState(null);
  const [visible, setVisible] = useState(true);
  const token = localStorage.getItem("token");

  const fetchLatestOrder = async () => {
    try {
      const res = await fetch(`${API_URL}/order/my-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("❌ Backend returned:", res.status, res.statusText);
        return;
      }

      const data = await res.json();
      console.log("📦 Order data =>", data);

      const list = data?.orders || [];

      if (list.length > 0) {
        const latest = list[list.length - 1];
        const status = latest.status?.toLowerCase();

        if (["pending", "accepted", "preparing", "delivering"].includes(status)) {
          setOrder(latest);
          localStorage.setItem("activeOrder", latest._id);
          localStorage.setItem("cartLocked", "true");
        } else {
          // ✅ completed or cancelled
          setOrder(null);
          localStorage.removeItem("activeOrder");
          localStorage.removeItem("cartLocked");
        }
      } else {
        // ✅ no orders
        setOrder(null);
        localStorage.removeItem("activeOrder");
        localStorage.removeItem("cartLocked");
      }
    } catch (err) {
      console.error("❌ Fetch Error:", err);
    }
  };

  const handleClose = async () => {
    setVisible(false);
    localStorage.removeItem("activeOrder");
    localStorage.removeItem("cartLocked");
  };

  useEffect(() => {
    fetchLatestOrder();
    const interval = setInterval(fetchLatestOrder, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  if (!order) {
    return (
      <div className="order-status-box">
        <h3>No Active Orders</h3>
        <p>Your recent orders have been delivered or cancelled.</p>
        <button
          onClick={handleClose}
          style={{
            background: "#1a73e8",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          OK
        </button>
      </div>
    );
  }

  return (
    <div className="order-status-box">
      <h3>Order Status</h3>
      <button className="order-status-close" onClick={() => setVisible(false)}>
        ✕
      </button>

      <p><strong>Current:</strong> {order.status.toUpperCase()}</p>

      <div className="order-progress">
        {["pending", "accepted", "preparing", "delivering"].map((step) => (
          <div
            key={step}
            className={`status-dot ${
              order.status.toLowerCase() === step ? "active" : ""
            }`}
          >
            {step === "pending" && "🕒 Pending"}
            {step === "accepted" && "✅ Accepted"}
            {step === "preparing" && "👨‍🍳 Preparing"}
            {step === "delivering" && "🛵 Delivering"}
          </div>
        ))}
      </div>

      <p><strong>Items:</strong></p>
      <ul>
        {order.products.map((p, i) => (
          <li key={i}>
            {p.productName || p.name || p._id} × {p.quantity}
          </li>
        ))}
      </ul>

      {order.totalAmount && (
        <p>
          <strong>Total:</strong> ₹{order.totalAmount}
        </p>
      )}
    </div>
  );
}
