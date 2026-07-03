import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const cities = ["Delhi", "Noida", "Gurgaon", "Bangalore", "Mumbai","Gr.Noida"];
  const [location, setLocation] = useState("Delhi");

  return (
    <nav className="navbar">
      <div className="nav-left">
        <select
          className="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>

        <Link to="/furniture">Furniture</Link>
        <Link to="/flatmates">Flatmates</Link>
        <Link to="/coliving">PG/Coliving</Link>
        <Link to="/rentals">Rentals</Link>
      </div>

      <div className="nav-center">
        <Link to="/" className="brand-logo-link" aria-label="Renting Carnival Home">
          <img src="/Logo.png" alt="Renting Carnival Logo" className="navbar-logo-img" />
        </Link>
      </div>

      <div className="nav-right">
        <Link to="/packages">Packages</Link>
        <Link to="/combos">Combos</Link>
        <Link to="/contact">Book Consultation</Link>

        <Link to="/dashboard" className="fav-nav-btn" aria-label="Favorites" style={{ display: 'flex', alignItems: 'center', color: 'white', transition: 'transform 0.3s ease' }}>
          <Heart size={20} className="heart-icon" />
        </Link>

        <Link to="/login" className="login-btn">Login</Link>

        <ShoppingCart className="cart-btn" size={22} onClick={() => alert('Opening Renting Carnival Cart...')} />
      </div>
    </nav>
  );
}