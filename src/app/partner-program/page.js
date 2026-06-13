import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Button from '@/components/ui/Button';

export default function PartnerProgram() {
  const tracks = [
    {
      title: 'Clinical Integrators',
      desc: 'For digital health agencies and IT consultancies helping clinics upgrade their existing systems. Provide ambient tools setup and customize SOAP templates.',
      benefit: 'Access to developer sandboxes, priority technical pathways, and direct client referral allocations.'
    },
    {
      title: 'Technology Partners',
      desc: 'For medical device manufacturers, EHR platforms, and diagnostics developers looking to build integrations with Hypocrates engines.',
      benefit: 'Co-marketing outreach, standardized API documentation, and joint sandbox testing environments.'
    },
    {
      title: 'Strategic Advisors',
      desc: 'For healthcare workflow consultants, operational specialists, and compliance experts recommending hospital scheduling layouts.',
      benefit: 'Detailed product training courses, marketing toolkits, and revenue sharing plans on successful setups.'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Hypocrates Partner<br />Program
            </h1>
            <p className={styles.subtitle}>
              Collaborate with us to transform hospital workflows, build integrated device pipelines, and deliver premium clinical AI features to clinics worldwide.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {tracks.map((track, idx) => (
            <AnimateIn key={idx} delay={idx * 0.1}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>{track.title}</h2>
                <p className={styles.cardDesc}>{track.desc}</p>
                <div className={styles.benefitBox}>
                  <strong>Program Benefits:</strong>
                  <p>{track.benefit}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <AnimateIn delay={0.3}>
            <div className={styles.ctaCard}>
              <h2>Ready to collaborate?</h2>
              <p>Get in touch with our partnerships coordinator to define the best track for your business.</p>
              <Button href="/contact" variant="white">Become a Partner</Button>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
