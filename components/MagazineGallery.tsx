'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Script from 'next/script';
import styles from './MagazineGallery.module.css';
import { motion } from 'framer-motion';

const defaultContentPages = [
  { src: '/av-hero.jpg', title: 'AV & Multimedia', description: 'Advanced audiovisual and multimedia integration services.' },
  { src: '/constmgmt-hero.jpg', title: 'Construction Management', description: 'Comprehensive construction management and oversight.' },
  { src: '/construction-hero.jpg', title: 'Construction', description: 'Expert construction services for modern infrastructure.' },
  { src: '/datacenter-hero.jpg', title: 'Data Centers', description: 'State-of-the-art data center design and implementation.' },
  { src: '/it-hero.jpg', title: 'IT Infrastructure', description: 'Robust and scalable IT infrastructure solutions.' },
  { src: '/wind-hero.jpg', title: 'Wind Energy', description: 'Sustainable wind energy project development.' },
  { src: '/Gallery/Screenshot 2026-07-07 184811.png', title: 'Multi-Story Structure', description: 'Large-scale multi-story commercial building under active construction with scaffolding and formwork.' },
  { src: '/Gallery/Screenshot 2026-07-07 184827.png', title: 'Curved Structural Build', description: 'Multi-level curved structure with reinforced concrete columns and slab formwork in progress.' },
  { src: '/Gallery/Screenshot 2026-07-07 184909.png', title: 'Foundation Masonry', description: 'On-site foundation stone masonry and column base work by skilled workers.' },
  { src: '/Gallery/Screenshot 2026-07-07 184931.png', title: 'Piling Works — Dibrugarh', description: 'Column erection and piling operations at Chabua Bypass, Dibrugarh, Assam.' },
  { src: '/Gallery/Screenshot 2026-07-07 184946.png', title: 'Reinforcement Works', description: 'Foundation rebar tying and reinforcement steel placement at an active construction site.' },
  { src: '/Gallery/Screenshot 2026-07-07 185019.png', title: 'Completed Build — Kanniyakumari', description: 'Finished single-story building with arch detailing at Kanniyakumari, Tamil Nadu.' },
];


