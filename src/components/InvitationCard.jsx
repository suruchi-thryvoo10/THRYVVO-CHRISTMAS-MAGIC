import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, MailOpen, ArrowDown, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import DressCode from './DressCode';

export default function InvitationCard({ visitorName, onPlayChime, onContinue }) {
  const [opened, setOpened] = useState(false);

  const handleOpenEnvelope = () => {
    if (!opened) {
      onPlayChime?.();
      setOpened(true);
    }
  };

  const quickDetails = [
    { icon: Calendar, label: 'Date', value: EVENT_CONFIG.eventDateDisplay },
    { icon: Clock, label: 'Time', value: EVENT_CONFIG.eventTimeDisplay },
    { icon: MapPin, label: 'Venue', value: EVENT_CONFIG.venue },
  ];

  return (
    <section
      id="invitation"
      aria-label="Thryvvo Christmas Celebration 2026 Invitation"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 md:pt-28"
      style={{
        background:
          'linear-gradient(180deg, #071D16 0%, #0d2b20 45%, #12372A 78%, #071D16 100%)',
      }}
    >
      <div className="relative z-20 mx-auto w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {!opened ? (
            /* Animated Wax-Sealed Envelope */
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateX: -25, y: -24 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto text-center"
            >
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto block w-full cursor-pointer rounded-[2rem] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/60"
                aria-label="Click to open your Thryvvo Christmas Party invitation envelope"
              >
                <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#D4AF37]/70 bg-gradient-to-br from-[#8f1a1a] via-[#B22222] to-[#681010] px-6 py-14 shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_45px_rgba(212,175,55,0.22)] sm:px-10 sm:py-16">
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 600 220"
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 w-full opacity-55 sm:h-36"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,0 L300,155 L600,0"
                      fill="rgba(7,29,22,0.22)"
                      stroke="#D4AF37"
                      strokeWidth="2.5"
                    />
                  </svg>

                  {/* Gold trim */}
                  <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#F7DC88]/40" />

                  {/* Pulsing Wax Seal */}
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="relative z-10 mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f7dc88] bg-gradient-to-br from-[#D4AF37] via-[#f1d57a] to-[#9a761c] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                  >
                    <MailOpen className="h-8 w-8 text-[#071D16]" />
                  </motion.div>

                  <p className="font-script relative z-10 text-3xl text-[#FFFDF7] sm:text-4xl">
                    For {visitorName}
                  </p>
                  <p className="relative z-10 mt-2 text-xs font-semibold tracking-[0.22em] text-[#F7DC88] uppercase">
                    Tap to open your invitation ✨
                  </p>
                </div>
              </motion.button>
            </motion.div>
          ) : (
            /* Single Compact Animated Invitation Card */
            <motion.div
              key="single-card"
              initial={{ opacity: 0, y: 36, scale: 0.92, rotateX: 14 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1100 }}
            >
              <div className="parchment-paper relative overflow-hidden rounded-[2rem] border-2 border-[#D4AF37]/85 px-6 py-8 text-center text-[#071D16] sm:px-10 sm:py-10">
                {/* Subtle animated gold shimmer sweep on reveal */}
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-120%', opacity: 0.7 }}
                  animate={{ x: '220%', opacity: 0 }}
                  transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFFDF7]/65 to-transparent"
                />

                {/* Inner classic letter borders */}
                <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#D4AF37]/55 sm:inset-4" />

                {/* Corner ornaments */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, rotate: -25 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.25, type: 'spring' }}
                  className="absolute left-5 top-5 text-lg sm:left-7 sm:top-7"
                >
                  🎄
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, rotate: 25 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.25, type: 'spring' }}
                  className="absolute right-5 top-5 text-lg sm:right-7 sm:top-7"
                >
                  🎄
                </motion.span>

                <div className="relative z-10">
                  {/* Heading */}
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.45 }}
                    className="text-xs font-bold tracking-[0.22em] text-[#B22222] uppercase"
                  >
                    HO HO HO! YOU&apos;RE INVITED, {visitorName.toUpperCase()}! 🎅
                  </motion.p>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.24, duration: 0.55 }}
                    className="mt-2.5 font-serif text-3xl font-bold leading-tight text-[#12372A] sm:text-4xl md:text-[2.6rem]"
                  >
                    {EVENT_CONFIG.eventName.toUpperCase()}
                  </motion.h2>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.34, duration: 0.5 }}
                    className="my-4 flex items-center justify-center gap-3"
                  >
                    <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                    <Sparkles className="h-3.5 w-3.5 text-[#B22222]" />
                    <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
                  </motion.div>

                  {/* Concise one-line invitation message */}
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.5 }}
                    className="mx-auto max-w-md text-sm leading-relaxed text-[#12372A]/90 sm:text-base"
                  >
                    {EVENT_CONFIG.invitationIntro[0]}
                  </motion.p>

                  {/* Inline Event Details (no nested box) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.55 }}
                    className="mt-6 flex flex-col items-center justify-center gap-3 border-t border-[#D4AF37]/35 pt-5 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3"
                  >
                    {quickDetails.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2 text-left text-sm text-[#12372A]"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#B22222]" />
                          <span>
                            <strong className="font-semibold text-[#071D16]">
                              {item.value}
                            </strong>
                          </span>
                        </div>
                      );
                    })}
                  </motion.div>

                  {/* Inline Dress Code pills (same single card) */}
                  <DressCode />

                  {/* Next button */}
                  {onContinue && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.45 }}
                      className="mt-7"
                    >
                      <motion.button
                        type="button"
                        onClick={onContinue}
                        whileHover={{ scale: 1.04, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#12372A] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FFFDF7] uppercase shadow-lg transition hover:bg-[#B22222]"
                      >
                        <span>Countdown &amp; Surprises</span>
                        <ArrowDown className="h-3.5 w-3.5" />
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
