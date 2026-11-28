'use client';

import React, { useEffect, useState } from 'react';
import styles from './Preloader.module.scss';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const counterObj = { value: 0 };

    // Animate percentage counter quickly (1.2s) so loading is snappy
    gsap.to(counterObj, {
      value: 100,
      duration: 1.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        setPercent(Math.round(counterObj.value));
      },
      onComplete: () => {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 500);
        }, 150);
      }
    });
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 200);
  };

  return (
    <aside
      className={`${styles.preloader} ${exiting ? styles.exit : ''}`}
      aria-label="Portfolio Loading Screen"
      aria-live="polite"
    >
      <div className={styles.topBar}>
        <span className={styles.telemetryTag}>[SYS_KERNEL // AI_ML_INITIALIZE]</span>
        <button
          onClick={handleSkip}
          className={styles.skipButton}
          aria-label="Skip introductory sequence"
        >
          SKIP INTRO [ESC]
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.statusIndicator}>
          <span className={styles.pulseDot} />
          <span className={styles.statusText}>SYSTEM CALIBRATION IN PROGRESS</span>
        </div>

        <h1 className={styles.heroName}>BIBEK KUMAR SAH</h1>
        <p className={styles.heroSub}>ARTIFICIAL INTELLIGENCE & MACHINE LEARNING ENGINEER</p>

        <div className={styles.progressContainer}>
          <div
            className={styles.progressBar}
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className={styles.counterRow}>
          <span className={styles.telemetryData}>MODEL_WEIGHTS: VERIFIED</span>
          <span className={styles.percentText}>{percent.toString().padStart(3, '0')}%</span>
          <span className={styles.telemetryData}>CHITTOOR // 2026</span>
        </div>
      </div>
    </aside>
  );
}
