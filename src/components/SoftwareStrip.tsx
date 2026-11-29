import React, { useCallback, useState } from 'react';
import { TECH_ICONS } from './techIcons';
import { TECH_STACK } from '../data/portfolioData';
import { getTechDetail } from '../data/techDetails';
import { TechModal } from './TechModal';
import type { TechModalItem } from './TechModal';

const TOOLS = TECH_STACK.map((label) => {
  const icon = TECH_ICONS.find((i) => i.label.toLowerCase() === label.toLowerCase());
  return { label, color: icon?.color ?? '#ff2a3b', path: icon?.path ?? '', detail: getTechDetail(label) };
});

// Only cards that have details are clickable; the pop-up's arrows move through these.
const CLICKABLE: TechModalItem[] = TOOLS.filter((t): t is typeof t & { detail: NonNullable<typeof t.detail> } => !!t.detail);

export const SoftwareStrip: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);
  const navigate = useCallback((dir: 1 | -1) => {
    setSelected((i) => (i === null ? i : (i + dir + CLICKABLE.length) % CLICKABLE.length));
  }, []);

  return (
    <div className="relative w-full max-w-7xl mt-24 z-10 flex flex-col items-center">
      <div className="red-halo" aria-hidden="true" />
      <span className="relative text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-4">Languages &amp; Tools</span>
      <h3 className="relative text-4xl md:text-6xl font-black tracking-tight uppercase text-white mb-4">MY TECH STACK.</h3>
      <p className="relative mb-12 text-sm text-gray-400">Click any tool to see what it is, why I use it, and its real-world impact.</p>

      <ul className="grid-blur relative flex flex-wrap justify-center gap-4 md:gap-6 list-none p-0 m-0">
        {TOOLS.map((tool) => {
          const idx = CLICKABLE.findIndex((c) => c.label === tool.label);
          const inner = (
            <>
              <svg
                viewBox="0 0 24 24"
                role="img"
                aria-label={tool.label}
                className="shrink-0 w-14 h-14 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-110"
                style={{ fill: tool.color, filter: `drop-shadow(0 0 10px ${tool.color}55)` }}
              >
                {tool.path ? <path d={tool.path} /> : <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">{tool.label.charAt(0).toUpperCase()}</text>}
              </svg>
              <span className="text-xs md:text-sm font-semibold text-gray-400 group-hover:text-gray-100 transition-colors text-center leading-tight whitespace-pre-line">
                {tool.label}
              </span>
            </>
          );
          return (
            <li
              key={tool.label}
              className="matrix-item glass glass-grid-card group relative w-[132px] h-[190px] md:w-[148px] md:h-[216px] xl:w-[152px] xl:h-[224px] rounded-3xl"
            >
              {idx >= 0 ? (
                <button
                  type="button"
                  onClick={() => setSelected(idx)}
                  aria-haspopup="dialog"
                  aria-label={`${tool.label}: open details`}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-2 rounded-3xl cursor-pointer"
                >
                  {inner}
                </button>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-2">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      <TechModal
        tech={selected === null ? null : CLICKABLE[selected]}
        position={(selected ?? 0) + 1}
        total={CLICKABLE.length}
        onClose={close}
        onNavigate={navigate}
      />
    </div>
  );
};