import React from "react";
import { Link } from "react-router-dom";

export default function WelcomePage() {
  return (
    <div className="page welcome-hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Discover Luxury That Speaks You</h1>
          <p className="lead">Curated premium goods — watches, accessories, and exotic finds.</p>

          <div style={{ marginTop: "18px" }}>
            <Link to="/home">
              <button className="btn primary">Shop Now</button>
            </Link>

            <Link to="/exotic" style={{ marginLeft: "12px" }}>
              <button className="btn">Explore Exotic</button>
            </Link>
          </div>
        </div>

        <div className="hero-media">
          <img src="https://picsum.photos/seed/hero/900/600" alt="Hero product" />
        </div>
      </div>
    </div>
  );
}
