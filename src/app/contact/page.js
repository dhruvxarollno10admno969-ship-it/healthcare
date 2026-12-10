
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  HeartPulse,
} from "lucide-react";
import "./style.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const contactDetails = [
    {
      icon: <MapPin size={22} />,
      title: "Our Location",
      value: "Your Hospital Address, City, India",
    },
    {
      icon: <Phone size={22} />,
      title: "Call Us",
      value: "+91 98765 43210",
    },
    {
      icon: <Mail size={22} />,
      title: "Email Us",
      value: "contact@cardiocare.com",
    },
    {
      icon: <Clock size={22} />,
      title: "Working Hours",
      value: "Monday – Saturday, 9 AM – 6 PM",
    },
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Frontend demonstration only. No message is sent to a server.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-tag">
            <HeartPulse size={17} />
            GET IN TOUCH
          </span>

          <h2>
            We're Here for <span>Your Heart.</span>
          </h2>

          <p>
            Have a question or need assistance? Contact our team.
            We are here to help you take the next step toward better
            heart health.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-info-heading">
              <h3>Contact Information</h3>
              <p>
                Reach out to us through any of the following channels.
              </p>
            </div>

            <div className="contact-details">
              {contactDetails.map((item) => (
                <div className="contact-detail" key={item.title}>
                  <div className="contact-detail-icon">
                    {item.icon}
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-info-bottom">
              <HeartPulse size={35} />
              <div>
                <h4>CardioCare</h4>
                <p>Your Heart, Our Priority.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Send Us a Message</h3>
            <p className="contact-form-subtitle">
              Fill out the form below and let us know how we can help.
            </p>

            {submitted && (
              <div className="contact-success" role="status">
                <CheckCircle size={20} />
                <span>
                  Form submitted successfully! This is a frontend demo;
                  no message has been sent.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9+\-\s()]{7,15}"
                    title="Enter a valid phone number"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
