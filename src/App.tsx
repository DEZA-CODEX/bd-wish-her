/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CONTENT_STORAGE_KEY, DEFAULT_CONTENT } from './data/defaultContent';
import type { MemoryPhoto, UniverseContent } from './types/content';
import { getAllMediaAssets } from './utils/mediaStore';
import { audioEngine } from './utils/audioEngine';
import { HeartCanvas3D } from './components/IntroScene/HeartCanvas3D';
import { IntroScene } from './components/IntroScene/IntroScene';
import { BirthdayReveal } from './components/BirthdayReveal/BirthdayReveal';
import { MemoryGallery } from './components/MemoryGallery/MemoryGallery';
import { MomentsReel } from './components/MomentsReel/MomentsReel';
import { LoveLetter } from './components/LoveLetter/LoveLetter';
import { AdorationSection } from './components/AdorationSection/AdorationSection';
import { LoveAndDesire } from './components/LoveAndDesire/LoveAndDesire';
import { PromisesSection } from './components/PromisesSection/PromisesSection';
import { CinematicRecap } from './components/CinematicRecap/CinematicRecap';
import { ForeverSection } from './components/ForeverSection/ForeverSection';
import { Navigation } from './components/Navigation/Navigation';
import { AudioController } from './components/AudioController/AudioController';
import { RomanticCursorTrail } from './components/shared/RomanticCursorTrail';
import { ThangameyPopup } from './components/ForeverSection/ThangameyPopup';
import { EXTRA_MOMENT_PHOTOS } from './data/extraMoments';

