'use client';

import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.scss';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Detect active section on scroll
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        role="banner"
      >
        <div className={styles.navContainer}>
          {/* Subtle typographical anchor — no graphic logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className={styles.brandTitle}
            aria-label="Bibek Kumar Sah — Home"
          >
            <span className={styles.dotIndicator} />
            <span className={styles.brandName}>BIBEK KUMAR SAH</span>
            <span className={styles.brandRole}>{"// AI/ML"}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            <ul className={styles.navList}>
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <li key={item.href} className={styles.navItem}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                      {isActive && <span className={styles.activeUnderline} />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Quick CTAs */}
          <div className={styles.actionGroup}>
            <a
              href="/resume/Bibek_Kumar_Sah.pdf"
              download="Bibek_Kumar_Sah_Resume.pdf"
              className={styles.resumeBtn}
              aria-label="Download Bibek Kumar Sah's Resume"
            >
              <Download size={13} />
              <span>RESUME</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={styles.mobileToggle}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <div
        className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className={styles.mobileMenuInner}>
          <div className={styles.mobileHeader}>
            <span className={styles.mobileTelemetry}>[SYSTEM_NAV // DIRECTORY]</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className={styles.mobileClose}
              aria-label="Close Navigation"
            >
              <X size={24} />
            </button>
          </div>

          <ul className={styles.mobileNavList}>
            {navItems.map((item, index) => (
              <li key={item.href} className={styles.mobileNavItem}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={styles.mobileNavLink}
                >
                  <span className={styles.mobileIndex}>0{index + 1}</span>
                  <span className={styles.mobileLabel}>{item.label}</span>
                  <ArrowUpRight size={18} className={styles.mobileArrow} />
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mobileFooter}>
            <a
              href="/resume/Bibek_Kumar_Sah.pdf"
              download="Bibek_Kumar_Sah_Resume.pdf"
              className={styles.mobileResumeBtn}
            >
              <Download size={16} />
              <span>DOWNLOAD RESUME (PDF)</span>
            </a>
            <div className={styles.mobileCoords}>
              <span>STATUS: AVAILABLE</span>
              <span>CHITTOOR // 2026</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
