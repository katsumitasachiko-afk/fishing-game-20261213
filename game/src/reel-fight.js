import { recordCatch } from './log-and-shop.js';
import { loseFish } from './cast-and-bite.js';
import { splash } from './game-state.js';
import { playSound } from './audio-synth.js';

export function updateReelFight(state, dt) {
  if (state.phase !== 'fight') return;
  const f = state.fish.species;
  state.fightTime += dt;
  const cycle = (state.fightTime % f.rhythm)/f.rhythm;
  state.running = cycle < .43;
  const strength = f.strength*(1+(state.day-1)*.06);
  const protection = 1+state.gear.line*.24;
  const rise = state.reel ? (state.running ? .66*strength : .17*strength)/protection : (state.running ? .045 : -.29);
  state.tension = Math.max(.08, state.tension+rise*dt);
  if (state.reel) {
    state.progress += (state.running ? .008 : .19)*(1+state.gear.line*.12)*dt/Math.sqrt(strength);
    if (Math.floor(state.fightTime*9) !== Math.floor((state.fightTime-dt)*9)) playSound(state, 'reel');
  } else if (state.running) state.progress = Math.max(0, state.progress-.019*dt);
  if (state.running && Math.floor(state.fightTime*3) !== Math.floor((state.fightTime-dt)*3)) splash(state, state.aim.x, state.aim.y, .45);
  if (state.tension >= 1) { loseFish(state, 'Line snapped! Let go when the fish runs.'); return; }
  if (state.fightTime > 65) { loseFish(state, 'The fish slipped the hook. Reel through its rests.'); return; }
  if (state.progress >= 1) recordCatch(state);
}
