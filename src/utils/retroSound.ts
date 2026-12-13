/**
 * Gentle 80s retro synth sound effects via Web Audio API.
 * Zero external audio files, safe in headless/restricted environments.
 */

const SOUND_STORAGE_KEY = 'infotram-sound-enabled';
let sharedCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  try {
    const saved = localStorage.getItem(SOUND_STORAGE_KEY);
    return saved !== 'false';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !isSoundEnabled()) return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.08,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio playback errors
  }
}

export function playSlicePop(selected: boolean): void {
  playTone(selected ? 580 : 390, 0.09, 'sine', 0.07);
}

export function playSuccessChime(streak = 1): void {
  const boost = Math.min(streak - 1, 5) * 28;
  playTone(523.25 + boost, 0.13, 'triangle', 0.09, 0);
  playTone(659.25 + boost, 0.13, 'triangle', 0.09, 0.08);
  playTone(783.99 + boost, 0.22, 'triangle', 0.1, 0.16);
}

export function playErrorBuzz(): void {
  playTone(230, 0.16, 'sawtooth', 0.05, 0);
  playTone(185, 0.22, 'sawtooth', 0.05, 0.11);
}

export function playUnlockFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.18, 'triangle', 0.1, idx * 0.09);
  });
}
