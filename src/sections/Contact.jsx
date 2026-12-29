import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  RiMailLine,
  RiPhoneLine,
  RiLinkedinBoxLine,
  RiInstagramLine,
  RiArrowRightUpLine,
  RiFileCopyLine,
  RiCheckLine,
} from '@remixicon/react';
import SplitText from '../components/SplitText';

const contactLinks = [
  {
    label: 'Email',
    value: 'yasarmalik5689@gmail.com',
    href: 'mailto:yasarmalik5689@gmail.com',
    icon: RiMailLine,
    copyValue: 'yasarmalik5689@gmail.com',
  },
  {
    label: 'Phone / WhatsApp',
    value: '+91 87141 82006',
    href: 'tel:+918714182006',
    icon: RiPhoneLine,
    copyValue: '8714182006',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/yasar-malik-t-22073b184',
    href: 'https://www.linkedin.com/in/yasar-malik-t-22073b184',
    icon: RiLinkedinBoxLine,
    external: true,
  },
  {
    label: 'Instagram',
    value: '@yasermalikk',
    href: 'https://www.instagram.com/yasermalikk?hvrq=d2dyamIzdDh0ejhu&utm_source=qr',
    icon: RiInstagramLine,
    external: true,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-fade',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = (e, value) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:yasarmalik5689@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="Contact"
      ref={sectionRef}
      className="min-h-screen bg-[#0a0a0a] text-white py-28 px-6 selection:bg-white selection:text-black"
    >
      <div className="max-w-5xl mx-auto">
        <p className="contact-fade text-xs uppercase tracking-[0.25em] text-neutral-400 mb-3">
          Contact
        </p>

        <SplitText
          text="GET IN TOUCH"
          tag="h1"
          animateOnMount={true}
          initialDelay={0.1}
          delay={35}
          duration={0.6}
          splitType="chars"
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4"
        />

        <p className="contact-fade text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-12">
          Available for Full-Stack Developer opportunities, freelance web
          builds, and collaborations—based in Kozhikode, Kerala and open to
          relocation.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Links Column */}
          <div className="lg:col-span-6 space-y-3.5">
            {contactLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="contact-fade group flex items-center justify-between p-4 rounded-2xl border border-white/15 bg-white/3 hover:bg-white hover:text-black transition-colors duration-300"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl border border-white/15 group-hover:border-black/20 transition-colors">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 group-hover:text-neutral-600 transition-colors">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-medium truncate mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, item.copyValue)}
                        aria-label={`Copy ${item.label}`}
                        className="p-2 rounded-lg border border-white/15 group-hover:border-black/20 hover:bg-black/10 transition-colors cursor-pointer"
                      >
                        {copied === item.copyValue ? (
                          <RiCheckLine size={16} />
                        ) : (
                          <RiFileCopyLine size={16} />
                        )}
                      </button>
                    )}
                    <RiArrowRightUpLine
                      size={18}
                      className="text-neutral-400 group-hover:text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Quick Message Form */}
          <form
            onSubmit={handleSubmit}
            className="contact-fade lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-white/15 bg-white/3 space-y-4"
          >
            <h2 className="text-lg font-semibold text-white">Send a Message</h2>
            <p className="text-xs text-neutral-400">
              Opens your default email client pre-addressed to{' '}
              <span className="text-neutral-200">yasarmalik5689@gmail.com</span>.
            </p>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about the role or project..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Send Email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
