import React from "react";
import "./Categories.css";
import foodImg from "./Food.jpg";
import liquorImg from "./Liquor.jpg";
import meatImg from "./Meat.jpg";

function Categories() {
  const categories = [
    { name: "Food", 
      desc: "Authentic Nepali cuisine and popular dishes.",
      image:foodImg },
    { name: "Liquor", 
      desc: "Premium selection of wines, beers, and spirits." ,
      image:liquorImg
    },
    { name: "Meat", 
      desc: "Fresh and quality meat for your cooking needs.",
      image:meatImg
    }
  ];

  return (
    <section className="categories">
      <h2>Our Categories</h2>
      <div className="category-list">
        {categories.map((c, index) => (
          <div key={index} className="category">
            <img src={c.image} alt={c.name} className="category-image" />
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
