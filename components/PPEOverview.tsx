import React from 'react';
import Image from 'next/image';
import styles from './PPEOverview.module.css';

const Figure = ({ type, title, imgSrc }: { type: 'industrial' | 'firefighter', title: string, imgSrc: string }) => {
  return (
    <div className={`${styles.figureContainer} ${styles[type]}`}>
      <h3 className={styles.figureTitle}>{title}</h3>
      <div className={styles.modelWrapper}>
        <Image src={imgSrc} alt={title} fill style={{ objectFit: 'contain', zIndex: 1 }} />
      </div>
    </div>
  );
};

export const PPEOverview: React.FC = () => {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.badge}>PORTFOLIO OVERVIEW</div>
        <h2 className={styles.title}>Personal Protection Equipment (PPE)</h2>
        <p className={styles.subtitle}>High-quality protective gear for maximum safety and compliance.</p>
      </div>
      
      <div className={styles.grid}>
        <Figure 
          type="industrial" 
          title="Industrial Worker" 
          imgSrc="/industrial_worker_ppe.png"
        />
        <Figure 
          type="firefighter" 
          title="Firefighter" 
          imgSrc="/firefighter_ppe.png"
        />
      </div>
    </section>
  );
};
