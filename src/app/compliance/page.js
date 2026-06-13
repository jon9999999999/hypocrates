import Link from 'next/link';
import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function ComplianceCenter() {
  const cards = [
    {
      title: 'HIPAA Compliance',
      desc: 'Protecting Sensitive Healthcare Information (PHI) with enterprise-grade safeguards.',
      link: '/legal/hipaa-compliance',
      tag: 'Healthcare Standard'
    },
    {
      title: 'GDPR Compliance',
      desc: 'Ensuring personal privacy and data processing transparency under European standards.',
      link: '/legal/gdpr-compliance',
      tag: 'European Standard'
    },
    {
      title: 'Security Infrastructure',
      desc: 'Threat detection, access controls, multi-factor authentication, and monitoring details.',
      link: '/legal/security',
      tag: 'Infrastructure'
    },
    {
      title: 'Data Protection',
      desc: 'Encryption parameters at rest/transit, database isolation, and zero-retention voice engines.',
      link: '/legal/data-protection-policy',
      tag: 'Data Integrity'
    },
    {
      title: 'Privacy Policy',
      desc: 'Transparency in data collection, processing bases, and personal records disclosure.',
      link: '/legal/privacy-policy',
      tag: 'Legal'
    },
    {
      title: 'Cookie Policy',
      desc: 'Clear parameters on session validation cookies, functional preferences, and speeds tracking.',
      link: '/legal/cookie-policy',
      tag: 'Legal'
    },
    {
      title: 'Subprocessors',
      desc: 'Authorized third-party infrastructure and sub-processing partner services directory.',
      link: '/compliance/subprocessors',
      tag: 'Third Party'
    },
    {
      title: 'Disaster Recovery',
      desc: 'Continuous backups, cross-region failover routines, and recovery target metrics.',
      link: '/compliance/disaster-recovery',
      tag: 'Availability'
    },
    {
      title: 'Business Continuity',
      desc: 'Uptime guarantees, operational incident containment, and customer SLA definitions.',
      link: '/compliance/business-continuity',
      tag: 'Availability'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Trust, Security, and<br />Compliance Framework
            </h1>
            <p className={styles.subtitle}>
              Hypocrates is committed to clinical-grade privacy, operational resilience, and legal transparency. Explore our comprehensive compliance safeguards below.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {cards.map((card, idx) => (
            <AnimateIn key={idx} delay={idx * 0.08}>
              <Link href={card.link} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTag}>{card.tag}</span>
                  <span className={styles.arrow}>→</span>
                </div>
                <h2 className={styles.cardTitle}>{card.title}</h2>
                <p className={styles.cardDesc}>{card.desc}</p>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
