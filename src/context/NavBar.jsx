import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../utils/cartUtils";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    clearCart();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      
      {/* LEFT */}
      <div className="nav-left">
        <Link className="nav-link" to="/">Home</Link>
      </div>

      {/* CENTER — SEARCH */}
      <div className="nav-search">
        <input type="text" placeholder="Search..." />
        <button>Search</button>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        {!token && (
          <>
            <Link className="nav-btn" to="/login">Login</Link>
            <Link className="nav-btn" to="/register">Register</Link>
          </>
        )}

        {token && (
          <button className="nav-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
