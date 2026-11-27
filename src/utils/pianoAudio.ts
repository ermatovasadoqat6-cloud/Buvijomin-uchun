/**
 * Synthesizes a soft, warm felt-piano instrumental melody using Web Audio API
 * with smooth gain fade-in and fade-out, requiring zero external audio files.
 */

interface MelodyNote {
  freq: number;
  durationSteps: number;
  velocity?: number;
}

// Gentle, lyrical F-major / D-minor waltz-style arpeggio & melody
const MELODY_SEQUENCE: MelodyNote[] = [
  // Bar 1 (Fmaj7)
  { freq: 174.61, durationSteps: 2, velocity: 0.48 }, // F3
  { freq: 261.63, durationSteps: 1, velocity: 0.36 }, // C4
  { freq: 349.23, durationSteps: 1, velocity: 0.44 }, // F4
  { freq: 440.0, durationSteps: 2, velocity: 0.56 },  // A4
  { freq: 392.0, durationSteps: 1, velocity: 0.44 },  // G4
  { freq: 349.23, durationSteps: 1, velocity: 0.42 }, // F4

  // Bar 2 (Dm9)
  { freq: 146.83, durationSteps: 2, velocity: 0.48 }, // D3
  { freq: 220.0, durationSteps: 1, velocity: 0.36 },  // A3
  { freq: 329.63, durationSteps: 1, velocity: 0.42 }, // E4
  { freq: 349.23, durationSteps: 2, velocity: 0.54 }, // F4
  { freq: 440.0, durationSteps: 2, velocity: 0.50 },  // A4

  // Bar 3 (Bbmaj7)
  { freq: 116.54, durationSteps: 2, velocity: 0.48 }, // Bb2
  { freq: 233.08, durationSteps: 1, velocity: 0.36 }, // Bb3
  { freq: 293.66, durationSteps: 1, velocity: 0.44 }, // D4
  { freq: 349.23, durationSteps: 2, velocity: 0.52 }, // F4
  { freq: 329.63, durationSteps: 2, velocity: 0.44 }, // E4

  // Bar 4 (C9sus4 -> C7)
  { freq: 130.81, durationSteps: 2, velocity: 0.46 }, // C3
  { freq: 261.63, durationSteps: 1, velocity: 0.35 }, // C4
  { freq: 293.66, durationSteps: 1, velocity: 0.42 }, // D4
  { freq: 329.63, durationSteps: 2, velocity: 0.50 }, // E4
  { freq: 261.63, durationSteps: 2, velocity: 0.38 }, // C4

  // Bar 5 (Fmaj7 lifted)
  { freq: 174.61, durationSteps: 2, velocity: 0.46 }, // F3
  { freq: 261.63, durationSteps: 1, velocity: 0.36 }, // C4
  { freq: 440.0, durationSteps: 1, velocity: 0.48 },  // A4
  { freq: 523.25, durationSteps: 2, velocity: 0.58 }, // C5
  { freq: 440.0, durationSteps: 2, velocity: 0.48 },  // A4

  // Bar 6 (Gm7)
  { freq: 196.0, durationSteps: 2, velocity: 0.46 },  // G3
  { freq: 293.66, durationSteps: 1, velocity: 0.38 }, // D4
  { freq: 349.23, durationSteps: 1, velocity: 0.44 }, // F4
  { freq: 392.0, durationSteps: 2, velocity: 0.52 },  // G4
  { freq: 349.23, durationSteps: 2, velocity: 0.44 }, // F4

  // Bar 7 (Bbmaj7 -> C)
  { freq: 116.54, durationSteps: 2, velocity: 0.45 }, // Bb2
  { freq: 293.66, durationSteps: 1, velocity: 0.40 }, // D4
  { freq: 329.63, durationSteps: 1, velocity: 0.42 }, // E4
  { freq: 392.0, durationSteps: 2, velocity: 0.50 },  // G4
  { freq: 329.63, durationSteps: 2, velocity: 0.42 }, // E4

  // Bar 8 (F resolve)
  { freq: 174.61, durationSteps: 2, velocity: 0.48 }, // F3
  { freq: 220.0, durationSteps: 1, velocity: 0.36 },  // A3
  { freq: 261.63, durationSteps: 1, velocity: 0.40 }, // C4
  { freq: 349.23, durationSteps: 4, velocity: 0.54 }  // F4
];

const STEP_DURATION_MS = 460;
const TARGET_VOLUME = 0.34;
const FADE_IN_SECONDS = 1.6;
const FADE_OUT_SECONDS = 1.1;

export class WarmPianoPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private toneBus: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private fadeStopTimer: number | null = null;
  private noteIndex = 0;
  private playing = false;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Warm felt-piano lowpass bus
      this.toneBus = this.ctx.createBiquadFilter();
      this.toneBus.type = 'lowpass';
      this.toneBus.frequency.setValueAtTime(1450, this.ctx.currentTime);
      this.toneBus.Q.setValueAtTime(0.5, this.ctx.currentTime);
      this.toneBus.connect(this.masterGain);

      // Soft ambient room echo
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.36, this.ctx.currentTime);

      const feedback = this.ctx.createGain();
      feedback.gain.setValueAtTime(0.24, this.ctx.currentTime);

      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.setValueAtTime(880, this.ctx.currentTime);

      const wetGain = this.ctx.createGain();
      wetGain.gain.setValueAtTime(0.26, this.ctx.currentTime);

      this.toneBus.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(feedback);
      feedback.connect(delay);
      echoFilter.connect(wetGain);
      wetGain.connect(this.masterGain);
    }

    return true;
  }

  private triggerPianoNote(freq: number, velocity: number): void {
    if (!this.ctx || !this.toneBus || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.024);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.35, now + 0.65);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    noteGain.connect(this.toneBus);

    // Warm fundamental
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(noteGain);

    // Gentle 2nd harmonic warmth
    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, now);
    harmonicGain.connect(noteGain);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.connect(harmonicGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.85);
    osc2.stop(now + 2.85);
  }

  private scheduleNextNote(): void {
    if (!this.playing) return;
    const note = MELODY_SEQUENCE[this.noteIndex % MELODY_SEQUENCE.length];
    this.noteIndex = (this.noteIndex + 1) % MELODY_SEQUENCE.length;

    this.triggerPianoNote(note.freq, note.velocity ?? 0.45);

    const delayMs = note.durationSteps * STEP_DURATION_MS;
    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, delayMs);
  }

  async start(): Promise<boolean> {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return false;
    }

    if (this.fadeStopTimer !== null) {
      window.clearTimeout(this.fadeStopTimer);
      this.fadeStopTimer = null;
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SECONDS);

    if (!this.playing) {
      this.playing = true;
      this.scheduleNextNote();
    }
    return true;
  }

  stop(): void {
    if (!this.ctx || !this.masterGain) {
      this.playing = false;
      return;
    }

    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SECONDS);

    this.fadeStopTimer = window.setTimeout(() => {
      if (!this.playing && this.ctx && this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
    }, FADE_OUT_SECONDS * 1000 + 80);
  }

  dispose(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.fadeStopTimer !== null) {
      window.clearTimeout(this.fadeStopTimer);
      this.fadeStopTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
