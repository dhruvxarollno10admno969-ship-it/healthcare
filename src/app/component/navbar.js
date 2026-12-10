
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, HeartPulse, Phone } from "lucide-react";
import "./navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Service", href: "/#service" },
    { name: "Appointment", href: "/#appointment" },
    { name: "Department", href: "/#department" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link
          href="/#home"
          className="logo"
          onClick={() => setIsOpen(false)}
        >
          <span className="logo-icon">
            <HeartPulse size={25} />
          </span>
          <span>
            Cardio<span className="logo-highlight">Care</span>
          </span>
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
        </nav>

        <Link
          href="/#appointments"
          className="nav-call"
          onClick={() => setIsOpen(false)}
        >
          <Phone size={17} />
          <span>Book Appointment</span>
        </Link>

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
