import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Integrations() {
  const categories = [
    {
      title: 'EHR & Practice Management',
      desc: 'Seamlessly sync patient demographics, scheduling, and SOAP notes in real-time with industry-standard EHR databases.',
      partners: ['Epic Systems', 'Cerner Corporation', 'Athenahealth', 'Modernizing Medicine', 'DrChrono', 'eClinicalWorks']
    },
    {
      title: 'Diagnostics & Imaging (PACS)',
      desc: 'Retrieve and display visual exam records, DICOM structures, eye prescriptions, and photo galleries directly in the practitioner workspace.',
      partners: ['DICOM PACS', 'Acuity Systems', 'Dermatoscope Bridges', 'LabCorp / Quest APIs']
    },
    {
      title: 'Wearables & Patient Devices',
      desc: 'Aggregate continuous remote health markers and food diaries directly from consumer and medical-grade IoT patient gateways.',
      partners: ['Apple HealthKit', 'Fitbit Care', 'Google Fit', 'Garmin Health', 'Dexcom CGM']
    },
    {
      title: 'Billing & Clearinghouses',
      desc: 'Send procedurally coded encounters directly to major insurance pipelines and process patient fees with secure merchant services.',
      partners: ['Change Healthcare', 'Availity', 'Stripe Payments', 'Waystar', 'Optum Pay']
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Connected Clinic<br />Integrations
            </h1>
            <p className={styles.subtitle}>
              Hypocrates fits directly into your existing infrastructure, communicating securely across legacy EHR channels, billing systems, and consumer health portals.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {categories.map((cat, idx) => (
            <AnimateIn key={idx} delay={idx * 0.1}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>{cat.title}</h2>
                <p className={styles.cardDesc}>{cat.desc}</p>
                <div className={styles.partnerList}>
                  {cat.partners.map((partner, pIdx) => (
                    <span key={pIdx} className={styles.partnerBadge}>{partner}</span>
                  ))}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
