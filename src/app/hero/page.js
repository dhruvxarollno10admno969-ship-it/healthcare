
"use client";
import "./hero.css";
import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Clock,
  CalendarCheck,
  Activity,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg-circle hero-circle-one"></div>
        <div className="hero-bg-circle hero-circle-two"></div>

        <div className="hero-container">
          {/* LEFT CONTENT */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge">
              <span className="badge-pulse"></span>
              Trusted Cardiac Care Center
            </div>

            
            <h1>
              Your Heart.
              <br />
              Our <span>Priority.</span>
            </h1>

            <p className="hero-description">
              Experience advanced heart care with expert cardiologists,
              modern technology and compassionate treatment.
              Your journey to a healthier heart starts here.
            </p>

            <div className="hero-features">
              <div>
                <ShieldCheck size={18} />
                <span>Expert Specialists</span>
              </div>

              <div>
                <Clock size={18} />
                <span>24/7 Support</span>
              </div>

              <div>
                <HeartPulse size={18} />
                <span>Advanced Care</span>
              </div>
            </div>

            <div className="hero-buttons">
              <Link href="/contact" className="hero-primary-btn">
                Book Appointment
                <ArrowRight size={19} />
              </Link>

              <Link href="/services" className="hero-secondary-btn">
                Explore Services
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <Stethoscope size={23} />
              </div>
              <div>
                <strong>Care that puts you first</strong>
                <p>Professional treatment. Personal attention.</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=85"
                alt="Professional medical doctor"
                className="hero-doctor-image"
              />

              <div className="image-overlay"></div>

              <div className="hero-image-label">
                <span className="label-icon">
                  <HeartPulse size={21} />
                </span>
                <div>
                  <strong>Heart Health Matters</strong>
                  <p>Care beyond expectations</p>
                </div>
              </div>
            </div>

            {/* FLOATING HEART RATE CARD */}
            <motion.div
              className="floating-card heart-rate-card"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="floating-card-icon">
                <Activity size={22} />
              </div>
              <div>
                <span>Heart Monitoring</span>
                <strong>Advanced Care</strong>
              </div>
              <div className="heartbeat-line">
                <svg viewBox="0 0 100 35">
                  <path
                    d="M0 18 H20 L28 18 L35 5 L43 30 L51 12 L58 18 H100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* FLOATING APPOINTMENT CARD */}
            <motion.div
              className="floating-card appointment-card"
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="appointment-icon">
                <CalendarCheck size={23} />
              </div>
              <div>
                <strong>Need a Checkup?</strong>
                <span>Book your consultation</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM STATS */}
        <div className="hero-stats">
          <div className="hero-stat">
            <strong>Expert</strong>
            <span>Medical Professionals</span>
          </div>

          <div className="hero-stat">
            <strong>Modern</strong>
            <span>Medical Technology</span>
          </div>

          <div className="hero-stat">
            <strong>24/7</strong>
            <span>Patient Support</span>
          </div>

          <div className="hero-stat">
            <strong>Personal</strong>
            <span>Patient Care</span>
          </div>
        </div>
      </section>
    </>
  );
}
