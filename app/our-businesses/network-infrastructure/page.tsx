'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import TextReveal from '@/components/TextReveal';
import WorkoutScroll from '@/components/workoutscroll';

const services = [
  { icon: '🔌', title: 'Structured Cabling', desc: 'Cat6A/6/5e, high-performance fibre optic backbone, and custom rack cable management.' },
  { icon: '🌐', title: 'Network Design', desc: 'LAN/WAN switching, core routing, VLAN segmentation, and software-defined networking.' },
  { icon: '📡', title: 'Wireless Systems', desc: 'Enterprise-grade Wi-Fi 6/6E solutions, RF surveys, and predictive signal planning.' },
  { icon: '📹', title: 'IP Surveillance', desc: 'AI-driven high-resolution cameras, network recorders, and intelligent central monitoring.' },
  { icon: '⚡', title: 'Power Redundancy', desc: 'UPS setups, dual PDUs, static transfer switches, and N+1 generator synchronization.' },
  { icon: '❄️', title: 'Precision Cooling', desc: 'CRAC/CRAH units, hot/cold aisle containment, and liquid cooling for high-density servers.' },
  { icon: '🔒', title: 'Physical Security', desc: 'Biometric multi-factor access control, mantraps, and 24/7 environment logging.' },
  { icon: '📞', title: 'Unified Comms', desc: 'Business VoIP routing, multi-site video conferencing integration, and cloud collaboration.' },
];

const partners = ['Cisco', 'HPE', 'Dell', 'Aruba', 'Ubiquiti', 'Hikvision', 'Fortinet', 'Juniper', 'Uptime Institute', 'Panduit'];

const tiers = [
  { tier: 'I', uptime: '99.67%', features: 'Single path for power and cooling, no redundancy' },
  { tier: 'II', uptime: '99.74%', features: 'Single path for power and cooling, includes redundant components' },
  { tier: 'III', uptime: '99.98%', features: 'Multiple power and cooling paths, concurrently maintainable (N+1)', highlight: true },
  { tier: 'IV', uptime: '99.99%', features: 'Fully redundant paths, fault tolerant, dual-powered' },
];

const techStats = [
  { val: '12,000+', label: 'Network Ports Active' },
  { val: '1.38', label: 'Average PUE Rating' },
  { val: '99.98%', label: 'Guaranteed Uptime' },
  { val: 'Tier III', label: 'Design Compliance' },
];

const processSteps = [
  { num: '01', title: 'Audit & Plan', desc: 'Load calculations, RF spectrum analysis, rack space allocation, and site layout reviews.', ports: 4 },
  { num: '02', title: 'Design & Engineering', desc: 'Drafting network topologies, single-line diagrams, cooling calculations, and cabling routes.', ports: 8 },
  { num: '03', title: 'Procurement', desc: 'Sourcing tier-1 active components, rack cabinets, custom optical fiber, and failover equipment.', ports: 6 },
  { num: '04', title: 'Integration', desc: 'Fiber splicing, precision cooling installation, core routing configurations, and power failover testing.', ports: 12 },
  { num: '05', title: 'Certification', desc: 'OTDR fiber certification, environmental heat mapping, uptime load testing, and TIA-942 compliance reports.', ports: 4 },
];