function loadSavedContent(): UniverseContent {
  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<UniverseContent>;
    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      memories:
        Array.isArray(parsed.memories) && parsed.memories.length > 0
          ? parsed.memories.filter((m) => !m.isUploaded)
          : DEFAULT_CONTENT.memories,
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export default function App() {
  const [content] = useState<UniverseContent>(loadSavedContent);
  const [savedUploadedPhotos, setSavedUploadedPhotos] = useState<MemoryPhoto[]>([]);
  const [savedVideoUrl, setSavedVideoUrl] = useState<string | null>(null);
  const [savedVideoName, setSavedVideoName] = useState<string | null>(null);

  const [isOpened, setIsOpened] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [activeSection, setActiveSection] = useState('reveal');
  const [audioState, setAudioState] = useState(() => audioEngine.getState());
  const [showEndPopup, setShowEndPopup] = useState(false);
  const [popupArmed, setPopupArmed] = useState(true);

  // Restore any content media already saved in IndexedDB so nothing previously added is lost
  useEffect(() => {
    let active = true;
    const objectUrls: string[] = [];

    getAllMediaAssets().then((assets) => {
      if (!active) return;
      const photos: MemoryPhoto[] = [];
      for (const asset of assets) {
        const url = URL.createObjectURL(asset.blob);
        objectUrls.push(url);
        if (asset.kind === 'photo') {
          photos.push({
            id: asset.id,
            src: url,
            caption: asset.caption || 'Another beautiful memory with you.',
            momentTag: asset.momentTag || 'Our Memory',
            orientation: asset.orientation || 'landscape',
            isUploaded: true,
          });
        } else if (asset.kind === 'video') {
          setSavedVideoUrl(url);
          setSavedVideoName(asset.name);
        } else if (asset.kind === 'audio') {
          audioEngine.setCustomTrack(url, asset.name);
          setAudioState(audioEngine.getState());
        }
      }
      if (photos.length > 0) {
        setSavedUploadedPhotos(photos);
      }
    });

    return () => {
      active = false;
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  useEffect(() => {
    if (!isOpened) return;
    const sectionIds = [
      'reveal',
      'memories',
      'moments',
      'letter',
      'adoration',
      'desire',
      'promises',
      'recap',
      'forever',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.7] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isOpened]);

  // Trigger the "love you di thangameyyyy" falling hearts & kisses popup when scrolling to the end
  useEffect(() => {
    if (!isOpened) return;
    const onScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight <= window.innerHeight + 100) return;

      if (scrollBottom >= docHeight - 60) {
        if (popupArmed && !showEndPopup) {
          setShowEndPopup(true);
          setPopupArmed(false);
        }
      } else if (scrollBottom < docHeight * 0.78) {
        if (!popupArmed) {
          setPopupArmed(true);
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpened, popupArmed, showEndPopup]);

  const allMemories = [...content.memories, ...savedUploadedPhotos];
  const recapMemories: MemoryPhoto[] = [
    ...allMemories,
    ...EXTRA_MOMENT_PHOTOS.map((p) => ({
      id: p.id,
      src: p.src,
      caption: p.quote,
      momentTag: p.title,
      orientation: p.orientation,
    })),
  ];

  const handleOpenSurprise = () => {
    setBurstSignal((s) => s + 1);
    audioEngine.playHeartbeatOnce();
    audioEngine.playShimmerChime();
    audioEngine.startMusic();
    setAudioState(audioEngine.getState());

    window.setTimeout(() => {
      setIsOpened(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 520);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#080305] text-[#faf3f0]">
        <RomanticCursorTrail />

        {/* Persistent hero 3D WebGL Heart Canvas shared across Section 01 & Section 02 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
            !isOpened || activeSection === 'reveal' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #3a0b1d 0%, #16040b 48%, #070204 100%)',
          }}
        >
          <HeartCanvas3D burstSignal={burstSignal} revealed={isOpened} />
        </div>

        <IntroScene
          introLineOne={content.introLineOne}
          introLineTwo={content.introLineTwo}
          isOpened={isOpened}
          onOpenSurprise={handleOpenSurprise}
        />

        {isOpened && (
          <>
            <Navigation activeSection={activeSection} />

            <main className="relative z-10">
              <BirthdayReveal
                headline={content.birthdayHeadline}
                subtitle={content.birthdaySubtitle}
                mainMessage={content.mainMessage}
                wifeName={content.wifeName}
                onExploreMemories={() => {
                  document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />

              <MemoryGallery memories={allMemories} />

              <MomentsReel />

              <LoveLetter
                heading={content.letterHeading}
                greeting={content.letterGreeting}
                body={content.letterBody}
                closing={content.letterClosing}
                signature={content.letterSignature}
              />

              <AdorationSection reasons={content.adorationReasons} />

              <LoveAndDesire themes={content.loveThemes} />

              <PromisesSection />

              <CinematicRecap
                memories={recapMemories}
                endingQuote={content.recapEndingQuote}
                finalLine={content.recapFinalLine}
                uploadedVideoUrl={savedVideoUrl}
                uploadedVideoName={savedVideoName}
              />

              <ForeverSection
                lineOne={content.foreverLineOne}
                lineTwo={content.foreverLineTwo}
                closing={content.foreverClosing}
              />
            </main>

            <AudioController
              isPlaying={audioState.isPlaying}
              isMuted={audioState.isMuted}
              volume={audioState.volume}
              heartbeatEnabled={audioState.heartbeatEnabled}
              customTrackName={audioState.customTrackName}
              onTogglePlay={() => {
                audioEngine.toggleMusic();
                setAudioState(audioEngine.getState());
              }}
              onToggleMute={() => {
                audioEngine.setMuted(!audioState.isMuted);
                setAudioState(audioEngine.getState());
              }}
              onVolumeChange={(val) => {
                audioEngine.setVolume(val);
                if (val > 0 && audioState.isMuted) audioEngine.setMuted(false);
                setAudioState(audioEngine.getState());
              }}
              onToggleHeartbeat={() => {
                audioEngine.setHeartbeatEnabled(!audioState.heartbeatEnabled);
                setAudioState(audioEngine.getState());
              }}
            />

            <ThangameyPopup
              open={showEndPopup}
              onClose={() => setShowEndPopup(false)}
            />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
