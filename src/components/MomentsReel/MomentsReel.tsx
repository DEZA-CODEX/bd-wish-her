import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EXTRA_MOMENT_PHOTOS, EXTRA_MOMENT_VIDEOS, type ExtraMomentVideo } from '../../data/extraMoments';
import { audioEngine } from '../../utils/audioEngine';

export const MomentsReel: React.FC = () => {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const musicWasPlayingRef = useRef<boolean>(false);

  // Keyboard navigation for full-ratio lightbox
  useEffect(() => {
    if (selectedPhotoIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhotoIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedPhotoIdx((prev) =>
          prev === null ? null : (prev + 1) % EXTRA_MOMENT_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedPhotoIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + EXTRA_MOMENT_PHOTOS.length) % EXTRA_MOMENT_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhotoIdx]);

  const pauseOtherVideos = (keepId: string | null) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== keepId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const handleToggleVideo = (video: ExtraMomentVideo) => {
    const el = videoRefs.current[video.id];
    if (!el) return;

    if (el.paused) {
      pauseOtherVideos(video.id);
      if (audioEngine.getState().isPlaying && !musicWasPlayingRef.current) {
        musicWasPlayingRef.current = true;
        audioEngine.toggleMusic();
      }
      el.play().catch(() => {});
      setPlayingVideoId(video.id);
    } else {
      el.pause();
      setPlayingVideoId(null);
      if (musicWasPlayingRef.current && !audioEngine.getState().isPlaying) {
        musicWasPlayingRef.current = false;
        audioEngine.toggleMusic();
      }
    }
  };

  const handleVideoPauseOrEnd = (id: string) => {
    setPlayingVideoId((cur) => (cur === id ? null : cur));
    const anyPlaying = Object.values(videoRefs.current).some((el) => el && !el.paused);
    if (!anyPlaying && musicWasPlayingRef.current && !audioEngine.getState().isPlaying) {
      musicWasPlayingRef.current = false;
      audioEngine.toggleMusic();
    }
  };

  const handleToggleVideoMute = (id: string) => {
    const el = videoRefs.current[id];
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setMutedVideos((prev) => ({ ...prev, [id]: nextMuted }));
  };

  const selectedPhoto =
    selectedPhotoIdx !== null ? EXTRA_MOMENT_PHOTOS[selectedPhotoIdx] : null;

  return (
    <section
      id="moments"
      className="relative z-10 w-full overflow-x-clip border-y border-[#e4c38e]/15 bg-gradient-to-b from-[#0b0406] via-[#13080b] to-[#0a0305] px-5 py-24 sm:px-10 sm:py-32"
    >
      {/* Ambient champagne halo — subtle archival gallery lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(228, 195, 142, 0.35) 0%, rgba(138, 32, 68, 0.18) 52%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Header in warm fine-art archival monograph style */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] text-[#e4c38e] uppercase">
            <span className="h-px w-8 bg-[#e4c38e]/45" aria-hidden="true" />
            <span>Motion &amp; Stillness</span>
            <span className="h-px w-8 bg-[#e4c38e]/45" aria-hidden="true" />
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold tracking-wide text-[#faf3f0] sm:text-6xl">
            Every Candid Frame With You
          </h2>
          <p className="mt-4 font-script text-3xl text-[#f0cad6] sm:text-4xl">
            Unfiltered, uncropped, completely ours
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#c9b7bc]">
            Three moving keepsakes and fifteen honest photographs kept in their full natural frame
            — the silly filters, the quiet walks, and the hands that refuse to let go.
          </p>
        </motion.div>

        {/* PART 1 — LIVING REELS (3 vertical MP4 videos) */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#e4c38e]/16 pb-4">
            <div className="flex items-center gap-2.5 text-[#e4c38e]">
              <Film className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase">
                Living Moments · 3 Short Clips
              </span>
            </div>
            <span className="hidden text-[11px] tracking-[0.16em] text-[#a99499] uppercase sm:inline">
              Tap any clip to play
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
            {EXTRA_MOMENT_VIDEOS.map((video, idx) => {
              const isPlaying = playingVideoId === video.id;
              const isMuted = Boolean(mutedVideos[video.id]);

              return (
                <motion.article
                  key={video.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col"
                >
                  {/* Vertical cinema plate with gold corner ticks & full uncropped video ratio */}
                  <div className="relative bg-[#070204] p-2 ring-1 ring-[#e4c38e]/22 transition-all duration-500 group-hover:ring-[#e4c38e]/55">
                    {/* Corner registration ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-[#e4c38e]/65"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-[#e4c38e]/65"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#e4c38e]/65"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b border-[#e4c38e]/65"
                    />

                    <div className="relative overflow-hidden bg-black">
                      <video
                        ref={(el) => {
                          videoRefs.current[video.id] = el;
                        }}
                        src={video.src}
                        poster={video.poster}
                        playsInline
                        loop
                        preload="metadata"
                        onPlay={() => {
                          pauseOtherVideos(video.id);
                          setPlayingVideoId(video.id);
                        }}
                        onPause={() => handleVideoPauseOrEnd(video.id)}
                        onEnded={() => handleVideoPauseOrEnd(video.id)}
                        onClick={() => handleToggleVideo(video)}
                        className="block h-auto w-full cursor-pointer object-contain"
                      />

                      {/* Subtle bottom gradient for controls readability */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                          isPlaying
                            ? 'bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-100'
                            : 'bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-100'
                        }`}
                      />

                      {/* Center Play Button when paused */}
                      {!isPlaying && (
                        <button
                          type="button"
                          onClick={() => handleToggleVideo(video)}
                          aria-label={`Play ${video.title}`}
                          className="absolute inset-0 flex cursor-pointer items-center justify-center"
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e4c38e]/75 bg-[#1a050d]/70 text-[#faf3f0] shadow-[0_14px_40px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-6 w-6 fill-[#e4c38e] text-[#e4c38e]" />
                          </span>
                        </button>
                      )}

                      {/* Compact bottom overlay bar */}
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2.5 text-[11px] text-[#f2e7e9]">
                        <button
                          type="button"
                          onClick={() => handleToggleVideo(video)}
                          aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
                          className="inline-flex cursor-pointer items-center gap-1.5 tracking-[0.16em] text-[#f2dfb8] uppercase transition-colors hover:text-white"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                          <span>{isPlaying ? 'Playing' : video.reel}</span>
                        </button>

                        <div className="flex items-center gap-2.5">
                          <span className="tabular-nums text-[10px] tracking-[0.14em] text-[#d6c2c7]">
                            {video.durationLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleVideoMute(video.id)}
                            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/50 text-[#f2e7e9] transition-colors hover:bg-[#3a0d1e]"
                          >
                            {isMuted ? (
                              <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Archival caption beneath clip */}
                  <div className="mt-4 px-1">
                    <h3 className="font-serif text-xl font-medium tracking-wide text-[#faf3f0]">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 font-serif text-base leading-relaxed italic text-[#d5c1c6]">
                      &ldquo;{video.quote}&rdquo;
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Hairline divider between Moving Reels and Still Plates */}
        <div className="my-20 flex items-center gap-4 sm:my-24">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e4c38e]/30 to-[#e4c38e]/10" />
          <span className="text-[11px] tracking-[0.26em] text-[#e4c38e] uppercase whitespace-nowrap">
            Unfiltered Archive · 15 Plates
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#e4c38e]/30 to-[#e4c38e]/10" />
        </div>

        {/* PART 2 — FULL-RATIO MASONRY MONOGRAPH GALLERY (zero cropping on any image) */}
        <div className="columns-1 gap-7 space-y-7 sm:columns-2 lg:columns-3">
          {EXTRA_MOMENT_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedPhotoIdx(idx)}
                className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c38e]"
                aria-label={`View full photo: ${photo.title}`}
              >
                {/* Obsidian-champagne hairline frame — completely distinct from white Polaroids */}
                <div className="relative bg-[#090305] p-2.5 ring-1 ring-[#e4c38e]/18 transition-all duration-500 group-hover:-translate-y-1 group-hover:ring-[#e4c38e]/58 group-hover:shadow-[0_26px_60px_-20px_rgba(228,195,142,0.18)]">
                  <div className="relative overflow-hidden bg-[#060203]">
                    {/* Natural aspect ratio preserved 100% — zero cropping */}
                    <img
                      src={photo.src}
                      alt={`${photo.title} — ${photo.quote}`}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#e4c38e]/55 bg-[#090305]/75 text-[#f2dfb8] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Minimalist editorial metadata + unique quote beneath each plate */}
                  <figcaption className="px-1 pt-3.5 pb-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg font-medium tracking-wide text-[#faf3f0]">
                        {photo.title}
                      </span>
                      <span className="shrink-0 text-[10px] tracking-[0.22em] text-[#e4c38e]/85 uppercase">
                        No. {photo.plate} · {photo.mood}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-[15px] leading-relaxed italic text-[#cbb9be]">
                      &ldquo;{photo.quote}&rdquo;
                    </p>
                  </figcaption>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-screen uncropped Lightbox */}
      <AnimatePresence>
        {selectedPhoto && selectedPhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedPhotoIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060204]/95 p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhotoIdx(null);
              }}
              aria-label="Close photo view"
              className="fixed top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/35 bg-[#12040a]/90 text-[#faf3f0] transition-colors hover:border-[#e4c38e]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhotoIdx(
                  (selectedPhotoIdx - 1 + EXTRA_MOMENT_PHOTOS.length) %
                    EXTRA_MOMENT_PHOTOS.length
                );
              }}
              aria-label="Previous photo"
              className="fixed top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/28 bg-[#12040a]/85 text-[#faf3f0] transition-colors hover:border-[#e4c38e] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhotoIdx((selectedPhotoIdx + 1) % EXTRA_MOMENT_PHOTOS.length);
              }}
              aria-label="Next photo"
              className="fixed top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/28 bg-[#12040a]/85 text-[#faf3f0] transition-colors hover:border-[#e4c38e] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] max-w-4xl flex-col items-center text-center"
            >
              <div className="bg-[#090305] p-2 ring-1 ring-[#e4c38e]/32">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-h-[68vh] w-auto max-w-[88vw] object-contain"
                />
              </div>

              <p className="mt-5 text-[11px] tracking-[0.24em] text-[#e4c38e] uppercase">
                No. {selectedPhoto.plate} · {selectedPhoto.mood} · {selectedPhotoIdx + 1} /{' '}
                {EXTRA_MOMENT_PHOTOS.length}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#faf3f0]">
                {selectedPhoto.title}
              </h3>
              <p className="mt-2 max-w-xl font-serif text-lg leading-relaxed italic text-[#d5c1c6]">
                &ldquo;{selectedPhoto.quote}&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
