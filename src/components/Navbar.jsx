import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, logout, cartCount = 0, onSearch }) {
  const handleChange = (e) => {
    if (onSearch) onSearch(e.target.value || "");
  };

  return (
    <header className="header navbar">
      <div className="brand">
        <Link to="/home" className="logo-link">
          <h2>The Dominic</h2>
        </Link>
      </div>

      <nav className="nav-center">
        <ul className="nav-links">
          <li>
            <Link to="/home">Store</Link>
          </li>
          <li>
            <Link to="/exotic">Exotic</Link>
          </li>
          <li>
            <Link to="/home#collections">Collections</Link>
          </li>
        </ul>

        <div className="search-area">
          <input
            className="search-input"
            placeholder="Search products, brand, or SKU"
            aria-label="Search products"
            onChange={handleChange}
          />
        </div>
      </nav>

      <div className="actions">
        <Link to="/cart" className="cart-link">
          Cart <span className="cart-badge">{cartCount}</span>
        </Link>

        <Link to="/profile" className="profile-link">
          Hi, {user}
        </Link>

        <button className="remove" onClick={logout} title="Logout">
          Logout
        </button>
      </div>
    </header>
  );
}
