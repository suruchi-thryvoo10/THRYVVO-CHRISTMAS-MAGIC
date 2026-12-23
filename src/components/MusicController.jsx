import React, { useState } from 'react';
import { Volume2, VolumeX, SkipForward, Music } from 'lucide-react';
import { motion } from 'framer-motion';
import { audioEngine } from '../utils/audioEngine';

export default function MusicController({ isPlaying, onToggle }) {
  const [trackTitle, setTrackTitle] = useState(() => audioEngine.getCurrentTrackTitle());

  const handleToggle = () => {
    onToggle();
    setTrackTitle(audioEngine.getCurrentTrackTitle());
  };

  const handleNextTrack = (e) => {
    e.stopPropagation();
    const nextTitle = audioEngine.nextTrack();
    setTrackTitle(nextTitle);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 sm:bottom-6 sm:right-6">
      {isPlaying && (
        <motion.button
          type="button"
          onClick={handleNextTrack}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          title="Switch Christmas song"
          aria-label="Play next Christmas song"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#12372A]/90 text-[#F7DC88] shadow-xl backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-[#1a4c3a]"
        >
          <SkipForward className="h-4 w-4" />
        </motion.button>
      )}

      <motion.button
        type="button"
        data-music-control="true"
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Mute Christmas music and sound effects' : 'Play Christmas music and sound effects'}
        aria-pressed={isPlaying}
        className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-medium shadow-xl backdrop-blur-md transition-colors sm:px-4 sm:text-sm ${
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
        <span className="hidden max-w-[160px] truncate sm:inline">
          {isPlaying ? trackTitle : 'Play Christmas Song'}
        </span>
        <Music className={`h-3.5 w-3.5 ${isPlaying ? 'text-[#D4AF37]' : 'text-[#FFFDF7]/50'}`} />
      </motion.button>
    </div>
  );
}
