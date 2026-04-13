import logo from './logo.svg';
import './App.css';
import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import WhyChooseUs from "./components/WhyChooseUs";
import Categories from "./components/Categories";
import DeliveryAreas from "./components/DeliveryAreas";
import Footer from "./components/Footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faTruck, faStar,faUtensils } from '@fortawesome/free-solid-svg-icons';
function App() {
 return (
    <div>
      <Navbar/>
      <Header />
      <WhyChooseUs />
      <Categories />
      <DeliveryAreas />
      <Footer />
    </div>
  );
}
export default App;
