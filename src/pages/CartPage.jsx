import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage({ cart = [], removeFromCart, setCart }) {
  const navigate = useNavigate();

  // convert to map of id->qty
  const items = cart.reduce((acc, it) => {
    const id = it.id;
    if (!acc[id]) acc[id] = { ...it, qty: 0 };
    acc[id].qty += 1;
    return acc;
  }, {});

  const list = Object.values(items);
  const total = list.reduce((t, item) => t + Number(item.price || 0) * item.qty, 0);

  const changeQty = (id, qty) => {
    // rebuild cart array from items changing qty
    const currentMap = cart.reduce((acc, it) => {
      if (!acc[it.id]) acc[it.id] = [];
      acc[it.id].push(it);
      return acc;
    }, {});
    const arr = [];
    Object.keys(currentMap).forEach((key) => {
      const k = Number(key);
      const desired = k === id ? qty : currentMap[key].length;
      for (let i = 0; i < desired; i++) arr.push(currentMap[key][0]);
    });
    setCart(arr);
  };

  const buyNow = () => {
    navigate("/payment");
  };

  return (
    <div className="page">
      <h1>Your Cart</h1>

      {list.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {list.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p className="muted">₹{item.price} × {item.qty}</p>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <select value={item.qty} onChange={(e) => changeQty(item.id, Number(e.target.value))}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>

                  <button
                    className="remove-btn"
                    onClick={() => changeQty(item.id, 0)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ marginTop: "20px" }}>Subtotal: ₹{total}</h2>

          <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
            <button className="btn primary" onClick={buyNow}>
              Buy Now
            </button>

            <Link to="/home">
              <button className="btn">Continue Shopping</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
