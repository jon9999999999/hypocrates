"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './AiEcosystemSection.module.css';

const OperationsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <circle cx="12" cy="16" r="1.5" fill="currentColor" />
    <path d="M16 16h.01" />
    <path d="M8 16h.01" />
  </svg>
);

const ClinicalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
    <line x1="12" y1="19" x2="12" y2="22" />
  </svg>
);

const ReceptionIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <circle cx="8" cy="10" r="1" fill="currentColor" />
    <circle cx="12" cy="10" r="1" fill="currentColor" />
    <circle cx="16" cy="10" r="1" fill="currentColor" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <path d="M3 3v18h18" />
  </svg>
);

export default function AiEcosystemSection() {
  const aiProducts = [
    {
      title: 'Operations AI',
      desc: 'Predicts busy hours and optimizes staff scheduling automatically.',
      icon: <OperationsIcon />
    },
    {
      title: 'Clinical AI',
      desc: 'Assists doctors by drafting clinical notes from audio or short inputs.',
      icon: <ClinicalIcon />
    },
    {
      title: 'Reception AI',
      desc: 'Handles patient inquiries and auto-schedules appointments 24/7.',
      icon: <ReceptionIcon />
    },
    {
      title: 'Analytics AI',
      desc: 'Generates real-time financial and operational health reports.',
      icon: <AnalyticsIcon />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.9,
      rotateX: 12,
      rotateY: -6
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        damping: 18,
        stiffness: 100
      }
    }
  };

  return (
    <section className={styles.section} style={{ perspective: "1000px" }}>
      <div className={styles.container}>
        <h2 className={styles.title}>Integrated AI Ecosystem</h2>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {aiProducts.map((product, idx) => (
            <motion.div 
              key={idx} 
              className={styles.card}
              variants={cardVariants}
            >
              <div className={styles.iconBox}>
                {product.icon}
              </div>
              <div>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <p className={styles.cardDesc}>{product.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
