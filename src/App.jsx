import React, { useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './layout/Navbar';
import { Hero } from './components/Hero';
import About from './pages/About';
import SplitText from './components/SplitText';
import Contact from './sections/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const navRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { yPercent: -100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80px',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* 1. First section: full-viewport SplitText intro before Navbar */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#0a0a0a',
          color: '#ffffff',
          padding: '0 20px',
        }}
      >
        <SplitText
          text="YASAR MALIK"
          tag="h1"
          animateOnMount={true}
          initialDelay={0.2}
          delay={45}
          duration={0.7}
          splitType="chars"
          className="text-8xl font-bold "
        />
        <p style={{ marginTop: '16px', tag:'h5' ,opacity: 0.45 }}>Scroll down</p>
      </section>

      {/* 2. Navbar: hidden above viewport until user scrolls into Routes */}
      <div
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          opacity: 0,
        }}
      >
        <Navbar />
      </div>

      {/* 3. Main routes (Hero on "/", About on "/about") */}
      <main ref={contentRef}>
        <Routes>
          <Route path="/Contact" element={<Contact />} />
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
