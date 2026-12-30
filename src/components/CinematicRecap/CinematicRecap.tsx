import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  SkipBack,
  SkipForward,
  Heart,
} from 'lucide-react';
import type { MemoryPhoto } from '../../types/content';
import { audioEngine } from '../../utils/audioEngine';
import { FloatingPetals } from '../shared/FloatingPetals';

interface CinematicRecapProps {
  memories: MemoryPhoto[];
  endingQuote: string;
  finalLine: string;
  uploadedVideoUrl: string | null;
  uploadedVideoName: string | null;
}

const INTRO_DURATION = 4.6;
const PHOTO_DURATION = 4.4;
const OUTRO_DURATION = 7.0;

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const CinematicRecap: React.FC<CinematicRecapProps> = ({
  memories,
  endingQuote,
  finalLine,
  uploadedVideoUrl,
  uploadedVideoName,
}) => {
  const [activeTab, setActiveTab] = useState<'film' | 'source'>('film');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number | null>(null);
  const lastHeartPhaseRef = useRef<string>('');

  const totalDuration = useMemo(() => {
    return INTRO_DURATION + memories.length * PHOTO_DURATION + OUTRO_DURATION;
  }, [memories.length]);

  const phaseInfo = useMemo(() => {
    if (currentTime < INTRO_DURATION) {
      return { phase: 'intro' as const, index: -1, localT: currentTime / INTRO_DURATION };
    }
    const afterIntro = currentTime - INTRO_DURATION;
    const photosSpan = memories.length * PHOTO_DURATION;
    if (afterIntro < photosSpan && memories.length > 0) {
      const idx = Math.min(memories.length - 1, Math.floor(afterIntro / PHOTO_DURATION));
      const localT = (afterIntro - idx * PHOTO_DURATION) / PHOTO_DURATION;
      return { phase: 'photo' as const, index: idx, localT };
    }
    const afterPhotos = afterIntro - photosSpan;
    return {
      phase: 'outro' as const,
      index: memories.length,
      localT: Math.min(1, afterPhotos / OUTRO_DURATION),
    };
  }, [currentTime, memories.length]);

  useEffect(() => {
    if (!isPlaying || activeTab !== 'film') {
      lastTsRef.current = null;
      return;
    }

    const step = (ts: number) => {
      if (lastTsRef.current === null) {
        lastTsRef.current = ts;
      }
      const dt = Math.min((ts - lastTsRef.current) / 1000, 0.1);
      lastTsRef.current = ts;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [isPlaying, activeTab, totalDuration]);

  useEffect(() => {
    if (!isPlaying || activeTab !== 'film') return;
    if (phaseInfo.phase === 'intro') {
      const beatBucket = String(Math.floor(currentTime / 1.4));
      if (beatBucket !== lastHeartPhaseRef.current) {
        lastHeartPhaseRef.current = beatBucket;
        if (!isMuted) audioEngine.playHeartbeatOnce();
      }
    } else if (phaseInfo.phase === 'outro' && lastHeartPhaseRef.current !== 'outro') {
      lastHeartPhaseRef.current = 'outro';
      if (!isMuted) audioEngine.playShimmerChime();
    }
  }, [isPlaying, activeTab, phaseInfo.phase, currentTime, isMuted]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    if (!isPlaying) {
      if (currentTime >= totalDuration - 0.1) {
        setCurrentTime(0);
        lastHeartPhaseRef.current = '';
      }
      audioEngine.setVolume(volume);
      audioEngine.setMuted(isMuted);
      if (!isMuted && !audioEngine.getState().isPlaying) {
        audioEngine.startMusic();
      }
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    setCurrentTime(0);
    lastHeartPhaseRef.current = '';
    setIsPlaying(true);
    if (!isMuted && !audioEngine.getState().isPlaying) {
      audioEngine.startMusic();
    }
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    audioEngine.setMuted(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
      audioEngine.setMuted(false);
    }
    audioEngine.setVolume(val);
  };

  const handleJumpPhoto = (dir: -1 | 1) => {
    if (memories.length === 0) return;
    if (phaseInfo.phase === 'intro') {
      setCurrentTime(dir === 1 ? INTRO_DURATION + 0.05 : 0);
      return;
    }
    if (phaseInfo.phase === 'outro') {
      setCurrentTime(
        dir === -1 ? INTRO_DURATION + (memories.length - 1) * PHOTO_DURATION + 0.05 : totalDuration
      );
      return;
    }
    const targetIdx = phaseInfo.index + dir;
    if (targetIdx < 0) {
      setCurrentTime(0);
    } else if (targetIdx >= memories.length) {
      setCurrentTime(INTRO_DURATION + memories.length * PHOTO_DURATION + 0.05);
    } else {
      setCurrentTime(INTRO_DURATION + targetIdx * PHOTO_DURATION + 0.05);
    }
  };

  const handleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const currentMemory =
    phaseInfo.phase === 'photo' && phaseInfo.index >= 0 ? memories[phaseInfo.index] : null;
  const progressPct = totalDuration > 0 ? Math.min(100, (currentTime / totalDuration) * 100) : 0;

  return (
    <section
      id="recap"
      className="relative z-10 w-full bg-gradient-to-b from-[#080305] via-[#12040a] to-[#080305] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] text-[#e4c38e] uppercase">
              07 · Our Cinematic Memory Recap
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold text-[#faf3f0] sm:text-5xl">
              A Film Made From Our Moments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#cbb9be]">
              Press play to relive our favourite memories with cinematic depth, light leaks, and
              gentle transitions.
            </p>
          </div>

          {uploadedVideoUrl && (
            <div className="flex items-center gap-1 rounded-full border border-[#e4c38e]/20 bg-[#120409] p-1 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('film')}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'film'
                    ? 'bg-[#6e1532] text-[#faf3f0]'
                    : 'text-[#cbb9be] hover:text-[#faf3f0]'
                }`}
              >
                Memory Film
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveTab('source');
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'source'
                    ? 'bg-[#6e1532] text-[#faf3f0]'
                    : 'text-[#cbb9be] hover:text-[#faf3f0]'
                }`}
              >
                Original Video
              </button>
            </div>
          )}
        </div>

        {/* Theater Stage */}
        {activeTab === 'film' || !uploadedVideoUrl ? (
          <div
            ref={stageRef}
            className={`relative overflow-hidden rounded-2xl border border-[#e4c38e]/28 bg-[#050103] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)] ${
              isFullscreen ? 'flex h-screen flex-col rounded-none border-none' : ''
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-[#050103] ${
                isFullscreen ? 'flex-1' : 'aspect-[16/10] sm:aspect-[16/9]'
              }`}
              style={{ perspective: '1200px' }}
            >
              <AnimatePresence mode="wait">
                {phaseInfo.phase === 'intro' && (
                  <motion.div
                    key="recap-intro"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9 }}
                    className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 50%, rgba(122, 18, 52, 0.42) 0%, #070204 65%)',
                    }}
                  >
                    <motion.div
                      animate={{
                        scale: [0.85, 1.18, 1.04, 1.15, 1.0],
                        opacity: [0.25, 1, 0.85, 1, 0.95],
                      }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex h-28 w-28 items-center justify-center rounded-full sm:h-36 sm:w-36"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(217, 87, 126, 0.55) 0%, rgba(130, 18, 56, 0.18) 55%, transparent 72%)',
                      }}
                    >
                      <Heart
                        className="h-16 w-16 fill-[#e04877] text-[#ff9eb8] sm:h-20 sm:w-20"
                        style={{ filter: 'drop-shadow(0 0 28px rgba(224, 72, 119, 0.78))' }}
                      />
                    </motion.div>
                    <p className="mt-6 font-serif text-xl tracking-[0.22em] text-[#e4c38e] uppercase sm:text-2xl">
                      Our Story in Light & Memory
                    </p>
                    <p className="mt-2 font-script text-3xl text-[#f6ced9] sm:text-4xl">
                      Every heartbeat leads back to you
                    </p>
                  </motion.div>
                )}

                {phaseInfo.phase === 'photo' && currentMemory && (
                  <motion.div
                    key={currentMemory.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={currentMemory.src}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                    />

                    <div className="relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-8">
                      <img
                        src={currentMemory.src}
                        alt={currentMemory.caption}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full rounded-md object-contain shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
                        style={{
                          transform:
                            phaseInfo.index % 2 === 0
                              ? `scale(${1 + phaseInfo.localT * 0.08}) translate3d(${(phaseInfo.localT - 0.5) * -14}px, 0, 0) rotateY(${(phaseInfo.localT - 0.5) * 4}deg)`
                              : `scale(${1.08 - phaseInfo.localT * 0.07}) translate3d(${(phaseInfo.localT - 0.5) * 14}px, 0, 0) rotateY(${(0.5 - phaseInfo.localT) * 4}deg)`,
                          filter: 'contrast(1.06) saturate(1.08) sepia(0.08)',
                        }}
                      />
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#050103]/90 via-[#050103]/45 to-transparent px-6 pt-16 pb-6 text-center sm:px-12 sm:pb-8">
                      <p className="text-[11px] tracking-[0.22em] text-[#e4c38e] uppercase">
                        {currentMemory.momentTag} · {phaseInfo.index + 1} of {memories.length}
                      </p>
                      <p className="mt-1.5 text-balance font-serif text-xl italic text-[#faf3f0] sm:text-3xl">
                        &ldquo;{currentMemory.caption}&rdquo;
                      </p>
                    </div>
                  </motion.div>
                )}

                {phaseInfo.phase === 'outro' && (
                  <motion.div
                    key="recap-outro"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
                  >
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-1.5 p-2 opacity-22">
                      {memories.slice(0, 12).map((m) => (
                        <img
                          key={m.id}
                          src={m.src}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full rounded-sm object-cover"
                        />
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#080204]/80 via-[#2a0714]/82 to-[#080204]/92"
                    />

                    <div className="relative z-10 flex max-w-2xl flex-col items-center">
                      <Heart
                        className="heartbeat-subtle h-14 w-14 fill-[#e04877] text-[#ffadc5] sm:h-16 sm:w-16"
                        style={{ filter: 'drop-shadow(0 0 28px rgba(224, 72, 119, 0.85))' }}
                      />
                      <p className="mt-6 whitespace-pre-line font-serif text-2xl leading-relaxed text-[#faf3f0] sm:text-4xl">
                        {endingQuote}
                      </p>
                      <p className="mt-5 font-script text-4xl text-[#f6ced9] sm:text-6xl">
                        {finalLine}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="light-leak pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2"
                style={{
                  background:
                    'linear-gradient(115deg, transparent 10%, rgba(240, 198, 138, 0.22) 45%, rgba(235, 115, 155, 0.22) 60%, transparent 90%)',
                  mixBlendMode: 'screen',
                }}
              />
              <FloatingPetals count={9} className="pointer-events-none absolute inset-0 z-20 opacity-65" />
              <div aria-hidden="true" className="cinema-vignette pointer-events-none absolute inset-0 z-20" />

              {!isPlaying && currentTime === 0 && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play memory film"
                  className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#060204]/25 transition-colors hover:bg-[#060204]/10"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#e4c38e]/65 bg-[#3a0b1d]/85 text-[#faf3f0] shadow-[0_18px_50px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-110">
                    <Play className="ml-1 h-8 w-8 fill-[#faf3f0]" />
                  </span>
                </button>
              )}
            </div>

            <div className="border-t border-[#e4c38e]/18 bg-[#0c0307] px-4 py-4 sm:px-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="tabular-nums text-[11px] text-[#e4c38e]">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={totalDuration}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  aria-label="Film timeline"
                  className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#381220] accent-[#d9577e]"
                  style={{
                    background: `linear-gradient(to right, #d9577e ${progressPct}%, #381220 ${progressPct}%)`,
                  }}
                />
                <span className="tabular-nums text-[11px] text-[#cbb9be]">
                  {formatTime(totalDuration)}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleJumpPhoto(-1)}
                    aria-label="Previous memory"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] transition-colors hover:bg-[#2a0814] hover:text-[#faf3f0]"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause film' : 'Play film'}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#8c1d41] text-[#faf3f0] transition-colors hover:bg-[#b02652]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-[#faf3f0]" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-[#faf3f0]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJumpPhoto(1)}
                    aria-label="Next memory"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] transition-colors hover:bg-[#2a0814] hover:text-[#faf3f0]"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay film"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] transition-colors hover:bg-[#2a0814] hover:text-[#faf3f0]"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] transition-colors hover:bg-[#2a0814] hover:text-[#faf3f0]"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      aria-label="Volume"
                      className="hidden h-1 w-20 cursor-pointer accent-[#e4c38e] sm:block"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] transition-colors hover:bg-[#2a0814] hover:text-[#faf3f0]"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-romantic overflow-hidden rounded-2xl p-6 sm:p-10">
            <p className="text-xs tracking-[0.16em] text-[#e4c38e] uppercase">
              Special Video Memory
            </p>
            {uploadedVideoName && (
              <p className="mt-1 mb-4 font-serif text-xl text-[#faf3f0]">
                {uploadedVideoName}
              </p>
            )}
            <video
              src={uploadedVideoUrl}
              controls
              playsInline
              className="max-h-[62vh] w-full rounded-xl bg-black object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
};
