import Link from "next/link";
import { Im500Px } from "react-icons/im";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <Link href="/" className="footer-logo-link">
            <span className="footer-logo-icon">
              <Im500Px size={25} />
            </span>
            <span>WISP TRAVEL</span>
          </Link>

          <p>
            There are many variations of passages of We partner with businesses
            of every size to plan, design and deliver digital solutions that are
            secure, scalable and built around real customer needs, with ongoing
            support after launch.
          </p>
        </div>

        <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
                <li><Link href="/#home">Home</Link></li>
                <li><Link href="/#about">About</Link></li>
                <li><Link href="/#tour-package">Tour Package</Link></li>
                <li><Link href="/#gallery">Gallery</Link></li>
                <li><Link href="/#blog">Blog</Link></li>
                <li><Link href="/#contact">Contact</Link></li>
            </ul>
        </div>

        <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>123 Main Street, Anytown, USA</p>
            <p>Email: info@wisptravel.com</p>
            <p>Phone: (123) 456-7890</p>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; 2026 WISP TRAVEL. All rights reserved.
      </div>
    </footer>
  );
}
