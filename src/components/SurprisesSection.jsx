import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GiftBox from './GiftBox';
import SnowGlobe from './SnowGlobe';
import SantaLetter from './SantaLetter';
import ChristmasWish from './ChristmasWish';

export default function SurprisesSection({
  visitorName,
  onPlayGiftSound,
  onPlayChime,
  onPlayWishSound,
}) {
  return (
    <section
      id="surprises"
      aria-label="Interactive Christmas Surprises"
      className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-24"
      style={{
        background:
          'linear-gradient(180deg, #071D16 0%, #0e2e23 45%, #071D16 100%)',
      }}
    >
      <div className="relative z-20 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#12372A]/70 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-[#F7DC88] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Festive Experiences
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            Interactive <span className="text-gold-gradient">Christmas Surprises</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FFFDF7]/75 sm:text-base">
            Every corner of this little winter world hides a surprise made just for you, {visitorName}.
          </p>
        </motion.div>

        {/* Varied editorial rhythm: 2 side-by-side moments, then centered letter & wish */}
        <div className="space-y-8 md:space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <GiftBox visitorName={visitorName} onPlayGiftSound={onPlayGiftSound} />
            <SnowGlobe visitorName={visitorName} onPlayChime={onPlayChime} />
          </div>

          <SantaLetter visitorName={visitorName} onPlayChime={onPlayChime} />

          <ChristmasWish onPlayWishSound={onPlayWishSound} />
        </div>
      </div>
    </section>
  );
}
