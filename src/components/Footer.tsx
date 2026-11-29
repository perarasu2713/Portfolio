import React from 'react';
import { SITE, SOCIALS, RESUME } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="glass-bar w-full text-white pt-16 pb-9 px-6 md:px-12 border-t border-white/5">
      <div className="mx-auto w-full max-w-[84rem]">
        {/* Row 1: brand | page links | social + resume — three balanced columns */}
        <div className="grid grid-cols-1 items-center justify-items-center gap-10 xl:grid-cols-[1fr_auto_1fr] xl:gap-10">
          {/* Brand (left) */}
          <div className="flex flex-col items-center xl:items-start gap-2 xl:justify-self-start">
            <a href="/" className="text-4xl font-black tracking-tight uppercase flex items-center">
              <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">{SITE.name.charAt(0)}</span>
              <span>{SITE.name.slice(1)}.</span>
            </a>
            <p className="text-xs text-gray-400 font-mono tracking-widest uppercase">{SITE.role}</p>
          </div>

          {/* Page links (centre) */}
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-[13px] text-gray-300 uppercase tracking-widest font-bold">
            {FOOTER_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-red-500 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Social + resume (right): GitHub and LinkedIn side by side, Resume straight below at the same width */}
          <div className="flex flex-col items-stretch gap-3.5 xl:justify-self-end">
            <div className="flex items-center justify-center gap-3.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-chip flex-1 px-7 py-3.5 rounded-full text-center text-sm font-bold uppercase tracking-wider text-gray-200 hover:text-white transition-all hover:scale-105"
                >
                  {social.label}
                </a>
              ))}
            </div>
            <a
              href={RESUME.url}
              download={RESUME.fileName}
              className="glass-red px-7 py-3.5 rounded-full text-center text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Row 2: divider + copyright, centred */}
        <div className="mt-12 border-t border-white/10 pt-7 text-center text-xs text-gray-400 font-mono uppercase tracking-wider">
          &copy; {CURRENT_YEAR} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};