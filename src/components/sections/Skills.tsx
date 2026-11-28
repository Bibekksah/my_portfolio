'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Skills.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';
import { Code2, Brain, Sparkles, Server, Database, Wrench } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'Programming Languages': <Code2 size={20} />,
  'AI, Machine Learning & Computer Vision': <Brain size={20} />,
  'Generative AI & Agentic Workflows': <Sparkles size={20} />,
  'Backend, APIs & Application Development': <Server size={20} />,
  'Databases & Data Engineering': <Database size={20} />,
  'Tools, Systems & DevOps': <Wrench size={20} />
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(`.${styles.skillGroup}`);
    animateSectionIn(sectionRef.current, Array.from(cards) as HTMLElement[]);
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.skillsSection}>
      <div className={styles.skillsContainer}>
        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>03</span>
            <span className={styles.techLabel}>VERIFIED REPERTOIRE</span>
          </div>
          <h2 className={styles.sectionTitle}>
            TECHNICAL COMPETENCY MATRIX
          </h2>
          <p className={styles.sectionSubtitle}>
            Zero inflated percentages. Only technologies verified through working repositories, academic benchmarks, hackathons, and systems implementations.
          </p>
        </div>

        {/* Categories Grid */}
        <div className={styles.matrixGrid}>
          {portfolioData.skillCategories.map((cat, idx) => (
            <div key={idx} className={styles.skillGroup}>
              <div className={styles.groupHeader}>
                <div className={styles.iconWrap}>
                  {categoryIcons[cat.title] || <Code2 size={20} />}
                </div>
                <div className={styles.titleWrap}>
                  <h3 className={styles.groupTitle}>{cat.title}</h3>
                  <p className={styles.groupDesc}>{cat.description}</p>
                </div>
              </div>

              <div className={styles.skillsList}>
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`${styles.skillPill} ${skill.highlight ? styles.highlighted : ''}`}
                  >
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className={styles.legendRow}>
          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.coreDot}`} />
            <span>Core Expertise // Daily Research & Deployment</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.prodDot}`} />
            <span>Production Deployed // Tested in Live Software</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.appliedDot}`} />
            <span>Applied Research // Verified Project Evidence</span>
          </div>
        </div>
      </div>
    </section>
  );
}
