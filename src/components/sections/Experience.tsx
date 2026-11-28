'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Experience.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';
import { Briefcase, GraduationCap, Trophy, Milestone, ExternalLink, Calendar, MapPin } from 'lucide-react';

const typeIcons: Record<string, React.ReactNode> = {
  experience: <Briefcase size={16} />,
  education: <GraduationCap size={16} />,
  hackathon: <Trophy size={16} />,
  milestone: <Milestone size={16} />
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll(`.${styles.timelineCard}`);
    animateSectionIn(sectionRef.current, Array.from(items) as HTMLElement[]);
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experienceSection}>
      <div className={styles.experienceContainer}>
        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>04</span>
            <span className={styles.techLabel}>CHRONOLOGY & TRAJECTORY</span>
          </div>
          <h2 className={styles.sectionTitle}>
            ACADEMIC & PROFESSIONAL JOURNEY
          </h2>
          <p className={styles.sectionSubtitle}>
            Grounded in university foundations, verified industry internship, national hackathons, and iterative engineering milestones.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className={styles.timelineWrapper}>
          <div className={styles.timelineSpine} />

          <div className={styles.timelineList}>
            {portfolioData.timeline.map((item) => (
              <div key={item.id} className={styles.timelineItem}>
                {/* Node Indicator */}
                <div className={styles.nodeIndicator}>
                  <div className={styles.nodeIcon}>
                    {typeIcons[item.type]}
                  </div>
                </div>

                {/* Card Content */}
                <div className={styles.timelineCard}>
                  <div className={styles.cardTop}>
                    <div className={styles.timeTag}>
                      <Calendar size={13} />
                      <span>{item.period}</span>
                    </div>

                    {item.location && (
                      <div className={styles.locationTag}>
                        <MapPin size={13} />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>

                  <h3 className={styles.roleTitle}>{item.role}</h3>
                  <h4 className={styles.orgTitle}>{item.organization}</h4>

                  <p className={styles.itemDesc}>{item.description}</p>

                  {/* Key Highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <ul className={styles.highlightList}>
                      {item.highlights.map((h, hIdx) => (
                        <li key={hIdx} className={styles.highlightItem}>
                          <span className={styles.highlightDot} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technologies */}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className={styles.techTags}>
                      {item.technologies.map((t, tIdx) => (
                        <span key={tIdx} className={styles.tBadge}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Credential Link */}
                  {item.credentialLink && (
                    <div className={styles.cardFooter}>
                      <a
                        href={item.credentialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.credentialBtn}
                      >
                        <span>VIEW VERIFIED DOCUMENT</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
