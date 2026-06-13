"use client";

import { motion } from 'framer-motion';
import styles from "./page.module.css";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import AnimateIn from "@/components/ui/AnimateIn";
import WorkflowSection from "@/components/sections/WorkflowSection";
import AiEcosystemSection from "@/components/sections/AiEcosystemSection";
import ClinicShowcase from "@/components/solutions/ClinicShowcase";
import {
  ManagementIcon,
  PatientIcon,
  AIAssistantIcon
} from "@/components/ui/Vectors";

export default function Home() {
  const ctaSectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const ctaTitleVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 80
      }
    }
  };

  const ctaButtonsVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.85 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroContent}>
          <AnimateIn delay={0.1} once={true} margin="0px">
            <h1 className={styles.heroTitle}>
              The AI Management System<br />for Modern Healthcare Clinics
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.25} once={true} margin="0px">
            <p className={styles.heroSubtitle}>
              Hypocrates is a next-generation healthcare platform designed to help clinics operate smarter, faster, and more efficiently through AI-powered tools and specialized workflows.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.4} once={true} margin="0px">
            <div className={styles.heroActions}>
              <Button href="/demo" variant="primary">Request Demo</Button>
              <Button href="/platform" variant="secondary">Explore Platform</Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className={`${styles.section} ${styles.clinicSection}`}>
        <div className={styles.container}>
          <AnimateIn>
            <h2 className={styles.sectionTitle}>Built for Specialized Clinics</h2>
          </AnimateIn>
          <ClinicShowcase />
        </div>
      </section>

      <section className={styles.blueSection}>
        <div className={styles.container}>
          <AnimateIn>
            <h2 className={styles.blueSectionTitle}>What Hypocrates Does</h2>
          </AnimateIn>
          <div className={styles.pillarsGrid}>
            <AnimateIn delay={0}>
              <Card className={styles.pillarCard} hoverable={false}>
                <div className={styles.clinicIcon}><ManagementIcon size={56} /></div>
                <h3 className={styles.pillarTitle}>Clinic Management System</h3>
                <p>Everything you need to run your operations smoothly, from multi-location scheduling to inventory and staff management.</p>
              </Card>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <Card className={styles.pillarCard} hoverable={false}>
                <div className={styles.clinicIcon}><PatientIcon size={56} /></div>
                <h3 className={styles.pillarTitle}>Patient Experience Platform</h3>
                <p>Delight patients with seamless online booking, automated reminders, and a modern communication portal.</p>
              </Card>
            </AnimateIn>
            <AnimateIn delay={0.4}>
              <Card className={styles.pillarCard} hoverable={false}>
                <div className={styles.clinicIcon}><AIAssistantIcon size={56} /></div>
                <h3 className={styles.pillarTitle}>AI Healthcare Assistant</h3>
                <p>Our embedded AI drafts medical notes, analyzes trends, and automates billing tasks to save your staff hours of work.</p>
              </Card>
            </AnimateIn>
          </div>
        </div>
      </section>

      <WorkflowSection />

      <AiEcosystemSection />

      <motion.section
        className={styles.finalCta}
        variants={ctaSectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className={styles.container}>
          <motion.h2
            className={styles.finalCtaTitle}
            variants={ctaTitleVariants}
          >
            Transform Your Clinic Into an AI-Powered Healthcare System
          </motion.h2>
          <motion.div
            className={styles.heroActions}
            variants={ctaButtonsVariants}
          >
            <Button href="/demo" className={styles.glassButtonPrimary}>Request Demo</Button>
            <Button href="/contact" className={styles.glassButtonSecondary}>Contact Sales</Button>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
