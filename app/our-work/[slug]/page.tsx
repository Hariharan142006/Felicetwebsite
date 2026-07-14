import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

const projects: Record<string, {
  title: string; sector: string; location: string; year: string;
  img: string; desc: string; scope: string[];
  stats: { label: string; value: string }[];
}> = {
  'ernakulam-town-railway-station': {
    title: 'Redevelopment of Ernakulam Town Railway Station', sector: 'Construction',
    location: 'Ernakulam, Kerala, South India', year: '2026', img: '/Gallery/Screenshot 2026-07-07 184811.png',
    desc: 'Redevelopment of Ernakulam Town Railway Station including the construction of a West Side Terminal Building, MLCP, Memorial Building, and Museum & Cafeteria Building.',
    scope: ['West Side Terminal Building', 'MLCP (Multi-Level Car Parking)', 'Memorial Building', 'Museum & Cafeteria Building', 'Road work', 'Boundary Wall'],
    stats: [
      { label: 'Status', value: 'Ongoing' }
    ],
  },
  'sri-aniruddhadeva-sports-university': {
    title: 'Sri Aniruddhadeva Sports University', sector: 'Construction',
    location: 'Chauba, Assam, North East India', year: '2026', img: '/Gallery/Screenshot 2026-07-07 184827.png',
    desc: 'Construction of the new Sri Aniruddhadeva Sports University campus in Assam, featuring modern academic and residential facilities.',
    scope: ['Admin Block', 'Boys Hostel', 'Girls Hostel', 'Piling work in progress'],
    stats: [
      { label: 'Status', value: 'Ongoing' }
    ],
  },
  'kozhikode-railway-station': {
    title: 'Redevelopment of Kozhikode Railway Station', sector: 'Construction',
    location: 'Kozhikode, Kerala, South India', year: '2026', img: '/Gallery/Screenshot 2026-07-07 184909.png',
    desc: 'Major redevelopment of Kozhikode Railway Station with new East and West Terminal buildings, health units, and residential blocks.',
    scope: ['Perspective view', 'MLCP - II', 'Railway Health Unit', 'TYPE - II Block 1', 'TYPE - II Block 2', 'TYPE - II Block 3', 'TYPE - III', 'East Terminal building', 'West Terminal building'],
    stats: [
      { label: 'Status', value: 'Ongoing' }
    ],
  },
  'chennai-airport-t1-t4': {
    title: 'Refurbishing of T1 & T4 for Capacity Enhancement of Chennai Airport', sector: 'Construction',
    location: 'Chennai, Tamilnadu, South India', year: '2026', img: '/Gallery/Screenshot 2026-07-07 184931.png',
    desc: 'Capacity enhancement and refurbishment works for Terminal 1 and Terminal 4 at Chennai International Airport.',
    scope: ['Perspective view', 'T1 East', 'T1 West', 'Terminal 1 East', 'Terminal 1 West', 'Terminal 4 East', 'Terminal 4 West'],
    stats: [
      { label: 'Status', value: 'Ongoing' }
    ],
  },
  'kanyakumari-railway-station': {
    title: 'Redevelopment of Kanyakumari Railway Station', sector: 'Construction',
    location: 'Kanyakumari, Tamilnadu, South India', year: '2026', img: '/Gallery/Screenshot 2026-07-07 184946.png',
    desc: 'Redevelopment of Kanyakumari Railway Station to improve passenger facilities and infrastructure.',
    scope: ['Perspective view', 'RPF building', 'Substation building', 'Transportation of Boulder Stone'],
    stats: [
      { label: 'Status', value: 'Ongoing' }
    ],
  },
};


export function generateStaticParams() {
  return Object.keys(projects).map(slug => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects[resolvedParams.slug];
  if (!project) notFound();

  const sectorColors: Record<string, string> = {
    'Construction': '#E86C2C',
    'Wind Energy': '#00D4C8',
    'IT Infrastructure': '#2979FF',
    'Data Centers': '#00B4D8',
    'AV & Multimedia': '#D4A017',
    'Construction Management': '#3A7BD5',
  };

  const color = sectorColors[project.sector] || '#4F8EF7';

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ position: 'relative', height: '55vh', minHeight: '420px', marginTop: 'calc(-1 * var(--nav-height))' }}>
        <Image src={project.img} alt={project.title} fill style={{ objectFit: 'cover' }} priority />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '3rem' }}>
          <Link href="/our-work" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', textDecoration: 'none', marginBottom: '1rem' }}>
            ← Back to Our Work
          </Link>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color, marginBottom: '0.5rem', display: 'block' }}>
            {project.sector}
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
            {project.title}
          </h1>
          <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>
            <span>📍 {project.location}</span>
            <span>📅 {project.year}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '3rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>Project Overview</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '1.05rem' }}>{project.desc}</p>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>Scope of Work</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', listStyle: 'none', marginBottom: '2.5rem' }}>
                {project.scope.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color, flexShrink: 0 }}>✓</span> {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="btn btn-primary" style={{ display: 'inline-flex' }}>
                Start a Similar Project →
              </Link>
            </div>

            {/* Stats sidebar */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', position: 'sticky', top: 'calc(var(--nav-height) + 2rem)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Project Stats</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {project.stats.map(stat => (
                  <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{stat.label}</span>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: color }}>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
