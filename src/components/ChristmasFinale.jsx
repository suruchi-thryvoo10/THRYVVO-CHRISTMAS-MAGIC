import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

const FIREWORKS = [
  { left: '16%', top: '24%', delay: 0 },
  { left: '82%', top: '22%', delay: 1.4 },
  { left: '28%', top: '65%', delay: 2.6 },
  { left: '74%', top: '68%', delay: 3.8 },
];

export default function ChristmasFinale({ visitorName, onRestart }) {
  return (
    <section
      id="finale"
      aria-label="Final Christmas message"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-24 sm:px-6"
    >
      {/* Finale scenic illustration */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/finale-bg.jpg')`,
        }}
      />
      {/* Rich atmospheric overlay so white & gold typography glows crisply */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(18,55,42,0.5) 0%, rgba(7,29,22,0.82) 66%, rgba(4,14,10,0.96) 100%)',
        }}
      />

      {/* Subtle golden firework bursts */}
      {FIREWORKS.map((fw, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: fw.left, top: fw.top }}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 1.8, 2.2], opacity: [0, 0.55, 0] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            repeatDelay: 2.2,
            delay: fw.delay,
            ease: 'easeOut',
          }}
        >
          <div className="h-full w-full rounded-full border border-[#F7DC88]/50 bg-[radial-gradient(circle,rgba(255,247,214,0.45)_0%,rgba(212,175,55,0.18)_45%,transparent_72%)]" />
        </motion.div>
      ))}

      <div className="relative z-20 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="rounded-[2rem] border border-[#D4AF37]/45 bg-[#071D16]/65 px-6 py-12 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-12 sm:py-14"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37]/75 bg-gradient-to-br from-[#12372A] to-[#071D16] text-3xl shadow-[0_0_32px_rgba(212,175,55,0.4)]"
          >
            <span role="img" aria-label="Christmas tree">🎄</span>
          </motion.div>

          <p className="font-script mb-2 text-2xl text-[#F7DC88] sm:text-3xl">
            With Love &amp; Festive Cheer
          </p>

          <h2 className="font-serif break-words text-3xl font-bold leading-tight text-[#FFFDF7] sm:text-4xl md:text-5xl">
            THANK YOU FOR BEING PART OF THIS CHRISTMAS MAGIC,{' '}
            <span className="text-gold-gradient block sm:inline">
              {visitorName.toUpperCase()}!
            </span>
          </h2>

          <div className="my-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <div className="mx-auto max-w-xl space-y-3.5 text-sm leading-relaxed text-[#FFFDF7]/90 sm:text-base md:text-lg">
            {EVENT_CONFIG.finaleLines.map((line, i) => (
              <p
                key={i}
                className={
                  i === 2 ? 'pt-2 font-serif text-xl font-semibold italic text-[#F7DC88] sm:text-2xl' : ''
                }
              >
                {line}
              </p>
            ))}
          </div>

          <div className="mt-9">
            <motion.button
              type="button"
              onClick={onRestart}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#F7DC88]/75 bg-gradient-to-r from-[#D4AF37] via-[#f1d57a] to-[#b89228] px-7 py-4 text-xs font-bold tracking-wider text-[#071D16] uppercase shadow-[0_14px_38px_rgba(212,175,55,0.4)] transition hover:shadow-[0_18px_46px_rgba(212,175,55,0.58)] sm:px-9 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4 text-[#B22222]" />
              <span>EXPERIENCE THE MAGIC AGAIN 🎄</span>
            </motion.button>
          </div>

          <p className="mt-8 text-[11px] tracking-[0.2em] text-[#FFFDF7]/50 uppercase">
            Made with Magic for {EVENT_CONFIG.companyName} • Christmas 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
