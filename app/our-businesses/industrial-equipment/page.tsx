'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './page.module.css';
import TextReveal from '@/components/TextReveal';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';
import { PPEOverview } from '@/components/PPEOverview';

const services = [
  { icon: '💨', title: 'Pneumatic & Hydraulic', desc: 'Air compressors, impact wrenches, hydraulic jacks, cylinders, and power packs.' },
  { icon: '🔥', title: 'Welding & Fastening', desc: 'MIG/TIG/ARC welders, plasma cutters, bolt tensioners, and nut runners.' },
  { icon: '🦺', title: 'Personal Protective Equipment', desc: 'Head, eye, hearing, hand, body, and respiratory protection (S1P/S3 boots, FFP2/3 masks).' },
  { icon: '🏗️', title: 'Lifting Equipment', desc: 'Manual/electric chain blocks, wire rope slings, geared trolleys, and gantry cranes.' },
  { icon: '🧯', title: 'Industrial Safety', desc: 'Fire extinguishers, work at height harnesses, confined space monitors, and LOTO kits.' },
  { icon: '⚡', title: 'Testing & Electrical', desc: 'Ultrasonic testers, gas detectors, crimping tools, and insulation testers.' },
];

const products = [
  { icon: '🏗️', name: '5-Ton Overhead Cranes' },
  { icon: '💨', name: 'Rotary Screw Compressors' },
  { icon: '🔥', name: 'Industrial TIG Welders' },
  { icon: '🦺', name: 'Class 3 Safety Harnesses' },
  { icon: '🧯', name: 'Multi-Gas Detectors' },
  { icon: '🏭', name: 'Heavy Duty Power Packs' },
  { icon: '🔌', name: 'High-Voltage Insulation Testers' },
  { icon: '🛠️', name: 'Hydraulic Press Machines' },
];

const phases = [
  { label: 'Consultation', icon: '🗣️', pct: 20 },
  { label: 'Sourcing', icon: '📦', pct: 40 },
  { label: 'Quality Check', icon: '✅', pct: 60 },
  { label: 'Delivery', icon: '🚚', pct: 85 },
  { label: 'Support', icon: '🛠️', pct: 100 },
];

const certs = ['CE / EN Standards', 'Rated & Proof Load Tested', 'Full Traceability', 'ISO-Compliant', 'ANSI Standards'];

const portfolio = [
  { title: 'Refinery Turnaround Safety', client: 'Oil & Gas Major', value: '₹12 Cr', duration: '6 months', location: 'Gujarat' },
  { title: 'Automotive Plant Tooling', client: 'Global Auto Mfg', value: '₹8 Cr', duration: 'Annual Contract', location: 'Pune' },
  { title: 'Offshore Rig Lifting Gear', client: 'Marine Services', value: '₹4.5 Cr', duration: '3 months', location: 'Mumbai' },
];

export default function IndustrialEquipmentPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 250]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <motion.div style={{ position: 'absolute', inset: 0, y: heroY, zIndex: 0 }}>
          <Image src="/light-industrial-equip.png" alt="Industrial Equipment" fill style={{ objectFit: 'cover' }} priority className={styles.heroBg} />
        </motion.div>
        <div className={styles.heroOverlay} />
        <div className={styles.blueprintGrid} aria-hidden />
        <div className={`container ${styles.heroContent}`}>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <span className={styles.heroLabel}>Our Businesses</span>
            <h1 className={styles.heroTitle}>
              <TextReveal text="INDUSTRIAL EQUIPMENT" />
            </h1>
            <p className={styles.heroSub}>Pneumatic · Lifting · Safety · Welding</p>
          </motion.div>
        </div>
      </section>

      <section className={`section ${styles.roleSection}`}>
        <div className="container">
          <div className={styles.roleGrid}>
            <div className={styles.roleImage}>
              <ParallaxRevealImage 
                topImageSrc="/light-industrial-equip.png" 
                bottomImageSrc="/light-construction-hero.png" 
                alt="Industrial Equipment Supply" 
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
              <h2>Your Trusted Partner for Safety & Equipment</h2>
              <p>Felicet Industrial Equipment is a leading supplier of high-quality industrial machinery, safety equipment, and protective gear. Serving manufacturing, construction, oil & gas, and logistics.</p>
              <p>With a portfolio of over 50 top global brands including Atlas Copco, 3M, Honeywell, and Kito, we deliver world-class solutions that protect workers, enhance productivity, and ensure compliance.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Catalog</span>
            <h2>Product Categories</h2>
          </div>
          <div className={styles.servicesGrid}>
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

      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Showcase</span>
            <h2 style={{ color: 'var(--text-primary)', fontFamily: 'Barlow Condensed', fontSize: '2.5rem', marginTop: '0.5rem', textTransform: 'uppercase' }}>Featured Equipment</h2>
          </div>
          <div className={styles.productsGrid}>
            {products.map((prod, i) => (
              <motion.div
                key={i}
                className={styles.productCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 100, damping: 10 }}
              >
                <div className={styles.productImage}>{prod.icon}</div>
                <h4>{prod.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.methodSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Methodology</span>
            <h2>Supply Chain Excellence</h2>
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

      <PPEOverview />

      <section className={`section ${styles.portfolioSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Portfolio</span>
            <h2>Key Contracts</h2>
          </div>
          <div className={styles.portfolioGrid}>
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
            <h2>Quality & Traceability</h2>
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
            <h2>Equip Your Workforce</h2>
            <p>Get reliable, certified industrial equipment delivered on time. Partner with Felicet today.</p>
            <Link href="/contact" className={styles.ctaBtn}>Request a Quote →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
