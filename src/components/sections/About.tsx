'use client';

import React, { useEffect, useRef } from 'react';
import styles from './About.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';
import { Terminal, Cpu, BookOpen, CheckCircle2 } from 'lucide-react';

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll(`.${styles.animateItem}`);
    animateSectionIn(sectionRef.current, Array.from(items) as HTMLElement[]);
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      <div className={styles.aboutContainer}>
        {/* Section Header */}
        <div className={`${styles.headerRow} ${styles.animateItem}`}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>01</span>
            <span className={styles.techLabel}>BIOGRAPHY & ARCHITECTURE</span>
          </div>
          <h2 className={styles.sectionTitle}>
            ROOTED IN RIGOR.<br />DRIVEN BY EXPERIMENTATION.
          </h2>
        </div>

        {/* Asymmetrical Grid Content */}
        <div ref={contentRef} className={styles.gridContent}>
          {/* Left: Deep Story & Narrative */}
          <div className={styles.narrativeCol}>
            <div className={`${styles.storyBlock} ${styles.animateItem}`}>
              <h3 className={styles.blockTitle}>
                <BookOpen size={18} className={styles.blockIcon} />
                <span>The Academic Foundation</span>
              </h3>
              <p className={styles.paragraph}>
                Currently pursuing a <strong>Bachelor of Technology in Computer Science & Engineering</strong> specializing in <strong>Artificial Intelligence & Machine Learning</strong> at <em>Sri Venkateswara College of Engineering and Technology (Autonomous)</em>, Chittoor (Expected 2027).
              </p>
              <p className={styles.paragraph}>
                My academic foundation is steeped in linear algebra, multivariable calculus, probability theory, data analytics, and cloud computing for AI. Rather than treating coursework as abstract theory, I continually translate mathematical formulations into verifiable software implementations.
              </p>
            </div>

            <div className={`${styles.storyBlock} ${styles.animateItem}`}>
              <h3 className={styles.blockTitle}>
                <Cpu size={18} className={styles.blockIcon} />
                <span>Engineering Philosophy</span>
              </h3>
              <blockquote className={styles.philosophyQuote}>
                &ldquo;{portfolioData.personal.philosophyQuote}&rdquo;
              </blockquote>
              <p className={styles.paragraph}>
                I do not posture as an engineer who has solved every problem. Instead, I demonstrate curiosity, an appetite for rigorous experimentation, and an unwavering discipline to build systems that work under real-world ambiguity—from deciphering illegible medical handwriting to monitoring multi-machine telemetry in sub-millisecond cycles.
              </p>
            </div>

            {/* Core Pillars */}
            <div className={`${styles.pillarsContainer} ${styles.animateItem}`}>
              <h4 className={styles.pillarsHeading}>FOUR ENGINEERING PRINCIPLES</h4>
              <div className={styles.pillarsGrid}>
                {portfolioData.narrative.principles.map((p, idx) => (
                  <div key={idx} className={styles.pillarCard}>
                    <div className={styles.pillarHeader}>
                      <span className={styles.pillarIndex}>0{idx + 1}</span>
                      <h5 className={styles.pillarTitle}>{p.title}</h5>
                    </div>
                    <p className={styles.pillarExplanation}>{p.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technical Dossier Card */}
          <div className={styles.dossierCol}>
            <div className={`${styles.dossierCard} ${styles.animateItem}`}>
              <div className={styles.dossierHeader}>
                <Terminal size={16} />
                <span>CANDIDATE_PROFILE // AI_ML</span>
              </div>

              <div className={styles.dossierBody}>
                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>FULL NAME</span>
                  <span className={styles.dossierValue}>{portfolioData.personal.fullName}</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>SPECIALIZATION</span>
                  <span className={styles.dossierValue}>AI & Machine Learning</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>DEGREE STATUS</span>
                  <span className={styles.dossierValue}>B.Tech (Graduating 2027)</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>INSTITUTION</span>
                  <span className={styles.dossierValue}>SVCET (Autonomous), Chittoor</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>CORE FOCUS</span>
                  <span className={styles.dossierValue}>Vision, OCR, NLP, FastAPI, C++</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>REPOSITORIES</span>
                  <span className={styles.dossierValue}>19 Public Open-Source Repos</span>
                </div>

                <div className={styles.dossierRow}>
                  <span className={styles.dossierLabel}>VERIFIED INTERNSHIP</span>
                  <span className={styles.dossierValue}>AI Intern @ Decode Labs (2026)</span>
                </div>
              </div>

              <div className={styles.dossierFooter}>
                <div className={styles.badgeItem}>
                  <CheckCircle2 size={14} className={styles.checkIcon} />
                  <span>Strictly Evidence-Backed</span>
                </div>
                <div className={styles.badgeItem}>
                  <CheckCircle2 size={14} className={styles.checkIcon} />
                  <span>Zero Fabricated Metrics</span>
                </div>
              </div>
            </div>

            {/* Past, Present, Future Triad */}
            <div className={`${styles.triadCard} ${styles.animateItem}`}>
              <div className={styles.triadItem}>
                <span className={styles.triadTime}>PAST</span>
                <p className={styles.triadDesc}>{portfolioData.narrative.past}</p>
              </div>
              <div className={styles.triadItem}>
                <span className={styles.triadTime}>PRESENT</span>
                <p className={styles.triadDesc}>{portfolioData.narrative.present}</p>
              </div>
              <div className={styles.triadItem}>
                <span className={styles.triadTime}>FUTURE</span>
                <p className={styles.triadDesc}>{portfolioData.narrative.future}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
