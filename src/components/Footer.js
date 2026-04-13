import React from "react";
import "./Footer.css"; // import CSS

function Footer() {
  return (
    <footer className="footer">
      <h2>Ready to Order?</h2>
      <p>Join thousands of satisfied customers and order your favorite food today!</p>
      <button className="btn-order">
        Order Now <span className="arrow">→</span>
      </button>
    </footer>
  );
}

export default Footer;
