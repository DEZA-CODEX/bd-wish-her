// Procedural romantic Web Audio engine + custom uploaded track player.
// Audio only activates after explicit user interaction.

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padTimer: number | null = null;
  private heartbeatTimer: number | null = null;
  private isPlayingAmbient = false;
  private isMuted = false;
  private volume = 0.55;
  private heartbeatEnabled = true;

  private customAudioEl: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private customTrackName: string | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setCustomTrack(url: string, name: string): void {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = '';
    }
    if (this.customAudioUrl && this.customAudioUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.customAudioUrl);
    }
    this.customAudioUrl = url;
    this.customTrackName = name;
    const el = new Audio(url);
    el.loop = true;
    el.preload = 'auto';
    el.volume = this.isMuted ? 0 : this.volume;
    this.customAudioEl = el;

    if (this.isPlayingAmbient) {
      this.stopAmbientSynth();
      el.play().catch(() => {});
    }
  }

  public clearCustomTrack(): void {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = '';
      this.customAudioEl = null;
    }
    if (this.customAudioUrl && this.customAudioUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.customAudioUrl);
    }
    this.customAudioUrl = null;
    this.customTrackName = null;
    if (this.isPlayingAmbient) {
      this.startAmbientSynth();
    }
  }

  public getCustomTrackName(): string | null {
    return this.customTrackName;
  }

  public startMusic(): void {
    this.isPlayingAmbient = true;
    if (this.customAudioEl) {
      this.stopAmbientSynth();
      this.customAudioEl.volume = this.isMuted ? 0 : this.volume;
      this.customAudioEl.play().catch(() => {});
    } else {
      this.startAmbientSynth();
    }
  }

  public stopMusic(): void {
    this.isPlayingAmbient = false;
    this.stopAmbientSynth();
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlayingAmbient) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
    if (this.customAudioEl) {
      this.customAudioEl.volume = muted ? 0 : this.volume;
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
    if (this.customAudioEl && !this.isMuted) {
      this.customAudioEl.volume = this.volume;
    }
  }

  public setHeartbeatEnabled(enabled: boolean): void {
    this.heartbeatEnabled = enabled;
    if (!enabled) {
      this.stopHeartbeatLoop();
    }
  }

  public getState() {
    return {
      isPlaying: this.isPlayingAmbient,
      isMuted: this.isMuted,
      volume: this.volume,
      heartbeatEnabled: this.heartbeatEnabled,
      customTrackName: this.customTrackName,
    };
  }

  // Romantic warm ambient chord progression (Fmaj7 - Dm7 - Bbmaj7 - C9)
  private startAmbientSynth(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (this.padTimer !== null) return;

    const chords: number[][] = [
      [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
      [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
      [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
      [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9/G
    ];
    let chordIndex = 0;

    const playChord = () => {
      if (!this.isPlayingAmbient || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const notes = chords[chordIndex % chords.length];
      chordIndex += 1;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1050, now + 2.4);
      filter.frequency.exponentialRampToValueAtTime(480, now + 6.2);
      filter.connect(this.masterGain);

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        // Gentle detune for silky choir shimmer
        osc.detune.setValueAtTime((idx - 2) * 3.5, now);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.055 / Math.sqrt(notes.length), now + 1.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 6.8);

        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + 7.1);
      });

      // Delicate music-box sparkle note
      const melodyNote = notes[Math.floor(Math.random() * 3) + 2] * 2;
      const bellOsc = this.ctx.createOscillator();
      const bellGain = this.ctx.createGain();
      bellOsc.type = 'sine';
      bellOsc.frequency.setValueAtTime(melodyNote, now + 1.4);
      bellGain.gain.setValueAtTime(0.0001, now + 1.4);
      bellGain.gain.linearRampToValueAtTime(0.022, now + 1.48);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
      bellOsc.connect(bellGain);
      bellGain.connect(this.masterGain);
      bellOsc.start(now + 1.4);
      bellOsc.stop(now + 4.6);
    };

    playChord();
    this.padTimer = window.setInterval(playChord, 6200);
  }

  private stopAmbientSynth(): void {
    if (this.padTimer !== null) {
      window.clearInterval(this.padTimer);
      this.padTimer = null;
    }
  }

  public playHeartbeatOnce(): void {
    if (!this.heartbeatEnabled || this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const triggerThump = (offset: number, peak: number, startFreq: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(34, now + offset + 0.16);
      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.linearRampToValueAtTime(peak, now + offset + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.28);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + offset);
      osc.stop(now + offset + 0.3);
    };

    triggerThump(0, 0.22, 72);
    triggerThump(0.24, 0.15, 62);
  }

  public startHeartbeatLoop(intervalMs = 1500): void {
    this.stopHeartbeatLoop();
    if (!this.heartbeatEnabled || this.isMuted) return;
    this.playHeartbeatOnce();
    this.heartbeatTimer = window.setInterval(() => {
      if (this.heartbeatEnabled && !this.isMuted) {
        this.playHeartbeatOnce();
      }
    }, intervalMs);
  }

  public stopHeartbeatLoop(): void {
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  public playShimmerChime(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      g.gain.setValueAtTime(0.0001, now + i * 0.065);
      g.gain.linearRampToValueAtTime(0.036, now + i * 0.065 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 1.2);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 1.25);
    });
  }

  public playKissBurstSound(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const sparkle = [659.25, 880, 1046.5, 1318.5, 1567.98];
    sparkle.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.032, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 1.0);
    });
  }
}

export const audioEngine = new RomanticAudioEngine();
