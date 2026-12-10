
import "./globals.css";
import Navbar from "./component/navbar";
import Footer from "./component/footer";

export const metadata = {
  title: "CardioCare | Your Heart, Our Priority",
  description: "Advanced cardiac care with experienced specialists.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
