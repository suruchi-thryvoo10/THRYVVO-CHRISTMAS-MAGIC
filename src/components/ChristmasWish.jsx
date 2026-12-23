import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, Lock, Sparkles } from 'lucide-react';
import { loadWishCount, savePrivateWish } from '../utils/storage';

export default function ChristmasWish({ onPlayWishSound }) {
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');
  const [flying, setFlying] = useState(false);
  const [sent, setSent] = useState(false);
  const [wishCount, setWishCount] = useState(() => loadWishCount());

  const handleSendWish = (e) => {
    e.preventDefault();
    const cleaned = wish.trim();
    if (!cleaned) {
      setError('Write your secret Christmas wish first so the shooting star can carry it!');
      return;
    }
    setError('');
    setFlying(true);
    onPlayWishSound?.();

    const nextCount = savePrivateWish(cleaned);
    setWishCount(nextCount);
    setWish('');

    window.setTimeout(() => {
      setFlying(false);
      setSent(true);
    }, 1200);
  };

  return (
    <div className="glass-festive relative overflow-hidden rounded-[2rem] border-[#D4AF37]/45 p-7 text-center shadow-2xl sm:p-10">
      {/* Night-sky shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(212,175,55,0.16),transparent_48%)]"
      />

      {/* Animated shooting star crossing the card */}
      <AnimatePresence>
        {flying && (
          <motion.div
            aria-hidden="true"
            initial={{ left: '15%', top: '72%', opacity: 0, scale: 0.5 }}
            animate={{ left: '92%', top: '8%', opacity: [0, 1, 1, 0], scale: [0.6, 1.3, 0.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-30 flex items-center"
          >
            <span className="h-1 w-24 -rotate-35 rounded-full bg-gradient-to-r from-transparent via-[#F7DC88] to-[#FFFDF7] blur-[1px]" />
            <Star className="-ml-3 h-7 w-7 fill-[#FFF7D6] text-[#F7DC88] drop-shadow-[0_0_20px_rgba(255,247,214,1)]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#F7DC88] uppercase">
          <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
          Surprise #4
        </div>
        <h3 className="font-serif text-3xl font-bold text-[#FFFDF7] sm:text-4xl">
          MAKE A WISH <span className="text-gold-gradient">BEFORE YOU GO!</span>
        </h3>
        <p className="mt-2 text-sm text-[#FFFDF7]/80 sm:text-base">
          Every Christmas wish deserves a little magic.
        </p>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="wish-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSendWish}
              noValidate
              className="mt-6 space-y-4"
            >
              <label htmlFor="christmas-wish-input" className="sr-only">
                Write your private Christmas wish
              </label>
              <textarea
                id="christmas-wish-input"
                rows={4}
                maxLength={400}
                value={wish}
                onChange={(e) => {
                  setWish(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Write your Christmas wish here..."
                className="w-full resize-none rounded-2xl border border-[#D4AF37]/40 bg-[#071D16]/80 p-4 text-sm text-[#FFFDF7] placeholder-[#FFFDF7]/45 shadow-inner outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 sm:p-5 sm:text-base"
              />
              {error && (
                <p role="alert" className="text-xs font-medium text-[#F7DC88]">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={flying}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F7DC88]/75 bg-gradient-to-r from-[#D4AF37] via-[#f1d57a] to-[#b89228] px-7 py-3.5 text-xs font-bold tracking-wider text-[#071D16] uppercase shadow-[0_12px_32px_rgba(212,175,55,0.35)] transition hover:shadow-[0_16px_42px_rgba(212,175,55,0.5)] disabled:opacity-70 sm:text-sm"
              >
                <Send className="h-4 w-4 text-[#B22222]" />
                <span>
                  {flying ? 'Sending to the North Pole...' : 'SEND MY WISH TO THE NORTH POLE ✨'}
                </span>
              </motion.button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#FFFDF7]/50">
                <Lock className="h-3 w-3 text-[#D4AF37]" />
                <span>
                  Your wish stays completely private on this device and is never displayed publicly.
                </span>
              </p>
            </motion.form>
          ) : (
            <motion.div
              key="wish-sent"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-7 rounded-2xl border border-[#D4AF37]/60 bg-[#071D16]/85 px-6 py-7 shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              <Sparkles className="mx-auto mb-3 h-8 w-8 text-[#F7DC88]" />
              <p className="font-serif text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
                Your wish has been sent to the North Pole!
              </p>
              <p className="mt-2 font-script text-2xl text-[#F7DC88] sm:text-3xl">
                May magic find its way to you.
              </p>
              {wishCount > 0 && (
                <p className="mt-3 text-xs text-[#FFFDF7]/60">
                  Private wishes sent from this device: {wishCount} (stored locally &amp; never shared)
                </p>
              )}
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 cursor-pointer rounded-full border border-[#D4AF37]/50 bg-[#12372A]/80 px-5 py-2 text-xs font-semibold text-[#FFFDF7] transition hover:bg-[#1b4e3c]"
              >
                Make Another Wish ⭐
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
