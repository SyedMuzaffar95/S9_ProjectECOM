import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="col">
          <h4>The Dominic</h4>
          <p>Premium & curated products since 2026.</p>
        </div>

        <div className="col">
          <h5>Explore</h5>
          <ul>
            <li>Store</li>
            <li>Exotic</li>
            <li>Collections</li>
          </ul>
        </div>

        <div className="col">
          <h5>Contact</h5>
          <p>support@thedominic.example</p>
        </div>
      </div>

      <div className="credit">© {new Date().getFullYear()} The Dominic — Crafted with care.</div>
    </footer>
  );
}
