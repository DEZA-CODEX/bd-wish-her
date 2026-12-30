import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { FloatingPetals } from '../shared/FloatingPetals';

interface BirthdayRevealProps {
  headline: string;
  subtitle: string;
  mainMessage: string;
  wifeName: string;
  onExploreMemories: () => void;
}

export const BirthdayReveal: React.FC<BirthdayRevealProps> = ({
  headline,
  subtitle,
  mainMessage,
  wifeName,
  onExploreMemories,
}) => {
  return (
    <section
      id="reveal"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20 text-center"
    >
      {/* Subtle romantic rose light aura behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(162, 24, 68, 0.24) 0%, rgba(28, 6, 14, 0.14) 48%, rgba(8, 3, 5, 0.72) 100%)',
        }}
      />
      <FloatingPetals count={14} className="absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-4 text-xs tracking-[0.26em] text-[#e4c38e] uppercase"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#e4c38e]/70" />
          <span>For {wifeName}</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#e4c38e]/70" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance font-serif text-5xl leading-[1.06] font-semibold tracking-tight text-[#faf3f0] sm:text-7xl lg:text-[5.5rem]"
          style={{ textShadow: '0 10px 42px rgba(0, 0, 0, 0.82), 0 0 40px rgba(217, 87, 126, 0.25)' }}
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-script text-3xl text-[#f6ced9] sm:text-5xl"
          style={{ textShadow: '0 4px 26px rgba(138, 18, 56, 0.6)' }}
        >
          {subtitle}
        </motion.p>

        {/* Champagne hairline divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="my-8 h-px w-36 bg-gradient-to-r from-transparent via-[#e4c38e]/75 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-balance font-serif text-lg leading-relaxed italic text-[#f1dde2]/92 sm:text-2xl"
        >
          &ldquo;{mainMessage}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.96, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
        >
          <button
            type="button"
            onClick={onExploreMemories}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#e4c38e]/45 bg-[#2a0814]/75 px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#faf3f0] uppercase transition-all duration-250 hover:border-[#f6ced9]/80 hover:bg-[#490d24]/85 whitespace-nowrap"
          >
            <span>Begin Our Journey</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#e4c38e]" aria-hidden="true" />
          </button>
          <a
            href="#recap"
            className="border-b border-[#e4c38e]/40 pb-1 text-xs font-medium tracking-[0.16em] text-[#f2dfb8] uppercase transition-colors hover:border-[#f6ced9] hover:text-[#faf3f0] whitespace-nowrap"
          >
            Watch Memory Film
          </a>
        </motion.div>
      </div>
    </section>
  );
};
