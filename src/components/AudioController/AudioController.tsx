import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Volume2,
  VolumeX,
  Pause,
  Play,
  Heart,
  X,
} from 'lucide-react';

interface AudioControllerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  heartbeatEnabled: boolean;
  customTrackName: string | null;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onToggleHeartbeat: () => void;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  isPlaying,
  isMuted,
  volume,
  heartbeatEnabled,
  customTrackName,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onToggleHeartbeat,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-72 rounded-2xl border border-[#e4c38e]/28 bg-[#12040a]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#e4c38e]/14 pb-2.5">
              <div>
                <p className="text-[11px] tracking-[0.16em] text-[#e4c38e] uppercase">
                  Soundtrack
                </p>
                <p className="max-w-[180px] truncate text-xs text-[#faf3f0]">
                  {customTrackName || 'Ambient Romantic Piano'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close audio panel"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#cbb9be] hover:bg-[#2a0814] hover:text-[#faf3f0]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#6e1532] px-3 py-2 text-xs font-medium text-[#faf3f0] transition-colors hover:bg-[#8c1d41]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Music'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e4c38e]/25 text-[#f2dfb8] hover:bg-[#2a0814]"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="mt-3.5 flex items-center gap-3">
              <span className="text-[11px] text-[#cbb9be]">Vol</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Music volume"
                className="h-1 flex-1 cursor-pointer accent-[#e4c38e]"
              />
              <span className="tabular-nums text-[11px] text-[#e4c38e]">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#e4c38e]/12 pt-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#e8d5da]">
                <Heart className="h-3 w-3 text-[#eb8aa6]" />
                Heartbeat SFX
              </span>
              <button
                type="button"
                onClick={onToggleHeartbeat}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  heartbeatEnabled
                    ? 'bg-[#6e1532] text-[#faf3f0]'
                    : 'bg-[#210912] text-[#cbb9be]'
                }`}
              >
                {heartbeatEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-label="Open audio controls"
        className="ml-auto flex cursor-pointer items-center gap-2 rounded-full border border-[#e4c38e]/38 bg-[#18050c]/92 px-4 py-2.5 text-xs font-medium text-[#faf3f0] shadow-[0_14px_34px_rgba(0,0,0,0.7)] transition-colors hover:border-[#f6ced9] hover:bg-[#2e0917]"
      >
        {isMuted || !isPlaying ? (
          <VolumeX className="h-3.5 w-3.5 text-[#cbb9be]" />
        ) : (
          <Music className="h-3.5 w-3.5 text-[#e4c38e]" />
        )}
        <span className="hidden sm:inline">{isPlaying && !isMuted ? 'Music On' : 'Sound'}</span>
      </button>
    </div>
  );
};
