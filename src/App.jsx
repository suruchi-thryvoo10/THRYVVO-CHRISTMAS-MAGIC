import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Snowfall from './components/Snowfall';
import ChristmasLights from './components/ChristmasLights';
import SparkleBurst from './components/SparkleBurst';
import MusicController from './components/MusicController';
import ChristmasLanding from './components/ChristmasLanding';
import NameEntry from './components/NameEntry';
import ChristmasGreeting from './components/ChristmasGreeting';
import InvitationCard from './components/InvitationCard';
import ChristmasCountdown from './components/ChristmasCountdown';
import SurprisesSection from './components/SurprisesSection';
import RSVPSection from './components/RSVPSection';
import ShareGreeting from './components/ShareGreeting';
import ChristmasFinale from './components/ChristmasFinale';
import { loadVisitorName, saveVisitorName } from './utils/storage';
import { audioEngine } from './utils/audioEngine';

// Screens: 'landing' -> 'name' -> 'greeting' -> 'experience'
export default function App() {
  const [stage, setStage] = useState('landing');
  const [visitorName, setVisitorName] = useState(() => loadVisitorName());
  const [sparkleActive, setSparkleActive] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const userMutedRef = React.useRef(false);

  // Auto-start Christmas music by default.
  // Browsers only allow AudioContext to enter 'running' after a user gesture,
  // so we attempt immediately and also unlock cleanly on the very first click/tap/key.
  useEffect(() => {
    const runningNow = audioEngine.enableMusic();
    setMusicPlaying(Boolean(runningNow));

    const events = ['click', 'pointerdown', 'touchstart', 'keydown'];

    const removeUnlockListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockOnGesture, true));
    };

    const unlockOnGesture = (e) => {
      if (userMutedRef.current) {
        removeUnlockListeners();
        return;
      }
      // Let the music controller button handle its own toggle cleanly
      if (e.target?.closest?.('[data-music-control="true"]')) {
        return;
      }
      audioEngine.unlockAndPlay().then((started) => {
        if (started && !userMutedRef.current) {
          setMusicPlaying(true);
          removeUnlockListeners();
        }
      });
    };

    if (!runningNow) {
      events.forEach((evt) =>
        window.addEventListener(evt, unlockOnGesture, { capture: true, passive: true })
      );
    }

    return () => {
      removeUnlockListeners();
      audioEngine.disableMusic();
    };
  }, []);

  const triggerSparkleTransition = useCallback((nextStage) => {
    audioEngine.playSparkle();
    setSparkleActive(true);
    window.setTimeout(() => {
      setStage(nextStage);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 340);
    window.setTimeout(() => {
      setSparkleActive(false);
    }, 920);
  }, []);

  const handleToggleMusic = () => {
    // If browser kept AudioContext suspended, clicking the button unlocks & plays immediately
    // instead of toggling to muted.
    if (!audioEngine.isActuallyRunning()) {
      userMutedRef.current = false;
      audioEngine.unlockAndPlay().then((started) => {
        setMusicPlaying(started);
      });
      return;
    }
    audioEngine.disableMusic();
    userMutedRef.current = true;
    setMusicPlaying(false);
  };

  const handleSubmitName = (name) => {
    const saved = saveVisitorName(name);
    setVisitorName(saved);
    triggerSparkleTransition('greeting');
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRestart = () => {
    triggerSparkleTransition('landing');
  };

  const lightsOn = stage === 'greeting' || stage === 'experience';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#071D16] text-[#FFFDF7]">
      {/* Persistent festive atmosphere */}
      <ChristmasLights lightsOn={lightsOn} />
      <Snowfall intensity={stage === 'experience' ? 56 : 74} showGoldDust />
      <SparkleBurst active={sparkleActive} />

      {/* Main animated experience */}
      <main className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          {stage === 'landing' && (
            <motion.div
              key="stage-landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.55 }}
            >
              <ChristmasLanding
                onOpenSurprise={() => triggerSparkleTransition('name')}
              />
            </motion.div>
          )}

          {stage === 'name' && (
            <motion.div
              key="stage-name"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55 }}
            >
              <NameEntry
                initialName={visitorName}
                onSubmitName={handleSubmitName}
                onBack={() => setStage('landing')}
              />
            </motion.div>
          )}

          {stage === 'greeting' && (
            <motion.div
              key="stage-greeting"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.65 }}
            >
              <ChristmasGreeting
                visitorName={visitorName || 'Friend'}
                onRevealInvitation={() => triggerSparkleTransition('experience')}
              />
            </motion.div>
          )}

          {stage === 'experience' && (
            <motion.div
              key="stage-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65 }}
              className="w-full"
            >
              {/* Subtle sticky jump navigation for quick exploration */}
              <nav
                aria-label="Christmas celebration sections"
                className="fixed left-1/2 top-5 z-30 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#071D16]/75 px-3 py-1.5 text-xs font-medium text-[#FFFDF7]/85 shadow-xl backdrop-blur-md md:flex"
              >
                {[
                  ['invitation', 'Invitation'],
                  ['countdown', 'Countdown'],
                  ['surprises', 'Surprises'],
                  ['rsvp', 'RSVP'],
                  ['share', 'Share'],
                  ['finale', 'Finale'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleScrollTo(id)}
                    className="cursor-pointer rounded-full px-3 py-1 transition hover:bg-[#12372A] hover:text-[#F7DC88]"
                  >
                    {label}
                  </button>
                ))}
              </nav>

              <InvitationCard
                visitorName={visitorName || 'Friend'}
                onPlayChime={() => audioEngine.playChime()}
                onContinue={() => handleScrollTo('countdown')}
              />

              <ChristmasCountdown />

              <SurprisesSection
                visitorName={visitorName || 'Friend'}
                onPlayGiftSound={() => audioEngine.playGiftOpen()}
                onPlayChime={() => audioEngine.playChime()}
                onPlayWishSound={() => audioEngine.playWishStar()}
              />

              <RSVPSection
                visitorName={visitorName || 'Friend'}
                onPlayChime={() => audioEngine.playChime()}
              />

              <ShareGreeting visitorName={visitorName || 'Friend'} />

              <ChristmasFinale
                visitorName={visitorName || 'Friend'}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Visible, muted-by-default background music toggle */}
      <MusicController isPlaying={musicPlaying} onToggle={handleToggleMusic} />
    </div>
  );
}
