import React, { useContext } from "react";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../../Context/CartContext"; // ✅ import context

const Navbar = () => {
  const location = useLocation();
  const { cart } = useContext(CartContext); // ✅ get cart from context

  // map route path -> menu name
  const routeToMenu = {
    "/": "Shop",
    "/products": "products",
    "/services": "services",
    "/solutions": "solutions",
    "/pricing": "pricing",
    "/my-orders": "my-orders", // ✅ added myorders
  };

  const currentMenu = routeToMenu[location.pathname] || "";

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <Link to="/" className="logo-link">
          <img src={logo} alt="logo" />
          <p>SRK</p>
        </Link>
      </div>

      {/* Menu */}
      <ul className="nav-menu">
        <li>
          <Link to="/">Home</Link>
          {currentMenu === "Shop" ? <hr /> : null}
        </li>
        <li>
          <Link to="/products">Products</Link>
          {currentMenu === "products" ? <hr /> : null}
        </li>
        <li>
          <Link to="/services">Services</Link>
          {currentMenu === "services" ? <hr /> : null}
        </li>
        <li>
          <Link to="/solutions">Solutions</Link>
          {currentMenu === "solutions" ? <hr /> : null}
        </li>
        <li>
          <Link to="/pricing">Pricing</Link>
          {currentMenu === "pricing" ? <hr /> : null}
        </li>
        <li>
          <Link to="/my-orders">My Orders</Link>
          {currentMenu === "my-orders" ? <hr /> : null}
        </li>
      </ul>

      {/* Login + Cart */}
      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/cart" className="cart-link">
          <img src={cart_icon} alt="cart" />
        </Link>
        <div className="nav-cart-count">{cart.length}</div>
      </div>
    </div>
  );
};

export default Navbar;
