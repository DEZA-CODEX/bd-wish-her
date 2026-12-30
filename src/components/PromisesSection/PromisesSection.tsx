import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

interface PromiseItem {
  id: string;
  title: string;
  text: string;
  x: number; // percent
  y: number; // percent
}

const FOREVER_PROMISES: PromiseItem[] = [
  {
    id: 'promise-calm',
    title: 'Your Safe Harbour',
    text: 'I promise to always be your calm in every storm, the shoulder you can rest on, and the voice reminding you that you never face anything alone.',
    x: 16,
    y: 28,
  },
  {
    id: 'promise-laughter',
    title: 'Ordinary Magic',
    text: 'I promise to keep making you laugh on quiet evenings, celebrating the tiny victories, and turning ordinary days into stories we will treasure.',
    x: 42,
    y: 16,
  },
  {
    id: 'promise-listen',
    title: 'Always Listening',
    text: 'I promise to truly hear every dream, every worry, and every unspoken feeling in your eyes — with patience, tenderness, and an open heart.',
    x: 70,
    y: 24,
  },
  {
    id: 'promise-grow',
    title: 'Growing Together',
    text: 'I promise to walk beside you as we grow, change, and build our life — cheering for your happiness as fiercely as my own.',
    x: 84,
    y: 62,
  },
  {
    id: 'promise-choose',
    title: 'Always You',
    text: 'I promise to never stop courting you, admiring you, and reminding you that out of every soul in this universe, I would still choose you.',
    x: 52,
    y: 72,
  },
  {
    id: 'promise-home',
    title: 'Forever Home',
    text: 'I promise that wherever we go and whatever years pass, my hand will always reach for yours and my heart will always belong to you.',
    x: 24,
    y: 66,
  },
];

interface SparkleBurst {
  id: number;
  dx: string;
  dy: string;
  dur: string;
  size: number;
}

