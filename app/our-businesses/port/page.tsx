'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';
import WorkoutScroll from '@/components/workoutscroll';

const services = [
  { icon: '🏗️', title: 'Marine Structures', desc: 'Design and construction of jetties, wharves, and breakwaters.' },
  { icon: '🌊', title: 'Dredging', desc: 'Capital and maintenance dredging for deep-water access.' },
  { icon: '🏗️', title: 'Terminal Development', desc: 'Container, bulk, and liquid cargo terminal infrastructure.' },
  { icon: '⚓', title: 'Coastal Protection', desc: 'Seawalls, revetments, and shoreline stabilization systems.' },
  { icon: '🚢', title: 'Dry Docks & Slipways', desc: 'Construction and maintenance of ship repair facilities.' },
  { icon: '⚡', title: 'Port Electrification', desc: 'High-voltage systems and shore power (cold ironing) setups.' },
];

const phases = [
  { label: 'Feasibility', icon: '📐', pct: 15 },
  { label: 'Design & Approvals', icon: '📝', pct: 30 },
  { label: 'Marine Works', icon: '🌊', pct: 60 },
  { label: 'Terminal Setup', icon: '🏗️', pct: 85 },
  { label: 'Commissioning', icon: '🏁', pct: 100 },
];

const certs = ['ISO 14001:2015', 'ISO 45001:2018', 'MARPOL Compliant', 'Coastal Regulation Zone', 'ISPS Code'];

const portfolio = [
  { title: 'Deep Water Container Terminal', client: 'Global Ports Inc.', value: '₹1200 Cr', duration: '36 months', location: 'Mundra' },
  { title: 'Liquid Cargo Berth', client: 'National Oil Co.', value: '₹450 Cr', duration: '20 months', location: 'Kandla' },
  { title: 'Capital Dredging Project', client: 'Port Authority', value: '₹320 Cr', duration: '12 months', location: 'Chennai' },
];

export default function PortConstructionPage() {
  return (
    <div className={styles.page}>
      <WorkoutScroll 
        sequenceDir="port construction sequnce" 
        title="PORT CONSTRUCTION" 
        subtitle="Marine Infrastructure · Dredging · Terminal Development" 
        frameCount={240} 
      />

      <section className={`section ${styles.roleSection}`}>
        <div className="container">
          <div className={styles.roleFlex}>
            <div className={styles.roleImage}>
              <ParallaxRevealImage 
                topImageSrc="/light-port-construction.png" 
                bottomImageSrc="/light-construction-hero.png" 
                alt="Port Engineering" 
                radius={200}
              />
            </div>
            <motion.div
              className={styles.roleText}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span className="label" style={{ color: 'var(--biz-accent)' }}>Our Role</span>
              <h2>Engineering the Maritime Gateway</h2>
              <p>Felicet delivers world-class port and marine infrastructure, enabling global trade with robust, scalable, and sustainable construction solutions.</p>
              <p>From complex dredging operations to the structural engineering of deep-water berths, our team provides turnkey capabilities to port authorities and private operators worldwide.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Services</span>
            <h2>What We Build</h2>
          </div>
          <div className={styles.servicesFlex}>
            {services.map((svc, i) => (
              <motion.div
                key={i}
                className={styles.serviceCard}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className={styles.svcIcon}>{svc.icon}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.methodSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Methodology</span>
            <h2>Project Lifecycle</h2>
          </div>
          <div className={styles.gantt}>
            {phases.map((phase, i) => (
              <motion.div
                key={i}
                className={styles.ganttRow}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className={styles.ganttLabel}>
                  <span>{phase.icon}</span>
                  <span>{phase.label}</span>
                </div>
                <div className={styles.ganttBar}>
                  <motion.div
                    className={styles.ganttFill}
                    style={{ width: `${phase.pct}%` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${phase.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                  />
                  <span className={styles.ganttPct}>{phase.pct}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.portfolioSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Portfolio</span>
            <h2>Project Highlights</h2>
          </div>
          <div className={styles.portfolioFlex}>
            {portfolio.map((proj, i) => (
              <motion.div
                key={i}
                className={styles.portfolioCard}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4, ease: [0.1, 0.9, 0.2, 1] }}
              >
                <h3>{proj.title}</h3>
                <div className={styles.portfolioMeta}>
                  <span>Client: <strong>{proj.client}</strong></span>
                  <span>Value: <strong style={{ color: 'var(--biz-accent)' }}>{proj.value}</strong></span>
                  <span>Duration: <strong>{proj.duration}</strong></span>
                  <span>Location: <strong>{proj.location}</strong></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.complianceSection}>
        <div className="container">
          <div className={styles.complianceInner}>
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Compliance</span>
            <h2>Standards We Follow</h2>
            <div className={styles.certRow}>
              {certs.map((cert, i) => (
                <motion.div
                  key={i}
                  className={styles.certBadge}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  {cert}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>Expand Your Horizons</h2>
            <p>Ready to build the port of the future? Partner with Felicet for unparalleled maritime engineering.</p>
            <Link href="/contact" className={styles.ctaBtn}>Talk to Us →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
