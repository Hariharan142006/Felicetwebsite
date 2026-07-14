'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import ProductCarousel from '@/components/ProductCarousel';
import { useRef } from 'react';
import styles from './page.module.css';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';
import WorkoutScroll from '@/components/workoutscroll';

const services = [
  { icon: '🌐', title: 'Wind Farm Design', desc: 'Site assessment, wind resource analysis, turbine layout optimisation, and grid integration planning.' },
  { icon: '⚙️', title: 'Turbine Installation', desc: 'Full turnkey installation of wind turbines — foundation, erection, cabling, and commissioning.' },
  { icon: '🔧', title: 'O&M Services', desc: 'Ongoing operations and maintenance to maximise uptime, energy yield, and asset lifespan.' },
];

const flowSteps = [
  { label: 'Wind Resource', icon: '💨' },
  { label: 'Rotor Blades', icon: '🔄' },
  { label: 'Generator', icon: '⚡' },
  { label: 'Transformer', icon: '🔌' },
  { label: 'Grid Export', icon: '🏭' },
];

import { ProductItem } from '@/components/ProductCarousel';

const productNames = [
  'Infusion Aiding Kit',
  'Infusion Membrane',
  'Breather Cloth',
  'Hose Pipe Kits',
  'Resin Inlet Port',
  'Omega Shaped Resin Inlet Port',
  'PTFE Teflon Tape',
  'Perforated Plate',
  'Nylon Tee',
  'L Connector',
  'Infusion Shoulder',
  'Plastic Spatula',
  'Nylon Vacuum Valve',
  'Metal Vacuum Valve',
  'ITW Plexus',
  'Big Wedge Handle',
  'Web Locator',
  'Vaccum Valve',
  'Threaded Plug',
  'Tapes',
  'Tail Piece',
  'SWR Gasket',
  'Sealant Tape (Low Temp.)',
  'Sealant Tape (High Temp.)'
];

const products: ProductItem[] = productNames.map(name => {
  let image = '/wind-product-placeholder.png';
  if (name.includes('Membrane')) image = '/infusion-membrane.png';
  else if (name.includes('Resin Inlet Port')) image = '/resin-inlet-port.png';
  else if (name.includes('Teflon Tape')) image = '/teflon-tape.png';
  else if (name.includes('Breather Cloth')) image = '/breather-cloth.png';
  else if (name.includes('Nylon Tee')) image = '/nylon-tee.png';
  else if (name.includes('Plastic Spatula')) image = '/plastic-spatula.png';
  return { name, image };
});

export default function WindEnergyPage() {
  const sustainRef = useRef<HTMLElement>(null);
  const { scrollYProgress: sustainProgress } = useScroll({
    target: sustainRef,
    offset: ["start end", "end start"]
  });
  const sustainImgY = useTransform(sustainProgress, [0, 1], [-60, 60]);

  return (
    <div className={styles.page}>
      {/* ═══ HERO ═══ */}
      <WorkoutScroll 
        sequenceDir="blade sequence"
        title="WIND ENERGY"
        subtitle="Wind Farm Design · Turbine Installation · O&M Services"
        frameCount={158}
      />

      {/* ═══ INTERMISSION ═══ */}
      <section className={styles.intermission}>
        <motion.div 
          className={styles.intermissionInner}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Powering the Future</h2>
        </motion.div>
      </section>

      {/* ═══ WIND ENERGY SEQUENCE ═══ */}
      <WorkoutScroll 
        sequenceDir="wind energy sequence"
        title="HARNESS THE WIND"
        subtitle="Advanced Engineering & Sustainable Solutions"
        frameCount={192}
      />

      {/* ═══ INTRO ═══ */}
      <section className={`section ${styles.introSection}`}>
        <div className="container">
          <motion.div
            className={styles.introPull}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Powering India&#39;s<br /><span className={styles.teal}>Green Future</span></h2>
            <p>Felicet delivers end-to-end wind energy solutions — from site scouting and turbine selection to grid connectivity and long-term maintenance. We help enterprises and utilities harness the wind responsibly.</p>
          </motion.div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Services</span>
            <h2>What We Deliver</h2>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((svc, i) => (
              <motion.div
                key={i}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <span className={styles.svcIcon}>{svc.icon}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRODUCTS ═══ */}
      <section className={`section section--dark ${styles.productsSection}`} style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Equipment & Materials</span>
            <h2>Our Product Range</h2>
          </div>
        </div>
        <ProductCarousel products={products} />
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className={`section ${styles.howSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Process</span>
            <h2>Wind to Grid</h2>
          </div>
          <div className={styles.flowDiagram}>
            {flowSteps.map((step, i) => (
              <motion.div
                key={i}
                className={styles.flowStep}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={styles.flowCircle}>
                  <span>{step.icon}</span>
                </div>
                <span className={styles.flowLabel}>{step.label}</span>
                {i < flowSteps.length - 1 && <div className={styles.flowArrow}>→</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SUSTAINABILITY ═══ */}
      <section className={styles.sustainSection} ref={sustainRef}>
        <div className="container">
          <div className={styles.sustainInner}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span style={{ fontSize: '3rem' }}>🌿</span>
              <h2>Our Sustainability Commitment</h2>
              <p>Every megawatt of clean energy we help generate reduces carbon emissions and builds a greener India. We are committed to responsible energy development — from environmental assessments to community engagement.</p>
              <div className={styles.sustainStat}>
                <strong>500+ MW</strong>
                <span>Capacity Facilitated</span>
              </div>
            </motion.div>
            <motion.div
              className={styles.sustainImage}
              style={{ y: sustainImgY }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <ParallaxRevealImage 
                topImageSrc="/construction-hero.jpg" 
                bottomImageSrc="/wind-hero.jpg" 
                alt="Wind Farm Development" 
                radius={220}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>Start Your Wind Project</h2>
            <p>Let our energy specialists assess your site potential and design the optimal wind solution.</p>
            <Link href="/contact" className={styles.ctaBtn}>Talk to an Expert →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
