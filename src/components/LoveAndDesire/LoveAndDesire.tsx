import React from 'react';
import { motion } from 'framer-motion';
import type { LoveThemeItem } from '../../types/content';
import { FloatingPetals } from '../shared/FloatingPetals';

interface LoveAndDesireProps {
  themes: LoveThemeItem[];
}

export const LoveAndDesire: React.FC<LoveAndDesireProps> = ({ themes }) => {
  return (
    <section
      id="desire"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#0b0306] via-[#260713] to-[#080305] px-6 py-24 sm:px-10 sm:py-32"
    >
      <FloatingPetals count={10} className="absolute inset-0 z-0 opacity-75" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[480px] w-[480px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #b01e4a 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
            06 · Love, Admiration & Desire
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
            Every Way My Heart Belongs to You
          </h2>
          <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#e4c38e]/70 to-transparent" />
        </div>

        <div className="divide-y divide-[#e4c38e]/16">
          {themes.map((theme, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`group grid grid-cols-1 items-center gap-6 py-12 md:grid-cols-12 md:py-16 ${
                  isEven ? '' : 'md:text-right'
                }`}
              >
                <div
                  className={`md:col-span-4 ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <p className="tabular-nums text-xs tracking-[0.24em] text-[#e4c38e]/80 uppercase">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-script text-5xl text-[#f6ced9] sm:text-6xl">
                    {theme.label}
                  </h3>
                </div>

                <div
                  className={`md:col-span-8 ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <p className="text-balance font-serif text-2xl leading-snug text-[#faf3f0] sm:text-4xl">
                    &ldquo;{theme.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#cbb9be] sm:text-base">
                    {theme.whisper}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
