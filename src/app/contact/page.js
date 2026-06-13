"use client";

import { useState } from 'react';
import AnimateIn from '@/components/ui/AnimateIn';
import styles from './page.module.css';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '', email: '', clinic: '', role: '', subject: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const subjectText = formState.subject || 'Hypocrates Inquiry';
    const emailBody = `Full Name: ${formState.name}
Work Email: ${formState.email}
Clinic / Organization: ${formState.clinic || 'Not specified'}
Your Role: ${formState.role || 'Not specified'}
Subject: ${subjectText}

Message:
${formState.message}`;

    const mailtoUrl = `mailto:hypoocrates@gmail.com?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoUrl;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const offices = [
    {
      city: 'Tirana',
      flag: '🇦🇱',
      address: 'Rruga Ibrahim Rugova, Sky Tower, Floor 8, Tirana 1001, Albania',
      phone: '+355 4 222 0100',
      email: 'tirana@hypocrates.com'
    }
  ];

  const channels = [
    { icon: '💬', title: 'Sales Enquiries', desc: 'Talk to our solutions team about pricing, demos, and enterprise packages.', action: 'sales@hypocrates.ai' },
    { icon: '🛠️', title: 'Technical Support', desc: 'Get help from our clinical engineers with integrations and platform issues.', action: 'support@hypocrates.ai' },
    { icon: '📰', title: 'Press & Media', desc: 'Journalist or media inquiry? Our comms team will get back to you quickly.', action: 'press@hypocrates.ai' },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>We would love<br />to hear from you</h1>
            <p className={styles.subtitle}>
              Whether you are a clinic owner exploring Hypocrates, an existing customer needing support, or a partner — our team is here.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Contact channels */}
      <section className={styles.container}>
        <div className={styles.channelsGrid}>
          {channels.map((ch, idx) => (
            <AnimateIn key={idx} delay={idx * 0.1}>
              <a href={`mailto:${ch.action}`} className={styles.channelCard}>
                <span className={styles.channelIcon}>{ch.icon}</span>
                <h3 className={styles.channelTitle}>{ch.title}</h3>
                <p className={styles.channelDesc}>{ch.desc}</p>
                <span className={styles.channelEmail}>{ch.action} →</span>
              </a>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* Main contact form + offices */}
      <section className={styles.container}>
        <div className={styles.formOfficeLayout}>

          {/* Left: Form */}
          <AnimateIn className={styles.formWrapper}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <p className={styles.formSubtitle}>We typically respond within one business day.</p>
            </div>

            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <h3>Message received!</h3>
                <p>Thank you for reaching out. A member of our team will be in touch within 24 hours.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Dr. Sarah Bennett"
                      className={styles.input}
                      value={formState.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="email">Work Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="sarah@clinicname.com"
                      className={styles.input}
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="clinic">Clinic / Organization</label>
                    <input
                      id="clinic"
                      name="clinic"
                      type="text"
                      placeholder="Apex Dental Clinic"
                      className={styles.input}
                      value={formState.clinic}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="role">Your Role</label>
                    <select
                      id="role"
                      name="role"
                      className={styles.input}
                      value={formState.role}
                      onChange={handleChange}
                    >
                      <option value="">Select your role</option>
                      <option>Clinic Owner / Director</option>
                      <option>Physician / Specialist</option>
                      <option>Practice Manager</option>
                      <option>IT Administrator</option>
                      <option>Billing Specialist</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className={styles.input}
                    value={formState.subject}
                    onChange={handleChange}
                  >
                    <option value="">What can we help with?</option>
                    <option>Request a Demo</option>
                    <option>Pricing & Plans</option>
                    <option>Technical Support</option>
                    <option>Integration Question</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your clinic, your current challenges, or what you are looking to achieve with Hypocrates..."
                    className={`${styles.input} ${styles.textarea}`}
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? (
                    <span className={styles.btnInner}>
                      <span className={styles.spinner}></span>
                      Sending...
                    </span>
                  ) : (
                    <span className={styles.btnInner}>Send Message →</span>
                  )}
                </button>
              </form>
            )}
          </AnimateIn>

          {/* Right: Offices */}
          <AnimateIn delay={0.2} className={styles.officesWrapper}>
            <h2 className={styles.officesTitle}>Our Offices</h2>
            <div className={styles.officesList}>
              {offices.map((office, idx) => (
                <div key={idx} className={styles.officeCard}>
                  <div className={styles.officeFlag}>{office.flag}</div>
                  <div className={styles.officeDetails}>
                    <h3 className={styles.officeCity}>{office.city}</h3>
                    <p className={styles.officeAddress}>{office.address}</p>
                    <a href={`tel:${office.phone}`} className={styles.officeContact}>{office.phone}</a>
                    <a href={`mailto:${office.email}`} className={styles.officeContact}>{office.email}</a>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.supportHours}>
              <h3>Support Hours</h3>
              <p>Monday – Friday: <strong>8:00 AM – 8:00 PM GST</strong></p>
              <p>Emergency clinical support: <strong>24/7</strong></p>
            </div>
          </AnimateIn>

        </div>
      </section>
    </div>
  );
}
