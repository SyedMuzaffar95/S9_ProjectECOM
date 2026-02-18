import React from "react";
import { Link } from "react-router-dom";

export default function HomePage({ PRODUCTS, addToCart }) {
  return (
    <div className="page">
      <div className="page-header">
        <h1>All Products</h1>
        <p className="muted">Handpicked items for a refined life.</p>
      </div>

      <div className="grid" id="collections">
        {PRODUCTS.map((p, idx) => (
          <div className="card product-card" key={p.id}>
            {idx === 0 && <div className="badge-new">New</div>}
            <Link to={`/product/${p.id}`} className="card-media link-reset">
              <img src={p.image} alt={p.name} />
            </Link>

            <div className="card-body">
              <h3 className="product-name">
                <Link to={`/product/${p.id}`} className="link-reset">
                  {p.name}
                </Link>
              </h3>
              {p.desc && <p className="muted small">{p.desc}</p>}

              <div className="price-row">
                <strong className="price">₹{p.price}</strong>
                <button className="add-btn" onClick={() => addToCart(p)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
