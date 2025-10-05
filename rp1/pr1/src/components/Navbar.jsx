import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            🍰 CakeStore
          </Link>
        </div>

        <ul className="navbar-links">
          <li>
            <Link to="/" className="nav-link">
              🏠 Home
            </Link>
          </li>
          <li>
            <Link to="/AddtoCart" className="nav-link cart-link">
              🛒 Cart <span className="cart-count">{cart.length}</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
