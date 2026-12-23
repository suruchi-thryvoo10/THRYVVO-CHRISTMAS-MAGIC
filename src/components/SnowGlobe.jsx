import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Snowflake } from 'lucide-react';

export default function SnowGlobe({ visitorName, onPlayChime }) {
  const [swirling, setSwirling] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);
  const timerRef = useRef(null);

  const flakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 29) % 88)}%`,
        top: `${8 + ((i * 19) % 72)}%`,
        size: 2.5 + (i % 4) * 1.4,
        driftX: (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6),
        duration: 1.6 + (i % 4) * 0.45,
        delay: (i % 6) * 0.08,
      })),
    []
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleShake = () => {
    setSwirling(true);
    setShakeCount((c) => c + 1);
    onPlayChime?.();
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSwirling(false);
    }, 3600);
  };

  return (
    <div className="glass-festive relative flex flex-col items-center overflow-hidden rounded-[2rem] p-7 text-center shadow-2xl sm:p-10">
      <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#F7DC88] uppercase">
        <Snowflake className="h-3.5 w-3.5 text-[#D4AF37]" />
        Surprise #2
      </div>
      <h3 className="font-serif text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
        Interactive Snow Globe ❄️
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#FFFDF7]/75">
        Click or tap the globe to swirl the magical winter snow around your name!
      </p>

      {/* 3D Snow Globe */}
      <motion.button
        type="button"
        onClick={handleShake}
        key={shakeCount}
        initial={shakeCount > 0 ? { rotate: 0 } : false}
        animate={shakeCount > 0 ? { rotate: [0, -6, 6, -4, 4, -1, 0] } : undefined}
        transition={{ duration: 0.7 }}
        whileHover={{ scale: 1.03 }}
        aria-label="Shake the interactive snow globe"
        className="group relative mt-8 flex cursor-pointer flex-col items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/50 rounded-full"
      >
        {/* Glass Sphere */}
        <div
          className={`relative h-56 w-56 overflow-hidden rounded-full border-2 transition-shadow duration-700 sm:h-64 sm:w-64 ${
            swirling
              ? 'border-[#F7DC88]/90 shadow-[0_0_55px_rgba(212,175,55,0.55),inset_0_0_40px_rgba(255,253,247,0.35)]'
              : 'border-[#FFFDF7]/45 shadow-[0_0_32px_rgba(255,253,247,0.16),inset_0_0_30px_rgba(255,253,247,0.2)]'
          }`}
          style={{
            background:
              'radial-gradient(circle at 35% 24%, rgba(255,253,247,0.22) 0%, rgba(20,66,51,0.75) 45%, rgba(6,24,18,0.96) 100%)',
          }}
        >
          {/* Distant moon inside globe */}
          <div className="absolute right-10 top-8 h-8 w-8 rounded-full bg-[#FFFDF7]/85 shadow-[0_0_24px_8px_rgba(255,247,214,0.35)]" />

          {/* Miniature Christmas Village SVG */}
          <svg
            viewBox="0 0 220 120"
            className="absolute inset-x-0 bottom-5 h-28 w-full"
            aria-hidden="true"
          >
            {/* Snow hill */}
            <path d="M0 98 Q110 70 220 98 L220 120 L0 120 Z" fill="#FFFDF7" />
            <path d="M0 104 Q60 88 125 100 T220 102 L220 120 L0 120 Z" fill="#ebe4d6" />
            {/* Cozy cottage */}
            <rect x="64" y="66" width="38" height="28" rx="2" fill="#8f2424" />
            <polygon points="58,68 83,46 108,68" fill="#FFFDF7" />
            <rect x="78" y="78" width="10" height="16" rx="1" fill="#4f1e10" />
            <rect x="69" y="73" width="7" height="7" rx="1" fill="#F7DC88" />
            <rect x="90" y="73" width="7" height="7" rx="1" fill="#F7DC88" />
            {/* Pine trees */}
            <path d="M40 48L24 78H34L18 98H62L46 78H56L40 48Z" fill="#12372A" />
            <path d="M138 38L120 70H131L112 94H164L145 70H156L138 38Z" fill="#184a38" />
            <circle cx="138" cy="36" r="3" fill="#D4AF37" />
            <circle cx="131" cy="64" r="2" fill="#E04B4B" />
            <circle cx="146" cy="78" r="2" fill="#F7DC88" />
            <circle cx="128" cy="84" r="2" fill="#FFFDF7" />
            {/* Small side cabin */}
            <rect x="160" y="74" width="28" height="20" rx="1.5" fill="#12372A" />
            <polygon points="155,76 174,60 193,76" fill="#FFFDF7" />
            <rect x="169" y="80" width="6" height="6" fill="#F7DC88" />
          </svg>

          {/* Swirling Snowflakes */}
          {flakes.map((f) => (
            <motion.span
              key={f.id}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-[#FFFDF7]"
              style={{
                left: f.left,
                top: f.top,
                width: f.size,
                height: f.size,
                boxShadow: swirling ? '0 0 8px rgba(255,253,247,0.9)' : 'none',
              }}
              animate={
                swirling
                  ? {
                      x: [0, f.driftX, -f.driftX * 0.7, 0],
                      y: [-22, 34, -12, 0],
                      opacity: [0.35, 1, 0.85, 0.35],
                    }
                  : {
                      y: [0, 12, 0],
                      opacity: [0.25, 0.7, 0.25],
                    }
              }
              transition={{
                duration: swirling ? f.duration * 0.65 : f.duration * 2.1,
                repeat: Infinity,
                delay: f.delay,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Personalised Name inside globe */}
          <div className="pointer-events-none absolute inset-x-4 top-[28%] z-10 flex flex-col items-center">
            <motion.span
              animate={swirling ? { scale: [1, 1.08, 1], opacity: 1 } : { scale: 1, opacity: 0.9 }}
              transition={{ duration: 0.6 }}
              className="font-script max-w-full truncate rounded-full bg-[#071D16]/45 px-3 py-0.5 text-2xl text-[#F7DC88] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] backdrop-blur-[2px] sm:text-3xl"
            >
              {visitorName}
            </motion.span>
            {swirling && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#FFFDF7] uppercase"
              >
                Winter Magic ✨
              </motion.span>
            )}
          </div>

          {/* Glass curved specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-4 h-20 w-10 -rotate-24 rounded-full bg-gradient-to-b from-white/40 to-transparent blur-[1px]"
          />
        </div>

        {/* Wooden & Gold Pedestal Base */}
        <div className="relative -mt-4 h-12 w-44 rounded-b-2xl rounded-t-md border border-[#D4AF37]/65 bg-gradient-to-b from-[#6b1a1a] via-[#4d1212] to-[#2e0a0a] shadow-[0_14px_30px_rgba(0,0,0,0.55)] sm:w-48">
          <div className="mx-auto mt-2.5 flex h-6 w-32 items-center justify-center rounded border border-[#D4AF37]/75 bg-gradient-to-r from-[#b89228] via-[#f7dc88] to-[#b89228] px-2 shadow-inner">
            <span className="truncate font-serif text-[11px] font-bold tracking-wider text-[#071D16] uppercase">
              {swirling ? 'Let It Snow! ❄️' : 'Christmas 2026'}
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
