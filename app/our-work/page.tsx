'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './page.module.css';
import TextReveal from '@/components/TextReveal';

const OurWorkMap = dynamic(() => import('@/components/OurWorkMap'), {
  ssr: false,
  loading: () => <div style={{ height: '70vh', width: '100%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>Loading Map...</div>
});

const sectors = ['All Sectors', 'Construction'];

const sectorColors: Record<string, string> = {
  'Construction': '#E86C2C',
};

const projects = [
  { slug: 'ernakulam-town-railway-station', title: 'Redevelopment of Ernakulam Town Railway Station', sector: 'Construction', location: 'Ernakulam, Kerala, South India', lat: 9.9816, lng: 76.2999, year: '2026', img: '/Gallery/Screenshot 2026-07-07 184811.png', desc: 'Redevelopment including West Side Terminal Building, MLCP, Memorial Building, Museum & Cafeteria Building.' },
  { slug: 'sri-aniruddhadeva-sports-university', title: 'Sri Aniruddhadeva Sports University', sector: 'Construction', location: 'Chauba, Assam, North East India', lat: 27.5083, lng: 95.1666, year: '2026', img: '/Gallery/Screenshot 2026-07-07 184827.png', desc: 'University campus construction including Admin Block, Boys Hostel, and Girls Hostel.' },
  { slug: 'kozhikode-railway-station', title: 'Redevelopment of Kozhikode Railway Station', sector: 'Construction', location: 'Kozhikode, Kerala, South India', lat: 11.2588, lng: 75.7804, year: '2026', img: '/Gallery/Screenshot 2026-07-07 184909.png', desc: 'Redevelopment including MLCP - II, Railway Health Unit, East & West Terminal buildings, and residential blocks.' },
  { slug: 'chennai-airport-t1-t4', title: 'Refurbishing of T1 & T4 for Capacity Enhancement of Chennai Airport', sector: 'Construction', location: 'Chennai, Tamilnadu, South India', lat: 12.9716, lng: 80.1425, year: '2026', img: '/Gallery/Screenshot 2026-07-07 184931.png', desc: 'Capacity enhancement and refurbishment works for Terminal 1 and Terminal 4.' },
  { slug: 'kanyakumari-railway-station', title: 'Redevelopment of Kanyakumari Railway Station', sector: 'Construction', location: 'Kanyakumari, Tamilnadu, South India', lat: 8.0873, lng: 77.5459, year: '2026', img: '/Gallery/Screenshot 2026-07-07 184946.png', desc: 'Redevelopment including RPF building, Substation building, and related infrastructure.' },
];

export default function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState('All Sectors');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    let result = projects;
    if (activeFilter !== 'All Sectors') {
      result = result.filter(p => p.sector === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.sector.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeFilter, searchQuery]);

  // Split into two columns for the masonry layout
  const leftCol = filtered.filter((_, i) => i % 2 === 0);
  const rightCol = filtered.filter((_, i) => i % 2 !== 0);

  const accentColor = activeFilter !== 'All Sectors' ? sectorColors[activeFilter] : 'var(--accent)';

  return (
    <div className={styles.page}>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className={styles.heroTitle}>
              <TextReveal text="Our Work" />
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONTROLS BAR ═══ */}
      <div className={styles.controlsBar}>
        <div className="container">
          <div className={styles.controlsInner}>
            {/* Dropdown Filter */}
            <div className={styles.dropdown} ref={dropdownRef}>
              <button
                className={styles.dropdownTrigger}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={activeFilter !== 'All Sectors' ? { borderColor: accentColor, color: accentColor } : {}}
              >
                <span>{activeFilter === 'All Sectors' ? 'Featured Projects' : activeFilter}</span>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className={`${styles.dropdownArrow} ${dropdownOpen ? styles.arrowOpen : ''}`}>
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className={styles.dropdownMenu}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {sectors.map(sector => (
                      <button
                        key={sector}
                        className={`${styles.dropdownItem} ${activeFilter === sector ? styles.dropdownItemActive : ''}`}
                        onClick={() => { setActiveFilter(sector); setDropdownOpen(false); }}
                        style={activeFilter === sector && sector !== 'All Sectors' ? { color: sectorColors[sector] } : {}}
                      >
                        {sector === 'All Sectors' ? 'Featured Projects' : sector}
                        {sector !== 'All Sectors' && (
                          <span className={styles.dropdownDot} style={{ background: sectorColors[sector] }} />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search */}
            <div className={styles.searchBox}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.searchIcon}>
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input
                type="text"
                placeholder="Search by Project Name"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* View Toggle */}
            <div className={styles.viewToggle}>
              <button
                className={`${styles.toggleBtn} ${viewMode === 'grid' ? styles.toggleActive : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                <span className={styles.toggleText}>Grid</span>
              </button>
              <button
                className={`${styles.toggleBtn} ${viewMode === 'map' ? styles.toggleActive : ''}`}
                onClick={() => setViewMode('map')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span className={styles.toggleText}>Map</span>
              </button>
            </div>

            {/* Project Count */}
            <div className={styles.projectCount}>
              <span className={styles.countNum}>{filtered.length}</span>
              <span className={styles.countLabel}>Projects</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ PROJECT GRID / MAP ═══ */}
      <section className={styles.gridSection}>
        <div className="container">
          <AnimatePresence mode="wait">
            {viewMode === 'map' ? (
              <motion.div
                key={`map-${activeFilter}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <OurWorkMap projects={filtered} sectorColors={sectorColors} />
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${activeFilter}-${searchQuery}`}
                className={styles.masonryGrid}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Left Column */}
                <div className={styles.masonryCol}>
                  {leftCol.map((proj, i) => (
                    <ProjectCard key={proj.slug} project={proj} index={i * 2} accentColor={sectorColors[proj.sector]} />
                  ))}
                </div>

                {/* Right Column */}
                <div className={styles.masonryCol}>
                  {rightCol.map((proj, i) => (
                    <ProjectCard key={proj.slug} project={proj} index={i * 2 + 1} accentColor={sectorColors[proj.sector]} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* No Results */}
          {filtered.length === 0 && (
            <motion.div
              className={styles.noResults}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className={styles.noResultsIcon}>🔍</span>
              <h3>No Projects Found</h3>
              <p>Try adjusting your search or filter to find what you&apos;re looking for.</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ─── Project Card Component ─── */
interface ProjectCardProps {
  project: typeof projects[number];
  index: number;
  accentColor: string;
}

function ProjectCard({ project, index, accentColor }: ProjectCardProps) {
  // Alternating heights for the masonry effect
  const isLarge = index % 4 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: (index % 6) * 0.08, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/our-work/${project.slug}`} className={styles.projectCard} style={{ '--card-accent': accentColor } as React.CSSProperties}>
        <div className={`${styles.cardImageWrap} ${isLarge ? styles.cardLarge : styles.cardRegular}`}>
          <Image src={project.img} alt={project.title} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
          <div className={styles.cardHoverOverlay} />
        </div>
        <div className={styles.cardDetails}>
          <span className={styles.cardSector} style={{ color: accentColor }}>{project.sector}</span>
          <h3 className={styles.cardTitle}>{project.title}</h3>
        </div>
      </Link>
    </motion.div>
  );
}