export const PromisesSection: React.FC = () => {
  const [unlockedIds, setUnlockedIds] = useState<string[]>(['promise-calm']);
  const [activeId, setActiveId] = useState<string>('promise-calm');
  const [wishSent, setWishSent] = useState(false);
  const [wishCount, setWishCount] = useState(0);
  const [sparks, setSparks] = useState<SparkleBurst[]>([]);

  const activePromise =
    FOREVER_PROMISES.find((p) => p.id === activeId) || FOREVER_PROMISES[0];

  const handleSelectPromise = (id: string) => {
    setActiveId(id);
    if (!unlockedIds.includes(id)) {
      setUnlockedIds((prev) => [...prev, id]);
      audioEngine.playShimmerChime();
    }
  };

  const handleMakeWish = () => {
    audioEngine.playShimmerChime();
    setWishSent(true);
    setWishCount((c) => c + 1);
    const now = Date.now();
    const batch: SparkleBurst[] = Array.from({ length: 22 }, (_, i) => {
      const spreadX = (Math.random() - 0.5) * 260;
      const liftY = -(110 + Math.random() * 190);
      return {
        id: now + i,
        dx: `${Math.round(spreadX)}px`,
        dy: `${Math.round(liftY)}px`,
        dur: `${(1.6 + Math.random() * 1.1).toFixed(2)}s`,
        size: Math.round(9 + Math.random() * 12),
      };
    });
    setSparks((prev) => [...prev.slice(-24), ...batch]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !batch.some((b) => b.id === s.id)));
    }, 2800);
  };

  return (
    <section
      id="promises"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#080305] via-[#1a050f] to-[#080305] px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Subtle golden nebula aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-28 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(228, 195, 142, 0.28) 0%, rgba(162, 24, 68, 0.22) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
            A Constellation of Promises
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
            Vows Written in the Stars
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#cbb9be] sm:text-base">
            Touch each glowing star to illuminate a promise from my heart to yours.
          </p>
        </div>

        {/* Interactive Constellation Map */}
        <div className="glass-romantic relative overflow-hidden rounded-2xl p-5 sm:p-8">
          <div className="relative h-64 w-full sm:h-80">
            {/* Constellation connecting lines */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {FOREVER_PROMISES.map((item, idx) => {
                const next = FOREVER_PROMISES[(idx + 1) % FOREVER_PROMISES.length];
                const lit = unlockedIds.includes(item.id) && unlockedIds.includes(next.id);
                return (
                  <line
                    key={`${item.id}-${next.id}`}
                    x1={item.x}
                    y1={item.y}
                    x2={next.x}
                    y2={next.y}
                    stroke={lit ? '#e4c38e' : '#f6ced9'}
                    strokeOpacity={lit ? 0.55 : 0.16}
                    strokeWidth={lit ? 0.45 : 0.25}
                    strokeDasharray={lit ? undefined : '1.2 1.6'}
                  />
                );
              })}
            </svg>

            {/* Star Nodes */}
            {FOREVER_PROMISES.map((promise, idx) => {
              const isUnlocked = unlockedIds.includes(promise.id);
              const isActive = activeId === promise.id;
              return (
                <button
                  key={promise.id}
                  type="button"
                  onClick={() => handleSelectPromise(promise.id)}
                  style={{ left: `${promise.x}%`, top: `${promise.y}%` }}
                  aria-label={`Read promise: ${promise.title}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e]"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 sm:h-12 sm:w-12 ${
                      isActive
                        ? 'scale-115 border-[#e4c38e] bg-[#6e1532]/90 shadow-[0_0_28px_rgba(228,195,142,0.55)]'
                        : isUnlocked
                        ? 'border-[#e4c38e]/60 bg-[#3a0b1d]/80 shadow-[0_0_18px_rgba(235,138,166,0.35)] hover:scale-110'
                        : 'border-[#f6ced9]/30 bg-[#19050d]/85 hover:scale-110 hover:border-[#e4c38e]/60'
                    }`}
                  >
                    <Sparkles
                      className={`h-4 w-4 transition-colors ${
                        isActive
                          ? 'text-[#f2dfb8]'
                          : isUnlocked
                          ? 'text-[#eb8aa6]'
                          : 'text-[#cbb9be]'
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-2 hidden whitespace-nowrap text-[11px] tracking-[0.12em] uppercase transition-colors sm:block ${
                      isActive ? 'text-[#e4c38e]' : 'text-[#cbb9be]/80 group-hover:text-[#faf3f0]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {promise.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Revealed Promise Reading Area */}
          <div className="mt-4 border-t border-[#e4c38e]/16 pt-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePromise.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-2xl"
              >
                <p className="text-xs tracking-[0.2em] text-[#e4c38e] uppercase">
                  {activePromise.title} · {unlockedIds.length} of {FOREVER_PROMISES.length} lit
                </p>
                <p className="mt-3 text-balance font-serif text-xl leading-relaxed italic text-[#faf3f0] sm:text-2xl">
                  &ldquo;{activePromise.text}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Birthday Wish Candle */}
        <div className="mt-16 flex flex-col items-center text-center">
          <div className="relative flex flex-col items-center">
            {/* Rising golden sparks when wish is made */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2"
            >
              {sparks.map((s) => (
                <span
                  key={s.id}
                  className="kiss-particle absolute select-none text-[#f2dfb8]"
                  style={{
                    fontSize: `${s.size}px`,
                    ['--kx' as string]: s.dx,
                    ['--ky' as string]: s.dy,
                    ['--kr' as string]: '0deg',
                    ['--kr2' as string]: '90deg',
                    ['--kdur' as string]: s.dur,
                  }}
                >
                  ✦
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={handleMakeWish}
              aria-label="Make a birthday wish"
              className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/45 bg-gradient-to-b from-[#490e24] to-[#1e050f] transition-all duration-300 hover:scale-105 hover:border-[#f2dfb8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4c38e]"
              style={{
                boxShadow: wishSent
                  ? '0 0 56px rgba(228, 195, 142, 0.45), inset 0 1px 0 rgba(255,245,230,0.28)'
                  : '0 18px 40px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,240,244,0.14)',
              }}
            >
              <Flame
                className={`h-10 w-10 transition-all duration-500 ${
                  wishSent
                    ? 'fill-[#f6d598] text-[#fff4d6] drop-shadow-[0_0_18px_rgba(246,213,152,0.9)]'
                    : 'fill-[#eb8aa6]/70 text-[#f6ced9] group-hover:fill-[#f6d598]'
                }`}
              />
            </button>

            <h3 className="mt-5 font-script text-4xl text-[#f6ced9]">
              Close Your Eyes & Make a Wish
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#cbb9be]">
              {wishCount === 0
                ? 'Tap the golden flame to send your birthday wish into our universe.'
                : wishCount === 1
                ? 'Your wish is glowing in the stars. May every dream you hold come true.'
                : `${wishCount} wishes lifted to the stars — and I will spend forever helping them come true.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
