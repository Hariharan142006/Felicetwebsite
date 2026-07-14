'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './ProductCarousel.module.css';

export interface ProductItem {
  name: string;
  image: string;
}

interface ProductCarouselProps {
  products: ProductItem[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <div className={styles.carouselContainer}>
      {/* Background Graphic */}
      <div className={styles.carouselBg}></div>
      
      <div className={styles.carouselTrack}>
        {products.map((product, index) => {
          // Calculate shortest distance in a circular array
          let offset = index - currentIndex;
          const halfLength = Math.floor(products.length / 2);
          
          if (offset > halfLength) {
            offset -= products.length;
          } else if (offset < -halfLength) {
            offset += products.length;
          }

          // Only render items that are close to the center to save DOM nodes
          if (Math.abs(offset) > 3) return null;

          const isActive = offset === 0;
          
          // Math for the Coverflow effect
          // xOffset handles how far left/right the card is pushed
          // Multiplying by a factor creates overlap: 320px width card pushed by 180px means they overlap
          const xOffset = offset * 220; 
          const scale = isActive ? 1 : Math.max(0.65, 1 - Math.abs(offset) * 0.15);
          const zIndex = 20 - Math.abs(offset);
          const opacity = isActive ? 1 : Math.max(0, 0.8 - Math.abs(offset) * 0.25);

          return (
            <motion.div
              key={index}
              className={styles.carouselItem}
              animate={{
                x: `${xOffset}px`,
                scale,
                zIndex,
                opacity,
              }}
              transition={{
                duration: 0.6,
                ease: [0.32, 0.72, 0, 1] // Smooth ease-out snap
              }}
            >
              <div className={styles.imageContainer}>
                <Image 
                  src={product.image || "/wind-product-placeholder.png"} 
                  alt={product.name} 
                  fill 
                  className={styles.productImage} 
                  sizes="(max-width: 768px) 300px, 400px"
                  priority={isActive}
                />
              </div>
              
              {isActive && (
                <motion.div 
                  className={styles.productInfo}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productDesc}>Wind Energy Division</p>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
      
      <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevSlide} aria-label="Previous Product">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextSlide} aria-label="Next Product">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </div>
  );
}
