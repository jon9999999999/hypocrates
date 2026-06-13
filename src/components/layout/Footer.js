"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimateIn from '@/components/ui/AnimateIn';
import styles from './Footer.module.css';

export default function Footer() {
  const logoText = "Hypocrates";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150
      }
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandFullWidth}>
          <motion.div
            className={styles.logo}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {logoText.split("").map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
          <AnimateIn delay={logoText.length * 0.08 + 0.15} once={true} margin="-50px">
            <p className={styles.description}>
              The AI Management System for Modern Healthcare Clinics
            </p>
          </AnimateIn>
        </div>
        <div className={styles.bottomSection}>
          <div className={styles.linksGrid}>
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Product</h4>
              <Link href="/platform" className={styles.link}>Platform Overview</Link>
              <Link href="/features" className={styles.link}>Features & Modules</Link>
              <Link href="/integrations" className={styles.link}>Integrations</Link>
              <Link href="/demo" className={styles.link}>Pricing & Demo</Link>
            </div>
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Solutions</h4>
              <Link href="/solutions/dental" className={styles.link}>Dental Clinics</Link>
              <Link href="/solutions/dermatology" className={styles.link}>Dermatology</Link>
              <Link href="/solutions/plastic-surgery" className={styles.link}>Plastic Surgery</Link>
              <Link href="/solutions/ent" className={styles.link}>ENT Clinics</Link>
              <Link href="/solutions/nutrition" className={styles.link}>Nutrition Clinics</Link>
              <Link href="/solutions/physiotherapy" className={styles.link}>Physiotherapy Clinics</Link>
              <Link href="/solutions/eye-center" className={styles.link}>Eye Centers</Link>
            </div>
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Company</h4>
              <Link href="/about" className={styles.link}>About Us</Link>
              <Link href="/resources" className={styles.link}>Resources</Link>
              <Link href="/contact" className={styles.link}>Contact</Link>
              <Link href="/careers" className={styles.link}>Careers</Link>
              <Link href="/partner-program" className={styles.link}>Partner Program</Link>
            </div>
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Legal & Trust</h4>
              <Link href="/legal/privacy-policy" className={styles.link}>Privacy Policy</Link>
              <Link href="/legal/terms-of-service" className={styles.link}>Terms of Service</Link>
              <Link href="/legal/cookie-policy" className={styles.link}>Cookie Policy</Link>
              <Link href="/legal/data-protection-policy" className={styles.link}>Data Protection</Link>
              <Link href="/legal/hipaa-compliance" className={styles.link}>HIPAA Compliance</Link>
              <Link href="/legal/gdpr-compliance" className={styles.link}>GDPR Compliance</Link>
              <Link href="/legal/security" className={styles.link}>Security</Link>
              <Link href="/compliance" className={styles.link}>Trust Center</Link>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={styles.container}>
          <div className={styles.disclaimerBox}>
            <p className={styles.disclaimerText}>
              <strong>Disclaimer:</strong> Hypocrates is an AI-powered administrative assistant designed to optimize clinical documentation. The platform does not provide medical advice, diagnosis, or treatment. Licensed healthcare professionals are solely responsible for reviewing and verifying the accuracy, completeness, and appropriateness of all documentation, notes, and records generated or processed by the system before clinical use.
            </p>
          </div>
          <p>&copy; {new Date().getFullYear()} Hypocrates. All rights reserved.</p>
          <div className={styles.socials}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
              <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
              <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter">
              <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
