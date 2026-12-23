import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SparkleBurst({ active }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const distance = 90 + Math.random() * 210;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          size: 4 + Math.random() * 7,
          color: i % 3 === 0 ? '#FFFDF7' : i % 5 === 0 ? '#E04B4B' : '#D4AF37',
          delay: Math.random() * 0.12,
        };
      }),
    []
  );

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#071D16]/40 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,247,214,0.9)_0%,rgba(212,175,55,0.45)_45%,transparent_75%)]"
          />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
              animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
              transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 14px ${p.color}`,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
