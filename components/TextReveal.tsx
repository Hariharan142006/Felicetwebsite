'use client';

import { motion, Variants } from 'framer-motion';

export default function TextReveal({
  text,
  delay = 0,
  className = '',
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const words = text.split(' ');

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay * i },
    }),
  };

  const child: Variants = {
    visible: {
      y: 0,
      rotateZ: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom snappy easing
      },
    },
    hidden: {
      y: '120%',
      rotateZ: 4,
      opacity: 0,
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0 0.3em' }}
    >
      {words.map((word, idx) => (
        <span key={idx} style={{ overflow: 'hidden', display: 'inline-flex' }}>
          <motion.span variants={child} style={{ display: 'inline-block' }}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
