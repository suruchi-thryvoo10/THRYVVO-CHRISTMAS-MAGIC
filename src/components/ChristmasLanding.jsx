import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';

function FlyingSleigh() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-18vw', y: 12, opacity: 0 }}
      animate={{
        x: ['-18vw', '40vw', '115vw'],
        y: [16, -6, 10],
        opacity: [0, 0.72, 0.72, 0],
      }}
      transition={{
        duration: 24,
        repeat: Infinity,
        repeatDelay: 8,
        ease: 'linear',
      }}
      className="pointer-events-none absolute left-0 top-[14%] z-10 hidden sm:block"
    >
      <div className="relative flex items-center gap-1 opacity-80 drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]">
        {/* Stardust trail */}
        <div className="h-0.5 w-24 rounded-full bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#FFFDF7]" />
        <svg width="118" height="36" viewBox="0 0 118 36" fill="none" className="text-[#FFFDF7]">
          {/* Sleigh */}
          <path
            d="M8 24H30C34 24 36 20 35 16L31 15C30 18 28 20 25 20H12L10 12H5L8 24Z"
            fill="currentColor"
            opacity="0.92"
          />
          <path
            d="M6 27H32C36 27 39 24 40 21"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Santa silhouette */}
          <circle cx="19" cy="12" r="3.2" fill="currentColor" />
          <path d="M16 15L22 15L23 20H15L16 15Z" fill="#B22222" />
          {/* Reins */}
          <path d="M35 16C48 16 62 15 74 15" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 2" />
          {/* Reindeer 1 */}
          <g transform="translate(62, 9)">
            <ellipse cx="10" cy="10" rx="7" ry="3.5" fill="currentColor" />
            <path d="M15 8L19 4L21 5L17 10Z" fill="currentColor" />
            <path d="M18 4L17 0M19 4L21 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M6 13L4 19M13 13L16 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          {/* Reindeer 2 (lead) */}
          <g transform="translate(86, 6)">
            <ellipse cx="10" cy="10" rx="7" ry="3.5" fill="currentColor" />
            <path d="M15 8L19 4L21 5L17 10Z" fill="currentColor" />
            <path d="M18 4L17 0M19 4L21 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M6 13L4 19M13 13L16 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="21.5" cy="5.2" r="1.6" fill="#E04B4B" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

