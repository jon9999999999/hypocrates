import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import ClinicShowcase from '@/components/solutions/ClinicShowcase';
export default function Solutions() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Tailored Solutions for<br />Every Medical Specialty
            </h1>
            <p className={styles.subtitle}>
              Hypocrates provides clinical workflows, custom intake structures, and specific AI models built for your exact practice needs.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <ClinicShowcase />
      </section>
    </div>
  );
}
