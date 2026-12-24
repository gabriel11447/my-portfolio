/** Two small synthesized sounds, so the game ships no audio files. */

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
