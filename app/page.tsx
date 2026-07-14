'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence, useScroll, useTransform, PanInfo } from 'framer-motion';
import Image from 'next/image';
import styles from './page.module.css';
import TextReveal from '@/components/TextReveal';

/* ─── Particle Canvas ─── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(Math.floor(window.innerWidth / 14), 90);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232, 108, 44, 0.6)';
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(232, 108, 44, ${0.15 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.particleCanvas} />;
}

/* ─── Animated Counter ─── */
function Counter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ─── Business Cards ─── */
const businesses = [
  { href: '/our-businesses/construction', icon: '🏗️', title: 'Construction', desc: 'Residential, commercial & industrial builds across India.', accent: '#E86C2C', accentRgb: '232,108,44' },
  { href: '/our-businesses/wind-energy', icon: '💨', title: 'Wind Energy', desc: 'Green power solutions — turbine design, install & O&M.', accent: '#00D4C8', accentRgb: '0,212,200' },
  { href: '/our-businesses/network-infrastructure', icon: '🌐', title: 'Network & Data Center', desc: 'Cabling, wireless networks, surveillance, and Tier III data centers.', accent: '#00B4D8', accentRgb: '0,180,216' },
  { href: '/our-businesses/av-multimedia', icon: '🎬', title: 'AV & Multimedia', desc: 'Auditoriums, video walls, control rooms & digital signage.', accent: '#C0392B', accentRgb: '192,57,43' },
  { href: '/our-businesses/port', icon: '⚓', title: 'Port Construction', desc: 'Comprehensive marine engineering, deep-water port development, and terminal expansion services.', accent: '#1E3A8A', accentRgb: '30,58,138' },
  { href: '/our-businesses/industrial-equipment', icon: '🏭', title: 'Industrial Equipment', desc: 'Premium pneumatic, hydraulic, and electrical equipment alongside comprehensive lifting and safety solutions.', accent: '#B45309', accentRgb: '180,83,9' },
  { href: '/our-businesses/industrial-tools', icon: '🔧', title: 'Industrial Tools', desc: 'High-performance hand, power, cutting, and precision measurement tools from top global brands.', accent: '#4B5563', accentRgb: '75,85,99' },
];

/* ─── Testimonials ─── */
const testimonials = [
  { quote: "Felicet transformed our corporate headquarters into a next-generation smart workspace. Their IT infrastructure and AV integration was flawless.", name: "Ramesh K.", role: "CTO, Global FinTech Corp" },
  { quote: "From blueprint to handover, the construction management team delivered ahead of schedule with zero quality compromises.", name: "Priya Nair", role: "Head of Facilities, MedTech India" },
  { quote: "Our wind farm project was handled with exceptional technical expertise and professionalism. The team's experience truly shows.", name: "Dr. Suresh Pillai", role: "Director, GreenPower Solutions" },
  { quote: "The data center they designed for us has achieved 99.99% uptime since commissioning. Outstanding engineering.", name: "Anand Sharma", role: "VP Infrastructure, E-Commerce Giant" },
];

/* ─── Work Teaser Data ─── */
const featuredProjects = [
  { title: 'Greenfield Corporate Campus', sector: 'Construction', location: 'Chennai', img: '/construction-hero.jpg' },
  { title: 'Offshore Wind Farm OEM', sector: 'Wind Energy', location: 'Gujarat', img: '/wind-hero.jpg' },
  { title: 'Tier III Data Center Build', sector: 'Data Centers', location: 'Hyderabad', img: '/datacenter-hero.jpg' },
  { title: 'Executive Boardroom AV', sector: 'AV & Multimedia', location: 'Bangalore', img: '/av-hero.jpg' },
];

