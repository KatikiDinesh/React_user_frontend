import React, { useEffect, useState } from "react";
import { API_URL } from "../helpers/ApiPath";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/order/customer/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setOrders(data.orders || []);

      // ✅ Unlock cart when accepted
      const hasAccepted = data.orders?.some((o) => o.status === "accepted");
      if (hasAccepted) localStorage.removeItem("cartLocked");

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>My Orders</h2>

      {orders.map((o) => (
        <div key={o._id} className="orderBox">
          <p>Restaurant: {o.restaurantName}</p>
          <p>Status: {o.status}</p>
          <p>Total Items: {o.products.length}</p>
        </div>
      ))}
    </div>
  );
}
