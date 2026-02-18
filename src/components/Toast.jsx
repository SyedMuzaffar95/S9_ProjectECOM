import React from "react";

export default function Toast({ visible, message }) {
  return (
    <div aria-live="polite" aria-atomic="true">
      <div className={`site-toast ${visible ? "show" : ""}`}>
        <div className="toast-inner">{message}</div>
      </div>
    </div>
  );
}
