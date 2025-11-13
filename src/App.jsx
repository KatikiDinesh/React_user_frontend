import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import CustomerHome from "./pages/CustomerHome";
import FirmDetails from "./pages/FirmDetails";
import Cart from "./pages/Cart";
import Navbar from "./context/NavBar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CategoryPage from "./pages/CategoryPage";
import FloatingCart from "./components/FloatingCart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderStatus from "./pages/OrderStatus";  // ✅ Keep import

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<CustomerHome />} />
        <Route path="/firm/:firmId" element={<FirmDetails />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>

      {/* ✅ Global floating components */}
      <FloatingCart />
      <OrderStatus /> {/* 👈 Always visible, polls the backend every 3s */}
    </BrowserRouter>
  );
}

export default App;
