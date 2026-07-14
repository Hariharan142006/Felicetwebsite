'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './page.module.css';

const verticals = [
  {
    href: '/our-businesses/construction',
    icon: '🏗️',
    title: 'Construction',
    tagline: 'Residential, Commercial & Industrial',
    desc: 'Turnkey construction services — from groundbreaking to handover, across all asset classes.',
    accent: '#E86C2C',
    accentRgb: '232,108,44',
    bg: '/construction-hero.jpg',
  },
  {
    href: '/our-businesses/wind-energy',
    icon: '💨',
    title: 'Wind Energy',
    tagline: 'Clean Power for a Greener India',
    desc: 'Wind farm design, turbine installation, and lifecycle O&M services for sustainable energy.',
    accent: '#00D4C8',
    accentRgb: '0,212,200',
    bg: '/wind-hero.jpg',
  },
  {
    href: '/our-businesses/network-infrastructure',
    icon: '🌐',
    title: 'Network & Data Center',
    tagline: 'Enterprise Networks & Tier III Data Centers',
    desc: 'Structured cabling, wireless networks, IP surveillance, and design-build data center services.',
    accent: '#00B4D8',
    accentRgb: '0,180,216',
    bg: '/it-hero.jpg',
  },
  {
    href: '/our-businesses/av-multimedia',
    icon: '🎬',
    title: 'AV & Multimedia',
    tagline: 'Every Space, An Experience',
    desc: 'Auditoriums, boardrooms, video walls, digital signage, and broadcast studio systems.',
    accent: '#C0392B',
    accentRgb: '192,57,43',
    bg: '/av-hero.jpg',
  },
  {
    href: '/our-businesses/port',
    icon: '⚓',
    title: 'Port Construction',
    tagline: 'Terminals, Dredging & Marine Infrastructure',
    desc: 'Comprehensive marine engineering, deep-water port development, and terminal expansion services.',
    accent: '#1E3A8A',
    accentRgb: '30,58,138',
    bg: '/port-hero.jpg',
  },
  {
    href: '/our-businesses/industrial-equipment',
    icon: '🏭',
    title: 'Industrial Equipment',
    tagline: 'Powering Heavy Duty Operations',
    desc: 'Premium pneumatic, hydraulic, and electrical equipment alongside comprehensive lifting and safety solutions.',
    accent: '#B45309',
    accentRgb: '180,83,9',
    bg: '/industrial-equip-hero.jpg',
  },
  {
    href: '/our-businesses/industrial-tools',
    icon: '🔧',
    title: 'Industrial Tools',
    tagline: 'Precision for Every Task',
    desc: 'High-performance hand, power, cutting, and precision measurement tools from top global brands.',
    accent: '#4B5563',
    accentRgb: '75,85,99',
    bg: '/industrial-tools-hero.jpg',
  },
];

export default function OurBusinessesPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="label">Our Eight Verticals</span>
            <h1 className={styles.heroTitle}>
              Our Verticals.<br />
              <span className={styles.heroAccent}>Your Vision.</span>
            </h1>
            <p className={styles.heroSub}>
              Eight distinct business areas. One unified team. We bring sector-defining expertise
              to every engagement — tailored to your exact challenge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sector Tiles */}
      <section className={styles.tilesSection}>
        <div className={styles.tilesGrid}>
          {verticals.map((v, i) => (
            <motion.div
              key={v.href}
              className={styles.tile}
              style={{
                '--tile-accent': v.accent,
                '--tile-accent-rgb': v.accentRgb,
                backgroundImage: `url(${v.bg})`,
              } as React.CSSProperties}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <div className={styles.tileBase}>
                <span className={styles.tileIcon}>{v.icon}</span>
                <h2 className={styles.tileTitle}>{v.title}</h2>
                <p className={styles.tileTagline}>{v.tagline}</p>
              </div>
              <div className={styles.tileHover}>
                <span className={styles.tileIcon}>{v.icon}</span>
                <h2 className={styles.tileTitle}>{v.title}</h2>
                <p className={styles.tileDesc}>{v.desc}</p>
                <Link href={v.href} className={styles.tileBtn}>
                  Explore →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
