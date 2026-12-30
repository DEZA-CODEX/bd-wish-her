import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';

interface IntroSceneProps {
  introLineOne: string;
  introLineTwo: string;
  isOpened: boolean;
  onOpenSurprise: () => void;
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  introLineOne,
  introLineTwo,
  isOpened,
  onOpenSurprise,
}) => {
  const [showSecondLine, setShowSecondLine] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setShowSecondLine(true), 1200);
    const t2 = window.setTimeout(() => setShowButton(true), 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (isOpened) return null;

  return (
    <section
      id="intro"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-between px-6 py-14 text-center sm:py-20"
    >
      {/* Top quiet dedication */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs tracking-[0.26em] text-[#e4c38e]/85 uppercase"
      >
        A Private Birthday Dedication
      </motion.div>

      {/* Center poetic framing positioned carefully around the 3D floating heart */}
      <div className="my-auto flex w-full max-w-3xl flex-col items-center justify-end pt-44 sm:pt-56">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance font-serif text-2xl leading-relaxed font-normal text-[#faf3f0]/95 sm:text-4xl"
          style={{ textShadow: '0 6px 28px rgba(0, 0, 0, 0.85)' }}
        >
          {introLineOne}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={showSecondLine ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-script text-4xl text-[#f6ced9] sm:text-5xl"
          style={{ textShadow: '0 4px 24px rgba(176, 26, 72, 0.55)' }}
        >
          {introLineTwo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={showButton ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onOpenSurprise}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#e4c38e]/55 bg-[#2d0715]/80 px-9 py-4 text-sm font-medium tracking-[0.12em] text-[#faf3f0] uppercase transition-all duration-300 hover:scale-[1.03] hover:border-[#f6ced9]/80 hover:bg-[#490d24]/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e] whitespace-nowrap"
            style={{
              boxShadow:
                '0 18px 46px -12px rgba(217, 87, 126, 0.52), inset 0 1px 0 rgba(255, 240, 244, 0.2)',
            }}
          >
            <span className="relative z-10">Open Your Surprise</span>
            <Heart
              className="relative z-10 h-4 w-4 fill-[#eb8aa6] text-[#eb8aa6] transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom whisper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.72 }}
        transition={{ delay: 2.3, duration: 1.0 }}
        className="flex flex-col items-center gap-1.5 text-[11px] tracking-[0.18em] text-[#cbb9be] uppercase"
      >
        <span>Sound unlocks gently when opened</span>
        <ChevronDown className="h-3.5 w-3.5 text-[#e4c38e]/70" aria-hidden="true" />
      </motion.div>
    </section>
  );
};
