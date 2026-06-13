import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Careers() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Shape the Future<br />of Clinical Work
            </h1>
            <p className={styles.subtitle}>
              We are a remote-first team of clinical engineers, developers, and medical operators dedicated to building modern automation tools for clinicians.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.introSection}>
          <AnimateIn>
            <h2 className={styles.sectionTitle}>Why Hypocrates?</h2>
            <div className={styles.benefitsGrid}>
              <div className={styles.benefitCard}>
                <h3>Impact-First Mission</h3>
                <p>We build tools that save hours of medical paperwork every single day, returning valuable time to patient-practitioner consultations.</p>
              </div>
              <div className={styles.benefitCard}>
                <h3>Distributed Autonomy</h3>
                <p>We operate globally with a remote-first culture, flexible working intervals, and complete ownership over key goals.</p>
              </div>
              <div className={styles.benefitCard}>
                <h3>Clinical-Tech Growth</h3>
                <p>Collaborate closely with hospital systems, clinical specialists, and deep learning engineers to solve real healthcare logistics problems.</p>
              </div>
            </div>
          </AnimateIn>
        </div>

        <div className={styles.openRolesSection}>
          <AnimateIn delay={0.2}>
            <h2 className={styles.sectionTitle}>Open Opportunities</h2>
            <div className={styles.noJobs}>
              Currently, there are no open positions. Please check back later!
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
