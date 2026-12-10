
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  User,
  Mail,
  Phone,
  Stethoscope,
  MessageSquare,
  CheckCircle,
  HeartPulse,
} from "lucide-react";

import "./style.css";

export default function AppointmentsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    date: "",
    time: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      date: "",
      time: "",
      message: "",
    });
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <main className="appointment-page">
      <section className="appointment-container">


        <motion.div
          className="appointment-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="appointment-label">
            <HeartPulse size={17} />
            BOOK AN APPOINTMENT
          </span>

          <h2>
            Your Health Deserves
            <span> The Best Care.</span>
          </h2>

          <p>
            Schedule your appointment with our healthcare team.
            Take the first step towards better heart health.
          </p>

          <div className="appointment-benefits">
            <div>
              <span className="appointment-benefit-icon">
                <Stethoscope size={23} />
              </span>
              <div>
                <h4>Expert Specialists</h4>
                <p>Professional cardiac healthcare.</p>
              </div>
            </div>

            <div>
              <span className="appointment-benefit-icon">
                <Clock size={23} />
              </span>
              <div>
                <h4>Flexible Scheduling</h4>
                <p>Choose a convenient appointment time.</p>
              </div>
            </div>

            <div>
              <span className="appointment-benefit-icon">
                <CheckCircle size={23} />
              </span>
              <div>
                <h4>Patient-Focused Care</h4>
                <p>Your comfort and health come first.</p>
              </div>
            </div>
          </div>

          <div className="appointment-help">
            <Phone size={21} />
            <div>
              <span>Need assistance?</span>
              <h4>Contact Our Team</h4>
            </div>
          </div>
        </motion.div>


        <motion.div
          className="appointment-form-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="appointment-form-heading">
            <h3>Schedule Your Visit</h3>
            <p>Fill in your details to request an appointment.</p>
          </div>

          {success && (
            <div className="appointment-success">
              <CheckCircle size={21} />
              <span>
                Your appointment request has been submitted successfully!
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="appointment-field">
              <label>Full Name *</label>
              <div className="appointment-input">
                <User size={18} />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="appointment-row">
              <div className="appointment-field">
                <label>Email Address *</label>
                <div className="appointment-input">
                  <Mail size={18} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="appointment-field">
                <label>Phone Number *</label>
                <div className="appointment-input">
                  <Phone size={18} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9+\-\s()]{7,20}"
                    title="Enter a valid phone number"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="appointment-field">
              <label>Select Department *</label>
              <div className="appointment-input">
                <Stethoscope size={18} />
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a department</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Cardiac Diagnostics">Cardiac Diagnostics</option>
                  <option value="Preventive Cardiology">Preventive Cardiology</option>
                  <option value="Cardiac Rehabilitation">Cardiac Rehabilitation</option>
                </select>
              </div>
            </div>

            <div className="appointment-row">
              <div className="appointment-field">
                <label>Appointment Date *</label>
                <div className="appointment-input">
                  <CalendarDays size={18} />
                  <input
                    type="date"
                    name="date"
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="appointment-field">
                <label>Preferred Time *</label>
                <div className="appointment-input">
                  <Clock size={18} />
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="appointment-field">
              <label>Additional Message</label>
              <div className="appointment-input appointment-textarea">
                <MessageSquare size={18} />
                <textarea
                  name="message"
                  placeholder="Tell us anything we should know..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
            </div>

            <button type="submit" className="appointment-submit">
              Request Appointment
              <CalendarDays size={19} />
            </button>

            <p className="appointment-note">
              This is a demonstration form. No real appointment is booked.
            </p>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
