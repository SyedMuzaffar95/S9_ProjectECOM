import React, { useState } from "react";

export default function LoginPage({ setUser }) {
  const [login, setLogin] = useState({ email: "", password: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    if (login.email && login.password) setUser(login.email);
  };

  return (
    <div className="login-bg">
      <div className="center">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={login.email}
            onChange={(e) => setLogin({ ...login, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            value={login.password}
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
