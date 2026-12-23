import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Clock } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

function calculateRemaining(targetISO) {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return {
      isStarted: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { isStarted: false, days, hours, minutes, seconds };
}

const pad = (num) => String(num).padStart(2, '0');

export default function ChristmasCountdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateRemaining(EVENT_CONFIG.eventTargetISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateRemaining(EVENT_CONFIG.eventTargetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: pad(timeLeft.days) },
    { label: 'HOURS', value: pad(timeLeft.hours) },
    { label: 'MINUTES', value: pad(timeLeft.minutes) },
    { label: 'SECONDS', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Christmas Celebration Countdown"
      className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-24"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, #12372A 0%, #071D16 74%)',
      }}
    >
      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#071D16]/70 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#F7DC88] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
            {EVENT_CONFIG.eventDateDisplay} • {EVENT_CONFIG.eventTimeDisplay}
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold tracking-wide text-[#FFFDF7] sm:text-5xl">
            THE MAGIC <span className="text-gold-gradient">BEGINS IN...</span>
          </h2>
        </motion.div>

        {timeLeft.isStarted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-festive mx-auto mt-10 max-w-2xl rounded-3xl border-[#D4AF37]/60 px-6 py-10 shadow-[0_0_50px_rgba(212,175,55,0.22)]"
          >
            <Sparkles className="mx-auto mb-3 h-9 w-9 text-[#F7DC88]" />
            <p className="font-serif text-3xl font-bold text-[#FFFDF7] sm:text-4xl">
              The Christmas Celebration Has Begun!
            </p>
            <p className="mt-2 text-sm text-[#FFFDF7]/80 sm:text-base">
              Head over to {EVENT_CONFIG.venue} and celebrate with the Thryvvo family! 🎄🎉
            </p>
          </motion.div>
        ) : (
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-gradient-to-b from-[#12372A]/85 to-[#071D16]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_25px_rgba(212,175,55,0.12)] sm:p-7"
              >
                {/* Top festive dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                />
                <div className="font-serif text-4xl font-bold tabular-nums text-[#FFFDF7] drop-shadow-[0_0_18px_rgba(212,175,55,0.4)] sm:text-6xl">
                  {unit.value}
                </div>
                <div className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-[#F7DC88] uppercase sm:text-xs">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
