'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, motion, useTransform } from 'framer-motion';
import TextReveal from '@/components/TextReveal';

interface SequenceScrollProps {
  sequenceDir?: string;
  title?: string;
  subtitle?: string;
  frameCount?: number;
}

export default function WorkoutScroll({
  sequenceDir = 'construction sequence',
  title = 'CONSTRUCTION',
  subtitle = 'Residential · Commercial · Industrial · Infrastructure',
  frameCount = 192
}: SequenceScrollProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new window.Image();
      const filename = `${String(i).padStart(4, '0')}.jpg`;
      img.src = `/${sequenceDir}/${filename}`;
      img.onload = () => {
        setLoadedCount((prev) => prev + 1);
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, [sequenceDir, frameCount]);

  useEffect(() => {
    if (loadedCount < frameCount || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const currentIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(frameIndex.get()) - 1)
      );
      
      const img = imagesRef.current[currentIndex];
      if (!img) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      // cover logic for full screen
      const hRatio = rect.width / img.width;
      const vRatio = rect.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (rect.width - img.width * ratio) / 2;
      const centerShift_y = (rect.height - img.height * ratio) / 2;

      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    // Initial render
    render();

    // Subscribe to scroll updates
    const unsubscribe = frameIndex.on('change', () => {
      animationFrameId = requestAnimationFrame(render);
    });

    const handleResize = () => {
      requestAnimationFrame(render);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loadedCount, frameIndex, sequenceDir, frameCount]);

  const progress = Math.round((loadedCount / frameCount) * 100);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '400vh', backgroundColor: '#000' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {loadedCount < frameCount ? (
          <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', zIndex: 50 }}>
            <div style={{ width: '48px', height: '48px', border: '4px solid #4b5563', borderTopColor: '#fff', borderRadius: '50%', marginBottom: '16px', animation: 'spin 1s linear infinite' }} />
            <p style={{ fontSize: '0.875rem', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Loading sequence {progress}%</p>
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : null}
        
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
        />

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 10, padding: '0 1rem' }}>
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]),
              y: useTransform(scrollYProgress, [0, 0.2], [0, -50]),
              textAlign: 'center'
            }}
          >
            <span style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.3em', fontWeight: 'bold', fontSize: 'clamp(0.8rem, 1.8vw, 1rem)', marginBottom: '1rem', display: 'block' }}>
              Our Businesses
            </span>
            <h1 style={{ fontSize: 'clamp(1.8rem, 6.5vw, 4.5rem)', fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '-0.03em', marginBottom: '1.5rem', mixBlendMode: 'difference', lineHeight: 1.1 }}>
              <TextReveal text={title} />
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'clamp(0.95rem, 2.5vw, 1.25rem)', fontWeight: 300, letterSpacing: '0.025em', mixBlendMode: 'difference', lineHeight: 1.4 }}>
              {subtitle}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
