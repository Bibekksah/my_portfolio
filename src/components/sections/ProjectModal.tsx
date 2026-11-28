'use client';

import React, { useEffect } from 'react';
import styles from './ProjectModal.module.scss';
import { Project } from '@/types/portfolio';
import { X, ExternalLink, Layers, Target, AlertTriangle, Cpu, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className={styles.modalBackdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className={styles.modalHeader}>
          <div className={styles.headerMeta}>
            <span className={styles.techTag}>CASE_STUDY // {project.id.toUpperCase()}</span>
            <span className={styles.statusBadge}>{project.status}</span>
          </div>

          <button
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close Case Study"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className={styles.modalBody}>
          <div className={styles.titleSection}>
            <span className={styles.categoryBadge}>{project.category}</span>
            <h2 id="modal-title" className={styles.projectTitle}>
              {project.title}
            </h2>
            <p className={styles.leadSummary}>{project.shortDescription}</p>

            <div className={styles.linkGroup}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubLink}
                >
                  <GithubIcon size={16} />
                  <span>VIEW REPOSITORY ON GITHUB</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Section: Problem Statement */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <AlertTriangle size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Problem Statement & Context</h3>
            </div>
            <p className={styles.bodyText}>{project.problemStatement}</p>
          </div>

          {/* Section: Objectives */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <Target size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Project Objectives</h3>
            </div>
            <ul className={styles.bulletList}>
              {project.objectives.map((obj, i) => (
                <li key={i} className={styles.bulletItem}>
                  <CheckCircle2 size={15} className={styles.bulletIcon} />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: System Architecture */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <Layers size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>System Architecture & Pipeline</h3>
            </div>
            <p className={styles.bodyText}>{project.technicalApproach}</p>

            {project.architectureSteps && project.architectureSteps.length > 0 && (
              <div className={styles.pipelineGrid}>
                {project.architectureSteps.map((step, idx) => (
                  <div key={idx} className={styles.pipelineStep}>
                    <div className={styles.stepHeader}>
                      <span className={styles.stepNum}>{step.step}</span>
                      <h4 className={styles.stepTitle}>{step.title}</h4>
                    </div>
                    <p className={styles.stepDesc}>{step.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Technologies Used */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <Cpu size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Technology Stack & Tooling</h3>
            </div>
            <div className={styles.techTagsRow}>
              {project.technologies.map((tech, i) => (
                <span key={i} className={styles.techPill}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Section: Implementation Details */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <Layers size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Key Implementation Details</h3>
            </div>
            <ul className={styles.bulletList}>
              {project.implementationDetails.map((detail, i) => (
                <li key={i} className={styles.bulletItem}>
                  <span className={styles.dash}>—</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Results & Metrics */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <CheckCircle2 size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Observed Results & Validation</h3>
            </div>
            <ul className={styles.bulletList}>
              {project.resultsAndMetrics.map((res, i) => (
                <li key={i} className={styles.bulletItem}>
                  <span className={styles.dash}>—</span>
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Challenges & Engineering Learnings */}
          <div className={styles.studySection}>
            <div className={styles.sectionHeadingRow}>
              <AlertTriangle size={18} className={styles.sectionIcon} />
              <h3 className={styles.sectionHeading}>Challenges & Engineering Tradeoffs</h3>
            </div>
            <ul className={styles.bulletList}>
              {project.challengesAndLearnings.map((ch, i) => (
                <li key={i} className={styles.bulletItem}>
                  <span className={styles.dash}>—</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <span className={styles.footerNote}>
            PROJECT AUTHORED BY BIBEK KUMAR SAH // GROUNDED IN REPOSITORY EVIDENCE
          </span>
          <button onClick={onClose} className={styles.footerCloseBtn}>
            CLOSE DOSSIER [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