function DecoratedTreeSilhouette({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M110 28L54 114H84L38 182H76L24 248H196L144 182H182L136 114H166L110 28Z" fill="#0B2A1F" />
      <path d="M110 28L54 114H84L38 182H76L24 248H196L144 182H182L136 114H166L110 28Z" stroke="#D4AF37" strokeOpacity="0.22" strokeWidth="1.5" />
      <rect x="96" y="248" width="28" height="28" rx="4" fill="#3D2614" />
      {/* Star */}
      <path
        d="M110 6L115 19L129 20L118 29L121 43L110 35L99 43L102 29L91 20L105 19L110 6Z"
        fill="#D4AF37"
        className="animate-twinkle"
      />
      {/* Garland curves */}
      <path d="M80 96Q110 118 140 96" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M62 152Q110 182 158 152" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M44 216Q110 248 176 216" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
      {/* Ornaments */}
      {[
        [95, 86, '#B22222'],
        [126, 92, '#D4AF37'],
        [78, 146, '#FFFDF7'],
        [112, 138, '#B22222'],
        [142, 152, '#D4AF37'],
        [68, 206, '#D4AF37'],
        [100, 224, '#B22222'],
        [134, 212, '#FFFDF7'],
        [158, 228, '#B22222'],
      ].map(([cx, cy, fill], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={i % 2 === 0 ? 4.5 : 3.8}
          fill={fill}
          className="animate-twinkle"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </svg>
  );
}

export default function ChristmasLanding({ onOpenSurprise }) {
  return (
    <section
      aria-label="Magical Christmas welcome"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
    >
      {/* Layered cinematic night backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-bg.jpg')`,
        }}
      />
      {/* Rich fallback & atmospheric gradient vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(18,55,42,0.45) 0%, rgba(7,29,22,0.78) 62%, rgba(4,16,12,0.95) 100%)',
        }}
      />

      {/* Glowing moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[10%] h-24 w-24 rounded-full bg-[#FFFDF7]/90 shadow-[0_0_80px_28px_rgba(255,247,214,0.28)] sm:h-32 sm:w-32"
      />

      {/* Animated Santa sleigh in distance */}
      <FlyingSleigh />

      {/* Decorative side trees framing content (adds storybook depth even without hero image) */}
      <DecoratedTreeSilhouette className="pointer-events-none absolute -bottom-4 -left-16 hidden w-56 opacity-55 lg:block xl:left-4 xl:w-64" />
      <DecoratedTreeSilhouette className="pointer-events-none absolute -bottom-4 -right-16 hidden w-56 opacity-55 lg:block xl:right-4 xl:w-64" />

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#12372A]/65 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-[#F7DC88] uppercase backdrop-blur-md sm:text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Thryvvo Pvt. Ltd. Presents</span>
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
        </motion.div>

        {/* Animated gift box centerpiece */}
        <motion.button
          type="button"
          onClick={onOpenSurprise}
          aria-label="Open your Christmas surprise gift box"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, type: 'spring', stiffness: 130 }}
          whileHover={{ scale: 1.08, rotate: [-1, 1.5, -1, 0] }}
          whileTap={{ scale: 0.94 }}
          className="group relative mb-7 flex h-24 w-24 items-center justify-center rounded-3xl sm:h-28 sm:w-28"
        >
          <div className="animate-float-slow relative flex h-full w-full items-center justify-center rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#B22222] via-[#911919] to-[#631010] shadow-[0_20px_50px_rgba(178,34,34,0.45),0_0_35px_rgba(212,175,55,0.28)]">
            {/* Gold ribbon vertical */}
            <div className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2 bg-gradient-to-r from-[#b89228] via-[#f7dc88] to-[#b89228]" />
            {/* Gold ribbon horizontal */}
            <div className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 bg-gradient-to-b from-[#f7dc88] via-[#d4af37] to-[#b89228]" />
            {/* Bow */}
            <div className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-0.5">
              <span className="h-5 w-7 -rotate-12 rounded-full border-2 border-[#f7dc88] bg-[#D4AF37]/40 shadow-md" />
              <span className="h-5 w-7 rotate-12 rounded-full border-2 border-[#f7dc88] bg-[#D4AF37]/40 shadow-md" />
            </div>
            <Gift className="relative z-10 h-9 w-9 text-[#FFFDF7] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <span className="absolute -inset-3 -z-10 rounded-full bg-[#D4AF37]/20 blur-xl transition-opacity duration-500 group-hover:bg-[#D4AF37]/35" />
        </motion.button>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="font-serif text-4xl font-bold leading-[1.08] tracking-wide text-[#FFFDF7] drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          THE MOST WONDERFUL
          <span className="text-gold-gradient mt-1 block">
            TIME OF THE YEAR IS HERE!
          </span>
        </motion.h1>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="my-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37] sm:w-20" />
          <span className="text-sm text-[#D4AF37]">✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37] sm:w-20" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-xl text-base leading-relaxed text-[#FFFDF7]/90 sm:text-lg md:text-xl"
        >
          Something magical is happening this Christmas...
          <br className="hidden sm:block" /> And guess what?{' '}
          <span className="font-script text-2xl text-[#F7DC88] sm:text-3xl">
            You&apos;re part of it!
          </span>
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9"
        >
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#F7DC88]/70 bg-gradient-to-r from-[#B22222] via-[#C62828] to-[#9E1B1B] px-7 py-4 text-sm font-semibold tracking-wider text-[#FFFDF7] uppercase shadow-[0_14px_40px_rgba(178,34,34,0.5),0_0_24px_rgba(212,175,55,0.28)] transition-all hover:shadow-[0_18px_48px_rgba(178,34,34,0.65),0_0_32px_rgba(212,175,55,0.45)] sm:px-9 sm:py-4 sm:text-base"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFFDF7]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative z-10">OPEN YOUR CHRISTMAS SURPRISE 🎁</span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-6 text-xs tracking-[0.18em] text-[#FFFDF7]/50 uppercase"
        >
          Christmas Celebration 2026 • Bhubaneswar
        </motion.p>
      </div>
    </section>
  );
}
