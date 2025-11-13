import React, { useState } from "react";
import { getCart } from "../utils/cartUtils";
import { API_URL } from "../helpers/ApiPath";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [paymentType, setPaymentType] = useState("COD");
  const navigate = useNavigate();

  const placeOrder = async () => {
   const token = localStorage.getItem("token");
   
    const firmId = localStorage.getItem("firmId");
    const cart = getCart();

    if (!firmId) {
      alert("Firm not found! Open restaurant again.");
      return;
    }

    if (!address.trim()) {
      alert("Please enter delivery address.");
      return;
    }

    const products = cart.map((item) => ({
      productId: item._id,
      quantity: item.quantity,
    }));

    try {
      const res = await fetch(`${API_URL}/order/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          firmId,
          products,
          address,
          paymentType,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("cartLocked", "true");
        alert("✅ Order placed!");
        navigate("/order-status");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div style={{ marginTop: "80px", padding: "20px", border: "2px solid green" }}>
      <h2>Checkout</h2>

      <textarea
        placeholder="Enter delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{ width: "300px", height: "80px", marginBottom: "10px" }}
      />

      <br />

      <select
        value={paymentType}
        onChange={(e) => setPaymentType(e.target.value)}
      >
        <option value="COD">Cash on Delivery</option>
        <option value="Online">Online</option>
      </select>

      <br /><br />

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
