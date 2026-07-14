'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import styles from './Footer.module.css';

const businesses = [
  { href: '/our-businesses/construction', label: 'Construction' },
  { href: '/our-businesses/network-infrastructure', label: 'Network & Data Center' },
  { href: '/our-businesses/port', label: 'Port Construction' },
  { href: '/our-businesses/wind-energy', label: 'Wind Energy' },
  { href: '/our-businesses/av-multimedia', label: 'AV & Multimedia' },
  { href: '/our-businesses/industrial-equipment', label: 'Industrial Equipment' },
  { href: '/our-businesses/industrial-tools', label: 'Industrial Tools' },
];

export default function Footer() {
  const router = useRouter();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerShape} />
      <div className={styles.footerTop}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand Column */}
            <div className={styles.brand}>
              <div className={styles.logoBox}>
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
                  <Image src="/felicet-removed-logo-bg.png" alt="Felicet Logo" width={220} height={60} style={{ objectFit: 'contain' }} />
                </Link>
              </div>
              <p className={styles.tagline}>
                Workplace technology consultancy with 70+ years of collective expertise.
                Delivering world-class solutions across our eight specialized verticals in India.
              </p>
              <div className={styles.socials}>
                {/* LinkedIn */}
                <a href="#" aria-label="LinkedIn" className={styles.social}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" aria-label="Instagram" className={styles.social}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <circle cx="12" cy="12" r="5"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
                {/* Twitter/X */}
                <a href="#" aria-label="X / Twitter" className={styles.social}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Company</h4>
              <ul className={styles.links}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about-us">About Us</Link></li>
                <li><Link href="/our-businesses">Our Businesses</Link></li>
                <li><Link href="/our-work">Our Work</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>

            {/* Businesses */}
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Our Businesses</h4>
              <ul className={styles.links}>
                {businesses.map(biz => (
                  <li key={biz.href}>
                    <Link href={biz.href}>{biz.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Offices */}
            <div className={styles.column}>
              <h4 className={styles.colTitle}>Offices</h4>
              <div className={styles.office}>
                <span className={styles.officeCity}>Chennai</span>
                <p>44-48520575 | 9790904987</p>
                <p>sales@felicet.com</p>
              </div>
              <div className={styles.office}>
                <span className={styles.officeCity}>Uttarakhand</span>
                <p>North India operations</p>
              </div>
              <Link href="/contact" className={styles.contactLink}>Get Directions →</Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p>© {new Date().getFullYear()} Felicet. All rights reserved.</p>
            <p className={styles.bottomRight}>Serving Pan-India from Chennai &amp; Uttarakhand</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
