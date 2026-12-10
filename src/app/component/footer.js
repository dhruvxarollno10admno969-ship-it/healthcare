
import Link from "next/link";
import { HeartPulse, MapPin, Phone, Mail } from "lucide-react";
import "./footer.css";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link href="/" className="logo footer-logo">
            <span className="logo-icon">
              <HeartPulse size={25} />
            </span>
            <span>
              Cardio<span className="logo-highlight">Care</span>
            </span>
          </Link>

          <p>
            Caring for your heart with advanced technology,
            experienced specialists and compassionate care.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><MapPin size={17} /> Phagwara, Punjab, India</p>
          <p><Phone size={17} /> +91 12345 67890</p>
          <p><Mail size={17} /> info@cardiocare.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 CardioCare. All rights reserved.
      </div>
    </footer>
  );
}
