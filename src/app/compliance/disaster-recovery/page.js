import Link from 'next/link';
import styles from '../subpage.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function DisasterRecovery() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <Link href="/compliance" className={styles.backLink}>
              ← Back to Trust Center
            </Link>
            <h1 className={styles.title}>Disaster Recovery</h1>
            <p className={styles.subtitle}>
              Data Replication, Continuous Backup Intervals, and Target Restoration Metrics
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <AnimateIn>
          <div className={styles.card}>
            <h3>Automated Backup Strategy</h3>
            <p>
              Hypocrates database instances run continuous transaction write logging combined with automated daily snapshots. Backups are encrypted at rest with unique AWS KMS keys and are retained for a minimum of 30 days to facilitate granular point-in-time recovery.
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.05}>
          <div className={styles.card}>
            <h3>Geographic Redundancy & Replication</h3>
            <p>
              To protect database instances against physical infrastructure failures, backup snapshots are replicate dynamically across separate geographic cloud zones (e.g., replicating database backups from US-East primary regions to US-West secondary environments).
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className={styles.card}>
            <h3>Recovery Objectives (RPO & RTO)</h3>
            <p>Our disaster recovery framework is audited to achieve the following performance targets:</p>
            <ul>
              <li><strong>Recovery Point Objective (RPO):</strong> Maximum 24 hours. In the event of a catastrophic regional failure, database states can be restored with a maximum data-loss interval of less than 24 hours.</li>
              <li><strong>Recovery Time Objective (RTO):</strong> Maximum 4 hours. Critical systems, scheduler APIs, and patient records access are restored to full operational levels within 4 hours.</li>
            </ul>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className={styles.card}>
            <h3>Restoration Drills & Validation</h3>
            <p>
              Our operations team conducts biannual disaster recovery dry-runs. These drills test the restoration of database snapshots to blank staging clusters to verify backup validity, process speeds, and engineering readiness.
            </p>
          </div>
        </AnimateIn>
      </section>
    </div>
  );
}
