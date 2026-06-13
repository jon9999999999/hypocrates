"use client";

import styles from '../../privacy/page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';

export default function HIPAACompliance() {
  const sections = [
    {
      id: 'what-is-hipaa',
      title: '1. What is HIPAA?',
      content: [
        `The Health Insurance Portability and Accountability Act (HIPAA) establishes national standards for protecting sensitive patient health information.`,
        `Healthcare organizations must ensure the confidentiality, integrity, availability, accountability, and secure access of Protected Health Information (PHI) at all times.`,
        `Hypocrates provides the administrative, technical, and physical safeguards needed to help our covered entity customers support compliance.`
      ]
    },
    {
      id: 'phi-secured',
      title: '2. Protected Health Information (PHI) Secured',
      content: [
        `Hypocrates secures critical clinical records within our environment including:`,
        `* Patient names, dates of birth, and contact information`,
        `* Medical histories, diagnoses, and treatment plans`,
        `* Clinical consultation audio files, transcriptions, and SOAP notes`,
        `* Imaging records, prescription histories, and laboratory results`,
        `* Appointment logs, billing details, and insurance communication`
      ]
    },
    {
      id: 'administrative-safeguards',
      title: '3. Administrative Safeguards',
      content: [
        `Hypocrates implements rigorous administrative controls to manage security parameters:`,
        `* **Role-Based Access Control (RBAC):** Restricts access parameters based on workforce roles (e.g., Owners, Admins, Doctors, Nurses, Receptionists, Assistants).`,
        `* **Identity & Session Management:** Individual account authorization, password complexity rules, and session controls.`,
        `* **Detailed Audit Logging:** Automatic logging of record access, editing events, metadata updates, and account configurations.`,
        `* **Workforce Security Training:** Mandatory HIPAA compliance and security training for all Hypocrates personnel.`
      ]
    },
    {
      id: 'technical-safeguards',
      title: '4. Technical Safeguards',
      content: [
        `We utilize advanced technical protocols to prevent unauthorized access to PHI:`,
        `* **Data Encryption:** All PHI is encrypted in transit using TLS 1.3 and at rest using AES-256 standard keys.`,
        `* **Secure Authentication:** Support for strong password enforcement and multi-factor authentication (MFA).`,
        `* **Automatic Session Timeout:** Interactive user sessions are automatically timed out after periods of inactivity to protect physical workstations.`,
        `* **Continuous Monitoring:** Ongoing log analysis, threat intelligence reporting, and security anomaly detection.`
      ]
    },
    {
      id: 'physical-safeguards',
      title: '5. Physical Safeguards',
      content: [
        `Our physical hosting environment supports rigorous facility access controls:`,
        `* **Secure Data Centers:** Hosted in enterprise-grade, certified cloud data center facilities with physical access barriers, security patrols, and biometric checks.`,
        `* **Workstation Security:** Policies restricting physical storage of PHI on employee workstations or portable media.`,
        `* **Device Disposal:** Secure data wiping and destruction protocols for media and server drives.`
      ]
    },
    {
      id: 'audit-logging',
      title: '6. Audit Logging Details',
      content: [
        `The platform records detailed logs across various event types for accountability:`,
        `* **Authentication Events:** Login attempts, logouts, password changes, and MFA verifications.`,
        `* **Data Operations:** Viewing records, downloading documents, editing SOAP notes, and record deletion.`,
        `* **Administrative Actions:** Permission edits, role changes, and account provisioning.`
      ]
    },
    {
      id: 'incident-response',
      title: '7. Incident Response & Breach Notification',
      content: [
        `Hypocrates maintains detailed incident response procedures for detecting, containing, and recovering from potential security incidents.`,
        `In the event of a confirmed breach affecting PHI, we will notify affected covered entities within 60 calendar days of discovery, or as required by the HIPAA Breach Notification Rule, whichever is sooner.`
      ]
    },
    {
      id: 'vendor-management',
      title: '8. Vendor & Subprocessor Management',
      content: [
        `All third-party vendors and subprocessors who handle PHI on behalf of Hypocrates are subject to strict security vetting.`,
        `We execute Business Associate Agreements (BAAs) containing equivalent security and data protection requirements with all such vendors.`
      ]
    },
    {
      id: 'baa',
      title: '9. Business Associate Agreement (BAA)',
      content: [
        `Under HIPAA, Hypocrates acts as a Business Associate to our healthcare provider customers (Covered Entities).`,
        `We require a signed Business Associate Agreement (BAA) to be in place before processing or importing any PHI. You can request or execute our standard BAA by contacting our legal team at **legal@hypocrates.com**.`
      ]
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <Link href="/compliance" className={styles.backLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-accent)', fontWeight: '600', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
              ← Back to Trust Center
            </Link>
            <br />
            <h1 className={styles.title}>HIPAA Compliance</h1>
            <p className={styles.subtitle}>
              Protecting Sensitive Healthcare Information with Enterprise-Grade Security
            </p>
          </AnimateIn>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.docLayout}>

          {/* Sticky TOC */}
          <nav className={styles.toc}>
            <p className={styles.tocTitle}>Contents</p>
            <ul className={styles.tocList}>
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className={styles.tocLink}>{sec.title}</a>
                </li>
              ))}
            </ul>
            <div className={styles.tocFooter}>
              <p>Questions?</p>
              <a href="mailto:legal@hypocrates.com" className={styles.tocEmailLink}>legal@hypocrates.com</a>
            </div>
          </nav>

          {/* Main content */}
          <div className={styles.docContent}>
            <div className={styles.docCard}>
              {sections.map((section, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === sections.length - 1;
                return (
                  <AnimateIn key={section.id} delay={idx * 0.03}>
                    <section
                      id={section.id}
                      className={`${styles.docSection} ${isFirst ? styles.firstSection : ''} ${isLast ? styles.lastSection : ''}`}
                    >
                      <h2 className={styles.sectionTitle}>{section.title}</h2>
                      {section.content.map((para, pIdx) => {
                        const lines = para.split('\n');
                        return lines.map((line, lIdx) => {
                          const isBullet = line.trim().startsWith('* ');
                          const cleanText = isBullet ? line.trim().substring(2) : line;
                          const formattedHtml = cleanText
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                          return (
                            <p
                              key={`${pIdx}-${lIdx}`}
                              className={isBullet ? styles.bulletPara : styles.para}
                              dangerouslySetInnerHTML={{ __html: isBullet ? `• ${formattedHtml}` : formattedHtml }}
                            />
                          );
                        });
                      })}
                    </section>
                  </AnimateIn>
                );
              })}
            </div>

            <div className={styles.relatedLinks}>
              <Link href="/legal/privacy-policy" className={styles.relatedLink}>
                <div>
                  <strong>Privacy Policy</strong>
                  <p>Read about our clinical data protection framework</p>
                </div>
                <span>→</span>
              </Link>
              <Link href="/legal/security" className={styles.relatedLink}>
                <div>
                  <strong>Security Infrastructure</strong>
                  <p>Understand how we secure our servers and databases</p>
                </div>
                <span>→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
