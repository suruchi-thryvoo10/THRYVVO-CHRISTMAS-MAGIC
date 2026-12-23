import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Copy, Check, MessageCircle, Heart } from 'lucide-react';

export default function ShareGreeting({ visitorName }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const shareMessage = `Merry Christmas! 🎄❤️

I just received a magical Christmas surprise!

Wishing you happiness, love, laughter and endless Christmas magic.

Have a wonderful Christmas!

With love,
${visitorName}

Open your surprise here: ${shareUrl}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Thryvvo Christmas Magic 2026',
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed — do nothing intrusive
      }
    } else {
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = shareMessage;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="share"
      aria-label="Share your Christmas greeting"
      className="relative overflow-hidden px-4 py-16 sm:px-6 md:py-20"
      style={{
        background:
          'linear-gradient(180deg, #071D16 0%, #0d2b20 55%, #071D16 100%)',
      }}
    >
      <div className="relative z-20 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-festive rounded-[2rem] border-[#D4AF37]/45 p-7 shadow-2xl sm:p-10"
        >
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#B22222]/85 text-[#FFFDF7]">
            <Heart className="h-5 w-5 fill-[#FFFDF7]" />
          </div>

          <h2 className="font-serif text-3xl font-bold text-[#FFFDF7] sm:text-4xl">
            SPREAD THE <span className="text-gold-gradient">CHRISTMAS MAGIC!</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#FFFDF7]/80 sm:text-base">
            Don&apos;t keep all this Christmas happiness to yourself. Share a little magic with your friends!
          </p>

          {/* Preview of generated greeting */}
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#D4AF37]/25 bg-[#071D16]/70 p-4 text-left text-xs leading-relaxed whitespace-pre-line text-[#FFFDF7]/80 sm:p-5 sm:text-sm">
            {shareMessage}
          </div>

          {/* Share actions */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <motion.button
              type="button"
              onClick={handleNativeShare}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#F7DC88]/70 bg-gradient-to-r from-[#B22222] via-[#C62828] to-[#9E1B1B] px-6 py-3.5 text-xs font-bold tracking-wider text-[#FFFDF7] uppercase shadow-[0_10px_28px_rgba(178,34,34,0.45)] sm:w-auto sm:text-sm"
            >
              <Share2 className="h-4 w-4 text-[#F7DC88]" />
              <span>SHARE MY CHRISTMAS GREETING ❤️</span>
            </motion.button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3E9A6F]/70 bg-[#12372A] px-5 py-3.5 text-xs font-semibold tracking-wider text-[#FFFDF7] uppercase transition hover:bg-[#1b4e3c] sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 text-[#F7DC88]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#071D16]/85 px-5 py-3.5 text-xs font-semibold tracking-wider text-[#F7DC88] uppercase transition hover:bg-[#12372A] sm:w-auto sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#3E9A6F]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
