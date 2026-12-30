import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MemoryPhoto } from '../../types/content';

interface MemoryGalleryProps {
  memories: MemoryPhoto[];
}

interface TiltCardProps {
  memory: MemoryPhoto;
  index: number;
  layoutMode: 'floating' | 'editorial';
  onSelect: () => void;
}

const TiltMemoryCard: React.FC<TiltCardProps> = ({
  memory,
  index,
  layoutMode,
  onSelect,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 11, ry: px * 11, active: true });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, active: false });

  const baseRotation = layoutMode === 'floating' ? ((index % 5) - 2) * 1.4 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay: Math.min((index % 4) * 0.08, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className={
        memory.orientation === 'landscape' && layoutMode === 'editorial'
          ? 'sm:col-span-2 lg:col-span-2'
          : 'col-span-1'
      }
    >
      <button
        ref={cardRef}
        type="button"
        onClick={onSelect}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        className="group preserve-3d relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e]"
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(16px)`
            : `rotateZ(${baseRotation}deg)`,
          transition: tilt.active
            ? 'transform 120ms ease-out'
            : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          className={`relative overflow-hidden rounded-lg p-3 pb-5 transition-shadow duration-300 ${
            layoutMode === 'floating'
              ? 'bg-[#faf2ee] text-[#28121a] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)] group-hover:shadow-[0_36px_72px_-16px_rgba(217,87,126,0.34)]'
              : 'glass-romantic glass-romantic-hover text-[#faf3f0]'
          }`}
        >
          <div
            className={`relative w-full overflow-hidden rounded-[4px] bg-[#16070d] ${
              memory.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'
            }`}
          >
            <img
              src={memory.src}
              alt={memory.caption}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12040a]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-25"
            />
          </div>

          <div className="mt-4 flex flex-col gap-1 px-1">
            <div
              className={`flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] uppercase ${
                layoutMode === 'floating' ? 'text-[#7b3a4f]' : 'text-[#e4c38e]/85'
              }`}
            >
              <span>{memory.momentTag}</span>
              <span className="tabular-nums opacity-70">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <p
              className={`font-serif text-[1.05rem] leading-snug ${
                layoutMode === 'floating' ? 'text-[#240d15]' : 'text-[#f6eae6]'
              }`}
            >
              {memory.caption}
            </p>
          </div>
        </div>
      </button>
    </motion.div>
  );
};

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({ memories }) => {
  const [layoutMode, setLayoutMode] = useState<'floating' | 'editorial'>('floating');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeMemory = selectedIndex !== null ? memories[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, memories.length]);

  return (
    <section
      id="memories"
      className="relative z-10 w-full bg-gradient-to-b from-[#080305] via-[#18050c] to-[#0b0306] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
              03 · Our Memories
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
              Every picture holds a thousand feelings...
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#cbb9be] sm:text-base">
              Real moments captured between us. Click any photograph to view it full-screen.
            </p>
          </div>

          {/* Layout view switch */}
          <div className="flex items-center gap-1 rounded-full border border-[#e4c38e]/20 bg-[#120409]/90 p-1 shrink-0">
            <button
              type="button"
              onClick={() => setLayoutMode('floating')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === 'floating'
                  ? 'bg-[#6e1532] text-[#faf3f0]'
                  : 'text-[#cbb9be] hover:text-[#faf3f0]'
              }`}
            >
              3D Polaroid
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('editorial')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === 'editorial'
                  ? 'bg-[#6e1532] text-[#faf3f0]'
                  : 'text-[#cbb9be] hover:text-[#faf3f0]'
              }`}
            >
              Editorial Grid
            </button>
          </div>
        </div>

        {/* 3D Perspective Gallery */}
        <div
          className={`perspective-gallery grid gap-7 sm:gap-9 ${
            layoutMode === 'floating'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch'
          }`}
        >
          {memories.map((memory, index) => (
            <TiltMemoryCard
              key={memory.id}
              memory={memory}
              index={index}
              layoutMode={layoutMode}
              onSelect={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Full-screen lightbox viewer preserving natural aspect ratios */}
      <AnimatePresence>
        {activeMemory && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Memory photograph viewer"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060204]/95 p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="mb-4 flex w-full max-w-5xl items-center justify-between text-xs text-[#cbb9be]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="tabular-nums tracking-[0.18em] text-[#e4c38e] uppercase">
                {activeMemory.momentTag} · {selectedIndex + 1} / {memories.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/30 bg-[#1a050c] text-[#faf3f0] transition-colors hover:border-[#f6ced9] hover:bg-[#3a0d1e]"
                aria-label="Close viewer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + memories.length) % memories.length)
                }
                aria-label="Previous memory"
                className="absolute left-1 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/25 bg-[#120409]/80 text-[#faf3f0] transition-colors hover:border-[#f6ced9] hover:bg-[#3a0d1e] sm:left-3"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={activeMemory.id}
                src={activeMemory.src}
                alt={activeMemory.caption}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[68vh] w-auto max-w-full rounded-md object-contain shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % memories.length)}
                aria-label="Next memory"
                className="absolute right-1 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/25 bg-[#120409]/80 text-[#faf3f0] transition-colors hover:border-[#f6ced9] hover:bg-[#3a0d1e] sm:right-3"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              className="mt-5 w-full max-w-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-serif text-xl italic text-[#faf3f0] sm:text-2xl">
                &ldquo;{activeMemory.caption}&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
