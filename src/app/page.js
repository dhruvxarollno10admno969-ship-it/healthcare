import Link from "next/link";
import "./globals.css";
export default function Home() {
  return (
    <main>
      <div className="home-page">
        <h1 className="heading">Tour Package booking now!</h1>
        <p className="paragraph">Take The Best Weekend </p>
        <p className="paragraph">Tour Package Booking</p>

        <div className="button-container">
        <Link href="/#tour-package">
          Discover Places
        </Link>
        </div>
      </div>
    </main>
  );
}