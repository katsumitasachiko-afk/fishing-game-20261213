import { SPOTS, timeIndex } from './spots-and-times.js';
import { rollFish } from './species-table.js';
import { say, splash } from './game-state.js';
import { playSound } from './audio-synth.js';
import { finishDay } from './log-and-shop.js';

export function beginCast(state) {
  if (state.overlay || state.paused || !['ready', 'landed'].includes(state.phase)) return false;
  if (state.casts >= state.maxCasts) { finishDay(state); return false; }
  state.phase = 'ready'; state.phaseTime = 0; state.charging = true; state.power = .12; state.cardTime = 0;
  return true;
}
export function releaseCast(state, power = state.power) {
  if (!state.charging) return false;
  state.charging = false;
  const target = SPOTS[state.spot];
  const reach = power * (1+state.gear.rod*.2);
  state.quality = Math.max(.15, 1-Math.abs(reach-target.reach)*1.35);
  state.aim = { x: target.x + (state.random()-.5)*(1-state.quality)*95, y: target.y+(1-state.quality)*35 };
  state.casts++; state.phase = 'casting'; state.phaseTime = 0;
  state.fish = rollFish(state, target, timeIndex(state));
  const hour = timeIndex(state);
  const favouredLight = (state.spot === 0 && hour === 0) || (state.spot === 2 && hour === 2) || (state.spot === 3 && hour === 3);
  const tideFlow = state.spot === 1 && state.casts % 2 === 0 ? 1.3 : 1;
  state.biteDelay = (2.1+state.random()*2.8)/((state.gear.bait > 0 ? 1.6 : 1)*(favouredLight ? 1.45 : 1)*tideFlow);
  if (state.gear.bait > 0) state.gear.bait--;
  playSound(state, 'cast'); say(state, `${target.name} · ${Math.round(state.quality*100)}% presentation. Watch the float.`);
  return true;
}
export function loseFish(state, why) {
  state.phase = 'ready'; state.phaseTime = 0; state.reel = false; state.fish = null; state.losses++;
  say(state, why); playSound(state, 'loss');
  if (state.casts >= state.maxCasts) finishDay(state);
}
export function strikeHook(state) {
  if (state.phase === 'bite') {
    state.phase = 'fight'; state.phaseTime = 0; state.fightTime = 0;
    state.tension = .3; state.progress = .08; state.hooks++; state.running = true;
    splash(state, state.aim.x, state.aim.y, 1.4); playSound(state, 'hook');
    say(state, `${state.fish.species.name}! Release during runs. Reel during rests.`); return true;
  }
  if (['waiting', 'nibble'].includes(state.phase)) loseFish(state, 'Too early. Wait for the bright STRIKE signal.');
  return false;
}
export function updateCastAndBite(state, dt) {
  if (state.charging) state.power = .12+((state.phaseTime*.55)%.88);
  if (state.phase === 'casting' && state.phaseTime >= .7) {
    state.phase = 'waiting'; state.phaseTime = 0; splash(state, state.aim.x, state.aim.y); playSound(state, 'plip');
  } else if (state.phase === 'waiting' && state.phaseTime > state.biteDelay) {
    // A poor cast occasionally draws nothing; a well-placed lure always gets a chance.
    if (state.quality < .45 && state.random() > .55) loseFish(state, 'No interest in the shallows. Match power to the ground marker.');
    else { state.phase = 'nibble'; state.phaseTime = 0; say(state, 'A curious nibble… wait for the dip.'); }
  } else if (state.phase === 'nibble' && state.phaseTime > .8) {
    state.phase = 'bite'; state.phaseTime = 0; splash(state, state.aim.x, state.aim.y); playSound(state, 'bite'); say(state, 'STRIKE! Click or press Space now.');
  } else if (state.phase === 'bite' && state.phaseTime > Math.max(.65, 1.35-(state.day-1)*.08)) loseFish(state, 'The float came back up. That one got away.');
  else if (state.phase === 'landed' && state.phaseTime > 4.8) {
    if (state.casts >= state.maxCasts) finishDay(state);
    else { state.phase = 'ready'; state.fish = null; }
  }
}
