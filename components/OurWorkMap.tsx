'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './OurWorkMap.module.css';
import { AnimatedIcons } from './AnimatedIcons';

// Fix for default Leaflet icon paths in Next.js
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createCustomIcon = (sector: string, color: string) => {
  const svgContent = AnimatedIcons[sector] || '<svg width="24" height="24"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>';
  
  // Create a clean wrapper without the background circle
  const html = `
    <div style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: ${color};">
      ${svgContent}
    </div>
  `;
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: html,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

interface Project {
  slug: string;
  title: string;
  sector: string;
  location: string;
  lat: number;
  lng: number;
  year: string;
  img: string;
  desc: string;
}

interface OurWorkMapProps {
  projects: Project[];
  sectorColors: Record<string, string>;
}

export default function OurWorkMap({ projects, sectorColors }: OurWorkMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize Map if not already initialized
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        scrollWheelZoom: true,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap & CARTO',
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;

    // Clear existing markers
    markersRef.current.forEach(marker => map.removeLayer(marker));
    markersRef.current = [];

    if (projects.length === 0) return;

    // Add new markers
    const bounds = L.latLngBounds(projects.map(p => [p.lat, p.lng]));
    
    projects.forEach(project => {
      const marker = L.marker([project.lat, project.lng], {
        icon: createCustomIcon(project.sector, sectorColors[project.sector] || '#333')
      }).addTo(map);

      marker.on('click', () => {
        setActiveProject(project);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds, allowing a closer zoom level for country/state level focus
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 8 });

    // Cleanup on unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.off();
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [projects, sectorColors]);

  return (
    <div className={styles.mapWrapper}>
      <div ref={mapRef} className={styles.mapContainer} />

      {/* Slide-out detail panel (mimics BL Harbert) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className={styles.mapDetailPanel}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <button className={styles.closeBtn} onClick={() => setActiveProject(null)}>
              <span>Close</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className={styles.detailImageWrap}>
              <Image src={activeProject.img} alt={activeProject.title} fill style={{ objectFit: 'cover' }} />
            </div>

            <div className={styles.detailContent}>
              <h2 className={styles.detailTitle}>{activeProject.title}</h2>
              <p className={styles.detailMeta}>
                <span>{activeProject.location}</span>
                <span className={styles.dash}>—</span>
                <span style={{ color: sectorColors[activeProject.sector] }}>{activeProject.sector}</span>
              </p>
              
              <ul className={styles.detailStats}>
                {Object.entries(activeProject).map(([key, val]) => {
                  if (['slug', 'title', 'sector', 'location', 'lat', 'lng', 'img', 'desc'].includes(key)) return null;
                  return (
                    <li key={key}>
                      <span className={styles.statLabel}>{key}</span>
                      <span className={styles.statVal}>{val as string}</span>
                    </li>
                  );
                })}
              </ul>

              <Link href={`/our-work/${activeProject.slug}`} className={styles.viewBtn}>
                View Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
