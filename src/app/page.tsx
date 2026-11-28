'use client';

import React, { useState } from 'react';
import Preloader from '@/components/common/Preloader';
import Navbar from '@/components/common/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Achievements from '@/components/sections/Achievements';
import WhatsNext from '@/components/sections/WhatsNext';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/common/Footer';

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}

      <Navbar />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <WhatsNext />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
