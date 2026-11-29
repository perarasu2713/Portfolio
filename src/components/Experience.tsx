import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, CalendarDays, MapPin, Check } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

/**
 * Experience timeline.
 * Reveal: a glowing line DRAWS itself as you scroll; each card is "scanned" into view by a red
 * light bar that wipes outward from the line, then the details light up one by one.
 * (Projects = 3D scroll scene, Certificates = burst from centre, About = materialise.)
 */
export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();

    const build = (desktop: boolean) => {
      // Heading
      gsap.fromTo(
        headRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: headRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        }
      );

      // The line draws with the scroll
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: listRef.current, start: 'top 70%', end: 'bottom 65%', scrub: 0.6 },
        }
      );

      const items = gsap.utils.toArray<HTMLElement>('.exp-item', listRef.current);
      items.forEach((item, i) => {
        const card = item.querySelector<HTMLElement>('.exp-card');
        const scan = item.querySelector<HTMLElement>('.exp-scan');
        const node = item.querySelector<HTMLElement>('.exp-node');
        const ring = item.querySelector<HTMLElement>('.exp-ring');
        const link = item.querySelector<HTMLElement>('.exp-link');
        const bits = item.querySelectorAll<HTMLElement>('.exp-bit');
        const chips = item.querySelectorAll<HTMLElement>('.exp-chip');
        if (!card) return;

        // Cards on the left wipe in from their right edge (the line side); everything else from the left edge
        const fromRight = desktop && i % 2 === 0;
        const hidden = fromRight ? 'inset(0% 0% 0% 100% round 24px)' : 'inset(0% 100% 0% 0% round 24px)';
        const shown = 'inset(0% 0% 0% 0% round 24px)';
        const dir = fromRight ? -1 : 1;

        const tl = gsap.timeline({
          scrollTrigger: { trigger: item, start: 'top 78%', toggleActions: 'play none none reverse' },
        });

        tl.fromTo(node, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 0)
          .fromTo(ring, { scale: 0.6, opacity: 0.9 }, { scale: 3.2, opacity: 0, duration: 1, ease: 'power2.out' }, 0.05)
          .fromTo(link, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power2.out' }, 0.15)
          .fromTo(
            card,
            { clipPath: hidden, x: 50 * dir, opacity: 0.2, filter: 'blur(8px)' },
            {
              clipPath: shown,
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1.1,
              ease: 'power3.out',
              onComplete: () => gsap.set(card, { clearProps: 'clipPath,filter,transform' }),
            },
            0.3
          )
          // the light bar rides the wipe edge across the card, then fades
          .fromTo(
            scan,
            { left: fromRight ? '100%' : '0%', opacity: 1 },
            { left: fromRight ? '0%' : '100%', duration: 1.1, ease: 'power3.out' },
            0.3
          )
          .to(scan, { opacity: 0, duration: 0.3 }, 1.2)
          .fromTo(bits, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 0.7)
          .fromTo(chips, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(2)' }, 1.1);
      });
    };

    mm.add('(min-width: 1024px)', () => build(true));
    mm.add('(max-width: 1023px)', () => build(false));

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-24 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-12 relative z-10">
        <div ref={headRef} className="flex flex-col gap-2 mb-14 md:mb-20">
          <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em]">Where I've Worked</span>
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight uppercase text-white">EXPERIENCE.</h2>
          <div className="w-24 h-1.5 bg-[#a31515] rounded-full mt-2" />
        </div>

        <div ref={listRef} className="relative">
          {/* the timeline line: faint track + glowing progress that draws on scroll */}
          <div aria-hidden="true" className="absolute left-[15px] lg:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10" />
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute left-[15px] lg:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#ff2a3b] to-[#a31515]"
            style={{ boxShadow: '0 0 14px #ff2a3b, 0 0 32px #ff2a3b66' }}
          />

          {EXPERIENCE.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <div key={e.id} className="exp-item relative pl-12 lg:pl-0 pb-12 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-24">
                {/* node on the line */}
                <div aria-hidden="true" className="absolute left-[15px] lg:left-1/2 top-9 -translate-x-1/2 -translate-y-1/2">
                  <span className="exp-ring absolute inset-0 rounded-full border-2 border-[#ff2a3b] opacity-0" />
                  <span
                    className="exp-node block h-4 w-4 rounded-full bg-[#ff2a3b] ring-4 ring-[#07070a]"
                    style={{ boxShadow: '0 0 16px #ff2a3b, 0 0 36px #ff2a3b88' }}
                  />
                </div>
                {/* short connector from the line to the card */}
                <span
                  aria-hidden="true"
                  className={`exp-link hidden lg:block absolute top-9 h-px w-12 -translate-y-1/2 bg-gradient-to-r ${
                    left ? 'right-1/2 origin-right from-transparent to-[#ff2a3b]' : 'left-1/2 origin-left from-[#ff2a3b] to-transparent'
                  }`}
                />
                <span aria-hidden="true" className="exp-link lg:hidden absolute left-[15px] top-9 h-px w-8 origin-left -translate-y-1/2 bg-gradient-to-r from-[#ff2a3b] to-transparent" />

                <article
                  className={`exp-card glass glass-panel-card relative rounded-3xl p-6 md:p-8 overflow-hidden ${
                    left ? 'lg:col-start-1' : 'lg:col-start-2'
                  }`}
                >
                  {/* light bar that scans the card into view */}
                  <span
                    aria-hidden="true"
                    className="exp-scan pointer-events-none absolute -top-2 -bottom-2 z-20 w-[3px] opacity-0"
                    style={{ background: 'linear-gradient(180deg, transparent, #ff2a3b, #fff, #ff2a3b, transparent)', boxShadow: '0 0 24px 6px #ff2a3b99' }}
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute right-5 top-3 text-7xl font-black text-white/[0.04]">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="exp-bit flex flex-wrap items-center gap-2.5">
                    <span className="glass-chip-red rounded-full px-3 py-1 text-xs font-bold text-white">{e.type}</span>
                    <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-gray-200">
                      <CalendarDays className="h-3.5 w-3.5 text-red-400" />
                      {e.period}
                    </span>
                    {e.location && (
                      <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-gray-200">
                        <MapPin className="h-3.5 w-3.5 text-red-400" />
                        {e.location}
                      </span>
                    )}
                  </div>

                  <h3 className="exp-bit mt-5 text-2xl md:text-3xl font-black leading-tight text-white">{e.role}</h3>
                  <p className="exp-bit mt-2 flex items-center gap-2 text-base md:text-lg font-semibold text-red-300">
                    <Briefcase className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
                    {e.company}
                  </p>

                  <ul className="mt-5 flex flex-col gap-3">
                    {e.points.map((p) => (
                      <li key={p} className="exp-bit flex gap-3 text-sm md:text-base leading-relaxed text-gray-300">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#ff2a3b]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2 list-none p-0">
                    {e.skills.map((s) => (
                      <li key={s} className="exp-chip rounded-full px-3 py-1 text-xs md:text-sm font-semibold text-red-300 ring-1 ring-red-500/30 bg-[#a31515]/10">
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};