/**
 * Soft Ambient Instrumental Audio Engine
 * Synthesizes a warm, low-pass filtered felt-piano & harmonic pad progression
 * in D-flat major with stereo delay reverb using the Web Audio API.
 * If a client provides a custom local audio file URL in weddingConfig.music.customAudioUrl,
 * it seamlessly uses HTMLAudioElement instead.
 */

interface ChordStep {
  padFreqs: number[];
  arpFreqs: number[];
}

// Gentle romantic progression: Dbmaj9 -> Bbm9 -> Gbmaj7 -> Absus4/Ab
const PROGRESSION: ChordStep[] = [
  {
    padFreqs: [138.59, 207.65, 277.18], // Db3, Ab3, Db4
    arpFreqs: [138.59, 207.65, 311.13, 349.23, 415.3, 523.25, 415.3, 349.23],
  },
  {
    padFreqs: [116.54, 174.61, 261.63], // Bb2, F3, C4
    arpFreqs: [116.54, 174.61, 261.63, 277.18, 349.23, 415.3, 349.23, 277.18],
  },
  {
    padFreqs: [92.5, 138.59, 233.08], // Gb2, Db3, Bb3
    arpFreqs: [92.5, 138.59, 174.61, 233.08, 277.18, 349.23, 277.18, 233.08],
  },
  {
    padFreqs: [103.83, 155.56, 261.63], // Ab2, Eb3, C4
    arpFreqs: [103.83, 155.56, 207.65, 277.18, 261.63, 311.13, 261.63, 207.65],
  },
];

export class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private stepIndex = 0;
  private isPlayingState = false;
  private htmlAudio: HTMLAudioElement | null = null;
  private customUrl: string | undefined;

  constructor(customAudioUrl?: string) {
    this.customUrl = customAudioUrl?.trim() || undefined;
  }

  public get isPlaying(): boolean {
    return this.isPlayingState;
  }

  private ensureWebAudioGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Warm low-pass filter to keep timbre felt-soft and unobtrusive
      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.setValueAtTime(1180, ctx.currentTime);
      warmthFilter.Q.setValueAtTime(0.6, ctx.currentTime);

      // Subtle stereo delay reverb tail
      const delayL = ctx.createDelay(1.0);
      delayL.delayTime.setValueAtTime(0.38, ctx.currentTime);
      const delayR = ctx.createDelay(1.0);
      delayR.delayTime.setValueAtTime(0.52, ctx.currentTime);

      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.28, ctx.currentTime);

      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.setValueAtTime(760, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.32, ctx.currentTime);

      master.connect(warmthFilter);
      warmthFilter.connect(ctx.destination);

      // Wet reverb path
      warmthFilter.connect(delayL);
      delayL.connect(delayR);
      delayR.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delayL);
      wetFilter.connect(wetGain);
      wetGain.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
    }

    return this.ctx;
  }

  private playNote(freq: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const oscFundamental = this.ctx.createOscillator();
    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, now);

    const oscHarmonic = this.ctx.createOscillator();
    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscFundamental.connect(env);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(env);
    env.connect(this.masterGain);

    oscFundamental.start(now);
    oscHarmonic.start(now);
    oscFundamental.stop(now + duration + 0.05);
    oscHarmonic.stop(now + duration + 0.05);
  }

  private playPadChord(freqs: number[], duration: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.028, now + 1.4);
      env.gain.linearRampToValueAtTime(0.022, now + duration - 1.2);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    }
  }

  private tick = (): void => {
    if (!this.isPlayingState || !this.ctx) return;

    const notesPerChord = 8;
    const chordIdx = Math.floor(this.stepIndex / notesPerChord) % PROGRESSION.length;
    const noteIdx = this.stepIndex % notesPerChord;
    const chord = PROGRESSION[chordIdx];

    if (noteIdx === 0) {
      this.playPadChord(chord.padFreqs, 6.4);
    }

    const freq = chord.arpFreqs[noteIdx];
    const peak = noteIdx === 0 ? 0.11 : 0.075;
    this.playNote(freq, 3.2, peak);

    this.stepIndex += 1;
  };

  public async start(): Promise<void> {
    if (this.isPlayingState) return;

    if (this.customUrl) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(this.customUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.35;
      }
      await this.htmlAudio.play();
      this.isPlayingState = true;
      return;
    }

    const ctx = this.ensureWebAudioGraph();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now,
    );
    this.masterGain.gain.linearRampToValueAtTime(0.75, now + 0.9);

    this.isPlayingState = true;
    this.tick();
    this.schedulerId = window.setInterval(this.tick, 780);
  }

  public pause(): void {
    if (!this.isPlayingState) return;
    this.isPlayingState = false;

    if (this.htmlAudio) {
      this.htmlAudio.pause();
      return;
    }

    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public dispose(): void {
    this.pause();
    if (this.htmlAudio) {
      this.htmlAudio.src = '';
      this.htmlAudio = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
