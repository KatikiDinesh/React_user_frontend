import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../helpers/ApiPath";
import { addToCart } from "../utils/cartUtils";

function FirmDetails() {
  const { firmId } = useParams();
  const [firm, setFirm] = useState(null);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFirm();
    fetchProducts();
  }, [firmId]);

  const fetchFirm = async () => {
    try {
      const res = await fetch(`${API_URL}/firm/${firmId}`);
      const data = await res.json();

      if (data.firm) setFirm(data.firm);
    } catch (err) {
      console.error("Error fetching firm details:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/product/${firmId}/products`);
      const data = await res.json();

      console.log("Products =>", data);
      setProducts(data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleAdd = (item) => {
    addToCart(item);
    alert("✅ Added to Cart");
    window.dispatchEvent(new Event("storage"));
    
  };

  return (
    <div style={{ padding: "20px" }}>
      {firm ? (
        <>
          <h1>{firm.firmName}</h1>
          <p>{firm.area}</p>
          <p>Offer: {firm.offer}</p>

          {firm.image && (
            <img
              src={`${API_URL}/uploads/${firm.image}`}
              alt="firm"
              width={350}
              style={{ borderRadius: "10px" }}
            />
          )}

          <hr />

          <h2>Menu Items</h2>

         {products.length > 0 ? (
  <div className="menu-grid">
  {products.map((item) => (
    <div key={item._id} className="menu-card">

      {item.image && (
        <img
          src={`${API_URL}/uploads/${item.image}`}
          alt={item.productName}
          className="menu-img"
        />
      )}

      <div className="menu-header">
        <h3 className="menu-title">{item.productName}</h3>

        {/* VEG/NON-VEG Badge */}
        {item.category?.includes("veg") ? (
          <span className="veg"></span>
        ) : (
          <span className="nonveg"></span>
        )}
      </div>

      {/* Bestseller Badge */}
      {item.bestSeller && (
        <span className="badge">Bestseller ⭐</span>
      )}

      {item.description && (
        <p className="menu-desc">{item.description}</p>
      )}

      <p className="menu-price">₹{item.price}</p>

      <button className="menu-btn" onClick={() => handleAdd(item)}>
        Add to Cart
      </button>
    </div>
  ))}
</div>

) : (
  <p>No products available.</p>
)}

        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default FirmDetails;
