"use client";

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ClinicShowcase.module.css';
import {
  DentalIcon,
  DermatologyIcon,
  PlasticSurgeryIcon,
  EntIcon,
  NutritionIcon,
  PhysiotherapyIcon,
  EyeIcon
} from '@/components/ui/Vectors';

const clinics = [
  {
    key: 'dental',
    title: 'Dental Clinics',
    desc: 'Easy teeth charting and quick patient billing.',
    features: ['Interactive teeth maps', 'Simple family and patient billing', 'AI-written treatment notes'],
    path: '/solutions/dental',
    colorTheme: 'teal',
    icon: <DentalIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Dental Workflows'
  },
  {
    key: 'dermatology',
    title: 'Dermatology Clinics',
    desc: 'Photo comparisons and simple skin analysis.',
    features: ['Track photo progress side-by-side', 'Get AI-powered skin reports', 'Manage product and treatment inventory'],
    path: '/solutions/dermatology',
    colorTheme: 'teal',
    icon: <DermatologyIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Dermatology EHR'
  },
  {
    key: 'plastic-surgery',
    title: 'Plastic Surgery',
    desc: 'Organize operating schedules and high-priority patient relationships.',
    features: ['Manage surgical schedules', 'Build relationships with patient CRM tools', 'Checklists for pre-op and post-op care'],
    path: '/solutions/plastic-surgery',
    colorTheme: 'teal',
    icon: <PlasticSurgeryIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Surgery EHR'
  },
  {
    key: 'ent',
    title: 'ENT Clinics',
    desc: 'Hearing tests and fast medical notes.',
    features: ['Review hearing test charts instantly', 'Quick access to health history', 'Speak and let AI type your notes'],
    path: '/solutions/ent',
    colorTheme: 'teal',
    icon: <EntIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore ENT EHR'
  },
  {
    key: 'nutrition',
    title: 'Nutrition Clinics',
    desc: 'Plan diets and track patient food logs.',
    features: ['Build custom meal plans', 'Connect with Apple Health and fitness trackers', 'Track patient progress and goals'],
    path: '/solutions/nutrition',
    colorTheme: 'teal',
    icon: <NutritionIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Nutrition EHR'
  },
  {
    key: 'physiotherapy',
    title: 'Physiotherapy',
    desc: 'Manage home exercises and track physical recovery.',
    features: ['Track range of motion visually', 'Monitor patient pain levels', 'Send workouts directly to patients'],
    path: '/solutions/physiotherapy',
    colorTheme: 'teal',
    icon: <PhysiotherapyIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Rehab EHR'
  },
  {
    key: 'eye-center',
    title: 'Eye Centers',
    desc: 'Record vision exams and track optical stocks.',
    features: ['Store visual exam records', 'Determine lens prescriptions', 'Track stock for glasses and contact lenses'],
    path: '/solutions/eye-center',
    colorTheme: 'teal',
    icon: <EyeIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Optometry EHR'
  }
];

export default function ClinicShowcase() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollLimits = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const tolerance = 5; // tolerance in pixels
      setCanScrollLeft(el.scrollLeft > tolerance);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - tolerance);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollLimits);
      // Run once on load/resize
      checkScrollLimits();
      window.addEventListener('resize', checkScrollLimits);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollLimits);
      window.removeEventListener('resize', checkScrollLimits);
    };
  }, []);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.75;
      const targetScroll = el.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      el.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={styles.showcaseWrapper}>
      {/* Scroll controls */}
      <div className={styles.controlsRow}>
        <span className={styles.dragHint}>Use arrows or swipe to explore</span>
        <div className={styles.buttonGroup}>
          <button
            onClick={() => handleScroll('left')}
            className={`${styles.navBtn} ${!canScrollLeft ? styles.disabled : ''}`}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            onClick={() => handleScroll('right')}
            className={`${styles.navBtn} ${!canScrollRight ? styles.disabled : ''}`}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>

      {/* Main horizontally scrollable track */}
      <div
        ref={scrollContainerRef}
        className={styles.scrollTrack}
      >
        {clinics.map((clinic, index) => (
          <motion.div
            key={clinic.key}
            className={styles.cardContainer}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px -50px" }}
            transition={{
              duration: 0.4,
              delay: index * 0.05
            }}
          >
            <div className={styles.clinicCard}>
              {/* Title & Description */}
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{clinic.title}</h3>
                <p className={styles.cardDesc}>{clinic.desc}</p>
              </div>

              {/* Bulleted list of key premium features */}
              <div className={styles.featuresSection}>
                <span className={styles.featuresHeading}>Key Features</span>
                <ul className={styles.featuresList}>
                  {clinic.features.map((feat, fIdx) => (
                    <li key={fIdx} className={styles.featureItem}>
                      <span className={styles.checkmark}>✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Link */}
              <div className={styles.cardFooter}>
                <Link href={clinic.path} className={styles.exploreLink}>
                  <span>{clinic.ctaText || "Explore Specialized EHR"}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
