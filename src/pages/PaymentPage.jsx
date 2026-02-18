import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentPage({ cart = [], setCart, user }) {
  const navigate = useNavigate();
  const total = cart.reduce((t, i) => t + Number(i.price || 0), 0);
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("upi");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });

  const confirm = () => {
    // create order and save to localStorage
    const orders = JSON.parse(localStorage.getItem("ecom_orders_v1") || "[]");
    const order = {
      id: Date.now(),
      user: user || "guest",
      items: cart,
      total,
      address,
      method,
      createdAt: new Date().toISOString(),
    };
    orders.unshift(order);
    localStorage.setItem("ecom_orders_v1", JSON.stringify(orders));

    // clear cart
    if (setCart) setCart([]);

    navigate("/profile");
  };

  return (
    <div className="page">
      <h1>Checkout</h1>
      <h2>Total ₹{total}</h2>

      <div style={{ marginTop: 12 }}>
        <label style={{ marginRight: 8 }}>
          <input type="radio" checked={method === "upi"} onChange={() => setMethod("upi")} /> UPI
        </label>
        <label style={{ marginRight: 8 }}>
          <input type="radio" checked={method === "card"} onChange={() => setMethod("card")} /> Card
        </label>
        <label>
          <input type="radio" checked={method === "cod"} onChange={() => setMethod("cod")} /> Cash on Delivery
        </label>
      </div>

      {method === "upi" && (
        <div style={{ marginTop: 12 }}>
          <h3>Scan to pay (UPI)</h3>
          <img src="https://picsum.photos/seed/upi/200/200" alt="UPI QR" />
          <p className="muted">Open your UPI app and scan the QR to pay instantly.</p>
        </div>
      )}

      {method === "card" && (
        <div style={{ marginTop: 12 }}>
          <h3>Card Payment</h3>
          <input type="text" placeholder="Card Number" value={card.number} onChange={(e)=>setCard({...card, number:e.target.value})} />
          <input type="text" placeholder="Expiry MM/YY" value={card.expiry} onChange={(e)=>setCard({...card, expiry:e.target.value})} />
          <input type="text" placeholder="CVV" value={card.cvv} onChange={(e)=>setCard({...card, cvv:e.target.value})} />
        </div>
      )}

      <h3 style={{ marginTop: 18 }}>Delivery Address</h3>
      <textarea
        placeholder="Enter delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      ></textarea>

      <div style={{ marginTop: 14 }}>
        <button className="btn primary" onClick={confirm}>Confirm Payment</button>
      </div>
    </div>
  );
}
