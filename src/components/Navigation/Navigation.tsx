import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'adoration', label: 'Adore You' },
  { id: 'promises', label: 'Promises' },
  { id: 'forever', label: 'Forever' },
];

const CHAPTER_MARKERS = [
  { id: 'reveal', label: 'Birthday Reveal' },
  { id: 'memories', label: 'Our Memories' },
  { id: 'moments', label: 'Motion & Stillness' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'adoration', label: 'Why You' },
  { id: 'desire', label: 'Love & Desire' },
  { id: 'promises', label: 'Promises' },
  { id: 'recap', label: 'Memory Film' },
  { id: 'forever', label: 'Forever' },
];

export const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#e4c38e]/16 bg-[#0a0306]/88'
            : 'border-b border-transparent bg-gradient-to-b from-[#080305]/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#reveal"
            className="font-serif text-lg font-semibold tracking-wide text-[#faf3f0] transition-colors hover:text-[#f6ced9] whitespace-nowrap shrink-0 sm:text-xl"
          >
            A Universe Made for You
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Chapter navigation"
            className="hidden items-center gap-6 text-xs font-medium tracking-[0.12em] text-[#d5c1c6] uppercase md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`border-b pb-0.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#e4c38e] text-[#faf3f0]'
                      : 'border-transparent hover:border-[#eb8aa6]/60 hover:text-[#faf3f0]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <a
            href="#recap"
            className="inline-flex items-center gap-2 rounded-full border border-[#e4c38e]/38 bg-[#240712]/80 px-4 py-1.5 text-xs font-medium text-[#f2dfb8] transition-colors hover:border-[#f6ced9]/70 hover:bg-[#3a0d1e] whitespace-nowrap shrink-0"
          >
            <Play className="h-3 w-3 fill-[#e4c38e] text-[#e4c38e]" aria-hidden="true" />
            <span>Memory Film</span>
          </a>
        </div>
      </header>

      {/* Subtle right-side chapter progress indicator (desktop only) */}
      <aside
        aria-label="Section progress"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        {CHAPTER_MARKERS.map((marker) => {
          const active = activeSection === marker.id;
          return (
            <a
              key={marker.id}
              href={`#${marker.id}`}
              aria-label={marker.label}
              title={marker.label}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`text-[10px] tracking-[0.14em] uppercase transition-opacity duration-200 ${
                  active
                    ? 'text-[#e4c38e] opacity-100'
                    : 'text-[#cbb9be] opacity-0 group-hover:opacity-100'
                }`}
              >
                {marker.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-2.5 w-2.5 bg-[#e4c38e] shadow-[0_0_10px_rgba(228,195,142,0.75)]'
                    : 'h-1.5 w-1.5 bg-[#cbb9be]/40 group-hover:bg-[#f6ced9]'
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
};
