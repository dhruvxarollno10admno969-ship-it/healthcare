
import Hero from "./hero/page";
import About from "./about/page";
import Service from "./service/page";
import Appointment from "./appointment/pages";
import Department from "./departments/page";
import Contact from "./contact/page"; 
export default function Home() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="service">
        <Service />
      </section>

      <section id="appointment">
        <Appointment />
      </section>

      <section id="department">
        <Department />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}
