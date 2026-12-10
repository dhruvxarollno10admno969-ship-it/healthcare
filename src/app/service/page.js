
"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Activity,
  Stethoscope,
  Heart,
  ClipboardPlus,
  ShieldCheck,
  ArrowUpRight,
  Brain,
} from "lucide-react";

import "./style.css";

const services = [
  {
    icon: HeartPulse,
    number: "01",
    title: "Cardiac Consultation",
    description:
      "Personalized heart health consultations with experienced cardiac specialists to understand your condition and treatment needs.",
    tags: ["Heart Checkup", "Expert Advice"],
  },
  {
    icon: Activity,
    number: "02",
    title: "ECG & Heart Monitoring",
    description:
      "Advanced heart monitoring and electrocardiogram testing to evaluate heart rhythm and electrical activity.",
    tags: ["ECG Testing", "Heart Rhythm"],
  },
  {
    icon: Stethoscope,
    number: "03",
    title: "Cardiac Diagnostics",
    description:
      "Comprehensive diagnostic services to help identify and evaluate potential cardiovascular conditions.",
    tags: ["Diagnosis", "Health Screening"],
  },
  {
    icon: Heart,
    number: "04",
    title: "Preventive Cardiology",
    description:
      "Personalized guidance and preventive care focused on reducing cardiovascular risks and supporting long-term heart health.",
    tags: ["Risk Assessment", "Prevention"],
  },
  {
    icon: ClipboardPlus,
    number: "05",
    title: "Cardiac Rehabilitation",
    description:
      "Structured recovery support designed to help patients improve their health and quality of life after cardiac events.",
    tags: ["Recovery", "Lifestyle Support"],
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "Emergency Heart Care",
    description:
      "Guidance and coordination for urgent cardiac care. For a suspected heart emergency, seek emergency medical services immediately.",
    tags: ["Urgent Care", "Patient Support"],
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      {/* HEADER */}
      <section className="services-header">
        <motion.div
          className="services-header-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="services-label">
            <HeartPulse size={17} />
            OUR MEDICAL SERVICES
          </span>

          <h1>
            Complete Care For
            <span> Your Heart.</span>
          </h1>

          <p>
            Discover comprehensive cardiac healthcare supported by modern
            technology, experienced professionals, and a patient-first
            approach.
          </p>
        </motion.div>
      </section>

      {/* SERVICES GRID */}
      <section className="services-content">
        <div className="services-intro">
          <div>
            <span className="services-small-label">WHAT WE OFFER</span>
            <h2>
              Healthcare Designed
              <span> Around You</span>
            </h2>
          </div>

          <p>
            From preventive screenings to recovery support, explore our
            range of cardiac healthcare services.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={29} />
                  </div>

                  <span className="service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="service-card-bottom">
                  <span>Explore Service</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="services-feature">
        <div className="services-feature-image">
          <img
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=85"
            alt="Healthcare professional examining a patient"
          />
        </div>

        <div className="services-feature-content">
          <span className="services-small-label">OUR APPROACH</span>

          <h2>
            Your Heart Deserves
            <span> Expert Attention.</span>
          </h2>

          <p>
            We believe quality cardiac healthcare starts with listening,
            understanding, and creating a care plan around each patient's
            needs.
          </p>

          <div className="services-feature-point">
            <ShieldCheck size={22} />
            <span>Patient-focused healthcare</span>
          </div>

          <div className="services-feature-point">
            <Brain size={22} />
            <span>Modern medical technology</span>
          </div>

          <div className="services-feature-point">
            <HeartPulse size={22} />
            <span>Comprehensive cardiac support</span>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="services-bottom">
        <div>
          <span>LET'S TAKE CARE OF YOUR HEART</span>
          <h2>Better Heart Health Starts With The Right Care.</h2>
          <p>
            Contact our team to learn about available services and
            appointments.
          </p>
        </div>

        <a href="#appointments" className="services-cta-button">
          Book An Appointment <ArrowUpRight size={19} />
        </a>
      </section>
    </main>
  );
}
