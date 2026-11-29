import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { GraduationCap } from 'lucide-react';
import { SITE, ABOUT, EDUCATION } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Static portrait frame: fixed in place (no strings, no swinging)
export const HangingPhoto: React.FC = () => (
  <div className="relative flex flex-col items-center" data-no-ripple={true}>
    <div className="hang-frame glow-frame">
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-black/40 ring-1 ring-white/15">
        <img
          src={ABOUT.portrait}
          alt={ABOUT.portraitAlt}
          draggable={false}
          className="w-full h-full object-cover object-top select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
        <div className="hang-glare" aria-hidden="true" />
        <div className="absolute bottom-3 left-3 right-3 text-center">
          <span className="text-white text-base md:text-xl font-black uppercase tracking-wider block">{SITE.name}</span>
          <span className="text-red-400 text-xs md:text-sm uppercase font-bold tracking-widest">{ABOUT.portraitCaption}</span>
        </div>
      </div>
    </div>
  </div>
);

const STACK = ABOUT.technologies;

const FOCUS = ABOUT.focus;

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const photoCardRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const ringARef = useRef<HTMLSpanElement>(null);
  const ringBRef = useRef<HTMLSpanElement>(null);
  const sweepRef = useRef<HTMLSpanElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(headRef.current, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
        .fromTo(bioRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .fromTo(
          stackRef.current?.children || [],
          { scale: 0.7, opacity: 0, y: 15 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'back.out(1.5)' },
          '-=0.6'
        );


      // ✨ Portrait reveal: materialises out of light - blur-to-sharp, glow flash, rings and a light sweep
      const card = photoCardRef.current;
      if (card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap
          .timeline({
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
          })
          .fromTo(
            card,
            { opacity: 0, scale: 0.7, filter: 'blur(22px) brightness(3.5) saturate(1.6)' },
            {
              opacity: 1,
              scale: 1,
              filter: 'blur(0px) brightness(1) saturate(1)',
              duration: 1.3,
              ease: 'power3.out',
              onComplete: () => gsap.set(card, { clearProps: 'filter,transform' }),
            },
            0
          )
          .fromTo(
            [ringARef.current, ringBRef.current],
            { scale: 0.35, opacity: 0.95 },
            { scale: 2.6, opacity: 0, duration: 1.4, ease: 'power2.out', stagger: 0.22 },
            0.1
          )
          .fromTo(
            sweepRef.current,
            { xPercent: -120, opacity: 0.9 },
            { xPercent: 220, opacity: 0, duration: 1.1, ease: 'power2.inOut' },
            0.7
          );
      }

      // Education cards rise in one after another
      const edu = eduRef.current;
      if (edu && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          edu.children,
          { opacity: 0, y: 40, filter: 'blur(10px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: { trigger: edu, start: 'top 92%', toggleActions: 'play none none reverse' },
            onComplete: () => gsap.set(edu.children, { clearProps: 'filter,transform' }),
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-24 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Row 1: heading */}
        <div className="lg:col-span-12 flex flex-col gap-2 -mb-4 lg:-mb-6">
          <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em]">
            {ABOUT.eyebrow}
          </span>
          <h2
            ref={headRef}
            className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight uppercase text-white"
          >
            ABOUT ME.
          </h2>
          <div className="w-24 h-1.5 bg-[#a31515] rounded-full mt-2" />
        </div>

        {/* Row 2, left: bio card (top edge lines up with the portrait) */}
          <div className="relative lg:col-span-7">
            <div className="red-halo" aria-hidden="true" />
            <div className="glass glass-panel-card relative rounded-3xl p-5 md:p-12 flex flex-col gap-5 md:gap-8">
              <div ref={bioRef} className="flex flex-col gap-4 md:gap-5">
                {ABOUT.paragraphs.map((text, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'text-gray-200 text-base md:text-2xl leading-relaxed font-medium'
                        : 'text-gray-400 text-base md:text-xl leading-relaxed'
                    }
                  >
                    {text}
                  </p>
                ))}
              </div>

              <div>
                <h3 className="text-xs md:text-base font-bold uppercase tracking-wider text-gray-500 mb-3 md:mb-4">
                  Technologies
                </h3>
                <div ref={stackRef} className="flex flex-wrap gap-2 md:gap-3">
                  {STACK.map((tool) => (
                    <span
                      key={tool}
                      className="tech-pill glass-chip px-3.5 py-1.5 text-xs md:px-5 md:py-2.5 md:text-lg font-bold text-gray-200 rounded-full cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs md:text-base font-bold uppercase tracking-wider text-gray-500 mb-3 md:mb-4">
                  Areas of Focus
                </h3>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {FOCUS.map((f) => (
                    <span
                      key={f}
                      className="px-3.5 py-1.5 text-xs md:px-4 md:py-2 md:text-base font-semibold text-red-300 rounded-full ring-1 ring-red-500/30 bg-[#a31515]/10"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        {/* Row 2, right: portrait + education, starting level with the bio card */}
        <div className="lg:col-span-5 flex flex-col items-center gap-8">
          <div ref={photoCardRef} data-photo-reveal={true} className="relative flex flex-col items-center pointer-events-auto">
            <span
              ref={ringARef}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[58%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ff2a3b] opacity-0"
              style={{ boxShadow: '0 0 40px #ff2a3b99, inset 0 0 40px #ff2a3b55' }}
            />
            <span
              ref={ringBRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[58%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 opacity-0"
            />
            <HangingPhoto />
            <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]" aria-hidden="true">
              <span
                ref={sweepRef}
                className="absolute -inset-y-4 left-0 w-1/3 -skew-x-12 opacity-0"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)' }}
              />
            </span>
          </div>

          {/* Education */}
          <div className="w-[18rem] sm:w-[20rem] md:w-[26rem]">
            <h3 className="mb-4 flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#ff5a6b]">
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5" />
              Education
            </h3>
            <div ref={eduRef} className="relative flex flex-col gap-4">
              <span className="pointer-events-none absolute bottom-6 left-[9px] top-6 w-px bg-gradient-to-b from-[#ff2a3b] to-[#ff2a3b]/10" aria-hidden="true" />
              {EDUCATION.map((e) => (
                <div key={e.school} className="relative pl-8">
                  <span className="absolute left-0 top-5 h-[19px] w-[19px] rounded-full border-2 border-[#ff2a3b] bg-[#07070a] shadow-[0_0_12px_#ff2a3b99]" aria-hidden="true" />
                  <div className="glass glass-chip rounded-2xl p-4 md:p-5">
                    <p className="text-sm md:text-base font-bold leading-snug text-white">{e.school}</p>
                    <p className="mt-1 text-xs md:text-sm font-semibold text-red-300">{e.course}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-gray-300 ring-1 ring-white/10">{e.years}</span>
                      <span className="rounded-full bg-[#a31515]/20 px-3 py-1 text-xs font-bold text-red-200 ring-1 ring-red-500/30">{e.score}</span>
                    </div>
                    <p className="mt-2 text-xs text-gray-500">{e.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};