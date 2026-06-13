"use client";

import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import { motion } from 'framer-motion';

export default function About() {
  const values = [
    {
      title: 'Security First',
      desc: 'Patient records demand absolute privacy. Hypocrates is built with end-to-end encryption, regular penetration audits, and full HIPAA compliance.'
    },
    {
      title: 'Physician-Centric',
      desc: 'We design alongside active medical practitioners. Our features are built to save clinicians time and adapt seamlessly to real consultations.'
    },
    {
      title: 'Patient-First Care',
      desc: 'By automating administrative overhead, we return hours to clinicians, letting them build closer connections with the patients they treat.'
    }
  ];

  const milestones = [
    {
      year: '2024',
      title: 'Hypocrates Founded',
      desc: 'Frustrated by slow, complex EHR systems, a team of medical practitioners and AI researchers joined forces to build a unified system.'
    },
    {
      year: '2025',
      title: 'Clinical AI Rollout',
      desc: 'Launched our ambient transcription and SOAP note compiler, saving our beta clinic partners over 15 hours per week per physician.'
    },
    {
      year: '2026',
      title: 'Specialty Workflows',
      desc: 'Expanded our modular ecosystem to build specialized templates and pipelines for Dental, Dermatology, ENT, and other clinics.'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Bringing Clinic Management<br />Into the AI Era
            </h1>
            <p className={styles.subtitle}>
              We are on a mission to build the most efficient, secure, and intuitive clinic operating platform ever created.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.contentSection}>
          <AnimateIn className={styles.buildCard}>
            <h2>Why We Build</h2>
            <p>
              Modern healthcare clinics are burdened by admin. Doctors spend up to 40% of their workday typing notes, filling compliance sheets, and auditing insurance claims instead of treating patients.
            </p>
            <p>
              Hypocrates was created to change this. We integrate modern artificial intelligence directly into clinic schedulers, intake flows, and charting environments, creating a smooth experience for staff and patients alike.
            </p>
            <div className={styles.metricBox}>
              <div className={styles.metricValue}>40%</div>
              <div className={styles.metricLabel}>
                of the physician workday is currently lost to administrative burden and screen time.
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2} className={styles.missionCard}>
            <h2>Our Core Mission</h2>
            <blockquote className={styles.missionQuote}>
              &quot;Reclaiming clinical hours from screens and keyboards to focus on what matters most: <span className={styles.highlight}>human care</span>.&quot;
            </blockquote>
          </AnimateIn>
        </div>

        <div className={styles.valuesSection}>
          <AnimateIn>
            <h2>Our Core Values</h2>
          </AnimateIn>
          <div className={styles.valuesGrid}>
            {values.map((val, idx) => (
              <AnimateIn key={idx} delay={idx * 0.15}>
                <div className={styles.valueCard}>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        <div className={styles.timelineSection}>
          <AnimateIn>
            <h2 className={styles.timelineTitle}>Our Journey</h2>
          </AnimateIn>

          <div className={styles.timeline}>
            {milestones.map((item, idx) => (
              <div key={idx} className={styles.timelineItem}>
                <motion.div 
                  className={styles.timelineDot}
                  initial={{ scale: 0.3, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                />
                <motion.div
                  className={styles.timelineContent}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
                >
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