export default function NetworkInfrastructurePage() {
  return (
    <div className={styles.page}>
      {/* ═══ SEQUENCE HERO ═══ */}
      <WorkoutScroll 
        sequenceDir="IT INFRASTRUCTURE sequnce" 
        title="NETWORK & DATA CENTER" 
        subtitle="Cabling · Enterprise Networks · Cooling · Tier III Redundancy" 
        frameCount={240} 
      />

      {/* ═══ SERVICES Grid ═══ */}
      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Capabilities</span>
            <h2><TextReveal text="Consolidated Services" /></h2>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((svc, i) => (
              <motion.div
                key={i}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <span className={styles.svcIcon}>{svc.icon}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TIER COMPLIANCE ═══ */}
      <section className={`section ${styles.tierSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Data Center Standards</span>
            <h2>Uptime Tier Compliance</h2>
          </div>
          <div className={styles.tierGrid}>
            {tiers.map((tier, i) => (
              <motion.div
                key={i}
                className={`${styles.tierCard} ${tier.highlight ? styles.tierHighlight : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                {tier.highlight && <span className={styles.tierBadge}>Felicet Standard</span>}
                <div className={styles.tierNum}>Tier {tier.tier}</div>
                <div className={styles.tierUptime}>{tier.uptime}</div>
                <div className={styles.tierLabel}>Uptime SLA</div>
                <p className={styles.tierFeatures}>{tier.features}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TECH STATS ═══ */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {techStats.map((stat, i) => (
              <motion.div
                key={i}
                className={styles.statCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <strong>{stat.val}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PARTNERS ═══ */}
      <section className={styles.partnersSection}>
        <div className="container">
          <div className={styles.partnerLabel}>Infrastructure Partners</div>
          <div className={styles.partnerStrip}>
            {partners.map((p, i) => (
              <motion.div
                key={i}
                className={styles.partnerBadge}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                {p}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CASE STUDY ═══ */}
      <section className={`section ${styles.caseSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Featured Project</span>
            <h2><TextReveal text="Hyperscale & Enterprise Build" /></h2>
          </div>
          <div className={styles.caseGrid}>
            <div className={styles.caseImage}>
              <Image src="/datacenter-hero.jpg" alt="Data Center & Network Project" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.caseStats}>
              {[
                { val: '12,000+', label: 'Structured Ports' },
                { val: '1.38', label: 'Design PUE' },
                { val: '99.98%', label: 'Power SLA' },
                { val: '280K', label: 'sq. ft. Campus' },
              ].map((stat, i) => (
                <div key={i} className={styles.caseStat}>
                  <strong>{stat.val}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WORKFLOW SERVER RACK TIMELINE ═══ */}
      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label" style={{ color: 'var(--accent)' }}>Delivery Lifecycle</span>
            <h2><TextReveal text="Server-Rack Workflow Timeline" /></h2>
          </div>
          
          <div className={styles.rackCabinet}>
            {/* Server cabinet columns/rails */}
            <div className={styles.rackRailLeft} />
            <div className={styles.rackRailRight} />
            
            <div className={styles.rackBlades}>
              {processSteps.map((step, i) => (
                <motion.div
                  key={i}
                  className={styles.serverBlade}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {/* Left Mounting Ears & Screw Holes */}
                  <div className={styles.bladeEarLeft}>
                    <span className={styles.rackScrew} />
                    <span className={styles.bladeUnitNum}>U{5 - i}</span>
                    <span className={styles.rackScrew} />
                  </div>
                  
                  {/* Drawer handle */}
                  <div className={styles.bladeHandle} />
                  
                  {/* Screen Console */}
                  <div className={styles.bladeDisplay}>
                    <div className={styles.displayHeader}>
                      <span className={styles.nodeStatus}>{`NODE ${step.num} // ONLINE`}</span>
                      <span className={styles.nodeIp}>10.0.128.{20 + i}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  
                  {/* Fan Vent slots */}
                  <div className={styles.bladeGrille}>
                    {Array.from({ length: 14 }).map((_, g) => (
                      <span key={g} className={styles.grilleSlot} />
                    ))}
                  </div>
                  
                  {/* Port Jacks */}
                  <div className={styles.bladePorts}>
                    {Array.from({ length: step.ports }).map((_, p) => {
                      const speed = 0.4 + (i * 0.1 + p * 0.05) % 0.8;
                      return (
                        <div key={p} className={styles.ethernetPort}>
                          <span className={styles.portClip} />
                          <span 
                            className={styles.portLed} 
                            style={{ animationDuration: `${speed}s` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Diagnostic LED array */}
                  <div className={styles.bladeLeds}>
                    <span className={`${styles.statusLed} ${styles.powerOn}`} />
                    <span className={`${styles.statusLed} ${styles.linkActive}`} />
                    <span className={`${styles.statusLed} ${styles.diskWrite}`} />
                  </div>
                  
                  {/* Right Mounting Ears */}
                  <div className={styles.bladeEarRight}>
                    <span className={styles.rackScrew} />
                    <span className={styles.rackScrew} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>Design Your Next-Gen Network</h2>
            <p>From structured office cabling to fault-tolerant Tier III server rooms, our engineering team is ready to consult.</p>
            <Link href="/contact" className={styles.ctaBtn}>Start a Consultation →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
