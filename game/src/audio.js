// audio.js — tiny synthesized sound effects (WebAudio, no audio files).

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + start;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; if (!muted) tone(660, 0, 0.12, 'triangle'); return muted; },
  found(streak = 1) {
    const base = 620 + Math.min(streak, 6) * 60;
    tone(base, 0, 0.16, 'triangle', 0.2);
    tone(base * 1.335, 0.07, 0.2, 'triangle', 0.18);
    tone(base * 2, 0.14, 0.26, 'sine', 0.12);
  },
  wrong() { tone(196, 0, 0.22, 'sawtooth', 0.07); tone(147, 0.05, 0.26, 'sawtooth', 0.06); },
  hint() { tone(880, 0, 0.14, 'sine', 0.12); tone(1175, 0.1, 0.2, 'sine', 0.1); },
  tick() { tone(1046, 0, 0.06, 'square', 0.035); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.18)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.14)); },
};