export default function HomePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cmsData, setCmsData] = useState<any>(null);
  useEffect(() => {
    fetch('/api/content').then(res => res.json()).then(data => setCmsData(data)).catch(console.error);
  }, []);

  const currentBusinesses = cmsData?.businesses || businesses;
  const currentTestimonials = cmsData?.testimonials || testimonials;
  const currentProjects = cmsData?.featuredProjects || featuredProjects;

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const { scrollY } = useScroll();
  const heroVideoY = useTransform(scrollY, [0, 1000], [0, 300]);
  const workImageY = useTransform(scrollY, [0, 2000], [0, 100]);

  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutScroll } = useScroll({ target: aboutRef, offset: ["start end", "end start"] });
  const img1Y = useTransform(aboutScroll, [0, 1], [0, -80]);
  const img2Y = useTransform(aboutScroll, [0, 1], [0, 60]);
  const img3Y = useTransform(aboutScroll, [0, 1], [0, -40]);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % currentTestimonials.length), 6000);
    return () => clearInterval(t);
  }, [currentTestimonials.length]);

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, { offset }: PanInfo) => {
    const swipe = offset.x;
    if (swipe < -50) {
      setActiveTestimonial(p => (p + 1) % currentTestimonials.length);
    } else if (swipe > 50) {
      setActiveTestimonial(p => (p - 1 + currentTestimonials.length) % currentTestimonials.length);
    }
  };

  return (
    <div className={styles.page}>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        {/* Background Video (Parallax) */}
        <motion.video
          className={styles.heroBgVideo}
          src="/Workers_operating_heavy_machiner…_202606051509.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          style={{ y: heroVideoY }}
        />
        <ParticleCanvas />
        <div className={styles.heroOverlay} />
        <div className="container">
          <div className={styles.heroContent}>
            <motion.span
              className={`label ${styles.heroLabel}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {cmsData?.hero?.label || 'Workplace Technology Consultancy'}
            </motion.span>

            <h1 className={styles.heroTitle}>
              <TextReveal text={cmsData?.hero?.title || "We Build the Future of Workplaces"} />
            </h1>

            <motion.p
              className={styles.heroSub}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {cmsData?.hero?.sub || '70+ Years of Collective Expertise · 8M+ sq. ft. Delivered · Pan-India'}
            </motion.p>

            <motion.div
              className={styles.heroCtas}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <Link href="/our-work" className={`btn btn-primary ${styles.heroBtnPrimary}`}>
                Explore Our Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <Link href="/our-businesses" className={`btn btn-ghost ${styles.heroBtnGhost}`}>
                Our Businesses
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </motion.div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <section className={styles.stats} ref={statsRef}>
        <div className="container">
          <div className={styles.statsGrid}>
            {[
              { value: 8, suffix: 'M+', label: 'sq. ft. Delivered', prefix: '' },
              { value: 70, suffix: '+', label: 'Years Experience', prefix: '' },
              { value: 100, suffix: '+', label: 'Projects Completed', prefix: '' },
              { value: 8, suffix: '', label: 'Business Verticals', prefix: '' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className={styles.statCard}
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className={styles.statNumber}>
                  {statsInView ? (
                    <Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT TEASER ═══ */}
      <section className={`section ${styles.aboutSection}`} ref={aboutRef}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <motion.div
              className={styles.aboutImages}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className={styles.imgMosaic}>
                <motion.div className={`${styles.imgTile} ${styles.imgTile1}`} style={{ y: img1Y }}>
                  <Image src="/about-team.jpg" alt="Felicet Team" fill style={{ objectFit: 'cover' }} />
                </motion.div>
                <motion.div className={`${styles.imgTile} ${styles.imgTile2}`} style={{ y: img2Y }}>
                  <Image src="/construction-hero.jpg" alt="Construction" fill style={{ objectFit: 'cover' }} />
                </motion.div>
                <motion.div className={`${styles.imgTile} ${styles.imgTile3}`} style={{ y: img3Y }}>
                  <Image src="/datacenter-hero.jpg" alt="Data Center" fill style={{ objectFit: 'cover' }} />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className={styles.aboutText}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.15 }}
            >
              <span className="label">Who We Are</span>
              <h2 className={`display-md ${styles.aboutHeadline}`}>
                A Team Built on <span className={styles.accent}>Curiosity, Creativity & Confidence</span>
              </h2>
              <p className={styles.aboutPara}>
                We are a dedicated team of designers, engineers and consultants with 70+ years of collective
                experience in workplace technology and management. Every project is a commitment to excellence.
              </p>

              <div className={styles.aboutBullets}>
                {[
                  { icon: '⚡', title: 'Responsibility', desc: 'Prompt, efficient solutions for complex infrastructural challenges.' },
                  { icon: '🎯', title: 'Approach', desc: 'Every project is unique. Personalised, innovative solutions.' },
                  { icon: '🚀', title: 'Mission', desc: 'Helping clients realise unlimited possibilities in workplace design.' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={styles.bullet}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  >
                    <span className={styles.bulletIcon}>{item.icon}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="/about-us" className="link-arrow">
                Learn More About Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ BUSINESSES GRID ═══ */}
      <section className={`section section--dark ${styles.bizSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">What We Do</span>
            <h2>Eight Verticals. One Vision.</h2>
            <p>Each business area is backed by deep expertise, cutting-edge technology, and a passion for delivery.</p>
          </div>
          <div className={styles.bizGrid}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {currentBusinesses.map((biz: any, i: number) => (
              <motion.div
                key={biz.href}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <Link
                  href={biz.href}
                  className={styles.bizCard}
                  style={{ '--biz-accent': biz.accent, '--biz-accent-rgb': biz.accentRgb } as React.CSSProperties}
                >
                  <span className={styles.bizIcon}>{biz.icon}</span>
                  <h3 className={styles.bizTitle}>{biz.title}</h3>
                  <p className={styles.bizDesc}>{biz.desc}</p>
                  <span className={styles.bizArrow}>
                    Explore →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OUR WORK TEASER ═══ */}
      <section className={`section ${styles.workSection}`}>
        <div className="container">
          <div className={styles.workHeader}>
            <div>
              <span className="label">Portfolio</span>
              <h2 className="display-md">Spaces We&#39;ve Transformed</h2>
            </div>
            <Link href="/our-work" className="btn btn-ghost">View All Projects →</Link>
          </div>
          <div className={styles.workGrid}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {currentProjects.map((proj: any, i: number) => (
              <motion.div
                key={i}
                className={`${styles.workCard} ${i === 0 ? styles.workCardFeatured : ''}`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <motion.div style={{ width: '100%', height: '120%', y: workImageY, position: 'absolute', top: '-10%' }}>
                  <Image src={proj.img} alt={proj.title} fill style={{ objectFit: 'cover' }} />
                </motion.div>
                <div className={styles.workOverlay}>
                  <span className={styles.workSector}>{proj.sector}</span>
                  <h3 className={styles.workTitle}>{proj.title}</h3>
                  <p className={styles.workLocation}>{proj.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className={`section section--dark ${styles.testimonialSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">Client Stories</span>
            <h2>What Our Clients Say</h2>
          </div>
          <div className={styles.testimonialCarousel}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                className={styles.testimonialCard}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.8}
                onDragEnd={handleDragEnd}
                style={{ cursor: 'grab' }}
                whileTap={{ cursor: 'grabbing' }}
              >
                <svg className={styles.quoteIcon} width="40" height="40" viewBox="0 0 40 40" fill="var(--accent)" fillOpacity="0.3">
                  <text x="0" y="36" fontSize="48" fontFamily="Georgia, serif">&quot;</text>
                </svg>
                <p className={styles.quoteText}>{currentTestimonials[activeTestimonial]?.quote}</p>
                <div className={styles.quoteMeta}>
                  <strong>{currentTestimonials[activeTestimonial]?.name}</strong>
                  <span>{currentTestimonials[activeTestimonial]?.role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className={styles.testimonialDots}>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {currentTestimonials.map((_: any, i: number) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === activeTestimonial ? styles.dotActive : ''}`}
                  onClick={() => setActiveTestimonial(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaDiag} />
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="display-md">Ready to transform <br />your workspace?</h2>
            <p>Let&#39;s start a conversation. Our consultants are ready to design your ideal solution.</p>
            <Link href="/contact" className="btn btn-outline-accent">
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
