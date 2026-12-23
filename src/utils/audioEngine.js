// Rich polyphonic Web Audio API Christmas music engine.
// Plays "Jingle Bells" and "We Wish You a Merry Christmas" with warm chords,
// glockenspiel/music-box melody, soft bass, and gentle sleigh bells.
// Royalty-free, zero external network dependencies, muted by default.

const N = {
  REST: 0,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, D6: 1174.66, E6: 1318.51,
};

// Track 1: Jingle Bells (chorus) — bright, upbeat, instantly recognizable
const JINGLE_BELLS = {
  title: 'Jingle Bells',
  bpm: 142,
  steps: [
    // "Jingle bells, jingle bells, jingle all the way"
    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 2, c: [N.C4, N.E4, N.G4], bell: true },

    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 2, c: [N.C4, N.E4, N.G4], bell: true },

    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.G5, b: 1, bell: false },
    { m: N.C5, b: 1.5, c: [N.C4, N.E4, N.G4], bell: true },
    { m: N.D5, b: 0.5, bell: false },

    { m: N.E5, b: 4, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },

    // "Oh what fun it is to ride in a one-horse open sleigh"
    { m: N.F5, b: 1, c: [N.F4, N.A4, N.C5], bass: N.F3, bell: true },
    { m: N.F5, b: 1, bell: false },
    { m: N.F5, b: 1.5, c: [N.F4, N.A4, N.C5], bell: true },
    { m: N.F5, b: 0.5, bell: false },

    { m: N.F5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bell: true },
    { m: N.E5, b: 0.5, bell: false },
    { m: N.E5, b: 0.5, bell: false },

    { m: N.E5, b: 1, c: [N.G3, N.B3, N.D4], bass: N.G3, bell: true },
    { m: N.D5, b: 1, bell: false },
    { m: N.D5, b: 1, c: [N.G3, N.B3, N.D4], bell: true },
    { m: N.E5, b: 1, bell: false },

    { m: N.D5, b: 2, c: [N.G3, N.B3, N.D4], bass: N.G3, bell: true },
    { m: N.G5, b: 2, c: [N.G3, N.B3, N.D4], bell: true },

    // Second half chorus resolution
    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 2, c: [N.C4, N.E4, N.G4], bell: true },

    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 2, c: [N.C4, N.E4, N.G4], bell: true },

    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.G5, b: 1, bell: false },
    { m: N.C5, b: 1.5, c: [N.C4, N.E4, N.G4], bell: true },
    { m: N.D5, b: 0.5, bell: false },

    { m: N.E5, b: 4, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },

    { m: N.F5, b: 1, c: [N.F4, N.A4, N.C5], bass: N.F3, bell: true },
    { m: N.F5, b: 1, bell: false },
    { m: N.F5, b: 1.5, c: [N.F4, N.A4, N.C5], bell: true },
    { m: N.F5, b: 0.5, bell: false },

    { m: N.F5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 1, bell: false },
    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bell: true },
    { m: N.E5, b: 0.5, bell: false },
    { m: N.E5, b: 0.5, bell: false },

    { m: N.G5, b: 1, c: [N.G3, N.B3, N.D4], bass: N.G3, bell: true },
    { m: N.G5, b: 1, bell: false },
    { m: N.F5, b: 1, c: [N.G3, N.B3, N.D4], bell: true },
    { m: N.D5, b: 1, bell: false },

    { m: N.C5, b: 4, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
  ],
};

