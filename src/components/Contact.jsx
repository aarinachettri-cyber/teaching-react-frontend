import React from "react";

export function Contact() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Us</h2>

      <form style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "400px"
      }}>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Message"></textarea>
        <button>Send Message</button>
      </form>
    </div>
  );
}
