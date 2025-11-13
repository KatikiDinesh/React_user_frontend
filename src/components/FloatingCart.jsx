import React, { useEffect, useState } from "react";
import { getCartCount } from "../utils/cartUtils";
import { useNavigate } from "react-router-dom";

export default function FloatingCart() {
  const [count, setCount] = useState(getCartCount());
  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setCount(getCartCount());

    update();

    // ✅ listen for custom updates
    window.addEventListener("cart-updated", update);

    return () => window.removeEventListener("cart-updated", update);
  }, []);

  if (count === 0) return null;

  return (
    <div className="floating-cart" onClick={() => navigate("/cart")}>
      <span>{count} item{count > 1 ? "s" : ""} in cart</span>
      <button>View Cart</button>
    </div>
  );
}
