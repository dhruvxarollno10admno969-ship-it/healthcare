
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";

import "./style.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">
          <span className="hero-tag">
            TOUR PACKAGE BOOKING NOW!
          </span>

          <h1>
            Take The Best
            <br />
            Weekend And
            <br />
            Enjoy Your Place
          </h1>

          <p className="hero-description">
            Discover beautiful destinations, explore amazing
            places and create unforgettable memories with
            WISP Travel.
          </p>

          <div className="hero-buttons">
            <Link href="/#tour-package" className="discover-btn">
              DISCOVER PLACE
              <FaArrowRight />
            </Link>

          </div>
        </div>

        
        <div className="hero-visual">
          <div className="hero-yellow-shape"></div>

          <div className="location-card">
            <FaMapMarkerAlt />
            <span>New York State, USA</span>
          </div>

          <img
            className="hero-image"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_daGnTbYE3jFAkHCXLsMV6prJ6C8FE04r1pH78ADlug&s=10"
            alt="Traveler exploring a beautiful destination"
          />

          <div className="destination-card">
            <div className="destination-image">
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
