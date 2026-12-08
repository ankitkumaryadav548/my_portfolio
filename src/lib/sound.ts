/**
 * Lightweight Web Audio API sound synthesizer.
 * Generates cozy, royalty-free ambient chimes and subtle paper-turn sounds
 * without needing external MP3 downloads. Sound stays OFF until toggled on.
 */

let audioCtx: AudioContext | null = null;
let musicInterval: number | null = null;
let soundEnabled = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

/**
 * Plays a gentle paper-rustle sound when flipping notebook tabs.
 */
export function playPageTurnSound(): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.14;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const envelope = Math.sin((i / bufferSize) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * envelope * 0.18;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1400, ctx.currentTime);
  filter.Q.setValueAtTime(0.9, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.16, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();
}

/**
 * Plays a single warm music-box chime note.
 */
function playChimeNote(freq: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.6);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 1.65);
}

// Cozy C-major pentatonic notes (C4, D4, E4, G4, A4, C5, D5)
const COZY_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (typeof window === "undefined") return;

  if (enabled) {
    const ctx = getAudioContext();
    if (!ctx) return;
    let step = 0;
    playChimeNote(COZY_NOTES[0]);
    if (musicInterval !== null) {
      window.clearInterval(musicInterval);
    }
    musicInterval = window.setInterval(() => {
      if (!soundEnabled) return;
      const pattern = [0, 2, 4, 5, 3, 2, 1, 4];
      const note = COZY_NOTES[pattern[step % pattern.length]];
      playChimeNote(note);
      step += 1;
    }, 950);
  } else if (musicInterval !== null) {
    window.clearInterval(musicInterval);
    musicInterval = null;
  }
}
