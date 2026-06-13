import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Features() {
  const features = [
    {
      title: 'Smart Scheduling',
      desc: 'Orchestrates staff rotas, room availability, and client booking dynamically using intelligent predictive constraints.'
    },
    {
      title: 'AI EHR Scribe',
      desc: 'Transcribes patient visits or clinical dictation and drafts detailed, formatted SOAP notes in real-time.'
    },
    {
      title: 'Integrated Telehealth',
      desc: 'Launches HIPAA-compliant secure calls directly from the scheduler with embedded diagnostic side panels.'
    },
    {
      title: 'Patient Portal',
      desc: 'Empowers clients to fill out intake forms, securely message their providers, view medical histories, and process payments.'
    },
    {
      title: 'Automated Billing',
      desc: 'Checks insurance coverage parameters instantly, codes procedural encounters, and alerts billers to denial flags.'
    },
    {
      title: 'Clinic Analytics',
      desc: 'Generates real-time dashboards detailing client retention, clinician performance metrics, and financial flow.'
    }
  ];

  const comparisons = [
    {
      feature: 'Clinical Note Writing',
      traditional: 'Manual drafting (takes hours daily)',
      hypocrates: 'AI Ambient scribe (under 1 min per client)'
    },
    {
      feature: 'Patient Scheduling',
      traditional: 'Manual booking or disjointed widgets',
      hypocrates: 'Smart self-service conversational flow'
    },
    {
      feature: 'Claim Validation',
      traditional: 'Checked manually (high rejection rate)',
      hypocrates: 'AI claims scrubber (pre-checks rules)'
    },
    {
      feature: 'Systems Structure',
      traditional: 'Separate tools for scheduling, EHR, and billing',
      hypocrates: 'One fully unified operating environment'
    },
    {
      feature: 'Clinic Analytics',
      traditional: 'Delayed month-end financial reviews',
      hypocrates: 'Real-time performance dashboards'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Built to Simplify Your<br />Daily Clinic Workflows
            </h1>
            <p className={styles.subtitle}>
              Say goodbye to fragmented tools. Hypocrates combines your patient records, staff schedules, and billing cycles in one unified platform.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {features.map((feature, idx) => (
            <AnimateIn key={idx} delay={idx * 0.1}>
              <div className={styles.featureCard}>
                <h2 className={styles.cardTitle}>{feature.title}</h2>
                <p className={styles.cardDesc}>{feature.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <div className={styles.comparisonSection}>
          <AnimateIn>
            <h2 className={styles.sectionTitle}>How Hypocrates Compares</h2>
          </AnimateIn>
          
          <AnimateIn delay={0.2}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Capabilities</th>
                    <th>Legacy Clinic Software</th>
                    <th>Hypocrates Platform</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, idx) => (
                    <tr key={idx}>
                      <td className={styles.featureName}>{row.feature}</td>
                      <td><span className={styles.cross}>✗</span> {row.traditional}</td>
                      <td className={styles.hypocratesCell}><span className={styles.check}>✓</span> {row.hypocrates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
