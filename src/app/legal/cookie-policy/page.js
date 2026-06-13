"use client";

import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import Link from 'next/link';

export default function CookiePolicy() {
  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: [
        `This Cookie Policy explains how Hypocrates uses cookies and similar technologies when users access the website and platform.`,
        `It describes: what cookies are, why we use them, the types of cookies we use, and how users can manage their cookie preferences.`
      ]
    },
    {
      id: 'what-are-cookies',
      title: '2. What Are Cookies?',
      content: [
        `Cookies are small text files stored on a user's device when visiting a website.`,
        `Cookies help: maintain secure sessions, remember preferences, improve website functionality, measure performance, and understand how visitors interact with the platform.`
      ]
    },
    {
      id: 'types-of-cookies',
      title: '3. Types of Cookies We Use',
      content: [
        `**3.1 Essential Cookies.** These cookies are necessary for the website and platform to function properly. This includes authentication cookies, session management, security protection, login status, and user preferences required for operation. Essential cookies do not require consent because core services cannot function without them.`,
        `**3.2 Functional Cookies.** These cookies improve the user experience by providing a more personalized experience. Examples include language preferences, theme settings, dashboard preferences, and saved form values.`,
        `**3.3 Analytics Cookies.** These cookies help us understand how users interact with our website and services to improve quality and usability. Examples include page views, user navigation paths, device/browser information, and performance metrics.`,
        `**3.4 Performance Cookies.** Performance cookies help monitor website speed, loading times, system stability, and error reporting to optimize reliability and user experience.`,
        `**3.5 Marketing Cookies.** These cookies may be used to measure campaign effectiveness, understand visitor behavior, and improve advertising performance (e.g., referral tracking and campaign attribution). Marketing cookies are only used with explicit user consent.`
      ]
    },
    {
      id: 'third-party-cookies',
      title: '4. Third-Party Cookies',
      content: [
        `Hypocrates may use third-party services that place cookies on your device. These providers maintain their own privacy and cookie policies:`,
        `* **Analytics Providers:** Google Analytics\n* **Payment Providers:** Stripe, PayPal\n* **Customer Communication Services:** Email service providers, live chat services\n* **Video Services:** YouTube, Vimeo`
      ]
    },
    {
      id: 'information-collected',
      title: '5. Information Collected Through Cookies',
      content: [
        `Cookies may collect: IP address, browser type, device information, operating system, session information, website interactions, referring pages, and language preferences.`,
        `Cookies do not intentionally collect medical records or Protected Health Information (PHI).`
      ]
    },
    {
      id: 'retention-periods',
      title: '6. Cookie Retention Periods',
      content: [
        `**6.1 Session Cookies.** Deleted automatically when the browser closes.`,
        `**6.2 Persistent Cookies.** Remain on the device for a specified period. Retention periods may vary depending on the purpose of the cookie.`
      ]
    },
    {
      id: 'consent',
      title: '7. Cookie Consent',
      content: [
        `Visitors to Hypocrates may: accept all cookies, reject non-essential cookies, or customize cookie preferences. Consent may be changed or withdrawn at any time.`
      ]
    },
    {
      id: 'managing-cookies',
      title: '8. Managing Cookies',
      content: [
        `Users can control cookies through their browser settings (Chrome, Firefox, Safari, Edge). Users may delete cookies, block cookies, or restrict third-party cookies. Disabling certain cookies may affect website functionality.`
      ]
    },
    {
      id: 'privacy-rights',
      title: '9. International Privacy Rights',
      content: [
        `Users located in jurisdictions with privacy laws, including the European Union (GDPR), may have rights regarding: consent withdrawal, access to personal data, data deletion requests, and restriction of processing.`
      ]
    },
    {
      id: 'changes',
      title: '10. Changes to This Cookie Policy',
      content: [
        `Hypocrates may update this Cookie Policy periodically to reflect legal requirements, technology changes, and new services/features. Users are encouraged to review this page regularly.`
      ]
    },
    {
      id: 'contact',
      title: '11. Contact Information',
      content: [
        `For questions regarding this Cookie Policy, contact us at:`,
        `**Privacy Team:** privacy@hypocrates.com\n**Support:** support@hypocrates.com`
      ]
    }
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <Link href="/compliance" className={styles.backLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-accent)', fontWeight: '600', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
              ← Back to Trust Center
            </Link>
            <br />
            <h1 className={styles.title}>Cookie Policy</h1>
            <p className={styles.subtitle}>
              Learn how and why we use cookies to optimize our platform. Last updated: <strong>June 12, 2026</strong>.
            </p>
          </AnimateIn>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.docLayout}>

          {/* Sticky TOC */}
          <nav className={styles.toc}>
            <p className={styles.tocTitle}>Contents</p>
            <ul className={styles.tocList}>
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className={styles.tocLink}>{sec.title}</a>
                </li>
              ))}
            </ul>
            <div className={styles.tocFooter}>
              <p>Questions?</p>
              <a href="mailto:privacy@hypocrates.com" className={styles.tocEmailLink}>privacy@hypocrates.com</a>
            </div>
          </nav>

          {/* Main content */}
          <div className={styles.docContent}>
            <div className={styles.docCard}>
              <div className={styles.summaryBox}>
                <span className={styles.summaryIcon}>🍪</span>
                <div>
                  <strong>Summary in plain English:</strong> We use cookies to keep your account session secure and functional. Essential cookies are mandatory for the platform to work. You can manage other cookies in your browser settings.
                </div>
              </div>

              {sections.map((section, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === sections.length - 1;
                return (
                  <AnimateIn key={section.id} delay={idx * 0.03}>
                    <section
                      id={section.id}
                      className={`${styles.docSection} ${isFirst ? styles.firstSection : ''} ${isLast ? styles.lastSection : ''}`}
                    >
                      <h2 className={styles.sectionTitle}>{section.title}</h2>
                      {section.content.map((para, pIdx) => {
                        const lines = para.split('\n');
                        return lines.map((line, lIdx) => {
                          const isBullet = line.trim().startsWith('* ');
                          const cleanText = isBullet ? line.trim().substring(2) : line;
                          const formattedHtml = cleanText
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                          return (
                            <p
                              key={`${pIdx}-${lIdx}`}
                              className={isBullet ? styles.bulletPara : styles.para}
                              dangerouslySetInnerHTML={{ __html: isBullet ? `• ${formattedHtml}` : formattedHtml }}
                            />
                          );
                        });
                      })}
                    </section>
                  </AnimateIn>
                );
              })}
            </div>

            <div className={styles.relatedLinks}>
              <Link href="/legal/privacy-policy" className={styles.relatedLink}>
                <div>
                  <strong>Privacy Policy</strong>
                  <p>Read about our clinical data protection framework</p>
                </div>
                <span>→</span>
              </Link>
              <Link href="/legal/terms-of-service" className={styles.relatedLink}>
                <div>
                  <strong>Terms of Service</strong>
                  <p>Read our full terms and conditions</p>
                </div>
                <span>→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
