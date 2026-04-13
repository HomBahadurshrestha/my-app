import React from "react";
import "./Header.css";
import promoImg from "./Food Delivery App.png"; 
function Header() {
  return (
    <section className="header-section">
      <header className="header">
        <h1>Authentic Nepali Cuisine Delivered to Your Doorstep</h1>
        <p className="subtext">
          Enjoy delicious food, premium liquor, and quality meat available 24/7
          in Kathmandu, Lalitpur, and Bhaktapur.
        </p>
        <div className="buttons">
          <button className="btn-primary">Order Now</button>
          <button className="btn-secondary">View Services</button>
        </div>

        <div className="stats">
          <div className="stat">
            <h3>1000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Daily Orders</p>
          </div>
          <div className="stat">
            <h3>4.8★</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </header>

      {/* Right side: promotional image */}
      <div className="visuals">
        <img src={promoImg} alt="Food Delivery Promotion" className="promo-image" />
        <p className="footer-text">Food Delivery Application</p>
      </div>
    </section>
  );
}

export default Header;
