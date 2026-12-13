let context;
export function playSound(state, kind) {
  if (state.muted || state.frozen) return;
  try {
    context ||= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') context.resume();
    const notes = { cast: [680, 120, .22], plip: [420, 160, .13], bite: [640, 1280, .22], hook: [280, 800, .16], reel: [130, 100, .035], catch: [440, 880, .45], coin: [1100, 1650, .22], loss: [210, 60, .4] };
    const [from, to, duration] = notes[kind] || notes.plip;
    const osc = context.createOscillator(), gain = context.createGain();
    osc.type = kind === 'reel' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(from, context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(to, context.currentTime+duration);
    gain.gain.setValueAtTime(.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.085, context.currentTime+.015);
    gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime+duration);
    osc.connect(gain); gain.connect(context.destination); osc.start(); osc.stop(context.currentTime+duration+.02);
  } catch { /* Sound is optional where the browser has no audio device. */ }
}
