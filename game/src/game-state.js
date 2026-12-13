export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => { value = (Math.imul(value, 1664525) + 1013904223) >>> 0; return value / 4294967296; };
}
export function createFishery(seed = 7919) {
  let best = 0;
  try { best = Number(localStorage.getItem('brine-brass-best') || 0); } catch {}
  return {
    seed, random: seededRandom(seed), day: 1, casts: 0, maxCasts: 12, phase: 'ready', elapsed: 0,
    phaseTime: 0, spot: 1, aim: { x: 690, y: 402 }, power: .65, charging: false, reel: false,
    fish: null, catches: [], book: {}, coins: 35, earned: 0, goal: 180, best, gear: { rod: 0, line: 0, bait: 0 },
    unlocked: [true, true, false, false], lure: 1, tension: .35, progress: 0, fightTime: 0, running: false,
    overlay: null, paused: false, muted: false, message: 'Find a current. Hold to cast.', messageTime: 9,
    particles: [], card: null, cardTime: 0, shake: 0, frozen: false, shot: null, hooks: 0, losses: 0, buttons: []
  };
}
export function say(state, message) {
  state.message = message; state.messageTime = 5;
  const live = document.getElementById('announcement');
  if (live) live.textContent = message;
}
export function splash(state, x, y, size = 1) {
  for (let i = 0; i < 20; i++) {
    const angle = state.random() * Math.PI * 2;
    const speed = (20 + state.random() * 75) * size;
    state.particles.push({ x, y, vx: Math.cos(angle)*speed, vy: -Math.abs(Math.sin(angle)*speed)-20, life: .7+state.random()*.5, max: 1.2, radius: 1+state.random()*3 });
  }
}
