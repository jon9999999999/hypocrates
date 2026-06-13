import { clinicData } from '@/lib/data';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export function generateStaticParams() {
  return Object.keys(clinicData).map((clinic) => ({
    clinic: clinic,
  }));
}

export default async function ClinicPage({ params }) {
  const { clinic } = await params;
  const data = clinicData[clinic];

  if (!data) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.subtitle}>{data.heroSubtitle}</p>
          <div className={styles.actions}>
            <Button href="/demo" variant="primary">Request Demo</Button>
            <Button href="/contact" variant="secondary">Contact Sales</Button>
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Built specifically for {data.title}</h2>
          <div className={styles.grid}>
            {data.benefits.map((benefit, index) => (
              <Card key={index} className={styles.card}>
                <div className={styles.checkIcon}>✓</div>
                <h3>{benefit}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live Dashboard & Interactive Demo — Coming Soon */}
      <section className={styles.comingSoonSection}>
        <div className={styles.container}>
          <div className={styles.comingSoonCard}>
            <div className={styles.comingSoonOrb}></div>
            <div className={styles.comingSoonOrb2}></div>
            <div className={styles.comingSoonContent}>
              <h2 className={styles.comingSoonTitle}>
                Live Dashboard Preview<br />Coming Soon
              </h2>
              <p className={styles.comingSoonDesc}>
                We are building a fully interactive, real-time {data.title} dashboard experience tailored to your specialty workflows. Our engineering team is finalising the ambient dictation interface, EHR sync modules, and clinical photography timeline.
              </p>
              <div className={styles.comingSoonActions}>
                <Button href="/demo" variant="primary">Be First to Access</Button>
                <Button href="/contact" variant="secondary">Talk to Our Team</Button>
              </div>
              <div className={styles.comingSoonFeatures}>
                <span className={styles.featurePill}>Ambient SOAP Dictation</span>
                <span className={styles.featurePill}>EHR Sync</span>
                <span className={styles.featurePill}>Clinical Photography</span>
                <span className={styles.featurePill}>Consent Flows</span>
                <span className={styles.featurePill}>AI Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
