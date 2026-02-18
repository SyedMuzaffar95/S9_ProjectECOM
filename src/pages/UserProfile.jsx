import React, { useState, useEffect } from "react";

export default function UserProfile() {
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("light") ? false : true);
  const [accent, setAccent] = useState(() => localStorage.getItem("ecom_accent") || "#0b66ff");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ecom_orders_v1") || "[]");
    setOrders(saved);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
    localStorage.setItem("ecom_accent", accent);
  }, [accent]);

  useEffect(() => {
    if (dark) document.documentElement.classList.remove("light");
    else document.documentElement.classList.add("light");
  }, [dark]);

  return (
    <div className="page">
      <h1>User Profile</h1>

      <div className="tabs">
        <button className={tab==="orders"?"active":undefined} onClick={() => setTab("orders")}>My Orders</button>
        <button className={tab==="settings"?"active":undefined} onClick={() => setTab("settings")}>Settings</button>
        <button className={tab==="theme"?"active":undefined} onClick={() => setTab("theme")}>Theme</button>
      </div>

      {tab === "orders" && (
        <div style={{ marginTop: 12 }}>
          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            orders.map((o) => (
              <div key={o.id} style={{ marginBottom: 12, padding: 12, background: "rgba(255,255,255,0.02)", borderRadius: 8 }}>
                <div><strong>Order #{o.id}</strong> — {new Date(o.createdAt).toLocaleString()}</div>
                <div className="muted">Total: ₹{o.total} — {o.items.length} items</div>
                <div className="muted">Delivery: {o.address || 'Not provided'}</div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "settings" && (
        <div style={{ marginTop: 12 }}>
          <h3>Account Settings</h3>
          <p className="muted">(No remote account integration in this demo)</p>
        </div>
      )}

      {tab === "theme" && (
        <div style={{ marginTop: 12 }}>
          <h3>Appearance</h3>

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" checked={dark} onChange={(e)=>setDark(e.target.checked)} /> Dark mode
            </label>

            <div>
              <label className="muted">Accent color</label>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                {['#0b66ff','#1e90ff','#ff7a59','#7c3aed','#06b6d4'].map(c => (
                  <button key={c} onClick={()=>setAccent(c)} style={{ background:c, width:32, height:32, borderRadius:6, border: 'none', cursor:'pointer' }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
