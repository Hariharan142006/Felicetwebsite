'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';
import WorkoutScroll from '@/components/workoutscroll';

const processSteps = [
  { icon: '📍', step: '01', title: 'Site Survey', desc: 'Comprehensive geotechnical and topographical assessment' },
  { icon: '📐', step: '02', title: 'Design', desc: 'Structural engineering and architectural planning' },
  { icon: '🏗️', step: '03', title: 'Foundation', desc: 'Deep foundation works and ground preparation' },
  { icon: '🧱', step: '04', title: 'Structure', desc: 'Superstructure, MEP integration and envelope' },
  { icon: '🏁', step: '05', title: 'Handover', desc: 'QA/QC final checks, snag clearance and commissioning' },
];

const buildTypes = [
  { icon: '🏠', title: 'Residential', desc: 'Luxury apartments, gated communities, and housing complexes.' },
  { icon: '🏢', title: 'Commercial', desc: 'Corporate campuses, office parks, and retail developments.' },
  { icon: '🏭', title: 'Industrial', desc: 'Warehouses, manufacturing facilities, and logistics hubs.' },
];

const projects = [
  { title: 'Greenfield Corporate Campus', location: 'Chennai', sqft: '1.2M sq. ft.', img: '/light-construction-hero.png' },
  { title: 'Luxury Residential Tower', location: 'Hyderabad', sqft: '450K sq. ft.', img: '/about-team.jpg' },
  { title: 'Industrial Logistics Park', location: 'Pune', sqft: '800K sq. ft.', img: '/constmgmt-hero.jpg' },
];

export default function ConstructionPage() {
  return (
    <div className={styles.page}>
      <WorkoutScroll />

      {/* ═══ INTERMISSION ═══ */}
      <section className={styles.intermission}>
        <motion.div 
          className={styles.intermissionInner}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.intermissionLabel}>Phase 01 Complete</span>
          <h2 className={styles.intermissionTitle}>Scaling the Superstructure</h2>
          <p className={styles.intermissionDesc}>
            With the foundation laid and groundworks complete, we move upwards. 
            Watch as precision engineering transforms structural steel into the skyline of tomorrow.
          </p>
        </motion.div>
      </section>

      <WorkoutScroll sequenceDir="construction sequence 2" title="CONSTRUCTION PHASE 2" subtitle="Advanced Engineering & Assembly" />


      {/* ═══ WHAT WE BUILD ═══ */}
      <section className={`section ${styles.buildSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Capabilities</span>
            <h2>What We Build</h2>
            <p>From residential complexes to industrial mega-structures, we bring world-class construction expertise to every square foot.</p>
          </div>
          <div className={styles.buildGrid}>
            {buildTypes.map((type, i) => (
              <motion.div
                key={i}
                className={styles.buildCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
              >
                <span className={styles.buildIcon}>{type.icon}</span>
                <h3>{type.title}</h3>
                <p>{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OUR PROCESS ═══ */}
      <section className={`section ${styles.processSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Methodology</span>
            <h2>Our Process</h2>
          </div>
          <div className={styles.building}>
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                className={styles.floor}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.15, duration: 0.8, type: "spring", stiffness: 80, damping: 20 }}
              >
                <div className={styles.floorContent}>
                  <div className={styles.floorLabel}>
                    Step {step.step}
                  </div>
                  <div className={styles.floorDetails}>
                    <span className={styles.processIcon}>{step.icon}</span>
                    <h3 className={styles.floorTitle}>{step.title}</h3>
                    <p className={styles.floorDesc}>{step.desc}</p>
                  </div>
                </div>
                {/* Structural columns below the floor, except for the last step */}
                {i < processSteps.length - 1 && (
                  <div className={styles.pillars}>
                    <div className={styles.pillar}></div>
                    <div className={styles.pillar}></div>
                    <div className={styles.pillar}></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ KEY PROJECTS ═══ */}
      <section className={`section ${styles.projectsSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Portfolio</span>
            <h2>Key Projects</h2>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((proj, i) => (
              <motion.div
                key={i}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.4, ease: [0.1, 0, 0.1, 1] }}
              >
                <Image src={proj.img} alt={proj.title} fill style={{ objectFit: 'cover' }} />
                <div className={styles.projectOverlay}>
                  <h3>{proj.title}</h3>
                  <span>{proj.location} &nbsp;·&nbsp; {proj.sqft}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY FELICET ═══ */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Why Felicet</span>
            <h2>Built on Decades of Expertise</h2>
          </div>
          {[
            { stat: '50+', label: 'Structures Built', desc: 'From mid-rise towers to sprawling industrial complexes, every structure stands as testament to our craft.', topImg: '/constmgmt-hero.jpg', bottomImg: '/light-construction-hero.png' },
            { stat: '8M+', label: 'sq. ft. Delivered', desc: 'More than eight million square feet of thoughtfully constructed, precisely engineered space across India.', topImg: '/wind-hero.jpg', bottomImg: '/it-hero.jpg' },
          ].map((item, i) => (
            <motion.div
              key={i}
              className={`${styles.whyRow} ${i % 2 !== 0 ? styles.whyRowReverse : ''}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.whyImage}>
                <ParallaxRevealImage 
                  topImageSrc={item.topImg} 
                  bottomImageSrc={item.bottomImg} 
                  alt={item.label}
                  radius={200} 
                />
              </div>
              <div className={styles.whyText}>
                <div className={styles.whyStat}>{item.stat}</div>
                <div className={styles.whyStatLabel}>{item.label}</div>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Start Your Project</h2>
            <p>Ready to break ground? Talk to our construction specialists today.</p>
            <Link href="/contact" className={styles.ctaBtn}>Get in Touch →</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
