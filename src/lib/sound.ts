import { strikes, type Strike } from "@/data/strikes";

/** What you hear on the pads: a slap and a bell made here, and the trainer's voice. */

let context: AudioContext | null = null;

function audio() {
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
  return context;
}

function fade(at: AudioContext, peak: number, seconds: number) {
  const gain = at.createGain();
  gain.gain.setValueAtTime(peak, at.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, at.currentTime + seconds);
  gain.connect(at.destination);
  return gain;
}

/** A shin or a glove on leather: a short slap over a low thump. */
export function thwack(hard: boolean) {
  const at = audio();
  const noise = at.createBufferSource();
  const buffer = at.createBuffer(1, at.sampleRate * 0.12, at.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  noise.buffer = buffer;

  const filter = at.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = hard ? 1500 : 950;
  noise.connect(filter).connect(fade(at, hard ? 0.55 : 0.35, 0.1));
  noise.start();

  const thump = at.createOscillator();
  thump.frequency.setValueAtTime(hard ? 150 : 120, at.currentTime);
  thump.frequency.exponentialRampToValueAtTime(45, at.currentTime + 0.12);
  thump.connect(fade(at, hard ? 0.7 : 0.45, 0.16));
  thump.start();
  thump.stop(at.currentTime + 0.18);
}

/** The ringside bell. */
export function bell() {
  const at = audio();
  [620, 1240, 1674, 2540].forEach((frequency, i) => {
    const partial = at.createOscillator();
    partial.frequency.value = frequency;
    partial.connect(fade(at, 0.16 / (i + 1), 1.4 - i * 0.2));
    partial.start();
    partial.stop(at.currentTime + 1.5);
  });
}

// The trainer's voice is a few takes of each strike, made with PyThaiTTS (Apache 2.0).
// Nobody shouts a word the same way twice, so no take plays twice in a row. They load
// the first time a sound is wanted.
const TAKES = [1, 2, 3];
let clips: Map<Strike, AudioBuffer[]> | null = null;
const lastTake = new Map<Strike, AudioBuffer>();
let speaking: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
// A word asked for before its clip arrived. Said as it does, unless that is too late.
let waiting: { id: Strike; until: number } | null = null;

/** Fetches the voice. Call it from a click, which is also what lets a browser play sound. */
export function loadVoice() {
  if (clips) return;
  const at = audio();
  const loaded = new Map<Strike, AudioBuffer[]>(strikes.map(({ id }) => [id, []]));
  clips = loaded;
  for (const [id, takes] of loaded) {
    for (const take of TAKES) {
      fetch(`/sounds/${id}-${take}.mp3`)
        .then((response) => response.arrayBuffer())
        .then((bytes) => at.decodeAudioData(bytes))
        .then((clip) => {
          takes.push(clip);
          if (waiting?.id === id && performance.now() < waiting.until) call(id);
        })
        .catch(() => {
          // Offline or blocked: the word is still on the screen. Try again next time.
          clips = null;
        });
    }
  }
}

/** Shouts a strike, cutting off the one before it. */
export function call(id: Strike) {
  hush();
  const takes = clips?.get(id) ?? [];
  if (!takes.length) {
    waiting = { id, until: performance.now() + 1200 };
    return;
  }
  const fresh = takes.filter((take) => take !== lastTake.get(id));
  const clip = fresh[Math.floor(Math.random() * fresh.length)] ?? takes[0];
  lastTake.set(id, clip);

  const at = audio();
  const source = at.createBufferSource();
  const gain = at.createGain();
  source.buffer = clip;
  source.playbackRate.value = 0.98 + Math.random() * 0.04;
  source.connect(gain).connect(at.destination);
  source.start();
  speaking = { source, gain };
}

export function hush() {
  waiting = null;
  if (!speaking || !context) return;
  speaking.gain.gain.setTargetAtTime(0, context.currentTime, 0.012);
  speaking.source.stop(context.currentTime + 0.08);
  speaking = null;
}
