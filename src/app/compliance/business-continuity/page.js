import Link from 'next/link';
import styles from '../subpage.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function BusinessContinuity() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <Link href="/compliance" className={styles.backLink}>
              ← Back to Trust Center
            </Link>
            <h1 className={styles.title}>Business Continuity</h1>
            <p className={styles.subtitle}>
              Uptime Commitments, Incident Containment, and Service Level Agreements (SLA)
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <AnimateIn>
          <div className={styles.card}>
            <h3>Platform Uptime Guarantee</h3>
            <p>
              Hypocrates targets a **99.9% monthly operational uptime** SLA for all subscription accounts, excluding scheduled maintenance windows. System availability metrics are monitored continuously using distributed uptime services.
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.05}>
          <div className={styles.card}>
            <h3>Incident Management & Containment</h3>
            <p>
              In the event of a platform outage or service degradation, our Incident Response Team initiates documented containment workflows:
            </p>
            <ul>
              <li><strong>Alert Triage:</strong> Outage flags are triaged within 15 minutes of automated system notifications.</li>
              <li><strong>Hotfix Deployments:</strong> Operations teams run container rollbacks or regional routing switches immediately.</li>
              <li><strong>Status Communications:</strong> Real-time platform incident reports are posted on our public status board.</li>
            </ul>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className={styles.card}>
            <h3>Support Service SLA</h3>
            <p>We provide operational assistance with response time parameters based on ticket priority levels:</p>
            <ul>
              <li><strong>Priority 1 (Critical Outage):</strong> Under 30 minutes response time. 24/7 coverage.</li>
              <li><strong>Priority 2 (High Operational Issues):</strong> Under 2 hours response time. Business hours coverage.</li>
              <li><strong>Priority 3 (Normal Inquiries):</strong> Under 24 hours response time. Business hours coverage.</li>
            </ul>
          </div>
        </AnimateIn>
      </section>
    </div>
  );
}
