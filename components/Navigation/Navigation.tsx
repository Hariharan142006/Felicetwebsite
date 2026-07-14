'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navigation.module.css';
import { AnimatedIcons } from '../AnimatedIcons';

const businesses = [
  { href: '/our-businesses/construction', title: 'Construction', tagline: 'Residential, commercial & industrial builds', accent: '#E86C2C' },
  { href: '/our-businesses/wind-energy', title: 'Wind Energy', tagline: 'Clean power, turbine O&M & farm design', accent: '#00D4C8' },
  { href: '/our-businesses/network-infrastructure', title: 'Network & Data Center', tagline: 'Cabling, networks & Tier III data centers', accent: '#00B4D8' },
  { href: '/our-businesses/av-multimedia', title: 'AV & Multimedia', tagline: 'Auditoriums, video walls & control rooms', accent: '#C0392B' },
  { href: '/our-businesses/port', title: 'Port Construction', tagline: 'Terminals, dredging & marine infrastructure', accent: '#1E3A8A' },
  { 
    title: 'Industrial Materials', 
    tagline: 'Equipment, tools, PPE & safety gear', 
    accent: '#4B5563',
    subItems: [
      { href: '/our-businesses/industrial-equipment', title: 'Industrial Equipment', tagline: 'Pneumatic, hydraulic, PPE & safety gear', accent: '#B45309' },
      { href: '/our-businesses/industrial-tools', title: 'Industrial Tools', tagline: 'Hand, power, cutting & precision tools', accent: '#4B5563' },
    ]
  },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false);
  const [industrialMaterialsOpen, setIndustrialMaterialsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const megaRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileOpen(false);
      setMegaOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  

  const beforeLinks = [
    
    { href: '/', label: 'Home' },
    { href: '/about-us', label: 'About Us' },
  ];

  const afterLinks = [
    { href: '/our-work', label: 'Our Work' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const navLinks = [...beforeLinks, ...afterLinks];

  const isActive = (href: string) => pathname === href;
  const isBusinessActive = () => pathname.startsWith('/our-businesses');

  return (
    <>
      <motion.nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? '-100%' : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className={styles.navInner}>
          {/* Logo */}
          <Link 
            href="/" 
            className={styles.logo}
            onClick={(e) => {
              const currentClicks = parseInt(localStorage.getItem('logoClicks') || '0', 10) + 1;
              localStorage.setItem('logoClicks', currentClicks.toString());

              if (currentClicks >= 7) {
                e.preventDefault();
                localStorage.removeItem('logoClicks');
                fetch('/api/auth', { method: 'DELETE' }).then(() => {
                  router.push('/admin');
                });
              } else {
                // Clear the count after 1.5 seconds of inactivity
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                if ((window as any).logoClickTimer) {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  clearTimeout((window as any).logoClickTimer);
                }
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (window as any).logoClickTimer = setTimeout(() => {
                  localStorage.removeItem('logoClicks');
                }, 1500);
              }
            }}
          >
            <motion.div
              className={styles.logoMark}
              animate={{ filter: ['drop-shadow(0 0 8px rgba(79,142,247,0.6))', 'drop-shadow(0 0 20px rgba(79,142,247,0.9))', 'drop-shadow(0 0 8px rgba(79,142,247,0.6))'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image src="/felicet-removed-logo-bg.png" alt="Felicet Logo" width={220} height={60} style={{ objectFit: 'contain' }} />
            </motion.div>
          </Link>

          {/* Desktop Links */}
          <div className={styles.navLinks}>
            {beforeLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
              >
                {isActive(link.href) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={styles.navIndicator}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
              </Link>
            ))}

            {/* Businesses Dropdown Trigger */}
            <div
              className={styles.dropdownWrapper}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button className={`${styles.navLink} ${styles.dropdownTrigger} ${isBusinessActive() ? styles.active : ''}`}>
                {isBusinessActive() && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={styles.navIndicator}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  Our Businesses
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ transform: megaOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}>
                    <path d="M2 4l4 4 4-4"/>
                  </svg>
                </span>
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    ref={megaRef}
                    className={styles.megaDropdown}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className={styles.megaGrid}>
                      {businesses.map((biz, i) => (
                        <motion.div
                          key={biz.title}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          {biz.subItems ? (
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <button
                                onClick={(e) => { e.preventDefault(); setIndustrialMaterialsOpen(!industrialMaterialsOpen); }}
                                className={styles.megaCard}
                                style={{ '--card-accent': biz.accent, width: '100%', textAlign: 'left', background: 'none', border: '1px solid transparent', cursor: 'pointer', padding: '0.85rem 1rem' } as React.CSSProperties}
                              >
                                <span className={styles.megaIcon} dangerouslySetInnerHTML={{ __html: AnimatedIcons[biz.title] }} style={{ width: '24px', height: '24px', display: 'flex' }} />
                                <div style={{ flex: 1 }}>
                                  <div className={styles.megaTitle}>{biz.title}</div>
                                  <div className={styles.megaTagline}>{biz.tagline}</div>
                                </div>
                                <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" style={{ transform: industrialMaterialsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}>
                                  <path d="M2 4l4 4 4-4"/>
                                </svg>
                              </button>
                              <AnimatePresence>
                                {industrialMaterialsOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    style={{ overflow: 'hidden', paddingLeft: '1.5rem' }}
                                  >
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.25rem' }}>
                                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                      {biz.subItems.map((sub: any) => (
                                        <Link key={sub.title} href={sub.href} className={styles.megaCard} style={{ '--card-accent': sub.accent, padding: '0.6rem 0.8rem' } as React.CSSProperties}>
                                          <span className={styles.megaIcon} dangerouslySetInnerHTML={{ __html: AnimatedIcons[sub.title] }} style={{ width: '20px', height: '20px', display: 'flex' }} />
                                          <div>
                                            <div className={styles.megaTitle} style={{ fontSize: '0.8rem' }}>{sub.title}</div>
                                          </div>
                                        </Link>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <Link href={biz.href!} className={styles.megaCard} style={{ '--card-accent': biz.accent } as React.CSSProperties}>
                              <span className={styles.megaIcon} dangerouslySetInnerHTML={{ __html: AnimatedIcons[biz.title] }} style={{ width: '24px', height: '24px', display: 'flex' }} />
                              <div>
                                <div className={styles.megaTitle}>{biz.title}</div>
                                <div className={styles.megaTagline}>{biz.tagline}</div>
                              </div>
                            </Link>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {afterLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
              >
                {isActive(link.href) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={styles.navIndicator}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className={styles.navActions}>
            <Link href="/contact" className={`${styles.ctaBtn} hide-mobile`}>
              Let&#39;s Talk
            </Link>
            <button
              className={`${styles.hamburger} show-mobile`}
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
            >
              <span className={`${styles.hamburgerBar} ${mobileOpen ? styles.open : ''}`}/>
              <span className={`${styles.hamburgerBar} ${mobileOpen ? styles.open : ''}`}/>
              <span className={`${styles.hamburgerBar} ${mobileOpen ? styles.open : ''}`}/>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.mobileMenu}>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <Link href={link.href} className={styles.mobileLink}>{link.label}</Link>
                </motion.div>
              ))}

              {/* Mobile Businesses Accordion */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.07 + 0.1 }}
              >
                <button
                  className={styles.mobileLinkAccordion}
                  onClick={() => setMobileBusinessOpen(prev => !prev)}
                >
                  Our Businesses
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" style={{ transform: mobileBusinessOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}>
                    <path d="M2 4l4 4 4-4"/>
                  </svg>
                </button>
                <AnimatePresence>
                  {mobileBusinessOpen && (
                    <motion.div
                      className={styles.mobileAccordion}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      {businesses.map(biz => (
                        biz.subItems ? (
                          <div key={biz.title} style={{ display: 'flex', flexDirection: 'column' }}>
                            <button
                              onClick={() => setIndustrialMaterialsOpen(!industrialMaterialsOpen)}
                              className={styles.mobileSubLink}
                              style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.45rem 0' }}
                            >
                              <span style={{ color: biz.accent, width: '20px', height: '20px', display: 'flex' }} dangerouslySetInnerHTML={{ __html: AnimatedIcons[biz.title] }} />
                              <span style={{ flex: 1, fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>{biz.title}</span>
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="rgba(255,255,255,0.85)" style={{ transform: industrialMaterialsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}>
                                <path d="M2 4l4 4 4-4"/>
                              </svg>
                            </button>
                            <AnimatePresence>
                              {industrialMaterialsOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  style={{ overflow: 'hidden', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column' }}
                                >
                                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                  {biz.subItems.map((sub: any) => (
                                    <Link key={sub.title} href={sub.href} className={styles.mobileSubLink}>
                                      <span style={{ color: sub.accent, width: '20px', height: '20px', display: 'flex' }} dangerouslySetInnerHTML={{ __html: AnimatedIcons[sub.title] }} />
                                      {sub.title}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link key={biz.title} href={biz.href!} className={styles.mobileSubLink}>
                            <span style={{ color: biz.accent, width: '20px', height: '20px', display: 'flex' }} dangerouslySetInnerHTML={{ __html: AnimatedIcons[biz.title] }} />
                            {biz.title}
                          </Link>
                        )
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.07 + 0.2 }}
              >
                <Link href="/contact" className={styles.mobileCta}>Let&#39;s Talk</Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
