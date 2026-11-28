'use client';

import React, { useState, useEffect } from 'react';
import styles from './Footer.module.scss';
import { portfolioData } from '@/data/portfolioData';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>('15:22:42');

  useEffect(() => {
    const updateTime = () => {
      // Indian Standard Time (UTC+5:30)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setLocalTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footerContainer}>
        {/* Top Tier: Telemetry Row */}
        <div className={styles.telemetryRow}>
          <div className={styles.telemetryCol}>
            <span className={styles.telemetryLabel}>LOCATION_TELEMETRY</span>
            <span className={styles.telemetryVal}>CHITTOOR, IN // UTC+05:30</span>
          </div>

          <div className={styles.telemetryCol}>
            <span className={styles.telemetryLabel}>LOCAL_TIMESTAMP</span>
            <span className={styles.telemetryVal}>{localTime} IST</span>
          </div>

          <div className={styles.telemetryCol}>
            <span className={styles.telemetryLabel}>SYSTEM_STATE</span>
            <span className={styles.telemetryVal}>
              <span className={styles.dotPulse} />
              ONLINE // READY FOR DEPLOYMENT
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className={styles.backToTopBtn}
            aria-label="Scroll back to top"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Divider */}
        <div className={styles.footerDivider} />

        {/* Bottom Tier: Copyright & Disclaimers */}
        <div className={styles.bottomRow}>
          <div className={styles.copyrightText}>
            © 2026 {portfolioData.personal.fullName}. All technical implementations, architecture schematics, and code are evidence-grounded.
          </div>

          <div className={styles.metaLinks}>
            <a href="/llms.txt" target="_blank" className={styles.metaLink}>
              /llms.txt
            </a>
            <span className={styles.linkSep}>•</span>
            <a href="/sitemap.xml" target="_blank" className={styles.metaLink}>
              /sitemap.xml
            </a>
            <span className={styles.linkSep}>•</span>
            <a href={portfolioData.personal.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
              GitHub: @Bibekksah
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
