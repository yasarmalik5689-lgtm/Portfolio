import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import SplitText from '../components/SplitText';
import Contact from '../sections/Contact';

const focusAreas = [
  'Python & Django',
  'React & Vite',
  'MySQL & APIs',
  
];

export function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-fade',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="Home"
      ref={heroRef}
      className="min-h-screen bg-[#0a0a0a] text-white px-6 py-24 flex items-center selection:bg-white selection:text-black"
    >
      <div className="max-w-5xl mx-auto w-full flex flex-col items-start gap-6">
        <p className="hero-fade text-xs uppercase tracking-[0.25em] text-neutral-400">
          Kozhikode, Kerala · Open to Relocation
        </p>

        <SplitText
          text="YASAR MALIK THAZHANCHERY"
          tag="h1"
          animateOnMount={true}
          initialDelay={0.1}
          delay={35}
          duration={0.6}
          splitType="chars"
          className="text-4xl sm:text-6xl md:text-6xl font-bold tracking-tight text-white"
        />

        <h2 className="hero-fade text-xl sm:text-2xl text-neutral-200 font-medium">
          Python Django Full-Stack Developer.
        </h2>

        <p className="hero-fade text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl">
          Building practical web apps with Python, Django, React, and MySQL—backed
          by 2+ years of administrative and office operations at Albirr Schools
          , e-commerce administration at
          Fine Arabia, and an approved Task Manager project from HACA LMS.
        </p>

        <div className="hero-fade flex flex-wrap gap-2 pt-1">
          {focusAreas.map((item) => (
            <span
              key={item}
              className="px-3.5 py-1 rounded-full text-xs sm:text-sm border border-white/15 bg-neutral-900 text-neutral-200"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="hero-fade flex flex-wrap gap-4 pt-3">
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
          >
            Download Resume
          </a>
          <Link
            to="/about"
            className="px-6 py-3 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
          >
            About &amp; Experience
          </Link>
        </div>

        <div className="hero-fade w-full pt-8 mt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Experience
            </p>
            <p className="text-sm text-neutral-200 mt-1">
              2+ yrs Admin &amp; E-Commerce Ops
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Featured Build
            </p>
            
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Availability
            </p>
            <p className="text-sm text-neutral-200 mt-1">
              In India · Relocation Ready
            </p>
          </div>
        </div>
        <Contact/>
      </div>
    </section>
  );
}
