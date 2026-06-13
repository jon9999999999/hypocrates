"use client";

import { useState } from 'react';
import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('all');

  const items = [
    {
      category: 'guide',
      icon: '🦷',
      title: 'Integrating AI Scribing in Dental Practices',
      desc: 'Learn how to configure ambient transcription models to automate charting, procedure records, and treatment plans.',
      readTime: '6 min read',
      date: 'June 10, 2026'
    },
    {
      category: 'guide',
      icon: '🔒',
      title: 'HIPAA Compliance Checklist for AI Systems',
      desc: 'The essential security guidelines for clinical operators deploying AI assistants, handling data encryption, and managing records.',
      readTime: '10 min read',
      date: 'May 28, 2026'
    },
    {
      category: 'case-study',
      icon: '📈',
      title: 'How Apex Dermatology Saved 12 Hours Weekly',
      desc: 'A case study on how before/after galleries and Clinical AI minimized SOAP note overhead and optimized billing claims.',
      readTime: '8 min read',
      date: 'May 15, 2026'
    },
    {
      category: 'case-study',
      icon: '👁️',
      title: 'Optimizing Room Rotations at VisionEye Centers',
      desc: 'How scheduling models optimized clinic staffing, device scheduling, and cut patient wait times by 22 minutes.',
      readTime: '12 min read',
      date: 'April 30, 2026'
    },
    {
      category: 'news',
      icon: '🚀',
      title: 'Hypocrates Version 2.5 Release Notes',
      desc: 'Introducing advanced variable typography support, speech-to-text engines, and customizable dashboard widgets.',
      readTime: '4 min read',
      date: 'April 12, 2026'
    }
  ];

  const getBadgeClass = (category) => {
    switch (category) {
      case 'guide': return styles.badgeGuide;
      case 'case-study': return styles.badgeCaseStudy;
      case 'news': return styles.badgeNews;
      default: return '';
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'guide': return 'Guide';
      case 'case-study': return 'Case Study';
      case 'news': return 'Product News';
      default: return '';
    }
  };

  const filteredItems = activeTab === 'all' 
    ? items 
    : items.filter(item => item.category === activeTab);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Resources, Insights,<br />and Implementation Guides
            </h1>
            <p className={styles.subtitle}>
              Browse our guides, operational studies, and product updates to learn how to optimize your clinic operations.
            </p>

            <div className={styles.filters}>
              {[
                { id: 'all', label: 'All Resources' },
                { id: 'guide', label: 'Guides' },
                { id: 'case-study', label: 'Case Studies' },
                { id: 'news', label: 'Product News' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${styles.filterBtn} ${activeTab === tab.id ? styles.activeFilterBtn : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          {filteredItems.map((item, idx) => (
            <AnimateIn key={item.title} delay={idx * 0.1}>
              <div className={styles.card}>
                <div className={styles.cardBody}>
                  <span className={`${styles.cardBadge} ${getBadgeClass(item.category)}`}>
                    {getCategoryLabel(item.category)}
                  </span>
                  <h2 className={styles.cardTitle}>{item.title}</h2>
                  <p className={styles.cardDesc}>{item.desc}</p>
                  <div className={styles.cardFooter}>
                    <span>{item.date} • {item.readTime}</span>
                    <span className={styles.readMore}>Read →</span>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
