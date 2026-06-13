import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function HIPAACompliance() {
  const sections = [
    {
      title: 'Business Associate Agreement (BAA)',
      desc: 'Hypocrates signs Business Associate Agreements (BAAs) with all clinical operators and healthcare entities, formalizing our regulatory commitments to safeguard protected health information (PHI).'
    },
    {
      title: 'Zero-Retention Audio Scribing',
      desc: 'Our ambient transcription models function on an immediate-discard paradigm. Once clinical SOAP notes are generated and finalized by the provider, the raw voice recordings are immediately deleted and never retained on our servers.'
    },
    {
      title: 'Data Encryption Protocols',
      desc: 'All health records and communications are encrypted both at rest and in transit. We enforce AES-256 encryption for database instances and require TLS 1.3 key exchanges for active network endpoints.'
    },
    {
      title: 'Audit Logs & Role-Based Access',
      desc: 'Our operating console records detailed logs of all clinician actions, record modifications, and scheduling changes. Custom access permissions restrict record visibility based on practitioner roles.'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              HIPAA Compliance &<br />Clinical Security
            </h1>
            <p className={styles.subtitle}>
              Hypocrates is architected to exceed security parameters, ensuring your patients\' sensitive medical records remain private and secure.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {sections.map((sec, idx) => (
            <AnimateIn key={idx} delay={idx * 0.1}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>{sec.title}</h2>
                <p className={styles.cardDesc}>{sec.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
