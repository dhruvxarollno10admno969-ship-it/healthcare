
"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Activity,
  Stethoscope,
  ShieldCheck,
  Brain,
  ClipboardPlus,
  ArrowUpRight,
  Microscope,
  HeartHandshake,
} from "lucide-react";

import "./style.css";

const departments = [
  {
    number: "01",
    icon: HeartPulse,
    title: "Cardiology",
    description:
      "Comprehensive evaluation and care focused on maintaining heart health and managing cardiovascular conditions.",
    services: ["Heart Consultation", "Cardiac Checkups"],
  },
  {
    number: "02",
    icon: Microscope,
    title: "Clinical Diagnostics",
    description:
      "Diagnostic services designed to help healthcare professionals evaluate cardiovascular health.",
    services: ["ECG", "Diagnostic Testing"],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Preventive Cardiology",
    description:
      "Preventive health assessments and lifestyle guidance to support long-term cardiovascular wellness.",
    services: ["Risk Assessment", "Health Screening"],
  },
  {
    number: "04",
    icon: Activity,
    title: "Cardiac Rehabilitation",
    description:
      "Structured recovery and lifestyle support for patients following cardiac treatment or medical events.",
    services: ["Recovery Support", "Lifestyle Guidance"],
  },
  {
    number: "05",
    icon: Stethoscope,
    title: "Emergency Cardiac Care",
    description:
      "Support and coordination for urgent cardiac evaluation and emergency medical attention.",
    services: ["Urgent Assessment", "Patient Support"],
  },
  {
    number: "06",
    icon: Brain,
    title: "Heart Failure Management",
    description:
      "Ongoing assessment and care planning to support people living with heart failure.",
    services: ["Care Planning", "Regular Monitoring"],
  },
];

export default function DepartmentsPage() {
  return (
    <main className="departments-page">

   
      <section className="departments-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="departments-header-content"
        >
          <span className="departments-label">
            <HeartPulse size={18} />
            OUR DEPARTMENTS
          </span>

          <h1>
            Specialized Care.
            <span> Better Health.</span>
          </h1>

          <p>
            Explore our specialized healthcare departments, bringing
            together professional expertise and a patient-first approach
            to cardiovascular wellness.
          </p>
        </motion.div>
      </section>


      <section className="departments-content">

        <div className="departments-heading">
          <span>OUR SPECIALTIES</span>
          <h2>
            Medical Care For
            <span> Every Heart.</span>
          </h2>
          <p>
            Our departments focus on different aspects of cardiac
            healthcare and patient support.
          </p>
        </div>

        <div className="departments-grid">
          {departments.map((department, index) => {
            const Icon = department.icon;

            return (
              <motion.article
                key={department.number}
                className="department-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="department-card-top">
                  <div className="department-icon">
                    <Icon size={30} />
                  </div>

                  <span>{department.number}</span>
                </div>

                <h3>{department.title}</h3>

                <p>{department.description}</p>

                <div className="department-services">
                  {department.services.map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>

                <a
                  href="/#appointments"
                  className="department-link"
                >
                  Book Consultation
                  <ArrowUpRight size={18} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>


      <section className="departments-banner">
        <div className="departments-banner-icon">
          <HeartHandshake size={38} />
        </div>

        <div className="departments-banner-content">
          <span>CARE THAT PUTS YOU FIRST</span>

          <h2>
            Your Heart Health Is Our Priority.
          </h2>

          <p>
            Get connected with the right healthcare department for
            your needs.
          </p>
        </div>

        <a href="/#appointments" className="departments-banner-button">
          Book Appointment
          <ArrowUpRight size={19} />
        </a>
      </section>

    </main>
  );
}
