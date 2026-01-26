import React, { useState } from "react";
import { PRODUCTS } from "./products";
import "./styles.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [login, setLogin] = useState({ email: "", password: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    if (login.email && login.password) {
      setUser(login.email);
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // ----------------- LOGIN PAGE ----------------- //
if (!user) {
  return (
    <div className="login-bg">
      <div className="center">
        <form className="login-card" onSubmit={handleLogin}>
          <h2 style={{ marginBottom: "10px", textAlign: "center" }}>Login</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setLogin({ ...login, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setLogin({ ...login, password: e.target.value })}
          />

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}


  // ----------------- MAIN STORE PAGE ----------------- //
  return (
    <div style={{ padding: "20px" }}>
      {/* HEADER */}
      <div className="header">
        <h1>The Dominic</h1>
        <div>
          <span style={{ marginRight: "15px" }}>Welcome, {user}</span>
          <button
            className="remove"
            onClick={() => setUser(null)}
            style={{ fontSize: "16px" }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid">
        {PRODUCTS.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            <button onClick={() => addToCart(p)} className="add-btn">
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2 style={{ marginTop: "30px" }}>Your Cart</h2>
      <div className="cart-box">
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.name} — ₹{item.price}</span>
                <span className="remove" onClick={() => removeFromCart(item.id)}>
                  Remove
                </span>
              </div>
            ))}

            {/* TOTAL PRICE */}
            <h3 style={{ marginTop: "15px", textAlign: "right" }}>
              Total: <span style={{ color: "green" }}>₹{totalPrice}</span>
            </h3>
          </>
        )}
      </div>
    </div>
  );
}
