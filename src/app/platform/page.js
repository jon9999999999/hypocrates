import styles from './page.module.css';
import Button from '@/components/ui/Button';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Platform() {
  const engines = [
    {
      title: 'Clinical AI',
      desc: 'Empowers medical practitioners by drafting precise SOAP notes, summarizing historical records, and building clinical timelines.',
      features: [
        'Real-time ambient dictation matching',
        'Automatic medical coding (ICD-10 & CPT)',
        'Custom template generation per specialty',
        'Historical timeline extraction'
      ]
    },
    {
      title: 'Receptionist AI',
      desc: 'Handles patients with premium care 24/7, managing bookings, answers, and intake processes across SMS, email, and web.',
      features: [
        'Conversational booking chatbot integration',
        'Intelligent waitlist matching',
        'Automated intake form collection',
        'Multi-channel appointment updates'
      ]
    },
    {
      title: 'Operations AI',
      desc: 'Streamlines operational schedules, room assignments, and staffing patterns based on predictive machine learning models.',
      features: [
        'Predictive staffing & scheduling guides',
        'Automated room & device routing',
        'Dynamic inventory replenishment tracking',
        'Wait time prediction dashboards'
      ]
    },
    {
      title: 'Billing & Claims AI',
      desc: 'Reduces medical claim denials and handles billing audits, ensuring fast reimbursement cycles and clear billing reports.',
      features: [
        'Real-time claim validation checks',
        'Automated coverage eligibility pre-checks',
        'Intelligent payment reminders',
        'Custom patient billing workflows'
      ]
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              The AI Operating System<br />for Modern Healthcare
            </h1>
            <p className={styles.subtitle}>
              Hypocrates integrates specialized artificial intelligence engines to automate manual workflows, allowing your staff to spend more time on high-quality patient care.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {engines.map((engine, idx) => (
            <AnimateIn key={idx} delay={idx * 0.15}>
              <div className={styles.engineCard}>
                <h2 className={styles.engineTitle}>{engine.title}</h2>
                <p className={styles.engineDesc}>{engine.desc}</p>
                <ul className={styles.featureList}>
                  {engine.features.map((feature, fIdx) => (
                    <li key={fIdx} className={styles.featureItem}>
                      <span className={styles.bullet}>✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.4}>
          <div className={styles.ctaSection}>
            <h2>Ready to transform your clinic operations?</h2>
            <p>Deploy the Hypocrates AI platform and start optimizing your patient and clinician experience today.</p>
            <div className={styles.ctaActions}>
              <Button href="/demo" className={styles.glassButtonPrimary}>
                Request Demo
              </Button>
              <Button href="/solutions" className={styles.glassButtonSecondary}>
                Explore Solutions
              </Button>
            </div>
          </div>
        </AnimateIn>
      </section>
    </div>
  );
}
