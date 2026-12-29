import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

const experience = [
  {
    index: '01',
    period: 'Albirr Schools',
    role: 'Administrative & Office Operations',
    detail:
      'Over two years managing digital records, workflows, and daily operations—including implementing GatePass by Visity smart reception software for the ALBiRR Schools Administrative Office.',
  },
  {
    index: '02',
    period: 'Fine Arabia',
    role: 'E-Commerce Operations & Administration',
    detail:
      'Handled operational coordination, catalog administration, and structured digital commerce workflows.',
  },

];

const stack = [
  'HTML',
  'CSS',
  'Tailwind CSS',
  'JavaScript',
  'React',
  'Python',
  'Django',
  'MySQL',

];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for text and cards
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Horizontal divider line draw
      gsap.from('.about-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-line',
          start: 'top 88%',
          once: true,
        },
      });

      // Tech pill pop-in
      gsap.from('.about-pill', {
        y: 14,
        opacity: 0,
        scale: 0.95,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-stack',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#0a0a0a] text-white py-28 px-6 selection:bg-white selection:text-black"
    >
      <div className="max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p className="about-reveal text-xs uppercase tracking-[0.25em] text-neutral-400 mb-3">
          About Me
        </p>


        <SplitText
          text="YASAR MALIK THAZHANCHERY"
          tag="h1"
          animateOnMount={true}
          initialDelay={0.1}
          delay={28}
          duration={0.65}
          splitType="chars"
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
        />

        <div className="about-line h-px w-full bg-white/15 mb-10" />


        <div className="space-y-5 text-neutral-300 text-base md:text-lg leading-relaxed max-w-3xl font-light">
          <p className="about-reveal">
            Hi, I'm <span className="text-white font-medium">Yasar Malik</span>!
            I'm an aspiring Full-Stack Developer passionate about building
            modern, user-friendly web applications and exploring how technology
            solves real-world problems. My current focus is turning ideas into
            reliable products with JavaScript, React, and backend systems.
          </p>

          <p className="about-reveal">
            My background includes over two years of administrative and office
            operations experience at{' '}
            <span className="text-white font-medium">Albirr Schools</span>—covering
            digital records, data management, and rolling out{' '}
            <span className="text-white font-medium">GatePass by Visity</span>{' '}
            smart reception software—alongside e-commerce operations and
            administration at{' '}
            <span className="text-white font-medium">Fine Arabia</span>. That
            operational grounding shapes how I structure interfaces, edge cases,
            and workflows.
          </p>

          <p className="about-reveal">
            I'm expanding my technical stack through hands-on builds and
            training on the{' '}
            <span className="text-white font-medium">
              Haris & Co Academy (HACA LMS)
            </span>{' '}
            platform, where I completed coursework and shipped an approved Task
            Manager project. I work across HTML, CSS, JavaScript, React, Python,
            Django, and MySQL.
          </p>

          <p className="about-reveal">
            I'm looking for Full-Stack Developer roles where I can ship
            meaningful software, collaborate closely with engineering teams, and
            grow professionally—open to relocation and opportunities beyond
            Kerala.
          </p>
        </div>

        {/* gridexperience */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {experience.map((item) => (
            <article
              key={item.period}
              className="about-reveal group relative border border-white/15 rounded-2xl p-6 bg-white/[0.02] hover:bg-white hover:text-black transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 group-hover:text-neutral-600 transition-colors">
                  {item.period}
                </span>
                <span className="text-xs font-mono text-neutral-500 group-hover:text-neutral-800 transition-colors">
                  {item.index}
                </span>
              </div>

              <h2 className="font-semibold text-lg text-white group-hover:text-black mb-2 transition-colors">
                {item.role}
              </h2>

              <p className="text-sm leading-relaxed text-neutral-400 group-hover:text-neutral-700 transition-colors">
                {item.detail}
              </p>
            </article>
          ))}
        </div>


        <div className="about-stack mt-14">
          <h2 className="about-reveal text-xs uppercase tracking-[0.22em] text-neutral-400 mb-4">
            Technologies & Tools
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {stack.map((tech) => (
              <span
                key={tech}
                className="about-pill px-4 py-1.5 rounded-full text-sm border border-white/20 text-neutral-200 bg-white/[0.03] hover:bg-white hover:text-black hover:border-white transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>


        <div className="about-reveal mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