export default function MagazineGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flipbookRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<{ flipNext: () => void; flipPrev: () => void; loadFromHTML: (elements: NodeListOf<Element>) => void; } | null>(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 450, height: 600 });
  const [isClient, setIsClient] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cmsData, setCmsData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        setCmsData(data);
        setIsClient(true);
      })
      .catch((err) => {
        console.error(err);
        setIsClient(true);
      });
  }, []);

  const contentPages = cmsData?.gallery?.items || defaultContentPages;
  const pages = [
    { type: 'cover', title: 'Felicet', subtitle: 'Workplace Technology Portfolio' },
    { type: 'inside-cover' },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...contentPages.map((p: any) => ({ type: 'content', src: p.img || p.src, title: p.title, description: p.description || '' })),
    { type: 'inside-cover' },
    { type: 'back-cover' },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDimensions({ width: window.innerWidth - 40, height: (window.innerWidth - 40) * 1.33 });
      } else if (window.innerWidth < 1024) {
        setDimensions({ width: 350, height: 500 });
      } else {
        setDimensions({ width: 450, height: 600 });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const checkScript = setInterval(() => {
      // @ts-expect-error No type definitions for St.PageFlip
      if (typeof window !== 'undefined' && window.St && window.St.PageFlip) {
        setIsScriptLoaded(true);
        clearInterval(checkScript);
      }
    }, 100);
    return () => clearInterval(checkScript);
  }, []);

  const initialized = useRef(false);

  useEffect(() => {
    if (!isScriptLoaded || !flipbookRef.current || initialized.current || !isClient) return;
    
    // @ts-expect-error No type definitions for St.PageFlip
    if (typeof window !== 'undefined' && window.St && window.St.PageFlip) {
      try {
        initialized.current = true;
        // @ts-expect-error No type definitions for St.PageFlip
        const pageFlip = new window.St.PageFlip(flipbookRef.current, {
          width: dimensions.width,
          height: dimensions.height,
          size: 'stretch',
          minWidth: 280,
          maxWidth: 600,
          minHeight: 400,
          maxHeight: 800,
          maxShadowOpacity: 0.8,
          showCover: true,
          mobileScrollSupport: true,
          drawShadow: true,
          flippingTime: 1000,
          usePortrait: true
        });
        
        pageFlipRef.current = pageFlip;
        
        const pageElements = flipbookRef.current.querySelectorAll('.flip-page');
        if (pageElements.length > 0) {
          pageFlip.loadFromHTML(pageElements);
        }
      } catch (err) {
        console.error("PageFlip initialization error:", err);
      }
    }
  }, [isScriptLoaded, dimensions.width, dimensions.height, isClient, pages.length]);

  const flipNext = () => pageFlipRef.current?.flipNext();
  const flipPrev = () => pageFlipRef.current?.flipPrev();

  if (!isClient) return <div style={{ height: '800px' }} />;

  return (
    <section className={styles.magazineSection} ref={containerRef}>
      <Script 
        src="https://cdn.jsdelivr.net/npm/page-flip/dist/js/page-flip.browser.js" 
        onLoad={() => setIsScriptLoaded(true)}
        strategy="afterInteractive"
      />
      <div className="container">
        <motion.div 
          className={`section-header ${styles.headerText}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="label" style={{ background: 'rgba(255,255,255,0.9)', color: '#1976D2' }}>Interactive Gallery</span>
          <h2>Experience Our Work</h2>
          <p>Flip through our magazine to see our premium projects and the spaces we&#39;ve transformed.</p>
        </motion.div>

        <motion.div 
          className={styles.flipbookWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className={styles.galleryControls}>
            <button onClick={flipPrev} className={styles.navArrow} aria-label="Previous Page">❮</button>
            <button onClick={flipNext} className={styles.navArrow} aria-label="Next Page">❯</button>
          </div>

          <div ref={flipbookRef} className={styles.flipbook} style={{ margin: '0 auto' }}>
            {pages.map((page, index) => {
              if (page.type === 'cover') {
                return (
                  <div key={index} className={`flip-page ${styles.coverPage}`} data-density="hard">
                    <div className={styles.coverBg}>
                      <Image src="/datacenter-hero.jpg" alt="Cover Background" fill style={{ objectFit: 'cover', opacity: 0.2 }} />
                    </div>
                    <div className={styles.coverContent}>
                      <div className={styles.coverTop}>
                        <h3>WELCOME TO</h3>
                      </div>
                      
                      <div className={styles.coverCenter}>
                        <div className={styles.coverLogo}>
                           <Image src="/felicet-removed-logo-bg.png" alt="Felicet Logo" width={240} height={80} style={{ objectFit: 'contain' }} />
                        </div>
                        <h1 className={styles.indianTitle}>{page.title}</h1>
                        <h2 className={styles.indianSubtitle}>{page.subtitle}</h2>
                        <p className={styles.indianCert}>An ISO 9001:2015 & ISO 45001:2018 Certified Consultant</p>
                      </div>
                    </div>
                  </div>
                );
              }

              if (page.type === 'back-cover') {
                return (
                  <div key={index} className={`flip-page ${styles.coverPage}`} data-density="hard">
                    <div className={styles.coverContent} style={{ alignItems: 'center', justifyContent: 'center' }}>
                      <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>www.felicet.com</p>
                    </div>
                  </div>
                );
              }

              if (page.type === 'inside-cover') {
                return (
                  <div key={index} className={`flip-page ${styles.insideCover}`} data-density="hard"></div>
                );
              }

              return (
                <div key={index} className={`flip-page ${styles.page}`} data-density="soft">
                  <div className={styles.pageContent}>
                    <Image src={page.src!} alt={page.title!} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
                    <div className={index % 2 === 0 ? styles.pageShadowLeft : styles.pageShadowRight} />
                    <div className={styles.pageTitle}>{page.title}</div>
                    {page.description && (
                      <div className={styles.pageDescription}>{page.description}</div>
                    )}
                    <div className={styles.pageNumber}>{index - 1}</div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className={styles.hintText}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <span>Drag corners to flip pages</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
