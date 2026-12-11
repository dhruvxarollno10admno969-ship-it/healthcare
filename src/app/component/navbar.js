
"use client";

import { useState } from "react";
import Link from "next/link";
import { Im500Px } from "react-icons/im";
import "./navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Tour Package", href: "/#tour-package" },
    { name: "Gallery", href: "/#gallery" },
    { name: "Blog", href: "/#blog" },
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
            <Im500Px size={25} />
          </span>

          <span>
            WISP <span className="logo-highlight">TRAVEL</span>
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

      </div>
    </header>
  );
}
