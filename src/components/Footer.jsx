import React from 'react';
import { Link } from 'react-router-dom';
import {
  RiMailLine,
  RiPhoneLine,
  RiLinkedinBoxLine,
  RiInstagramLine,
} from '@remixicon/react';
import { RiGithubLine } from 'react-icons/ri';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/Projects' },
  { label: 'Contact', to: '/Contact' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-white/15 px-6 py-12 selection:bg-white selection:text-black">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-2 max-w-sm">
            <p className="text-lg font-bold tracking-wide">
              YASAR <span className="text-neutral-400">MALIK</span>
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Python Django Full-Stack Developer &amp; operations builder based
              in Kozhikode, Kerala. Open to relocation.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-neutral-300 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:yasarmalik5689@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-full border border-white/15 text-neutral-200 hover:bg-white hover:text-black transition-colors"
            >
              <RiMailLine size={18} />
            </a>
            <a
              href="tel:+918714182006"
              aria-label="Phone"
              className="p-2.5 rounded-full border border-white/15 text-neutral-200 hover:bg-white hover:text-black transition-colors"
            >
              <RiPhoneLine size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/yasar-malik-t-22073b184"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full border border-white/15 text-neutral-200 hover:bg-white hover:text-black transition-colors"
            >
              <RiLinkedinBoxLine size={18} />
            </a>
            <a
              href="https://www.instagram.com/yasermalikk?hvrq=d2dyamIzdDh0ejhu&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full border border-white/15 text-neutral-200 hover:bg-white hover:text-black transition-colors"
            >
              <RiInstagramLine size={18} />
            </a>
            <a
            // href="https://www.instagram.com/yasermalikk?hvrq=d2dyamIzdDh0ejhu&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full border border-white/15 text-neutral-200 hover:bg-white hover:text-black transition-colors"
            ><RiGithubLine size={18}/>
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-neutral-500">
          <p>&copy; {year} Yasar Malik Thazhanchery. All rights reserved.</p>
          <p>yasarmalik5689@gmail.com &middot; +91 87141 82006</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
