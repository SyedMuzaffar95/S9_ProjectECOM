import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

// Pages (use actual filenames in /pages)
import LoginPage from "./pages/Loginpage";
import WelcomePage from "./pages/WelcomePage";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import ExoticPage from "./pages/ExoticPage";
import UserProfile from "./pages/UserProfile";
import PaymentPage from "./pages/PaymentPage";
import ProductPage from "./pages/ProductPage";

const SAMPLE_PRODUCTS = [
  {
    id: 201,
    sku: "P-201",
    name: "Apex Edge Pro",
    price: 89999,
    image: "https://picsum.photos/seed/201/1200/800",
    images: [
      "https://picsum.photos/seed/201/1200/800",
      "https://picsum.photos/seed/201b/1200/800",
    ],
    desc: "Cutting-edge performance phone with pro camera and AMOLED display.",
    features: ["108MP Camera", "Adaptive AMOLED", "FastCharge 65W", "IP68"],
    category: "Phones",
  },
  {
    id: 202,
    sku: "P-202",
    name: "ZenTab Max",
    price: 57999,
    image: "https://picsum.photos/seed/202/1200/800",
    images: ["https://picsum.photos/seed/202/1200/800"],
    desc: "Large-screen creative tablet with stylus support and vivid display.",
    features: ["12.4\" AMOLED", "Stylus", "10+ hours battery"],
    category: "Tablets",
  },
  {
    id: 203,
    sku: "P-203",
    name: "Vision Neo 65",
    price: 149999,
    image: "https://picsum.photos/seed/203/1200/800",
    images: ["https://picsum.photos/seed/203/1200/800"],
    desc: "High-end 4K TV with dynamic contrast and smart features.",
    features: ["4K HDR", "AI Upscale", "Smart OS"],
    category: "TVs",
  },
  {
    id: 204,
    sku: "P-204",
    name: "Chrono Classic",
    price: 21999,
    image: "https://picsum.photos/seed/204/800/800",
    images: ["https://picsum.photos/seed/204/800/800"],
    desc: "Elegant smartwatch with health sensors and durable design.",
    features: ["ECG", "Heart Rate", "Sleep Tracking"],
    category: "Wearables",
  },
  {
    id: 205,
    sku: "P-205",
    name: "Pulse Buds Pro",
    price: 9999,
    image: "https://picsum.photos/seed/205/800/800",
    images: ["https://picsum.photos/seed/205/800/800"],
    desc: "Compact true-wireless earbuds with immersive audio and ANC.",
    features: ["ANC", "Spatial Audio", "Wireless Charging"],
    category: "Audio",
  },
];

export default function App() {
  const [user, setUser] = useState("Muzaffar");
  const [cart, setCart] = useState([]);
  const [products] = useState(SAMPLE_PRODUCTS);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const filteredProducts = search
    ? products.filter((p) => {
        const q = search.toLowerCase();
        return (
          String(p.name).toLowerCase().includes(q) ||
          String(p.sku || "").toLowerCase().includes(q) ||
          String(p.category || "").toLowerCase().includes(q)
        );
      })
    : products;

  // load/save cart to localStorage for a persistent feel
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ecom_cart_v1");
      if (raw) setCart(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  // debounce the user's typing for search to reduce renders
  useEffect(() => {
    const id = setTimeout(() => setSearch(searchInput || ""), 300);
    return () => clearTimeout(id);
  }, [searchInput]);

  useEffect(() => {
    try {
      localStorage.setItem("ecom_cart_v1", JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  const logout = () => setUser("");

  const addToCart = (product, qty = 1) => {
    setCart((c) => {
      const exists = c.find((i) => i.id === product.id);
      if (exists) {
        return c.map((i) => (i.id === product.id ? { ...i, qty: (i.qty || 1) + qty } : i));
      }
      return [...c, { ...product, qty }];
    });
    showToast(`${product.name} added to cart`);
  };

  // Toast state and helper
  const [toast, setToast] = useState({ visible: false, message: "" });
  const toastTimer = useRef();
  const showToast = (message, ms = 2500) => {
    // clear prior timer so toasts don't stack weirdly
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ visible: true, message });
    toastTimer.current = setTimeout(() => setToast({ visible: false, message: "" }), ms);
  };

  const removeFromCart = (id) => {
    setCart((c) => c.filter((i) => i.id !== id));
  };

  return (
    <Router>
      {user && (
        <Navbar
          user={user}
          logout={logout}
          cartCount={cart.length}
          onSearch={(q) => setSearchInput(q)}
        />
      )}

      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage setUser={setUser} />} />
        <Route
          path="/home"
          element={<HomePage PRODUCTS={filteredProducts} addToCart={addToCart} />}
        />
        <Route path="/exotic" element={<ExoticPage addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} setCart={setCart} />} />
        <Route path="/product/:id" element={<ProductPage products={products} addToCart={addToCart} />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/payment" element={<PaymentPage cart={cart} setCart={setCart} user={user} />} />
      </Routes>
      <Footer />
      <Toast visible={toast.visible} message={toast.message} />
    </Router>
  );
}
