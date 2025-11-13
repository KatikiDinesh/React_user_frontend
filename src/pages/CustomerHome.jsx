import React, { useEffect, useState } from "react";
import { API_URL } from "../helpers/ApiPath";
import { useNavigate } from "react-router-dom";

const CustomerHome = () => {
  const [firms, setFirms] = useState([]);
  const navigate = useNavigate();
  const categories = [
  { name: "Biryani", value: "biryani" },
  { name: "Starters", value: "starter" },
  { name: "Curries", value: "curry" },
  { name: "Desserts", value: "dessert" },
  { name: "Drinks", value: "drinks" },
];


  const fetchFirms = async () => {
    try {
      const res = await fetch(`${API_URL}/firm/all`);
      const data = await res.json();
      setFirms(data.firms);
    } catch (error) {
      console.error("Error fetching firms:", error);
    }
  };

  useEffect(() => {
    fetchFirms();
  }, []);

  return (
    <div className="firm-list-container">
      <div className="category-container">
  {categories.map((c) => (
    <div
      key={c.value}
      className="category-card"
      onClick={() => navigate(`/category/${c.value}`)}
    >
      {c.name}
    </div>
  ))}
</div>


      <div className="firm-grid">
        {firms?.length > 0 ? (
          firms.map((firm) => (
            <div
              key={firm._id}
              className="firm-card"
              onClick={() => navigate(`/firm/${firm._id}`)}
            >
              <img
  src={`${API_URL}/uploads/${firm.image}`}
  alt={firm.firmName}
  className="firm-image"
/>


              <h3>{firm.firmName}</h3>
              <p>{firm.area}</p>
              <p className="offer-label">{firm.offer} OFF</p>
            </div>
          ))
        ) : (
          <p>No restaurants found...</p>
        )}
      </div>
    </div>
  );
};

export default CustomerHome;
