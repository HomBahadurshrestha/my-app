import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faTruck, faUtensils, faStar } from "@fortawesome/free-solid-svg-icons";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const reasons = [
    { 
      title: "24/7 Service", 
      desc: "Order anytime, day or night. We’re always here for you.", 
      icon: faClock 
    },
    { 
      title: "Fast Delivery", 
      desc: "Quick delivery within 45–60 minutes across Kathmandu Valley.", 
      icon: faTruck 
    },
    { 
      title: "Quality Food", 
      desc: "Fresh ingredients and authentic recipes for the best taste.", 
      icon: faUtensils 
    },
    { 
      title: "Top Rated", 
      desc: "Loved by thousands of customers across Nepal.", 
      icon: faStar 
    }
  ];

  return (
    <section className="why-choose-us">
      <h2>Why Choose Us?</h2>
      <p className="subtitle">We’re committed to delivering the best food experience to your doorstep</p>
      <div className="reasons">
        {reasons.map((r, index) => (
          <div key={index} className="reason">
            <FontAwesomeIcon icon={r.icon} className="reason-icon" />
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default WhyChooseUs;
