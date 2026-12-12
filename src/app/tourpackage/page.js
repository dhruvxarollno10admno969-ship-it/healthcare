
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import "./style.css";

const packages = [
  {
    country: "GREECE",
    discount: "50% OFF",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85",
  },
  {
    country: "UNITED STATES",
    discount: "50% OFF",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
  },
  {
    country: "SPAIN",
    discount: "50% OFF",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=900&q=85",
  },
];

export default function TourPackage() {
  return (
    <section className="tour-section" id="tour-package">

      <div className="tour-heading">
        <h2>Top Tour Packages</h2>
      </div>

      <div className="tour-container">
        {packages.map((item) => (
          <div className="tour-card" key={item.country}>

            <img
              src={item.image}
              alt={item.country}
              className="tour-card-image"
            />

            <div className="discount-badge">
                {item.discount.replace(" OFF", "")} OFF
            </div>

            <div className="tour-card-overlay">
              <h3>{item.country}</h3>

              <div className="tour-stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
               
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
