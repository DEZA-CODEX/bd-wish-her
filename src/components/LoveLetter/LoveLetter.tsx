import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

interface LoveLetterProps {
  heading: string;
  greeting: string;
  body: string;
  closing: string;
  signature: string;
}

const RoseCornerSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M12 108C14 68 38 38 82 22M12 108C34 86 64 76 106 72"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.4"
    />
    <path
      d="M44 48C34 38 36 22 48 18C60 14 70 26 62 38C56 46 42 46 38 38C34 30 42 22 50 26C56 29 54 36 48 35"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeOpacity="0.58"
    />
    <path
      d="M62 38C74 34 86 42 82 54C78 66 62 66 56 54"
      stroke="currentColor"
      strokeWidth="0.85"
      strokeOpacity="0.45"
    />
    <path
      d="M36 58C22 58 14 48 20 38C26 28 38 34 40 46"
      stroke="currentColor"
      strokeWidth="0.85"
      strokeOpacity="0.4"
    />
  </svg>
);

export const LoveLetter: React.FC<LoveLetterProps> = ({
  heading,
  greeting,
  body,
  closing,
  signature,
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [endReached, setEndReached] = useState(false);

  const paragraphs = body.split(/\n{2,}/);

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*[\s\S]*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={i} className="font-semibold text-[#5a0d26]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    audioEngine.playShimmerChime();
  };

  return (
    <section
      id="letter"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#0b0306] via-[#220611] to-[#0a0306] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 87, 126, 0.36) 0%, rgba(110, 21, 50, 0.2) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
            04 · From My Heart
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
            {heading}
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -18 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-lg"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-[#e4c38e]/32 bg-gradient-to-br from-[#3a0b1d] via-[#260612] to-[#17040b] px-8 py-16 text-center shadow-[0_36px_80px_-20px_rgba(0,0,0,0.88)] transition-all duration-350 hover:border-[#f6ced9]/55 hover:shadow-[0_36px_90px_-16px_rgba(217,87,126,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e] sm:py-20"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 220"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <path
                    d="M0 0 L200 125 L400 0"
                    fill="none"
                    stroke="#e4c38e"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 220 L155 100 M400 220 L245 100"
                    fill="none"
                    stroke="#e4c38e"
                    strokeWidth="0.7"
                    strokeOpacity="0.6"
                  />
                </svg>

                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#b82250] via-[#7c1234] to-[#4a081d] shadow-[0_12px_30px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,190,210,0.35)] ring-2 ring-[#e4c38e]/45 transition-transform duration-350 group-hover:scale-110">
                  <Heart className="h-8 w-8 fill-[#f6ced9] text-[#f6ced9]" aria-hidden="true" />
                </div>

                <p className="relative z-10 mt-7 font-script text-3xl text-[#f6ced9] sm:text-4xl">
                  For Your Eyes Only
                </p>
                <p className="relative z-10 mt-2 text-xs tracking-[0.2em] text-[#e4c38e] uppercase">
                  Tap the wax seal to open
                </p>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="letter-paper"
              initial={{ opacity: 0, y: 34, scale: 0.96, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="paper-texture relative overflow-hidden rounded-xl border border-[#e4c38e]/55 px-7 py-12 text-[#2b131b] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)] sm:px-14 sm:py-16"
            >
              <RoseCornerSvg className="absolute top-3 left-3 h-24 w-24 text-[#9e2b52]" />
              <RoseCornerSvg className="absolute right-3 bottom-3 h-24 w-24 rotate-180 text-[#9e2b52]" />

              <div className="relative z-10 mb-8 flex items-center justify-end border-b border-[#8e294b]/15 pb-4">
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="cursor-pointer text-xs tracking-[0.14em] text-[#7a3449] uppercase transition-colors hover:text-[#451122]"
                >
                  Seal letter
                </button>
              </div>

              <div className="relative z-10">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="font-script text-3xl leading-snug text-[#7c1939] sm:text-4xl"
                >
                  {greeting}
                </motion.p>

                <div className="mt-7 space-y-6">
                  {paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.75,
                        delay: Math.min(idx * 0.08, 0.4),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="whitespace-pre-line font-serif text-[1.14rem] leading-[1.95] text-[#2c121b] sm:text-[1.24rem]"
                      style={{
                        fontFamily: "'Cormorant Garamond', 'Noto Serif Tamil', Georgia, serif",
                      }}
                    >
                      {renderFormattedText(para)}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  onViewportEnter={() => setEndReached(true)}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-12 border-t border-[#8e294b]/18 pt-8"
                >
                  {closing.trim().length > 0 && (
                    <p className="font-serif text-lg italic text-[#63263a]">{closing}</p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-script text-4xl text-[#7c1939] sm:text-5xl">{signature}</p>
                    <div
                      className={`flex items-center gap-2 transition-all duration-700 ${
                        endReached ? 'scale-105 opacity-100' : 'opacity-65'
                      }`}
                    >
                      <Heart
                        className="heartbeat-subtle h-6 w-6 fill-[#b92652] text-[#b92652]"
                        style={{ filter: 'drop-shadow(0 0 12px rgba(185, 38, 82, 0.55))' }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
