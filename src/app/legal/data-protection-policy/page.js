"use client";

import styles from '../../privacy/page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';

export default function DataProtectionPolicy() {
  const sections = [
    {
      id: 'encryption-standards',
      title: '1. Encryption Standards',
      content: [
        `We protect clinical data using robust cryptographic controls.`,
        `All database records and media files are encrypted at rest using AES-256 keys. Active network channels require TLS 1.3 encryption to protect data in transit from interception or eavesdropping.`
      ]
    },
    {
      id: 'database-isolation',
      title: '2. Database Isolation & Multi-Tenancy',
      content: [
        `Hypocrates utilizes multi-tenant data logical isolation barriers.`,
        `This ensures that each clinic's records, schedules, and billing procedures are isolated and cannot be accessed, queried, or modified by other tenant accounts.`
      ]
    },
    {
      id: 'zero-retention',
      title: '3. Zero-Retention Voice Scribing',
      content: [
        `Our ambient AI clinical note writing workflow functions on a strict zero-retention architecture.`,
        `Voice recordings processed during patient visits are compiled into SOAP notes, formatted, and instantly deleted from our computing nodes. We do not store raw clinician or patient audio files on disk.`
      ]
    },
    {
      id: 'key-management',
      title: '4. Key Management & Rotation',
      content: [
        `Cryptographic keys are managed and rotated dynamically using secure cloud-native key management system modules.`,
        `Access to key configurations is highly restricted, limited to security personnel, and fully logged.`
      ]
    },
    {
      id: 'automated-backups',
      title: '5. Automated Backups',
      content: [
        `To prevent data loss and ensure system resilience, we run automated daily database backups.`,
        `Backup files are encrypted with unique keys and stored in geographically isolated storage environments in compliance with legal retention frameworks.`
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
            <h1 className={styles.title}>Data Protection Policy</h1>
            <p className={styles.subtitle}>
              Encryption Standards, Zero-Retention Scribes, and Record Isolation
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
              <a href="mailto:privacy@hypocrates.com" className={styles.tocEmailLink}>privacy@hypocrates.com</a>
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
