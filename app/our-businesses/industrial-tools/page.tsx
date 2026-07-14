'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './page.module.css';
import TextReveal from '@/components/TextReveal';
import ParallaxRevealImage from '@/components/ui/ParallaxRevealImage';

const services = [
  { icon: '🔨', title: 'Hand Tools', desc: 'Spanners, wrenches, hammers, mallets, screwdrivers, pliers, and chisels.' },
  { icon: '⚡', title: 'Power Tools', desc: 'Angle grinders, electric drills, impact drivers, jigsaws, and rotary hammers.' },
  { icon: '🪚', title: 'Cutting Tools', desc: 'Metal cutting blades, HSS/carbide drill bits, hacksaws, pipe cutters, and abrasive discs.' },
  { icon: '📏', title: 'Precision & Measurement', desc: 'Vernier calipers, micrometers, torque wrenches, dial indicators, and spirit levels.' },
  { icon: '🧪', title: 'Consumables & Sprays', desc: 'Industrial sprays, adhesives, sealants, and maintenance chemicals.' },
  { icon: '⚙️', title: 'Bearings & Hardware', desc: 'High-grade bearings, fasteners, and specialized industrial hardware.' },
];

const products = [
  { icon: '🪚', name: 'Carbide Tipped Saw Blades' },
  { icon: '🔨', name: 'Heavy Duty Sledgehammers' },
  { icon: '🗜️', name: 'Bench Vises & Clamps' },
  { icon: '🔧', name: 'Torque Wrench Sets' },
  { icon: '📏', name: 'Digital Vernier Calipers' },
  { icon: '⚡', name: 'Cordless Impact Drivers' },
  { icon: '🛡️', name: 'Cut-Resistant Gloves' },
  { icon: '🔩', name: 'High-Tensile Fasteners' },
];

const phases = [
  { label: 'Requirement', icon: '📝', pct: 20 },
  { label: 'Procurement', icon: '📦', pct: 50 },
  { label: 'Inspection', icon: '🔍', pct: 75 },
  { label: 'Delivery', icon: '🚚', pct: 100 },
];

const certs = ['Stanley', 'Bosch', 'Makita', 'DeWalt', 'Bahco', 'Snap-on'];

const portfolio = [
  { title: 'Heavy Machinery Tooling', client: 'Earthmoving Corp', value: '₹3.2 Cr', duration: 'Annual', location: 'Chennai' },
  { title: 'Aerospace Precision Tools', client: 'AeroTech Pvt Ltd', value: '₹5.5 Cr', duration: 'Turnkey', location: 'Bengaluru' },
  { title: 'Shipyard Consumables', client: 'Naval Dockyard', value: '₹2.8 Cr', duration: '6 months', location: 'Kochi' },
];

export default function IndustrialToolsPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 250]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <motion.div style={{ position: 'absolute', inset: 0, y: heroY, zIndex: 0 }}>
          <Image src="/light-industrial-tools.png" alt="Industrial Tools" fill style={{ objectFit: 'cover' }} priority className={styles.heroBg} />
        </motion.div>
        <div className={styles.heroOverlay} />
        <div className={styles.blueprintGrid} aria-hidden />
        <div className={`container ${styles.heroContent}`}>
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <span className={styles.heroLabel}>Our Businesses</span>
            <h1 className={styles.heroTitle}>
              <TextReveal text="INDUSTRIAL TOOLS" />
            </h1>
            <p className={styles.heroSub}>Hand · Power · Cutting · Precision</p>
          </motion.div>
        </div>
      </section>

      <section className={`section ${styles.roleSection}`}>
        <div className="container">
          <div className={styles.roleGrid}>
            <div className={styles.roleImage}>
              <ParallaxRevealImage 
                topImageSrc="/light-industrial-tools.png" 
                bottomImageSrc="/light-construction-hero.png" 
                alt="Industrial Tools Supply" 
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
              <h2>Precision for Every Task</h2>
              <p>Felicet provides professional-grade tools that empower mechanics, technicians, and builders to perform at their best. From rugged hand tools to advanced power tools, we supply the hardware that keeps industry moving.</p>
              <p>Partnering with elite brands like Bosch, DeWalt, and Makita, we guarantee durability, precision, and performance in every tool we deliver.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Catalog</span>
            <h2>Tool Categories</h2>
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
            <h2 style={{ color: 'var(--text-primary)', fontFamily: 'Barlow Condensed', fontSize: '2.5rem', marginTop: '0.5rem', textTransform: 'uppercase' }}>Featured Products</h2>
          </div>
          <div className={styles.productsGrid}>
            {products.map((prod, i) => (
              <motion.div
                key={i}
                className={styles.productCard}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 200, damping: 15 }}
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
            <h2>Fulfillment Process</h2>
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
            <h2>Major Supplies</h2>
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
            <span className="label" style={{ color: 'var(--biz-accent)' }}>Top Brands</span>
            <h2>Partners in Precision</h2>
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
            <h2>Upgrade Your Toolkit</h2>
            <p>Ensure your team is equipped with the best tools in the industry. Reach out to Felicet for bulk inquiries.</p>
            <Link href="/contact" className={styles.ctaBtn}>Contact Sales →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
