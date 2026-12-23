import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, Sparkles, RotateCcw } from 'lucide-react';
import { loadRSVP, saveRSVP, clearRSVP } from '../utils/storage';

const RSVP_OPTIONS = [
  {
    id: 'yes',
    label: 'YES! COUNT ME IN! ❤️',
    sub: "I'm ready for festive fun!",
    activeClass:
      'border-[#F7DC88] bg-gradient-to-br from-[#B22222] to-[#791414] shadow-[0_14px_38px_rgba(178,34,34,0.45)]',
    hoverClass: 'hover:border-[#E04B4B] hover:bg-[#B22222]/25',
  },
  {
    id: 'maybe',
    label: "MAYBE, I'LL CONFIRM SOON! 🎄",
    sub: 'Checking my holiday calendar',
    activeClass:
      'border-[#F7DC88] bg-gradient-to-br from-[#1b5740] to-[#0e3023] shadow-[0_14px_38px_rgba(27,87,64,0.5)]',
    hoverClass: 'hover:border-[#3E9A6F] hover:bg-[#12372A]/75',
  },
  {
    id: 'sending_love',
    label: 'SENDING LOVE FROM AFAR! 🎅',
    sub: "Celebrating with you in spirit",
    activeClass:
      'border-[#F7DC88] bg-gradient-to-br from-[#8f6e1c] to-[#5e460e] shadow-[0_14px_38px_rgba(212,175,55,0.38)]',
    hoverClass: 'hover:border-[#D4AF37] hover:bg-[#D4AF37]/20',
  },
];

function getRSVPResponseCopy(choice, name) {
  if (choice === 'yes') {
    return {
      title: `YAY, ${name}!`,
      lines: [
        "We're so excited to celebrate Christmas with you!",
        'Get ready for some amazing festive fun!',
      ],
      badge: 'See you in Red, White, or Green! ❤️🤍💚',
    };
  }
  if (choice === 'maybe') {
    return {
      title: `No worries, ${name}!`,
      lines: [
        'We hope to see you there. Keep the Christmas spirit alive!',
      ],
      badge: 'Our door is always open with warm cocoa & cheer! 🎄',
    };
  }
  return {
    title: `We'll miss you, ${name}!`,
    lines: ['Sending you lots of Christmas love and happiness!'],
    badge: 'Warmest hugs from the Thryvvo family! 🎅',
  };
}

export default function RSVPSection({ visitorName, onPlayChime }) {
  const [rsvp, setRsvp] = useState(() => loadRSVP());
  const [submitting, setSubmitting] = useState(false);

  const handleSelect = (optionId) => {
    if (submitting || (rsvp && rsvp.choice === optionId)) return;
    setSubmitting(true);
    const saved = saveRSVP(visitorName, optionId);
    onPlayChime?.();
    window.setTimeout(() => {
      setRsvp(saved);
      setSubmitting(false);
    }, 280);
  };

  const handleChangeChoice = () => {
    clearRSVP();
    setRsvp(null);
  };

  const responseCopy = rsvp ? getRSVPResponseCopy(rsvp.choice, visitorName) : null;

  return (
    <section
      id="rsvp"
      aria-label="Christmas Party RSVP"
      className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-24"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #12372A 0%, #071D16 74%)',
      }}
    >
      <div className="relative z-20 mx-auto max-w-4xl">
        <div className="glass-festive relative overflow-hidden rounded-[2rem] border-[#D4AF37]/50 p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:p-12">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#071D16]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#F7DC88] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            RSVP
          </div>

          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#FFFDF7] sm:text-4xl md:text-5xl">
            SO... ARE YOU JOINING THE{' '}
            <span className="text-gold-gradient">CHRISTMAS CELEBRATION?</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#FFFDF7]/80 sm:text-base">
            We&apos;re excited to celebrate with you!
          </p>

          <AnimatePresence mode="wait">
            {!rsvp ? (
              <motion.div
                key="rsvp-options"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                {RSVP_OPTIONS.map((opt) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    disabled={submitting}
                    onClick={() => handleSelect(opt.id)}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`cursor-pointer rounded-2xl border border-[#D4AF37]/35 bg-[#071D16]/70 px-5 py-6 text-center transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/50 disabled:opacity-60 ${opt.hoverClass}`}
                  >
                    <p className="font-serif text-lg font-bold leading-snug text-[#FFFDF7] sm:text-xl">
                      {opt.label}
                    </p>
                    <p className="mt-1.5 text-xs text-[#FFFDF7]/65">{opt.sub}</p>
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="rsvp-confirmed"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#D4AF37]/65 bg-[#071D16]/85 p-7 shadow-[0_0_45px_rgba(212,175,55,0.2)] sm:p-9"
              >
                <CheckCircle2 className="mx-auto mb-3 h-11 w-11 text-[#F7DC88]" />
                <h3 className="font-serif text-3xl font-bold text-[#FFFDF7] sm:text-4xl">
                  {responseCopy.title}
                </h3>
                <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#FFFDF7]/90 sm:text-base">
                  {responseCopy.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <p className="mt-4 inline-block rounded-full border border-[#D4AF37]/40 bg-[#12372A]/80 px-4 py-1.5 text-xs font-medium text-[#F7DC88]">
                  {responseCopy.badge}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#FFFDF7]/55">
                  <span>
                    Saved on:{' '}
                    {new Date(rsvp.timestamp).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                  <span>•</span>
                  <button
                    type="button"
                    onClick={handleChangeChoice}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#D4AF37] underline-offset-4 hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Change my answer
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Transparent local-storage notice */}
          <div className="mx-auto mt-7 flex max-w-xl items-start justify-center gap-2 rounded-xl border border-[#FFFDF7]/15 bg-[#071D16]/60 px-4 py-3 text-left text-[11px] leading-relaxed text-[#FFFDF7]/65 sm:items-center sm:text-center sm:text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37] sm:mt-0" />
            <span>
              <strong>Note:</strong> This website runs without a backend server. Your RSVP choice is saved locally in your browser storage on this device only and is <em>not</em> automatically sent to the organisers.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
