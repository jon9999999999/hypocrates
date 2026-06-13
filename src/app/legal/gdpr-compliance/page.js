"use client";

import styles from '../../privacy/page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';

export default function GDPRCompliance() {
  const sections = [
    {
      id: 'overview',
      title: '1. GDPR Framework Overview',
      content: [
        `The General Data Protection Regulation (GDPR) regulates how organizations process the personal data of individuals inside the European Economic Area (EEA).`,
        `Hypocrates ("we", "our", or "us") acts as both a **Data Controller** (for our own client account information, such as account registrations and billing) and a **Data Processor** (for clinical patient data processed on behalf of our clinic customers who use our software).`,
        `We are committed to maintaining the highest privacy, transparency, and data protection standards for all users and patients under our care.`
      ]
    },
    {
      id: 'lawful-bases',
      title: '2. Lawful Bases for Processing',
      content: [
        `Under GDPR, we process personal data only when a lawful basis is established. These bases include:`,
        `* **Contractual Necessity:** Processing is required to perform the services we contracted to provide to our clinic customers.`,
        `* **Legal Obligation:** Processing is necessary to comply with administrative, regulatory, or tax laws.`,
        `* **Legitimate Interests:** Processing is based on our legitimate business interests to optimize platform performance, monitor security settings, prevent fraud, and improve workflows, provided these do not override your privacy rights.`,
        `* **Consent:** When you or your patients have given explicit, unambiguous consent to process data for specific purposes (such as experimental diagnostics or ambient voice transcription). Consent can be withdrawn at any time.`
      ]
    },
    {
      id: 'data-subject-rights',
      title: '3. Rights of EEA Data Subjects',
      content: [
        `Individuals residing in the European Economic Area (EEA) have specific rights regarding their personal data under GDPR. Hypocrates supports the execution of these rights:`,
        `* **Right of Access:** You have the right to obtain confirmation as to whether your personal data is being processed and to receive a copy of that data.`,
        `* **Right to Rectification:** You have the right to request correction of inaccurate or incomplete personal records.`,
        `* **Right to Erasure (To Be Forgotten):** You may request that we delete your personal data when it is no longer necessary for the purposes collected or when you withdraw consent (subject to legal retention requirements).`,
        `* **Right to Restriction:** You can request that we limit the processing of your personal data under certain conditions (e.g., if you contest its accuracy).`,
        `* **Right to Data Portability:** You have the right to receive your personal data in a structured, commonly used, machine-readable format and transmit it to another controller.`,
        `* **Right to Object:** You have the right to object to processing based on legitimate interests or direct marketing at any time.`
      ]
    },
    {
      id: 'international-transfers',
      title: '4. Cross-Border Data Transfers',
      content: [
        `Hypocrates stores data using high-security server facilities. For data originating in the EEA, any transfers to countries outside the EEA are protected by Standard Contractual Clauses (SCCs) approved by the European Commission.`,
        `We conduct rigorous security and compliance assessments of all vendors and sub-processors to ensure they maintain data protection safeguards that are equivalent to GDPR standards.`
      ]
    },
    {
      id: 'dpo-contact',
      title: '5. Data Protection Officer (DPO)',
      content: [
        `We have appointed a Data Protection Officer to oversee our legal compliance and privacy framework. For any GDPR-specific queries, compliance audits, or to exercise your data subject rights, please contact our DPO office:`,
        `**DPO Office Contact**\nEmail: **dpo@hypocrates.com**\nAddress: Rruga Ibrahim Rugova, Sky Tower, Floor 8, Tirana 1001, Albania`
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
            <h1 className={styles.title}>GDPR Compliance</h1>
            <p className={styles.subtitle}>
              Ensuring Personal Privacy and Data Processing Transparency under European Standards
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
              <a href="mailto:dpo@hypocrates.com" className={styles.tocEmailLink}>dpo@hypocrates.com</a>
            </div>
          </nav>

          {/* Main content */}
          <div className={styles.docContent}>
            <div className={styles.docCard}>
              <div className={styles.summaryBox}>
                <span className={styles.summaryIcon}>🇪🇺</span>
                <div>
                  <strong>Summary in plain English:</strong> We comply with the European GDPR. We act as a Data Processor for patients and a Data Controller for our registered clinic accounts. EEA users have strong rights to access, correct, and delete their data, overseen by our Data Protection Officer.
                </div>
              </div>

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
              <Link href="/legal/cookie-policy" className={styles.relatedLink}>
                <div>
                  <strong>Cookie Policy</strong>
                  <p>Manage cookie and tracking preferences</p>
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
