import Link from 'next/link';
import styles from '../subpage.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Subprocessors() {
  const processors = [
    {
      name: 'Vercel Inc.',
      purpose: 'Application hosting, routing, and globally distributed static page caching.',
      location: 'United States / European Economic Area'
    },
    {
      name: 'Supabase Inc. (AWS)',
      purpose: 'Primary database hosting, logical patient record isolation, and account user authentication.',
      location: 'United States (AWS VPC)'
    },
    {
      name: 'OpenAI LLC',
      purpose: 'AI transcription parsing and automated clinical SOAP note compilation APIs.',
      location: 'United States (Zero-Data-Retention agreement)'
    },
    {
      name: 'Resend Inc.',
      purpose: 'Transactional email transmissions, intake links alerts, and account notifications.',
      location: 'United States'
    },
    {
      name: 'Stripe Inc.',
      purpose: 'SaaS licensing payment processing, billing, and merchant gateway operations.',
      location: 'United States'
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <Link href="/compliance" className={styles.backLink}>
              ← Back to Trust Center
            </Link>
            <h1 className={styles.title}>Subprocessors</h1>
            <p className={styles.subtitle}>
              Authorized Infrastructure and Sub-processing Partners
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <AnimateIn>
          <div className={styles.card}>
            <h3>What is a Subprocessor?</h3>
            <p style={{ marginBottom: '2rem' }}>
              A subprocessor is a third-party data processor engaged by Hypocrates who has or potentially will have access to or process personal data (including Protected Health Information) on behalf of our clinic customers.
            </p>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(7, 169, 150, 0.1)' }}>
                  <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: 'var(--primary-dark-text)', fontWeight: '600' }}>Entity</th>
                  <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: 'var(--primary-dark-text)', fontWeight: '600' }}>Purpose</th>
                  <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: 'var(--primary-dark-text)', fontWeight: '600' }}>Location</th>
                </tr>
              </thead>
              <tbody>
                {processors.map((proc, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(4, 7, 7, 0.05)' }}>
                    <td style={{ padding: '1.25rem 0.5rem', fontWeight: '600', color: 'var(--primary-dark-text)' }}>{proc.name}</td>
                    <td style={{ padding: '1.25rem 0.5rem', color: 'var(--secondary-text)', fontSize: '0.9rem', lineHeight: '1.5' }}>{proc.purpose}</td>
                    <td style={{ padding: '1.25rem 0.5rem', color: 'var(--primary-accent)', fontSize: '0.9rem', fontWeight: '500' }}>{proc.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimateIn>
      </section>
    </div>
  );
}
