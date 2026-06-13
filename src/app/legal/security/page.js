"use client";

import styles from '../../privacy/page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';

export default function SecurityInfrastructure() {
  const sections = [
    {
      id: 'cloud-security',
      title: '1. Cloud Server Security',
      content: [
        `Hypocrates is hosted within enterprise-grade, certified cloud hosting environments, leveraging physical security protocols, continuous surveillance, and strict entry restrictions managed by our infrastructure partners.`,
        `Physical access to server facilities is protected by multi-factor authentication, biometric scanners, and round-the-clock armed security patrols.`
      ]
    },
    {
      id: 'network-borders',
      title: '2. Network Borders & Firewalls',
      content: [
        `Our application layers are isolated within secure private networks with restricted routing. We utilize advanced firewalls to filter incoming traffic and prevent security vulnerabilities, malicious requests, and denial-of-service attempts.`,
        `All network communication with Hypocrates is encrypted using modern, industry-standard cryptographic protocols.`
      ]
    },
    {
      id: 'iam',
      title: '3. Identity & Access Management (IAM)',
      content: [
        `We enforce rigorous access management policies across our operational teams:`,
        `* **Multi-Factor Authentication (MFA):** Mandatory MFA for all engineering and administrative staff.`,
        `* **Least Privilege Roles:** System access is restricted strictly using fine-grained authorization parameters based on role requirements.`,
        `* **Audit Logging:** All administrative sessions, internal access requests, and database queries are logged and reviewed.`
      ]
    },
    {
      id: 'threat-monitoring',
      title: '4. Continuous Threat Monitoring',
      content: [
        `Our automated threat detection systems run continuously, monitoring access patterns and flagging anomalous requests.`,
        `Security alerts are instantly routed to our Clinical Reliability Engineers on call 24/7, enabling immediate intervention and response to potential incidents.`
      ]
    },
    {
      id: 'vulnerability-assessments',
      title: '5. Vulnerability Assessments & Penetration Testing',
      content: [
        `We run automated code scans regularly to flag dependency vulnerabilities and outdated software.`,
        `Annual third-party penetration testing is executed to validate the integrity of our endpoints, verify logical boundaries, and test system defenses.`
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
            <h1 className={styles.title}>Security Infrastructure</h1>
            <p className={styles.subtitle}>
              Cloud Firewalls, Access Management, and Threat Detection Systems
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
              <a href="mailto:security@hypocrates.com" className={styles.tocEmailLink}>security@hypocrates.com</a>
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
              <Link href="/legal/data-protection-policy" className={styles.relatedLink}>
                <div>
                  <strong>Data Protection Policy</strong>
                  <p>Understand how we safeguard and process your data</p>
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
