
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users,
  ArrowRight,
  Activity,
  Award,
  Clock,
} from "lucide-react";

import "./style.css";

const features = [
  {
    icon: Stethoscope,
    title: "Expert Cardiologists",
    description:
      "Experienced heart specialists dedicated to accurate diagnosis and personalized treatment.",
  },
  {
    icon: ShieldCheck,
    title: "Advanced Technology",
    description:
      "Modern diagnostic equipment and innovative cardiac care facilities.",
  },
  {
    icon: HeartPulse,
    title: "Patient First",
    description:
      "Compassionate care focused on your comfort, health, and recovery.",
  },
];

const stats = [
  { number: "15+", label: "Years of Experience", icon: Award },
  { number: "25+", label: "Expert Specialists", icon: Users },
  { number: "10K+", label: "Happy Patients", icon: HeartPulse },
  { number: "24/7", label: "Patient Support", icon: Clock },
];

export default function AboutPage() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-hero-container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="about-tag">
              <HeartPulse size={16} /> ABOUT CARDIOCARE
            </span>

            <h1>
              Caring For Hearts.
              <span> Changing Lives.</span>
            </h1>

            <p>
              At CardioCare, we believe every heartbeat matters. Our mission
              is to provide advanced cardiac care with compassion,
              dedication, and excellence.
            </p>

            <Link href="/contact" className="about-btn">
              Get In Touch <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="about-hero-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85"
              alt="Medical professionals providing patient care"
            />

            <div className="about-image-card">
              <HeartPulse size={28} />
              <div>
                <strong>Your Heart Matters</strong>
                <span>Care you can trust</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      <section className="about-story">
        <div className="about-story-container">
          <motion.div
            className="about-story-image"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=85"
              alt="Doctor working in a modern healthcare environment"
            />
          </motion.div>

          <motion.div
            className="about-story-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-section-tag">OUR STORY</span>

            <h2>
              Dedicated To
              <span> Better Heart Health</span>
            </h2>

            <p>
              CardioCare was built around one simple belief: quality heart
              care should combine medical expertise with genuine human
              compassion.
            </p>

            <p>
              We bring together skilled professionals, modern technology,
              and a patient-focused approach to support people at every
              stage of their cardiac health journey.
            </p>

            <div className="about-story-points">
              <div>
                <ShieldCheck size={21} />
                <span>Quality-focused healthcare</span>
              </div>

              <div>
                <Activity size={21} />
                <span>Modern cardiac solutions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="about-stats-container">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                className="about-stat-card"
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <Icon size={28} />
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </section>


      <section className="about-why">
        <div className="about-heading">
          <span className="about-section-tag">WHY CARDIOCARE</span>
          <h2>
            Healthcare With <span>A Difference</span>
          </h2>
          <p>
            More than medical treatment, we provide care built around you.
          </p>
        </div>

        <div className="about-features">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="about-feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="about-feature-icon">
                  <Icon size={30} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <span className="about-section-tag">YOUR HEALTH MATTERS</span>
          <h2>Take The First Step Towards A Healthier Heart.</h2>
          <p>
            Connect with our team and learn more about our cardiac care
            services.
          </p>
        </div>

        <Link href="/contact" className="about-btn">
          Contact Us <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
