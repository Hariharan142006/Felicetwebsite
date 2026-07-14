'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './TeamCarousel.module.css';

export interface TeamMember {
  name: string;
  title: string;
  initials: string;
  color: string;
}

interface TeamCarouselProps {
  members: TeamMember[];
}

export default function TeamCarousel({ members }: TeamCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % members.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + members.length) % members.length);

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselTrack}>
        {members.map((member, index) => {
          let offset = index - currentIndex;
          const halfLength = Math.floor(members.length / 2);
          
          if (offset > halfLength) {
            offset -= members.length;
          } else if (offset < -halfLength) {
            offset += members.length;
          }

          if (Math.abs(offset) > 3) return null;

          const isActive = offset === 0;
          const xOffset = offset * 240; 
          const scale = isActive ? 1 : Math.max(0.65, 1 - Math.abs(offset) * 0.15);
          const zIndex = 20 - Math.abs(offset);
          const opacity = isActive ? 1 : Math.max(0, 0.8 - Math.abs(offset) * 0.25);

          return (
            <motion.div
              key={index}
              className={styles.carouselItem}
              animate={{ x: `${xOffset}px`, scale, zIndex, opacity }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className={styles.teamCard}>
                <div 
                  className={styles.teamAvatar} 
                  style={{ '--member-color': member.color } as React.CSSProperties}
                >
                  <span>{member.initials}</span>
                </div>
                {isActive && (
                  <motion.div 
                    className={styles.teamInfo}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    <h3 className={styles.teamName}>{member.name}</h3>
                    <p className={styles.teamTitle}>{member.title}</p>
                    <a href="#" className={styles.teamLinkedIn} aria-label="LinkedIn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    </a>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevSlide} aria-label="Previous Member">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextSlide} aria-label="Next Member">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  );
}
