import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Lightbulb, Target, Globe2, Hammer } from 'lucide-react';
import type { TechDetail } from '../data/techDetails';

export interface TechModalItem {
  label: string;
  color: string;
  path: string;
  detail: TechDetail;
}

interface TechModalProps {
  tech: TechModalItem | null;
  position: number; // 1-based position among clickable cards
  total: number;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
}

const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <section className="glass-chip rounded-2xl p-4 sm:p-5">
    <h4 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff5a6b]">
      {icon}
      {title}
    </h4>
    <p className="text-sm leading-relaxed text-gray-100 sm:text-[15px]">{children}</p>
  </section>
);

export const TechModal: React.FC<TechModalProps> = ({ tech, position, total, onClose, onNavigate }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastTech = useRef<TechModalItem | null>(null);
  if (tech) lastTech.current = tech;
  const shown = tech ?? lastTech.current; // keeps content visible while the close animation plays
  const isOpen = tech !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose, onNavigate]);

  // Start each tech at the top of the scrollable body
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [tech?.label]);

  return (
    <AnimatePresence>
      {tech && shown && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-2xl"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${shown.label} details`}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25 }}
            className="glass glass-strong relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-[#ff334b]/35 shadow-2xl shadow-red-950/50"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="glass-chip-red shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white">{shown.detail.category}</span>
                <span className="text-xs font-semibold text-gray-400">
                  {position} / {total}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => onNavigate(-1)} aria-label="Previous technology" className="glass-chip rounded-full p-2 text-gray-100 hover:text-white">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => onNavigate(1)} aria-label="Next technology" className="glass-chip rounded-full p-2 text-gray-100 hover:text-white">
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="glass-chip rounded-full p-2 text-gray-200 hover:bg-red-600/60 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body (re-keyed so it fades each time you move to another tech) */}
            <div ref={bodyRef} className="overflow-y-auto overscroll-contain">
              <motion.div
                key={shown.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-7"
              >
                <div className="flex items-center gap-5">
                  <div
                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-black/30 sm:h-28 sm:w-28"
                    style={{ boxShadow: `0 0 48px ${shown.color}33, inset 0 0 24px ${shown.color}14` }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      role="img"
                      aria-label={shown.label}
                      className="h-14 w-14 sm:h-16 sm:w-16"
                      style={{ fill: shown.color, filter: `drop-shadow(0 0 12px ${shown.color}88)` }}
                    >
                      {shown.path ? <path d={shown.path} /> : <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">{shown.label.charAt(0).toUpperCase()}</text>}
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">{shown.label}</h3>
                    <p className="mt-1.5 text-sm font-medium text-gray-300 sm:text-base">{shown.detail.tagline}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3.5">
                  <Section icon={<Lightbulb className="h-4 w-4" />} title="What it is">{shown.detail.what}</Section>
                  <Section icon={<Target className="h-4 w-4" />} title="Why it's used">{shown.detail.why}</Section>
                  <Section icon={<Globe2 className="h-4 w-4" />} title="Real-world use & impact">{shown.detail.impact}</Section>
                  {shown.detail.inMyWork && (
                    <section className="glass-red rounded-2xl p-4 sm:p-5">
                      <h4 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                        <Hammer className="h-4 w-4" />
                        In my work
                      </h4>
                      <p className="text-sm leading-relaxed text-white sm:text-[15px]">{shown.detail.inMyWork}</p>
                    </section>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};