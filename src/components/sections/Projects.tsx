'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './Projects.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { Project } from '@/types/portfolio';
import ProjectModal from './ProjectModal';
import { animateSectionIn } from '@/lib/animations';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(`.${styles.projectCard}`);
    animateSectionIn(sectionRef.current, Array.from(cards) as HTMLElement[]);
  }, [selectedFilter]);

  const filterCategories = [
    'ALL',
    'VISION & DEEP LEARNING',
    'SYSTEMS & C++',
    'NLP & VERIFICATION',
    'PREDICTIVE ML'
  ];

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'VISION & DEEP LEARNING') {
      return p.category.toLowerCase().includes('vision') || p.category.toLowerCase().includes('deep learning');
    }
    if (selectedFilter === 'SYSTEMS & C++') {
      return p.category.toLowerCase().includes('systems') || p.category.toLowerCase().includes('c++');
    }
    if (selectedFilter === 'NLP & VERIFICATION') {
      return p.category.toLowerCase().includes('nlp') || p.category.toLowerCase().includes('fact-checking');
    }
    if (selectedFilter === 'PREDICTIVE ML') {
      return p.category.toLowerCase().includes('predictive') || p.category.toLowerCase().includes('machine learning');
    }
    return true;
  });

  return (
    <>
      <section id="projects" ref={sectionRef} className={styles.projectsSection}>
        <div className={styles.projectsContainer}>
          {/* Header */}
          <div className={styles.headerRow}>
            <div className={styles.sectionMeta}>
              <span className={styles.sectionNumber}>02</span>
              <span className={styles.techLabel}>VERIFIED ENGINEERING WORK</span>
            </div>
            <div className={styles.titleWrap}>
              <h2 className={styles.sectionTitle}>
                SYSTEMS & MODELS IN CODE
              </h2>
              <p className={styles.sectionSubtitle}>
                Production-grade applications and research prototypes built on Python, PyTorch, C++/Qt6, OpenCV, and FastAPI. Every project is backed by public source code.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className={styles.filterTabs} role="tablist" aria-label="Filter projects by domain">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedFilter === cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`${styles.filterBtn} ${selectedFilter === cat ? styles.active : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Editorial Grid */}
          <div className={styles.projectsGrid}>
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={styles.projectCard}
                onClick={() => setActiveModalProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveModalProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
              >
                {/* Card Top: Numbering & Status */}
                <div className={styles.cardHeader}>
                  <div className={styles.indexWrap}>
                    <span className={styles.cardIndex}>0{index + 1}</span>
                    <span className={styles.categoryBadge}>{project.category}</span>
                  </div>
                  <span className={styles.statusIndicator}>{project.status}</span>
                </div>

                {/* Project Title */}
                <div className={styles.cardTitleWrap}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.shortDescription}</p>
                </div>

                {/* Architecture Pipeline Mini-Visual */}
                {project.architectureSteps && project.architectureSteps.length > 0 && (
                  <div className={styles.miniPipeline}>
                    <span className={styles.pipelineLabel}>PIPELINE STAGES:</span>
                    <div className={styles.stepsFlow}>
                      {project.architectureSteps.slice(0, 3).map((st, i) => (
                        <div key={i} className={styles.miniStep}>
                          <span className={styles.stepNum}>{st.step}</span>
                          <span className={styles.stepName}>{st.title}</span>
                          {i < 2 && <ChevronRight size={12} className={styles.flowArrow} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Pills */}
                <div className={styles.techList}>
                  {project.technologies.slice(0, 6).map((tech, i) => (
                    <span key={i} className={styles.techBadge}>
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className={styles.techBadge}>+{project.technologies.length - 6} more</span>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className={styles.cardFooter}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveModalProject(project);
                    }}
                    className={styles.caseStudyBtn}
                  >
                    <span>READ CASE STUDY</span>
                    <ArrowUpRight size={15} className={styles.btnArrow} />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={styles.githubLink}
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <GithubIcon size={16} />
                      <span>REPOSITORY</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </>
  );
}
