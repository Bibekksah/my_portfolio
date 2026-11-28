'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Hero.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { ArrowDown, Download, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/Icons';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        `.${styles.telemetryTag}`,
        { opacity: 0, y: -15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
      .fromTo(
        `.${styles.headlineLine}`,
        { opacity: 0, y: 40, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, stagger: 0.15, ease: 'expo.out' },
        '-=0.3'
      )
      .fromTo(
        `.${styles.silverDivider}`,
        { scaleX: 0, transformOrigin: 'left' },
        { scaleX: 1, duration: 0.8, ease: 'expo.out' },
        '-=0.5'
      )
      .fromTo(
        `.${styles.heroBio}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        photoRef.current,
        { opacity: 0, scale: 0.95, filter: 'grayscale(100%) contrast(150%) brightness(50%)' },
        { opacity: 1, scale: 1, filter: 'grayscale(100%) contrast(118%) brightness(96%)', duration: 1.2, ease: 'power3.out' },
        '-=0.8'
      )
      .fromTo(
        `.${styles.heroActions}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(
        `.${styles.scrollIndicator}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'linear' },
        '-=0.2'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={heroRef} className={styles.heroSection}>
      <div className={styles.heroContainer}>
        {/* Left Column: Editorial Headline & Identity */}
        <div className={styles.contentCol}>
          <div className={styles.telemetryTag}>
            <span className={styles.statusPulse} />
            <span className={styles.tagText}>{portfolioData.personal.designation}</span>
          </div>

          <h1 ref={headlineRef} className={styles.mainHeadline}>
            <span className={styles.headlineLine}>BUILDING</span>
            <span className={styles.headlineLine}>INTELLIGENCE.</span>
            <span className={`${styles.headlineLine} ${styles.silverHighlight}`}>
              ENGINEERING
            </span>
            <span className={styles.headlineLine}>THE FUTURE.</span>
          </h1>

          <div className={styles.silverDivider} />

          <p className={styles.heroBio}>
            {portfolioData.personal.heroSubtitle}
          </p>

          {/* Quick Technical Badges */}
          <div className={styles.techPills}>
            <span className={styles.pill}>Deep Learning</span>
            <span className={styles.pill}>Computer Vision</span>
            <span className={styles.pill}>PaddleOCR</span>
            <span className={styles.pill}>NLP Verification</span>
            <span className={styles.pill}>C++ / Qt6</span>
            <span className={styles.pill}>FastAPI</span>
          </div>

          {/* Calls to Action */}
          <div className={styles.heroActions}>
            <a
              href="#projects"
              onClick={scrollToProjects}
              className={styles.primaryBtn}
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowRight size={16} />
            </a>

            <a
              href={portfolioData.personal.resumePdfPath}
              download="Bibek_Kumar_Sah_Resume.pdf"
              className={styles.secondaryBtn}
            >
              <Download size={15} />
              <span>RESUME (PDF)</span>
            </a>

            <div className={styles.socialButtons}>
              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconBtn}
                aria-label="GitHub Profile"
              >
                <GithubIcon size={18} />
              </a>

              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconBtn}
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Monochrome Portrait */}
        <div className={styles.visualCol}>
          <div ref={photoRef} className={styles.portraitWrapper}>
            <div className={styles.portraitFrame}>
              <Image
                src={portfolioData.personal.profilePhotoPath}
                alt="Bibek Kumar Sah — Artificial Intelligence & Machine Learning Engineer"
                width={700}
                height={840}
                priority
                quality={95}
                className={styles.portraitImage}
              />
              <div className={styles.portraitVignette} />
            </div>

            {/* Corner Technical Telemetry */}
            <div className={styles.telemetryOverlay}>
              <div className={styles.telemetryItem}>
                <span className={styles.label}>IDENTITY</span>
                <span className={styles.val}>{portfolioData.personal.fullName}</span>
              </div>
              <div className={styles.telemetryItem}>
                <span className={styles.label}>SPECIALIZATION</span>
                <span className={styles.val}>AI / MACHINE LEARNING</span>
              </div>
              <div className={styles.telemetryItem}>
                <span className={styles.label}>STATUS</span>
                <span className={styles.val}>AVAILABLE // 2026–2027</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div className={styles.scrollIndicator}>
        <a href="#about" aria-label="Scroll to About Section">
          <span className={styles.scrollText}>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} className={styles.scrollArrow} />
        </a>
      </div>
    </section>
  );
}
