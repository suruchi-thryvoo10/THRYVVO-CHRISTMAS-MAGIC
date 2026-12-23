import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles } from 'lucide-react';

export default function SantaLetter({ visitorName, onPlayChime }) {
  const [open, setOpen] = useState(false);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) onPlayChime?.();
      return next;
    });
  };

  return (
    <div className="glass-festive relative flex flex-col items-center overflow-hidden rounded-[2rem] p-7 text-center shadow-2xl sm:p-10">
      <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#F7DC88] uppercase">
        <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
        Surprise #3
      </div>
      <h3 className="font-serif text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
        A Personal Letter From Santa 🎅
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#FFFDF7]/75">
        {open
          ? 'Tap below to tuck Santa’s letter neatly back into the envelope.'
          : 'Direct from the North Pole, sealed with a crimson ribbon just for you.'}
      </p>

      <div className="mt-8 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={toggleOpen}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Open your personal letter from Santa Claus"
              className="relative mx-auto flex h-44 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-[#D4AF37]/65 bg-gradient-to-br from-[#efe3cc] via-[#f7efe0] to-[#e6d5b5] shadow-[0_20px_45px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/60 sm:h-48"
            >
              {/* Red vertical ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-[#8f1818] via-[#B22222] to-[#8f1818]" />
              {/* Red horizontal ribbon */}
              <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-gradient-to-b from-[#cc2c2c] via-[#B22222] to-[#8f1818]" />

              {/* Wax Seal */}
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F7DC88] bg-gradient-to-br from-[#B22222] to-[#6e1111] text-2xl shadow-xl">
                <span role="img" aria-label="Santa">🎅</span>
              </div>
              <span className="relative z-10 mt-3 rounded-full bg-[#071D16]/85 px-4 py-1 text-xs font-semibold tracking-wider text-[#F7DC88] uppercase">
                Open Santa&apos;s Letter
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.55 }}
              className="parchment-paper relative rounded-2xl border-2 border-[#D4AF37]/75 p-6 text-left text-[#1f1912] sm:p-8"
            >
              {/* Decorative top ribbon accent */}
              <div className="mb-4 flex items-center justify-between border-b border-[#B22222]/25 pb-3">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#B22222] uppercase">
                  North Pole Express
                </span>
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              </div>

              <div className="space-y-3 font-serif text-lg leading-relaxed text-[#241b12] sm:text-xl">
                <p className="font-script text-3xl text-[#B22222]">
                  Dear {visitorName},
                </p>
                <p className="italic">Ho Ho Ho!</p>
                <p>
                  Santa checked his list twice, and guess what? Your name is
                  definitely on the nice list!
                </p>
                <p>
                  I hope your Christmas is filled with laughter, happiness,
                  wonderful surprises, and everything that makes you smile.
                </p>
                <p>Keep being amazing!</p>
                <p className="font-semibold text-[#12372A]">Merry Christmas!</p>
                <div className="pt-2">
                  <p className="text-base text-[#5a4632]">With love,</p>
                  <p className="font-script text-3xl text-[#B22222]">
                    Santa Claus 🎅
                  </p>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={toggleOpen}
                  className="cursor-pointer rounded-full border border-[#B22222]/40 bg-[#B22222]/10 px-4 py-1.5 text-xs font-semibold text-[#B22222] transition hover:bg-[#B22222] hover:text-[#FFFDF7]"
                >
                  Fold Letter
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
