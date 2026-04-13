import React from "react";
import "./Navbar.css"; // optional separate CSS file

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Logo Here</div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Order Now</li>
        <li>Services</li>
        <li>Reviews</li>
        <li>Contact</li>
      </ul>
      <div className="nav-right">
        <span className="open">🕒 Open 24/7</span>
        <button className="login">Login</button>
        <button className="cart">Cart</button>
      </div>
    </nav>
  );
}

export default Navbar;
