// Pure Web Audio API Christmas music box & magical SFX engine.
// Royalty-free, zero external network dependencies, muted by default.

const NOTE = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  As4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
  E6: 1318.51,
};

// Gentle celesta arrangement inspired by "We Wish You a Merry Christmas" & winter chimes
const MELODY_SEQUENCE = [
  // phrase 1
  { f: NOTE.G4, d: 0.45 }, { f: NOTE.C5, d: 0.45 }, { f: NOTE.C5, d: 0.24 }, { f: NOTE.D5, d: 0.24 }, { f: NOTE.C5, d: 0.24 }, { f: NOTE.B4, d: 0.24 },
  { f: NOTE.A4, d: 0.45 }, { f: NOTE.A4, d: 0.45 }, { f: NOTE.A4, d: 0.45 },
  // phrase 2
  { f: NOTE.D5, d: 0.45 }, { f: NOTE.D5, d: 0.24 }, { f: NOTE.E5, d: 0.24 }, { f: NOTE.D5, d: 0.24 }, { f: NOTE.C5, d: 0.24 },
  { f: NOTE.B4, d: 0.45 }, { f: NOTE.G4, d: 0.45 }, { f: NOTE.G4, d: 0.45 },
  // phrase 3
  { f: NOTE.E5, d: 0.45 }, { f: NOTE.E5, d: 0.24 }, { f: NOTE.F5, d: 0.24 }, { f: NOTE.E5, d: 0.24 }, { f: NOTE.D5, d: 0.24 },
  { f: NOTE.C5, d: 0.45 }, { f: NOTE.A4, d: 0.45 }, { f: NOTE.G4, d: 0.24 }, { f: NOTE.G4, d: 0.24 },
  // phrase 4
  { f: NOTE.A4, d: 0.45 }, { f: NOTE.D5, d: 0.45 }, { f: NOTE.B4, d: 0.45 }, { f: NOTE.C5, d: 0.9 },
  // gentle pause & sparkle chord
  { f: 0, d: 0.55 },
  { f: NOTE.E5, d: 0.35 }, { f: NOTE.G5, d: 0.35 }, { f: NOTE.C6, d: 0.95 },
  { f: 0, d: 0.65 },
];

class FestiveAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlayingMusic = false;
    this.soundEnabled = false;
    this.loopTimer = null;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playBellTone(freq, duration = 0.8, volume = 0.16, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || freq <= 0) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.04, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  scheduleNextNote() {
    if (!this.isPlayingMusic) return;
    const item = MELODY_SEQUENCE[this.stepIndex];
    if (item.f > 0) {
      this.playBellTone(item.f, Math.max(0.75, item.d * 2.1), 0.15, 0);
      // subtle low warmth every downbeat
      if (this.stepIndex % 6 === 0) {
        this.playBellTone(item.f / 2, 1.35, 0.06, 0);
      }
    }
    this.stepIndex = (this.stepIndex + 1) % MELODY_SEQUENCE.length;
    this.loopTimer = window.setTimeout(() => this.scheduleNextNote(), item.d * 1000);
  }

  enableMusic() {
    this.ensureContext();
    this.soundEnabled = true;
    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    this.scheduleNextNote();
  }

  disableMusic() {
    this.isPlayingMusic = false;
    this.soundEnabled = false;
    if (this.loopTimer) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggleMusic() {
    if (this.isPlayingMusic) {
      this.disableMusic();
      return false;
    }
    this.enableMusic();
    return true;
  }

  playSparkle() {
    if (!this.soundEnabled) return;
    const notes = [NOTE.G5, NOTE.B5, NOTE.D6, NOTE.E6];
    notes.forEach((n, idx) => {
      this.playBellTone(n, 0.55, 0.11, idx * 0.06);
    });
  }

  playGiftOpen() {
    if (!this.soundEnabled) return;
    const chord = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.E6];
    chord.forEach((n, idx) => {
      this.playBellTone(n, 0.9, 0.13, idx * 0.055);
    });
  }

  playChime() {
    if (!this.soundEnabled) return;
    this.playBellTone(NOTE.A5, 0.4, 0.09, 0);
    this.playBellTone(NOTE.E6, 0.55, 0.08, 0.05);
  }

  playWishStar() {
    if (!this.soundEnabled) return;
    const notes = [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5, NOTE.B5, NOTE.C6, NOTE.E6];
    notes.forEach((n, idx) => {
      this.playBellTone(n, 0.85, 0.1, idx * 0.075);
    });
  }
}

export const audioEngine = new FestiveAudioEngine();
