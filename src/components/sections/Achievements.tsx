'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Achievements.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';
import { ExternalLink, ShieldCheck, GitBranch } from 'lucide-react';

export default function Achievements() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(`.${styles.certCard}`);
    animateSectionIn(sectionRef.current, Array.from(cards) as HTMLElement[]);
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className={styles.achievementsSection}>
      <div className={styles.achievementsContainer}>
        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>05</span>
            <span className={styles.techLabel}>VERIFIED RECOGNITION</span>
          </div>
          <h2 className={styles.sectionTitle}>
            CERTIFICATIONS & ACHIEVEMENTS
          </h2>
          <p className={styles.sectionSubtitle}>
            Formal certifications and hackathon credentials backed by verifiable examination IDs and official credential documents.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className={styles.certGrid}>
          {portfolioData.certifications.map((cert) => (
            <div key={cert.id} className={styles.certCard}>
              <div className={styles.cardHeader}>
                <div className={styles.issuerRow}>
                  <ShieldCheck size={16} className={styles.shieldIcon} />
                  <span className={styles.issuerName}>{cert.issuer}</span>
                </div>
                <span className={styles.certDate}>{cert.date}</span>
              </div>

              <h3 className={styles.certTitle}>{cert.title}</h3>

              {cert.credentialId && (
                <div className={styles.credentialIdRow}>
                  <span className={styles.idLabel}>CREDENTIAL ID:</span>
                  <span className={styles.idValue}>{cert.credentialId}</span>
                </div>
              )}

              <div className={styles.skillsVerified}>
                <span className={styles.skillsLabel}>VERIFIED SKILLS:</span>
                <div className={styles.skillsPills}>
                  {cert.skillsVerified.map((s, i) => (
                    <span key={i} className={styles.sBadge}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {cert.credentialUrl && (
                <div className={styles.cardFooter}>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.docLink}
                  >
                    <span>VIEW OFFICIAL CERTIFICATE</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </div>
          ))}

          {/* GitHub Open Source Accomplishment Card */}
          <div className={`${styles.certCard} ${styles.githubAccomplishCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.issuerRow}>
                <GitBranch size={16} className={styles.shieldIcon} />
                <span className={styles.issuerName}>GITHUB / OPEN SOURCE</span>
              </div>
              <span className={styles.certDate}>2023 – PRESENT</span>
            </div>

            <h3 className={styles.certTitle}>19 Public Repositories & Engineering Codebases</h3>

            <p className={styles.accomplishDesc}>
              Continuous independent development and version-controlled software repositories spanning deep learning architectures, C++/Qt6 SCADA dashboards, NLP classification models, and web applications.
            </p>

            <div className={styles.cardFooter}>
              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.docLink}
              >
                <span>INSPECT REPOSITORIES ON GITHUB</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
