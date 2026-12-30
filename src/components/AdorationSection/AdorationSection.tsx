import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { AdorationReason } from '../../types/content';
import { audioEngine } from '../../utils/audioEngine';

interface AdorationSectionProps {
  reasons: AdorationReason[];
}

const HeartGemEmblem: React.FC<{ active: boolean; index: number }> = ({ active, index }) => {
  const hueStops = [
    ['#ff9eb8', '#b81d48', '#560921'],
    ['#f5c2d1', '#9d1740', '#48071b'],
    ['#f7d9aa', '#c24168', '#5c0c27'],
    ['#ff87a8', '#a81c44', '#4d081d'],
  ];
  const [c1, c2, c3] = hueStops[index % hueStops.length];
  const gradId = `heart-gem-${index}`;

  return (
    <div
      className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 ${
        active ? 'scale-110' : 'group-hover:scale-105'
      }`}
      style={{
        background: active
          ? 'radial-gradient(circle, rgba(217, 87, 126, 0.34), rgba(62, 11, 29, 0.5))'
          : 'radial-gradient(circle, rgba(162, 24, 68, 0.2), rgba(28, 6, 14, 0.45))',
        boxShadow: active ? '0 0 28px rgba(217, 87, 126, 0.4)' : 'none',
      }}
    >
      <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
        <defs>
          <radialGradient id={gradId} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="52%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </radialGradient>
        </defs>
        <path
          d="M20 33.5C19.2 33 6 24.4 6 14.8C6 9.8 9.8 6.5 14.2 6.5C17 6.5 19.2 8 20 9.9C20.8 8 23 6.5 25.8 6.5C30.2 6.5 34 9.8 34 14.8C34 24.4 20.8 33 20 33.5Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255, 224, 232, 0.45)"
          strokeWidth="0.9"
        />
        <ellipse cx="14.2" cy="12.5" rx="2.6" ry="1.3" fill="rgba(255,255,255,0.5)" transform="rotate(-24 14.2 12.5)" />
      </svg>
    </div>
  );
};

export const AdorationSection: React.FC<AdorationSectionProps> = ({ reasons }) => {
  const [revealedIds, setRevealedIds] = useState<string[]>([reasons[0]?.id || '']);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      audioEngine.playShimmerChime();
      return [...prev, id];
    });
  };

  const revealAll = () => {
    if (revealedIds.length === reasons.length) {
      setRevealedIds([]);
    } else {
      audioEngine.playShimmerChime();
      setRevealedIds(reasons.map((r) => r.id));
    }
  };

  return (
    <section
      id="adoration"
      className="relative z-10 w-full bg-gradient-to-b from-[#0a0306] via-[#15040b] to-[#0b0306] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
              05 · Why You Are Special
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
              Reasons Why I Adore You...
            </h2>
            <p className="mt-3 text-sm text-[#cbb9be] sm:text-base">
              Tap each sculpted heart to reveal what makes my heart choose you every single day.
            </p>
          </div>
          <button
            type="button"
            onClick={revealAll}
            className="inline-flex cursor-pointer items-center gap-2 border-b border-[#e4c38e]/45 pb-1 text-xs font-medium tracking-[0.14em] text-[#f2dfb8] uppercase transition-colors hover:border-[#f6ced9] hover:text-[#faf3f0] whitespace-nowrap shrink-0"
          >
            <Heart className="h-3.5 w-3.5 text-[#eb8aa6]" aria-hidden="true" />
            <span>{revealedIds.length === reasons.length ? 'Hide Messages' : 'Reveal All'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const isRevealed = revealedIds.includes(reason.id);

            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-romantic glass-romantic-hover group relative flex min-h-[210px] flex-col rounded-xl p-6 ${
                  isRevealed ? 'border-[#eb8aa6]/45' : ''
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleReveal(reason.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleReveal(reason.id);
                    }
                  }}
                  className="flex flex-1 cursor-pointer flex-col focus-visible:outline-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <HeartGemEmblem active={isRevealed} index={index} />
                    <span className="tabular-nums text-[11px] tracking-[0.16em] text-[#e4c38e]/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-[#faf3f0]">
                    {reason.title}
                  </h3>

                  <div className="mt-3 flex-1">
                    <AnimatePresence mode="wait">
                      {isRevealed ? (
                        <motion.p
                          key="revealed"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.35 }}
                          className="text-sm leading-relaxed text-[#e8d5da]"
                        >
                          {reason.message}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="prompt"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-xs italic tracking-wide text-[#d4a3b3]/80"
                        >
                          Tap to unveil my message...
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#e4c38e]/12 pt-3 text-[11px] text-[#cbb9be]/75">
                  {isRevealed ? 'Tap card to fold' : 'Sealed with love'}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
