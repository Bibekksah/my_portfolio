'use client';

import React, { useEffect, useRef } from 'react';
import styles from './WhatsNext.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';

export default function WhatsNext() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(`.${styles.focusCard}`);
    animateSectionIn(sectionRef.current, Array.from(cards) as HTMLElement[]);
  }, []);

  return (
    <section id="future" ref={sectionRef} className={styles.whatsNextSection}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>06</span>
            <span className={styles.techLabel}>RESEARCH HORIZON</span>
          </div>
          <h2 className={styles.sectionTitle}>
            WHAT&apos;S NEXT & ACTIVE RESEARCH
          </h2>
          <p className={styles.sectionSubtitle}>
            Emerging engineering frontiers I am actively prototyping—bridging academic research in multimodal vision, agentic verification, and edge acceleration.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className={styles.focusGrid}>
          {portfolioData.futureFocus.map((focus, idx) => (
            <div key={idx} className={styles.focusCard}>
              <div className={styles.cardHeader}>
                <span className={styles.trackIndex}>TRACK // 0{idx + 1}</span>
                <span className={styles.pulseIndicator} />
              </div>

              <h3 className={styles.focusTitle}>{focus.title}</h3>
              <p className={styles.focusDesc}>{focus.description}</p>

              <div className={styles.techTags}>
                {focus.technologies.map((t, tIdx) => (
                  <span key={tIdx} className={styles.tBadge}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
