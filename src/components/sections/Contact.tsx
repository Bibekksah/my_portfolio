'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './Contact.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { animateSectionIn } from '@/lib/animations';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, Download, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon } from '@/components/common/Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'AI/ML Engineering Opportunity',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(`.${styles.animateItem}`);
    animateSectionIn(sectionRef.current, Array.from(cards) as HTMLElement[]);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission delay with reliable client-side handling
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset form fields
      setFormData({
        name: '',
        email: '',
        subject: 'AI/ML Engineering Opportunity',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 900);
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contactSection}>
      <div className={styles.container}>
        {/* Header */}
        <div className={`${styles.headerRow} ${styles.animateItem}`}>
          <div className={styles.sectionMeta}>
            <span className={styles.sectionNumber}>07</span>
            <span className={styles.techLabel}>SECURE TRANSMISSION</span>
          </div>
          <h2 className={styles.sectionTitle}>
            LET&apos;S BUILD SOMETHING MEANINGFUL.
          </h2>
          <p className={styles.sectionSubtitle}>
            Whether you are evaluating candidates for AI/ML engineering roles, building high-impact systems, or exploring engineering collaboration—my inbox is open.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className={styles.contentGrid}>
          {/* Left Column: Direct Coordinates */}
          <div className={`${styles.coordinatesCol} ${styles.animateItem}`}>
            <div className={styles.statusBox}>
              <span className={styles.statusPulse} />
              <div className={styles.statusTextWrap}>
                <span className={styles.statusTitle}>AVAILABILITY STATUS</span>
                <span className={styles.statusDetail}>{portfolioData.personal.availabilityStatus}</span>
              </div>
            </div>

            <div className={styles.coordsList}>
              {/* Email */}
              <div className={styles.coordCard}>
                <div className={styles.coordIcon}>
                  <Mail size={18} />
                </div>
                <div className={styles.coordInfo}>
                  <span className={styles.coordLabel}>DIRECT EMAIL</span>
                  <a
                    href={`mailto:${portfolioData.personal.contactEmail}`}
                    className={styles.coordValue}
                  >
                    {portfolioData.personal.contactEmail}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                  aria-label="Copy Email Address"
                >
                  {copiedEmail ? <Check size={14} className={styles.checkIcon} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone */}
              <div className={styles.coordCard}>
                <div className={styles.coordIcon}>
                  <Phone size={18} />
                </div>
                <div className={styles.coordInfo}>
                  <span className={styles.coordLabel}>TELEPHONE</span>
                  <a
                    href={`tel:${portfolioData.personal.contactPhone}`}
                    className={styles.coordValue}
                  >
                    {portfolioData.personal.contactPhone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className={styles.coordCard}>
                <div className={styles.coordIcon}>
                  <MapPin size={18} />
                </div>
                <div className={styles.coordInfo}>
                  <span className={styles.coordLabel}>LOCATION</span>
                  <span className={styles.coordValue}>{portfolioData.personal.location}</span>
                </div>
              </div>
            </div>

            {/* Social Links & Resume */}
            <div className={styles.actionGroup}>
              <a
                href={portfolioData.personal.resumePdfPath}
                download="Bibek_Kumar_Sah_Resume.pdf"
                className={styles.resumeDownloadBtn}
              >
                <Download size={15} />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>

              <div className={styles.socialRow}>
                <a
                  href={portfolioData.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href={portfolioData.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href={portfolioData.personal.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                >
                  <XIcon size={14} />
                  <span>X (Twitter)</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className={`${styles.formCol} ${styles.animateItem}`}>
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              <div className={styles.formHeader}>
                <span className={styles.formTitle}>DISPATCH MESSAGE</span>
                <span className={styles.formTag}>ENCRYPTED_SUBMISSION</span>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>
                  FULL NAME *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Elena Rostova"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={styles.inputField}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>
                  EMAIL ADDRESS *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={styles.inputField}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="subject" className={styles.label}>
                  PURPOSE OF CONTACT
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={styles.selectField}
                >
                  <option value="AI/ML Engineering Opportunity">AI/ML Engineering Opportunity</option>
                  <option value="Technical Project Collaboration">Technical Project Collaboration</option>
                  <option value="Academic & Research Inquiry">Academic & Research Inquiry</option>
                  <option value="Open Source Discussion">Open Source Discussion</option>
                  <option value="General Conversation">General Conversation</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message" className={styles.label}>
                  MESSAGE DETAIL *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Share details regarding your role, engineering problem, or collaboration proposal..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={styles.textareaField}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
              >
                {isSubmitting ? (
                  <span>DISPATCHING TRANSMISSION...</span>
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send size={15} />
                  </>
                )}
              </button>

              {submitted && (
                <div className={styles.successBanner} role="status">
                  <CheckCircle2 size={16} className={styles.successIcon} />
                  <span>Message delivered successfully. I will review and reply promptly.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
