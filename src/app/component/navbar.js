
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, HeartPulse, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name : "Appointments", href: "/appointments" },
    { name: "Departments", href: "/departments" },

    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link href="/" className="logo">
          <span className="logo-icon"><HeartPulse size={25} /></span>
          <span>Cardio<span className="logo-highlight">Care</span></span>
        </Link>

        <nav className={`nav-links ${isOpen ? "nav-open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {/* <a href="tel:+911234567890" className="nav-mobile-call">
            <Phone size={17} /> Call Us
          </a> */}
        </nav>

        <a href="Appointments" className="nav-call">
          <Phone size={17} />
          <span>Book Appointment</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}
