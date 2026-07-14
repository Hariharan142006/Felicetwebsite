'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import TeamCarousel from '@/components/TeamCarousel';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const timeline: any[] = [];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const teamMembers: any[] = [];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const values: any[] = [];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cmsData, setCmsData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => setCmsData(data?.aboutUs))
      .catch(console.error);
  }, []);

  const currentTimeline = cmsData?.timeline || timeline;
  const currentTeam = cmsData?.teamMembers || teamMembers;
  const currentValues = cmsData?.values || values;
  const currentHero = cmsData?.hero || { title: 'Shaping the Future', accent: 'One Workspace at a Time' };

  return (
    <div className={styles.page}>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image src="/about-team.jpg" alt="Felicet Team" fill style={{ objectFit: 'cover' }} priority />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className={`label ${styles.heroLabel}`}>About Felicet</span>
            <h1 className={styles.heroTitle}>
              {currentHero.title}<br />
              <span className={styles.heroAccent}>{currentHero.accent}</span>
            </h1>
            <motion.div
              className={styles.heroLine}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>
        </div>
      </section>

      {/* ═══ WHO WE ARE ═══ */}
      <section className={`section ${styles.whoSection}`}>
        <div className="container">
          <motion.div
            className={styles.pullQuote}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <span className={styles.quoteOpen}>&ldquo;</span>
            <p>
              We are a dedicated team of designers, engineers and consultants with 70+ years of collective
              experience in workplace technology and management.
            </p>
            <span className={styles.quoteClose}>&rdquo;</span>
          </motion.div>

          <div className={styles.cCards}>
            {[
              { letter: 'C', word: 'Curiosity', desc: 'We constantly explore emerging technologies to bring you the best solutions.' },
              { letter: 'C', word: 'Creativity', desc: 'Every constraint is an opportunity to innovate and design something remarkable.' },
              { letter: 'C', word: 'Confidence', desc: 'Decades of experience give us the assurance to deliver on every promise.' },
            ].map((c, i) => (
              <motion.div
                key={i}
                className={styles.cCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <span className={styles.cLetter}>{c.letter}</span>
                <h3 className={styles.cWord}>{c.word}</h3>
                <p className={styles.cDesc}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TIMELINE ═══ */}
      <section className={`section section--dark ${styles.timelineSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">Our Journey</span>
            <h2>A Story of Growth</h2>
          </div>
          <div className={styles.building}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {[...currentTimeline].reverse().map((item: any, i: number) => (
              <motion.div
                key={i}
                className={styles.floor}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.15, duration: 0.8, type: "spring", stiffness: 80, damping: 20 }}
              >
                <div className={styles.floorContent}>
                  <div className={styles.floorLabel}>{item.level}</div>
                  <div className={styles.floorDetails}>
                    <h3 className={styles.floorTitle}>{item.title}</h3>
                    <p className={styles.floorDesc}>{item.desc}</p>
                  </div>
                </div>
                {/* Structural columns below the floor, except for the foundation (which is rendered last) */}
                {i < timeline.length - 1 && (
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

      {/* ═══ VALUES TABS ═══ */}
      <section className={`section ${styles.valuesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">What Drives Us</span>
            <h2>Our Core Values</h2>
          </div>
          <div className={styles.tabs}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {currentValues.map((v: any, i: number) => (
              <button
                key={v.key || i}
                className={`${styles.tab} ${activeTab === i ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(i)}
              >
                <span>{v.icon}</span> {v.label}
              </button>
            ))}
          </div>
          {currentValues.length > 0 && currentValues[activeTab] && (
            <motion.div
              key={activeTab}
              className={styles.tabContent}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className={styles.tabIcon}>{currentValues[activeTab].icon}</div>
              <h3 className={styles.tabHeading}>{currentValues[activeTab].heading}</h3>
              <p className={styles.tabText}>{currentValues[activeTab].text}</p>
              <ul className={styles.tabPoints}>
                {(currentValues[activeTab].points || []).map((pt: string, i: number) => (
                  <li key={i}><span className={styles.checkIcon}>✓</span>{pt}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </section>

      {/* ═══ TEAM GRID ═══ */}
      <section className={`section section--dark ${styles.teamSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">Leadership</span>
            <h2>Meet the Team</h2>
          </div>
          <TeamCarousel members={currentTeam} />
        </div>
      </section>

      {/* ═══ OFFICES ═══ */}
      <section className={`section ${styles.officesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">Find Us</span>
            <h2>Our Offices</h2>
          </div>
          <div className={styles.officesGrid}>
            <div className={styles.officeCard}>
              <span className={styles.officeFlag}>🏢</span>
              <h3>Chennai <span className={styles.officeTag}>HQ</span></h3>
              <p>Tamil Nadu, India</p>
              <div className={styles.officeDetails}>
                <span>📞 044-48520575 | 9790904987</span>
                <span>✉️ sales@felicet.com</span>
              </div>
              <Link href="/contact" className={`btn btn-ghost ${styles.officeBtn}`}>Get Directions</Link>
            </div>
            <div className={styles.officeCard}>
              <span className={styles.officeFlag}>🏔️</span>
              <h3>Uttarakhand</h3>
              <p>North India Operations</p>
              <div className={styles.officeDetails}>
                <span>Serving pan-India from North India base</span>
              </div>
              <Link href="/contact" className={`btn btn-ghost ${styles.officeBtn}`}>Contact Us</Link>
            </div>
            <div className={styles.mapEmbed}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d80.00363799999999!3d13.047673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 'var(--radius-md)', filter: 'invert(92%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Felicet Chennai Office"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
