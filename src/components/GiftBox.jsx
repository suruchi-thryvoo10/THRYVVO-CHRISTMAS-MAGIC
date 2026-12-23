import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';

const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = -Math.PI + (i / 17) * Math.PI;
  const dist = 70 + (i % 4) * 32;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 28,
    size: 5 + (i % 3) * 3,
    color: i % 3 === 0 ? '#FFFDF7' : i % 4 === 0 ? '#E04B4B' : '#D4AF37',
  };
});

export default function GiftBox({ visitorName, onPlayGiftSound }) {
  const [opened, setOpened] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleOpen = () => {
    setOpened(true);
    setBurstKey((k) => k + 1);
    onPlayGiftSound?.();
  };

  const handleReplay = () => {
    setOpened(false);
    window.setTimeout(() => {
      setOpened(true);
      setBurstKey((k) => k + 1);
      onPlayGiftSound?.();
    }, 320);
  };

  return (
    <div className="glass-festive relative flex flex-col items-center overflow-hidden rounded-[2rem] p-7 text-center shadow-2xl sm:p-10">
      <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#F7DC88] uppercase">
        <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
        Surprise #1
      </div>
      <h3 className="font-serif text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
        Open Your Christmas Gift 🎁
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#FFFDF7]/75">
        {opened
          ? "Santa left a little note tucked beneath the golden ribbon!"
          : 'Tap the gift box to unwrap your personalised surprise.'}
      </p>

      {/* Interactive Gift Stage */}
      <div className="relative mt-8 flex min-h-[210px] w-full flex-col items-center justify-center">
        {/* Sparkle Burst */}
        <AnimatePresence>
          {opened && (
            <div
              key={burstKey}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              {BURST_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  className="absolute rounded-full"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 12px ${p.color}`,
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Gift Box Button */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={!opened ? { scale: 1.06, rotate: [-1.5, 1.5, -1.5, 0] } : undefined}
          whileTap={{ scale: 0.95 }}
          aria-label="Open your animated Christmas gift box"
          className="relative flex h-36 w-36 cursor-pointer flex-col items-center justify-end focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/60"
        >
          {/* Glow underneath */}
          <div className="absolute inset-x-2 bottom-0 h-5 rounded-full bg-[#D4AF37]/25 blur-lg" />

          {/* Lid */}
          <motion.div
            animate={
              opened
                ? { y: -74, x: 26, rotate: 24, opacity: 0.25 }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            className="relative z-20 h-9 w-36 rounded-lg border border-[#F7DC88]/70 bg-gradient-to-b from-[#cc2c2c] to-[#8f1818] shadow-lg"
          >
            {/* Lid vertical ribbon */}
            <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-[#b89228] via-[#f7dc88] to-[#b89228]" />
            {/* Bow loops */}
            <div className="absolute -top-5 left-1/2 flex -translate-x-1/2 items-end gap-0.5">
              <span className="h-6 w-8 -rotate-12 rounded-full border-2 border-[#F7DC88] bg-[#D4AF37]/50" />
              <span className="h-6 w-8 rotate-12 rounded-full border-2 border-[#F7DC88] bg-[#D4AF37]/50" />
            </div>
          </motion.div>

          {/* Box body */}
          <div className="relative z-10 h-24 w-32 overflow-hidden rounded-b-xl border border-t-0 border-[#F7DC88]/50 bg-gradient-to-br from-[#B22222] via-[#961a1a] to-[#630f0f] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-[#b89228] via-[#f7dc88] to-[#b89228]" />
            <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-gradient-to-b from-[#f7dc88] via-[#d4af37] to-[#b89228]" />
            {/* Warm inner glow when opened */}
            {opened && (
              <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#FFF7D6]/85 to-transparent" />
            )}
          </div>
        </motion.button>

        {/* Personalised Surprise Reveal */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-6 w-full max-w-md rounded-2xl border border-[#D4AF37]/60 bg-[#071D16]/85 p-5 shadow-[0_0_35px_rgba(212,175,55,0.2)]"
            >
              <p className="font-script text-2xl text-[#F7DC88]">
                Surprise, {visitorName}!
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#FFFDF7]/90 sm:text-base">
                You are officially on Santa&apos;s nice list this year!
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FFFDF7]/85">
                Keep smiling, spreading happiness, and making every moment special.
              </p>
              <p className="mt-2 font-serif text-lg font-semibold text-[#F7DC88]">
                Merry Christmas! 🎄✨
              </p>

              <button
                type="button"
                onClick={handleReplay}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#12372A]/80 px-4 py-2 text-xs font-medium text-[#FFFDF7] transition hover:border-[#D4AF37] hover:bg-[#1a4c3a]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#D4AF37]" />
                Replay Gift Animation
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
