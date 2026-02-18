import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ProductPage({ products = [], addToCart }) {
  const { id } = useParams();
  const pid = Number(id);
  const product = products.find((p) => p.id === pid);
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState(product.images && product.images[0]);
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="page">
        <h2>Product not found</h2>
        <Link to="/home">Back to store</Link>
      </div>
    );
  }

  const handleAdd = (goToPayment = false) => {
    for (let i = 0; i < qty; i++) addToCart(product);
    if (goToPayment) {
      navigate("/payment");
    }
  };

  return (
    <div className="page product-detail">
      <div className="detail-grid">
        <div className="detail-media">
          <img src={selected || product.image} alt={product.name} />
          {product.images && product.images.length > 1 && (
            <div className="thumb-row">
              {product.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className={src === selected ? "selected" : ""}
                  onClick={() => setSelected(src)}
                  alt={`thumb-${i}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="muted">{product.desc}</p>

          <ul className="features">
            {product.features &&
              product.features.map((f, idx) => <li key={idx}>{f}</li>)}
          </ul>

          <div className="buy-row">
            <div>
              <strong className="price">₹{product.price}</strong>
            </div>

            <div className="qty">
              <label>Qty</label>
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn primary" onClick={() => handleAdd(false)}>
                Add to cart
              </button>

              <button className="btn" onClick={() => handleAdd(true)}>
                Buy Now
              </button>
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <Link to="/cart">Go to Cart</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
