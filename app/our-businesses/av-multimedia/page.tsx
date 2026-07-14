'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './page.module.css';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';
import WorkoutScroll from '@/components/workoutscroll';

const solutions = [
  { icon: '🖥️', title: 'Conference Room AV', desc: 'Seamless video conferencing, display systems, and room control for modern meeting spaces.' },
  { icon: '🎭', title: 'Auditorium Systems', desc: 'Professional line arrays, stage lighting, and broadcast-grade projection for large venues.' },
  { icon: '📺', title: 'Digital Signage', desc: 'Dynamic content management across networked displays for retail, corporate, and public spaces.' },
  { icon: '🖼️', title: 'Video Walls', desc: 'LED and LCD video wall systems for command centers, lobbies, and immersive experiences.' },
  { icon: '📡', title: 'Control Rooms', desc: 'Mission-critical AV integration for NOCs, security centers, and broadcasting hubs.' },
  { icon: '🎬', title: 'Broadcast Studios', desc: 'Full studio design including lighting rigs, camera systems, and recording infrastructure.' },
];

const brands = ['Crestron', 'Extron', 'Christie', 'Bose', 'QSC', 'Sony', 'Barco', 'Shure'];

const processSteps = [
  { icon: '💬', title: 'Consultation', desc: 'Deep-dive discovery: understanding your audience, space, and technology goals.' },
  { icon: '✏️', title: 'Design', desc: 'AV system design, signal flow diagrams, acoustic modeling, and control programming.' },
  { icon: '🔧', title: 'Installation', desc: 'Precision installation by certified AV technicians with minimal operational disruption.' },
  { icon: '✅', title: 'Commissioning', desc: 'System calibration, user training, and performance validation to spec.' },
];

export default function AVMultimediaPage() {
  const featuredRef = useRef<HTMLElement>(null);
  const { scrollYProgress: featuredProgress } = useScroll({
    target: featuredRef,
    offset: ["start end", "end start"]
  });
  const kenBurnsScale = useTransform(featuredProgress, [0, 1], [1, 1.15]);

  return (
    <div className={styles.page}>
      <WorkoutScroll 
        sequenceDir="av sequence" 
        title="AV & MULTIMEDIA" 
        subtitle="Where Sound Meets Vision. Every Space, An Experience." 
        frameCount={240} 
      />

      {/* ═══ SOLUTIONS ═══ */}
      <section className={`section ${styles.solutionsSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Capabilities</span>
            <h2>Our AV Solutions</h2>
          </div>
          <div className={styles.solutionsGrid}>
            {solutions.map((sol, i) => (
              <motion.div
                key={i}
                className={styles.solCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className={styles.solIcon}>{sol.icon}</span>
                <h3>{sol.title}</h3>
                <p>{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURED INSTALLATION ═══ */}
      <section className={`section ${styles.featuredSection}`} ref={featuredRef}>
        <div className="container">
          <div className={styles.featuredGrid}>
            <motion.div
              className={styles.featuredImage}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div style={{ scale: kenBurnsScale, width: '100%', height: '100%', position: 'absolute' }}>
                <ParallaxRevealImage 
                  topImageSrc="/constmgmt-hero.jpg" 
                  bottomImageSrc="/av-hero.jpg" 
                  alt="Boardroom AV" 
                  radius={250}
                />
              </motion.div>
            </motion.div>
            <motion.div
              className={styles.featuredDetails}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.1, 0, 0.1, 1] }}
            >
              <span className={styles.featuredLabel}>Featured Installation</span>
              <h2>Executive Boardroom</h2>
              <p>A 40-seat executive boardroom fitted with dual 98-inch 4K displays, a 5.1 Bose surround system, Crestron unified control, and seamless Microsoft Teams Rooms integration.</p>
              <div className={styles.specs}>
                {[
                  ['Screen', '2× 98" 4K UHD'],
                  ['Audio', 'Bose 5.1 Surround'],
                  ['Control', 'Crestron DM NVX'],
                  ['Platform', 'MS Teams Rooms'],
                ].map(([key, val], i) => (
                  <motion.div
                    key={key}
                    className={styles.specRow}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + (i * 0.15) }}
                  >
                    <span>{key}</span>
                    <strong>{val}</strong>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ BRANDS ═══ */}
      <section className={styles.brandsSection}>
        <div className="container">
          <div className={styles.brandsLabel}>Technology Ecosystem</div>
          <div className={styles.brandStrip}>
            {brands.map((b, i) => (
              <motion.div
                key={i}
                className={styles.brandBadge}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                {b}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROCESS ═══ */}
      <section className={`section ${styles.processSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>How We Work</span>
            <h2>Our Design Process</h2>
          </div>
          <div className={styles.processGrid}>
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                className={styles.processCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <div className={styles.processNum}>{String(i + 1).padStart(2, '0')}</div>
                <span className={styles.processIcon}>{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>Design Your AV Space</h2>
            <p>From intimate boardrooms to grand auditoriums — we create experiences that leave a lasting impression.</p>
            <Link href="/contact" className={styles.ctaBtn}>Start a Conversation →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
