import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function ChristmasGreeting({ visitorName, onRevealInvitation }) {
  const floatingStars = [
    { left: '10%', top: '20%', size: 'text-xl', delay: 0 },
    { left: '88%', top: '18%', size: 'text-2xl', delay: 0.5 },
    { left: '14%', top: '76%', size: 'text-lg', delay: 1.1 },
    { left: '85%', top: '74%', size: 'text-xl', delay: 1.6 },
    { left: '50%', top: '10%', size: 'text-sm', delay: 0.8 },
  ];

  return (
    <section
      aria-label="Personalised Christmas greeting"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
      style={{
        background:
          'radial-gradient(circle at 50% 30%, #1a4d3a 0%, #12372A 38%, #071D16 80%)',
      }}
    >
      {/* Radiant golden halo glowing behind card */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 1 }}
        transition={{ duration: 1.3, ease: 'easeOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.24)_0%,rgba(178,34,34,0.12)_42%,transparent_72%)] blur-2xl sm:h-[600px] sm:w-[600px]"
      />

      {/* Twinkling star accents */}
      {floatingStars.map((s, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.2, 0.9] }}
          transition={{ duration: 3, repeat: Infinity, delay: s.delay }}
          className={`pointer-events-none absolute text-[#F7DC88] ${s.size}`}
          style={{ left: s.left, top: s.top }}
        >
          ✦
        </motion.span>
      ))}

      <div className="relative z-20 mx-auto w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 36, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/50 bg-gradient-to-b from-[#12372A]/85 via-[#0d2a20]/90 to-[#071D16]/95 p-7 text-center shadow-[0_32px_90px_rgba(0,0,0,0.6),0_0_50px_rgba(212,175,55,0.16)] backdrop-blur-xl sm:p-12"
        >
          {/* Inner delicate gold frame */}
          <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#D4AF37]/25 sm:inset-4" />

          {/* Top festive ornament badge */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37]/70 bg-gradient-to-br from-[#B22222] to-[#7a1414] shadow-[0_0_28px_rgba(212,175,55,0.38)]"
          >
            <span className="text-2xl" role="img" aria-label="Christmas tree">
              🎄
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="font-script mb-2 text-2xl text-[#F7DC88] sm:text-3xl"
          >
            A Special Wish Just For You
          </motion.p>

          {/* Personalised Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif break-words text-3xl font-bold leading-tight tracking-wide text-[#FFFDF7] sm:text-5xl md:text-6xl"
          >
            MERRY CHRISTMAS,{' '}
            <span className="text-gold-gradient block sm:inline">
              {visitorName.toUpperCase()}!
            </span>{' '}
            <span role="img" aria-label="Christmas tree">
              🎄
            </span>
          </motion.h2>

          {/* Gold divider */}
          <div className="my-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37] sm:w-24" />
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF37] sm:w-24" />
          </div>

          {/* Greeting message paragraphs */}
          <div className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-[#FFFDF7]/90 sm:text-base md:text-lg">
            {EVENT_CONFIG.greetingLines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 + idx * 0.16 }}
                className={idx === 2 ? 'font-serif text-lg italic text-[#F7DC88] sm:text-2xl' : ''}
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Signature */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05 }}
            className="mt-6 text-xs font-medium tracking-[0.2em] text-[#D4AF37]/85 uppercase"
          >
            Warmest Wishes • {EVENT_CONFIG.companyName}
          </motion.p>

          {/* Next CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15 }}
            className="mt-9"
          >
            <motion.button
              type="button"
              onClick={onRevealInvitation}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#F7DC88]/75 bg-gradient-to-r from-[#D4AF37] via-[#f1d57a] to-[#b89228] px-7 py-4 text-xs font-bold tracking-wider text-[#071D16] uppercase shadow-[0_12px_36px_rgba(212,175,55,0.4)] transition-all hover:shadow-[0_16px_44px_rgba(212,175,55,0.58)] sm:px-9 sm:text-sm"
            >
              <Gift className="h-4 w-4 text-[#B22222]" />
              <span>WAIT... THERE&apos;S SOMETHING SPECIAL FOR YOU! 🎁</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
