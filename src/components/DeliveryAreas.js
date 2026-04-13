import React from "react";
import "./DeliveryAreas.css"; // import the CSS file
import { FaMapMarkerAlt } from "react-icons/fa"; // Font Awesome icon

function DeliveryAreas() {
  const areas = [
    { name: "Kathmandu", desc: "All major areas covered" },
    { name: "Lalitpur", desc: "All major areas covered" },
    { name: "Bhaktapur", desc: "All major areas covered" },
  ];
  return (
    <section className="delivery-areas">
      <h2>We Deliver To</h2>
      <p className="subtitle">Fast and reliable delivery across the Kathmandu Valley.</p>
      <div className="area-list">
        {areas.map((area, index) => (
          <div key={index} className="area-card">
            <FaMapMarkerAlt className="area-icon" />
            <h3>{area.name}</h3>
            <p>{area.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DeliveryAreas;
