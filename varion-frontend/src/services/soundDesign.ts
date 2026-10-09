/**
 * services/soundDesign.ts
 * ------------------------
 * Cyber Command Web Audio API Synthesizer for Project VARION.
 * 
 * Provides subtle tactile auditory feedback:
 *   - playRadarPing(): Resonant radar sweep ping (880Hz sine wave decay)
 *   - playCriticalAlert(): Dual-tone urgent alert pulse (440Hz -> 880Hz)
 *   - playLowHum(): Sub-bass ambient system resonance (60Hz sine)
 *   - playTactileClick(): Crisp high-frequency interface tap (1200Hz)
 * 
 * Invariants:
 *   - Muted by default (compliance with WCAG and no autoplay before user interaction)
 *   - Persisted across sessions via localStorage
 *   - Zero external audio assets (pure procedural synthesis)
 */

class SoundDesignService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private storageKey = 'varion_sound_muted';

  constructor() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      // Muted by default unless explicitly unmuted by analyst
      this.isMuted = saved !== null ? saved === 'true' : true;
    } catch {
      this.isMuted = true;
    }
  }

  private initContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    try {
      localStorage.setItem(this.storageKey, String(muted));
    } catch {
      // ignore
    }
    if (!muted) {
      this.initContext();
      this.playTactileClick();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /** Resonant radar ping (880Hz gentle sine sweep) */
  public playRadarPing(): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.35);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch {
      // safe fallback
    }
  }

  /** Critical alert dual-tone pulse */
  public playCriticalAlert(): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(880, now + 0.12);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // safe fallback
    }
  }

  /** Sub-bass system pulse */
  public playLowHum(): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(65, now);

      gain.gain.setValueAtTime(0.10, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
    } catch {
      // safe fallback
    }
  }

  /** Subtle UI tap */
  public playTactileClick(): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // safe fallback
    }
  }

  /** Alias for playTactileClick */
  public playClick(): void {
    this.playTactileClick();
  }
}

export const soundDesign = new SoundDesignService();
