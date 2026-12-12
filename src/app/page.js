import Link from "next/link";
import "./globals.css";
import Hero from "./home/page";
import TourPackage from "./tourpackage/page";
export default function Home() {
  return (
    <main>
     <Hero/>
     <TourPackage/>
    </main>
  );
}