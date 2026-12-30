import React, { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

interface ThangameyPopupProps {
  open: boolean;
  onClose: () => void;
}

const RAIN_EMOJIS = ['❤️', '💋', '💖', '💗', '😘', '💕', '💋', '❤️', '💞', '💋', '💗', '😘'];

export const ThangameyPopup: React.FC<ThangameyPopupProps> = ({ open, onClose }) => {
  const fallingItems = useMemo(() => {
    const count = 64;
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 7) * 7919;
      const rand = (offset: number) => (Math.sin(seed + offset * 49297) + 1) * 0.5;
      return {
        id: idx,
        emoji: RAIN_EMOJIS[idx % RAIN_EMOJIS.length],
        left: `${(rand(1) * 98).toFixed(2)}%`,
        fontSize: `${Math.round(22 + rand(2) * 30)}px`,
        duration: `${(3.2 + rand(3) * 3.8).toFixed(2)}s`,
        delay: `${(-rand(4) * 5.2).toFixed(2)}s`,
        driftX: `${Math.round((rand(5) - 0.5) * 110)}px`,
        rotate: `${Math.round((rand(6) - 0.5) * 420)}deg`,
        scale: (0.85 + rand(7) * 0.45).toFixed(2),
        zIndex: idx % 3 === 0 ? 30 : 10,
      };
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    audioEngine.playKissBurstSound();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleReplaySound = () => {
    audioEngine.playKissBurstSound();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="thangamey-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Love message popup"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-5"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(92, 12, 38, 0.88) 0%, rgba(18, 4, 10, 0.92) 58%, rgba(6, 1, 4, 0.96) 100%)',
          }}
        >
          {/* Full-screen falling hearts & kiss emojis filling the viewport */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden select-none"
          >
            {fallingItems.map((item) => (
              <span
                key={item.id}
                className="emoji-rain absolute -top-12"
                style={{
                  left: item.left,
                  fontSize: item.fontSize,
                  zIndex: item.zIndex,
                  ['--edur' as string]: item.duration,
                  ['--edelay' as string]: item.delay,
                  ['--ex' as string]: item.driftX,
                  ['--er' as string]: item.rotate,
                  ['--es' as string]: item.scale,
                  filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.42))',
                }}
              >
                {item.emoji}
              </span>
            ))}
          </div>

          {/* Center glowing romantic card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 18 }}
            transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.08 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 flex w-full max-w-xl flex-col items-center overflow-hidden rounded-3xl border border-[#e4c38e]/55 bg-gradient-to-b from-[#3d0a1e]/92 via-[#210510]/94 to-[#120309]/95 px-7 py-12 text-center shadow-[0_32px_100px_rgba(217,87,126,0.42)] sm:px-12 sm:py-16"
          >
            {/* Soft inner glowing aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(235, 138, 166, 0.25) 0%, transparent 65%)',
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close message"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/30 bg-[#1a050c]/80 text-[#f6ced9] transition-colors hover:border-[#f6ced9] hover:bg-[#490d24]"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              animate={{ scale: [1, 1.16, 1.04, 1.14, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#d9416e] to-[#7c1234] shadow-[0_0_42px_rgba(217,87,126,0.68)]"
            >
              <Heart className="h-10 w-10 fill-[#fff2f6] text-[#fff2f6]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.65 }}
              className="relative z-10 text-balance font-script text-5xl leading-tight text-[#fff2f6] sm:text-7xl"
              style={{
                textShadow:
                  '0 6px 32px rgba(217, 87, 126, 0.72), 0 0 18px rgba(246, 206, 217, 0.35)',
              }}
            >
              love you di thangameyyyy
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.65 }}
              className="relative z-10 mt-4 text-3xl tracking-widest sm:text-4xl"
              aria-hidden="true"
            >
              ❤️ 💋 ❤️ 💋 ❤️
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.65 }}
              className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={handleReplaySound}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e4c38e]/55 bg-[#6e1532] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#faf3f0] uppercase transition-colors hover:bg-[#911e44]"
              >
                <Heart className="h-3.5 w-3.5 fill-[#ffadc5] text-[#ffadc5]" />
                <span>Send More Love</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#e4c38e]/30 bg-transparent px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#f2dfb8] uppercase transition-colors hover:border-[#f6ced9] hover:text-[#faf3f0]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
