import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { InfinityHeartCanvas3D } from './InfinityHeartCanvas3D';
import { audioEngine } from '../../utils/audioEngine';

interface ForeverSectionProps {
  lineOne: string;
  lineTwo: string;
  closing: string;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  kx: string;
  ky: string;
  kr: string;
  kr2: string;
  kdur: string;
  kind: 'heart' | 'kiss' | 'spark';
  size: number;
  color: string;
}

export const ForeverSection: React.FC<ForeverSectionProps> = ({
  lineOne,
  lineTwo,
  closing,
}) => {
  const [burstParticles, setBurstParticles] = useState<BurstParticle[]>([]);
  const [kissCount, setKissCount] = useState(0);

  const handleSendKisses = () => {
    audioEngine.playKissBurstSound();
    setKissCount((c) => c + 1);

    const palette = ['#ff79a2', '#f6ced9', '#e4c38e', '#d9416e', '#fff1f5'];
    const now = Date.now();
    const batch: BurstParticle[] = Array.from({ length: 34 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 34 + (Math.random() - 0.5) * 0.35;
      const dist = 120 + Math.random() * 240;
      return {
        id: now + idx,
        x: (Math.random() - 0.5) * 80,
        y: (Math.random() - 0.5) * 30,
        kx: `${Math.round(Math.cos(angle) * dist)}px`,
        ky: `${Math.round(Math.sin(angle) * dist - 140)}px`,
        kr: `${Math.round((Math.random() - 0.5) * 30)}deg`,
        kr2: `${Math.round((Math.random() - 0.5) * 60)}deg`,
        kdur: `${(1.8 + Math.random() * 1.1).toFixed(2)}s`,
        kind: idx % 5 === 0 ? 'kiss' : idx % 3 === 0 ? 'spark' : 'heart',
        size: Math.round(14 + Math.random() * 18),
        color: palette[idx % palette.length],
      };
    });

    setBurstParticles((prev) => [...prev.slice(-40), ...batch]);
    window.setTimeout(() => {
      setBurstParticles((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 3100);
  };

  return (
    <section
      id="forever"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#070204] px-6 py-28 text-center"
    >
      {/* Live 3D Infinity Heart & Starry Cosmos */}
      <div className="absolute inset-0 z-0 opacity-90">
        <InfinityHeartCanvas3D />
      </div>

      {/* Soft dark readability veil directly behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 54%, rgba(8, 3, 5, 0.58) 0%, rgba(8, 3, 5, 0.35) 55%, rgba(8, 3, 5, 0.85) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center pt-32 sm:pt-44">
        <p className="text-xs tracking-[0.26em] text-[#e4c38e] uppercase">
          08 · Forever & Always
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-6xl"
          style={{ textShadow: '0 8px 36px rgba(0,0,0,0.9)' }}
        >
          {lineOne}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 whitespace-pre-line font-serif text-xl leading-relaxed text-[#f0dde2]/92 sm:text-2xl"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.85)' }}
        >
          {lineTwo}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 font-script text-4xl text-[#f6ced9] sm:text-6xl"
          style={{ textShadow: '0 4px 26px rgba(176, 26, 72, 0.6)' }}
        >
          {closing}
        </motion.p>

        {/* Interactive button + explosion origin */}
        <div className="relative mt-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {burstParticles.map((p) => (
              <span
                key={p.id}
                className="kiss-particle absolute select-none"
                style={{
                  left: `${p.x}px`,
                  top: `${p.y}px`,
                  fontSize: `${p.size}px`,
                  color: p.color,
                  ['--kx' as string]: p.kx,
                  ['--ky' as string]: p.ky,
                  ['--kr' as string]: p.kr,
                  ['--kr2' as string]: p.kr2,
                  ['--kdur' as string]: p.kdur,
                }}
              >
                {p.kind === 'kiss' ? '💋' : p.kind === 'spark' ? '✦' : '❤'}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSendKisses}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#e4c38e]/60 bg-[#490d24]/88 px-9 py-4 text-sm font-medium tracking-[0.12em] text-[#faf3f0] uppercase transition-all duration-300 hover:scale-[1.04] hover:border-[#f6ced9] hover:bg-[#6e1532] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e] whitespace-nowrap"
            style={{
              boxShadow:
                '0 18px 48px -10px rgba(217, 87, 126, 0.56), inset 0 1px 0 rgba(255, 238, 244, 0.2)',
            }}
          >
            <span>Send You A Million Kisses</span>
            <Heart className="h-4 w-4 fill-[#ff9eb8] text-[#ff9eb8] transition-transform duration-300 group-hover:scale-125" />
          </button>

          {kissCount > 0 && (
            <p className="mt-4 text-xs tracking-[0.14em] text-[#e4c38e]/90">
              {kissCount === 1
                ? 'A million kisses are on their way to you.'
                : `${kissCount} million kisses sent to your heart.`}
            </p>
          )}
        </div>

        <footer className="mt-20 border-t border-[#e4c38e]/15 pt-8 text-xs tracking-[0.12em] text-[#b49fa5]">
          You are my favourite person, my most beautiful memory, and my forever.
        </footer>
      </div>
    </section>
  );
};
