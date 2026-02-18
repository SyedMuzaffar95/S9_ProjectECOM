import React from "react";

const exotic = [
  { id: 301, name: "Wagyu A5 (Premium)", price: 24999, image: "https://picsum.photos/seed/wagyu/600/400" },
  { id: 302, name: "Kashmiri Saffron", price: 7999, image: "https://picsum.photos/seed/saffron/600/400" },
  { id: 303, name: "Bluefin Tuna (Sashimi)", price: 15999, image: "https://picsum.photos/seed/tuna/600/400" },
  { id: 304, name: "White Truffle (50g)", price: 19999, image: "https://picsum.photos/seed/truffle/600/400" },
];

export default function ExoticProducts({ addToCart }) {
  return (
    <div className="page">
      <h1>Exotic Products</h1>

      <div className="grid">
        {exotic.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            <button className="add-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
