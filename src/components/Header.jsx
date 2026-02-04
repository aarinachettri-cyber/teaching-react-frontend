import React from "react";

export function Header() {
  return (
    <header className="bg-black text-white p-4">
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>

        <h1>Teaching React & Frontend</h1>

        <nav style={{ display: "flex", gap: "20px" }}>
          <a href="#">Home</a>
          <a href="#">Contact</a>
        </nav>

      </div>
    </header>
  );
}
