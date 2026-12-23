import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft, AlertCircle } from 'lucide-react';

export default function NameEntry({ initialName = '', onSubmitName, onBack }) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 450);
    return () => window.clearTimeout(t);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, ' ');
    if (!cleaned) {
      setError("Ho Ho Ho! Santa needs to know your name to prepare your surprise. Please type it below!");
      inputRef.current?.focus();
      return;
    }
    if (cleaned.length < 2) {
      setError('Please enter at least 2 letters so Santa can write it nicely on your card.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    onSubmitName(cleaned.slice(0, 48));
  };

  return (
    <section
      aria-label="Enter your name"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, #12372A 0%, #071D16 68%, #04120D 100%)',
      }}
    >
      {/* Back button */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-12 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#FFFDF7]/20 bg-[#071D16]/60 px-3.5 py-2 text-xs font-medium text-[#FFFDF7]/80 backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#FFFDF7] sm:left-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>
      )}

      <div className="relative z-20 mx-auto w-full max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="glass-festive relative overflow-hidden rounded-3xl p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:p-10"
        >
          {/* Decorative corner flourishes */}
          <div className="pointer-events-none absolute left-4 top-4 h-7 w-7 border-l-2 border-t-2 border-[#D4AF37]/45" />
          <div className="pointer-events-none absolute right-4 top-4 h-7 w-7 border-r-2 border-t-2 border-[#D4AF37]/45" />
          <div className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b-2 border-l-2 border-[#D4AF37]/45" />
          <div className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b-2 border-r-2 border-[#D4AF37]/45" />

          {/* Animated Santa Portrait */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
            className="mx-auto mb-6 flex justify-center"
          >
            <div className="animate-float-slow relative h-36 w-36 overflow-hidden rounded-full border-2 border-[#D4AF37]/70 bg-[#071D16] shadow-[0_0_45px_rgba(212,175,55,0.28)] sm:h-44 sm:w-44">
              <img
                src="/images/santa-welcome.jpg"
                alt="Smiling Santa Claus waving with a golden lantern"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-4 ring-inset ring-[#D4AF37]/20" />
            </div>
          </motion.div>

          {/* Santa Speech */}
          <p className="font-script mb-2 text-2xl text-[#F7DC88] sm:text-3xl">
            Ho Ho Ho!
          </p>
          <h2 className="font-serif text-2xl font-semibold leading-snug text-[#FFFDF7] sm:text-3xl md:text-4xl">
            Before we begin, what&apos;s your name, my friend?
          </h2>
          <p className="mt-2.5 text-sm text-[#FFFDF7]/70 sm:text-base">
            Santa will personalise your entire Christmas adventure just for you.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
            <div className="text-left">
              <label
                htmlFor="visitor-name-input"
                className="mb-2 block text-xs font-medium tracking-[0.16em] text-[#D4AF37] uppercase"
              >
                Your First Name or Full Name
              </label>
              <input
                ref={inputRef}
                id="visitor-name-input"
                type="text"
                maxLength={48}
                autoComplete="given-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your name here..."
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'name-error-msg' : undefined}
                className={`w-full rounded-2xl border bg-[#071D16]/75 px-5 py-4 text-center text-base font-medium text-[#FFFDF7] placeholder-[#FFFDF7]/40 shadow-inner outline-none transition-all sm:text-lg ${
                  error
                    ? 'border-[#E04B4B] focus:ring-2 focus:ring-[#E04B4B]/40'
                    : 'border-[#D4AF37]/40 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30'
                }`}
              />
            </div>

            {error && (
              <motion.p
                id="name-error-msg"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start justify-center gap-2 rounded-xl border border-[#E04B4B]/40 bg-[#B22222]/25 px-4 py-2.5 text-left text-xs text-[#FFFDF7] sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F7DC88]" />
                <span>{error}</span>
              </motion.p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group relative mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-[#F7DC88]/70 bg-gradient-to-r from-[#B22222] via-[#C62828] to-[#9E1B1B] px-6 py-4 text-sm font-semibold tracking-wider text-[#FFFDF7] uppercase shadow-[0_12px_32px_rgba(178,34,34,0.45)] transition-all hover:shadow-[0_16px_42px_rgba(178,34,34,0.6),0_0_22px_rgba(212,175,55,0.3)] sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-[#F7DC88]" />
              <span>REVEAL MY CHRISTMAS SURPRISE ✨</span>
            </motion.button>
          </form>

          <p className="mt-5 text-[11px] text-[#FFFDF7]/45">
            Your name is stored only on this device&apos;s browser storage for your personalised experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
