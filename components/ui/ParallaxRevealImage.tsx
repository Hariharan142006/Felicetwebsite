/* eslint-disable @typescript-eslint/no-unused-vars */
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import styles from './ParallaxRevealImage.module.css';

interface ParallaxRevealImageProps {
  topImageSrc: string;
  bottomImageSrc: string;
  alt: string;
  radius?: number; // Size of the mask reveal circle (kept for prop compatibility)
}

export default function ParallaxRevealImage({
  topImageSrc,
  bottomImageSrc: _bottomImageSrc,
  alt,
  radius: _radius = 250,
}: ParallaxRevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Image moves slightly up to create depth
  const yTop = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <div 
      className={styles.container}
      ref={containerRef}
    >
      <motion.div className={styles.imageLayer} style={{ y: yTop }}>
        <Image 
          src={topImageSrc} 
          alt={alt} 
          fill 
          style={{ objectFit: 'cover' }} 
        />
        <div className={styles.overlay} />
      </motion.div>
    </div>
  );
}