// Track 2: We Wish You a Merry Christmas
const WE_WISH_YOU = {
  title: 'We Wish You a Merry Christmas',
  bpm: 132,
  steps: [
    { m: N.G4, b: 1, bell: false },

    { m: N.C5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.C5, b: 0.5, bell: false },
    { m: N.D5, b: 0.5, bell: false },
    { m: N.C5, b: 0.5, bell: true },
    { m: N.B4, b: 0.5, bell: false },

    { m: N.A4, b: 1, c: [N.F3, N.A3, N.C4], bass: N.F3, bell: true },
    { m: N.A4, b: 1, bell: false },
    { m: N.A4, b: 1, bell: true },

    { m: N.D5, b: 1, c: [N.D3, N.A3, N.D4], bass: N.D3, bell: true },
    { m: N.D5, b: 0.5, bell: false },
    { m: N.E5, b: 0.5, bell: false },
    { m: N.D5, b: 0.5, bell: true },
    { m: N.C5, b: 0.5, bell: false },

    { m: N.B4, b: 1, c: [N.G3, N.B3, N.D4], bass: N.G3, bell: true },
    { m: N.G4, b: 1, bell: false },
    { m: N.G4, b: 1, bell: true },

    { m: N.E5, b: 1, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
    { m: N.E5, b: 0.5, bell: false },
    { m: N.F5, b: 0.5, bell: false },
    { m: N.E5, b: 0.5, bell: true },
    { m: N.D5, b: 0.5, bell: false },

    { m: N.C5, b: 1, c: [N.A3, N.C4, N.E4], bass: N.A3, bell: true },
    { m: N.A4, b: 1, bell: false },
    { m: N.G4, b: 0.5, bell: true },
    { m: N.G4, b: 0.5, bell: false },

    { m: N.A4, b: 1, c: [N.F3, N.A3, N.C4], bass: N.F3, bell: true },
    { m: N.D5, b: 1, c: [N.G3, N.B3, N.D4], bass: N.G3, bell: false },
    { m: N.B4, b: 1, bell: true },

    { m: N.C5, b: 3, c: [N.C4, N.E4, N.G4], bass: N.C3, bell: true },
  ],
};

const PLAYLIST = [JINGLE_BELLS, WE_WISH_YOU];

class FestiveAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.isPlayingMusic = false;
    this.soundEnabled = false;
    this.loopTimer = null;
    this.trackIndex = 0;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Pre-build a crisp short filtered noise buffer for sleigh bells
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * 0.09);
      this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getCurrentTrackTitle() {
    return PLAYLIST[this.trackIndex].title;
  }

  playMelodyNote(freq, duration) {
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor || freq <= 0) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    // Warm bright glockenspiel / music-box timbre
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.22, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(duration * 0.65, 0.35));

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(duration * 1.15, 0.25));

    osc1.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.compressor);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + Math.max(duration * 1.2, 0.3) + 0.05);
    osc2.stop(now + Math.max(duration * 1.2, 0.3) + 0.05);
  }

  playChord(notes, duration) {
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor || !notes?.length) return;
    const now = ctx.currentTime;

    notes.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.compressor);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  }

  playBass(freq, duration) {
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor || !freq) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playSleighBell() {
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(6800, now);
    filter.Q.setValueAtTime(2.6, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    src.start(now);
  }

  scheduleNextNote() {
    if (!this.isPlayingMusic) return;

    const track = PLAYLIST[this.trackIndex];
    const step = track.steps[this.stepIndex];
    const beatSec = 60 / track.bpm;
    const durSec = step.b * beatSec;

    if (step.m > 0) this.playMelodyNote(step.m, durSec);
    if (step.c) this.playChord(step.c, Math.max(durSec * 1.4, beatSec * 1.6));
    if (step.bass) this.playBass(step.bass, Math.max(durSec * 1.4, beatSec * 1.6));
    if (step.bell) this.playSleighBell();

    this.stepIndex += 1;
    if (this.stepIndex >= track.steps.length) {
      this.stepIndex = 0;
      this.trackIndex = (this.trackIndex + 1) % PLAYLIST.length;
    }

    this.loopTimer = window.setTimeout(() => this.scheduleNextNote(), durSec * 1000);
  }

  isActuallyRunning() {
    return Boolean(this.ctx && this.ctx.state === 'running' && this.isPlayingMusic);
  }

  unlockAndPlay() {
    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve(false);
    const wasSuspended = ctx.state !== 'running';
    this.soundEnabled = true;

    return ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          if (!this.isPlayingMusic || wasSuspended) {
            if (this.loopTimer) {
              window.clearTimeout(this.loopTimer);
              this.loopTimer = null;
            }
            this.isPlayingMusic = true;
            this.stepIndex = 0;
            this.scheduleNextNote();
          }
          return true;
        }
        return false;
      })
      .catch(() => false);
  }

  enableMusic() {
    const ctx = this.ensureContext();
    this.soundEnabled = true;
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (this.isPlayingMusic) return ctx?.state === 'running';
    this.isPlayingMusic = true;
    this.scheduleNextNote();
    return ctx?.state === 'running';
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

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % PLAYLIST.length;
    this.stepIndex = 0;
    if (this.isPlayingMusic) {
      if (this.loopTimer) {
        window.clearTimeout(this.loopTimer);
        this.loopTimer = null;
      }
      this.scheduleNextNote();
    }
    return this.getCurrentTrackTitle();
  }

  playSparkle() {
    if (!this.soundEnabled) return;
    [N.G5, N.B5, N.D6, N.E6].forEach((n, idx) => {
      window.setTimeout(() => this.playMelodyNote(n, 0.35), idx * 55);
    });
  }

  playGiftOpen() {
    if (!this.soundEnabled) return;
    [N.C5, N.E5, N.G5, N.C6].forEach((n, idx) => {
      window.setTimeout(() => this.playMelodyNote(n, 0.5), idx * 55);
    });
  }

  playChime() {
    if (!this.soundEnabled) return;
    this.playMelodyNote(N.A5, 0.3);
    window.setTimeout(() => this.playMelodyNote(N.E6, 0.4), 60);
  }

  playWishStar() {
    if (!this.soundEnabled) return;
    [N.C5, N.D5, N.E5, N.G5, N.B5, N.C6].forEach((n, idx) => {
      window.setTimeout(() => this.playMelodyNote(n, 0.45), idx * 65);
    });
  }
}

export const audioEngine = new FestiveAudioEngine();
