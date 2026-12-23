import React from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MusicController({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? 'Mute Christmas music and sound effects' : 'Play Christmas music and sound effects'}
      aria-pressed={isPlaying}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-medium shadow-xl backdrop-blur-md transition-colors sm:bottom-6 sm:right-6 sm:px-4 sm:text-sm ${
        isPlaying
          ? 'border-[#D4AF37]/80 bg-[#12372A]/90 text-[#FFFDF7] shadow-[#D4AF37]/20'
          : 'border-[#FFFDF7]/25 bg-[#071D16]/85 text-[#FFFDF7]/85 hover:border-[#D4AF37]/60'
      }`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {isPlaying ? (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-[#D4AF37]/30" />
            <Volume2 className="relative h-4 w-4 text-[#D4AF37]" />
          </>
        ) : (
          <VolumeX className="h-4 w-4 text-[#FFFDF7]/70" />
        )}
      </span>
      <span className="hidden sm:inline">{isPlaying ? 'Music On' : 'Music Off'}</span>
      <Music className={`h-3.5 w-3.5 ${isPlaying ? 'text-[#D4AF37]' : 'text-[#FFFDF7]/50'}`} />
    </motion.button>
  );
}
