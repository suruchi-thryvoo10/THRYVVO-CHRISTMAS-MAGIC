import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function DressCode() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.52 }}
      className="mt-6 flex flex-col items-center gap-2.5 border-t border-[#D4AF37]/35 pt-5"
    >
      <p className="text-[11px] font-bold tracking-[0.22em] text-[#B22222] uppercase">
        Dress Code — Red, White or Green Only!
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {EVENT_CONFIG.dressCodeColors.map((swatch, idx) => {
          const isWhite = swatch.id === 'white';
          return (
            <motion.span
              key={swatch.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.62 + idx * 0.1, type: 'spring', stiffness: 180 }}
              whileHover={{ scale: 1.07, y: -2 }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider shadow-sm transition-shadow sm:text-sm ${
                isWhite
                  ? 'border-[#D4AF37]/70 bg-[#FFFDF7] text-[#12372A]'
                  : swatch.id === 'red'
                    ? 'border-[#B22222]/50 bg-[#B22222] text-[#FFFDF7]'
                    : 'border-[#12372A]/50 bg-[#12372A] text-[#FFFDF7]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full border ${
                  isWhite ? 'border-[#12372A]/30' : 'border-[#FFFDF7]/60'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
              <span>
                {swatch.name} {swatch.emoji}
              </span>
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
}
