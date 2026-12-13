import { say, splash } from './game-state.js';
import { playSound } from './audio-synth.js';

export function recordCatch(state, fish = state.fish) {
  if (!fish) return false;
  const entry = { ...fish, sold: false };
  state.catches.push(entry);
  const id = entry.species.id;
  const previous = state.book[id] || { count: 0, best: 0 };
  state.book[id] = { count: previous.count+1, best: Math.max(previous.best, entry.weight) };
  state.card = entry; state.cardTime = 4.8; state.shake = Math.min(10, entry.weight*1.5);
  state.phase = 'landed'; state.phaseTime = 0; state.reel = false;
  splash(state, state.aim.x, state.aim.y, 1.5);
  say(state, `${entry.species.name} landed · ${entry.weight.toFixed(2)} kg · ${entry.value} coins`);
  playSound(state, 'catch'); return true;
}
export function dayValue(state) { return state.catches.reduce((sum, fish) => sum+fish.value, 0); }
export function unsoldValue(state) { return state.catches.filter(f => !f.sold).reduce((sum, fish) => sum+fish.value, 0); }
export function sellCatch(state) {
  const value = unsoldValue(state);
  state.coins += value; state.earned += value;
  state.catches.forEach(f => { f.sold = true; });
  say(state, value ? `Fishmonger paid ${value} coins. A good haul.` : 'Your creel is empty. Time to cast.');
  if (value) playSound(state, 'coin');
  return value;
}
export const GOODS = [
  { key: 'rod', title: 'Longbow rod', detail: '+20% cast reach / level', price: 80 },
  { key: 'line', title: 'Braided line', detail: 'Slower strain / stronger reel', price: 65 },
  { key: 'lure2', title: 'Glow jig', detail: 'Attracts Inkbelly & Lanternray', price: 45 },
  { key: 'lure3', title: 'Feather fly', detail: 'Attracts Slatejaw & Ember Comet', price: 55 },
  { key: 'bait', title: 'Tide bait × 6', detail: 'Faster bites for six casts', price: 24 }
];
export function buyGear(state, key) {
  const good = GOODS.find(g => g.key === key);
  if (!good) return false;
  if (key.startsWith('lure') && state.unlocked[Number(key.slice(-1))]) { say(state, 'Already in your tackle box.'); return false; }
  const level = key === 'rod' || key === 'line' ? state.gear[key] : 0;
  const price = good.price*(level+1);
  if (state.coins < price || level >= 3) { say(state, level >= 3 ? 'Fully upgraded.' : `Need ${price-state.coins} more coins. Sell your catch.`); return false; }
  state.coins -= price;
  if (key.startsWith('lure')) state.unlocked[Number(key.slice(-1))] = true;
  else if (key === 'bait') state.gear.bait += 6;
  else state.gear[key]++;
  say(state, `${good.title} ready for the next cast.`); playSound(state, 'coin'); return true;
}
export function finishDay(state) {
  sellCatch(state);
  const value = dayValue(state);
  state.best = Math.max(state.best, value);
  if (!state.shot) try { localStorage.setItem('brine-brass-best', String(state.best)); } catch {}
  state.phase = 'summary'; state.overlay = 'summary'; state.reel = false;
}
export function nextDay(state, restart = false) {
  if (!restart) state.day++;
  state.casts = 0; state.catches = []; state.earned = 0; state.goal = 180+(state.day-1)*90;
  state.phase = 'ready'; state.phaseTime = 0; state.fish = null; state.overlay = null;
  state.card = null; state.cardTime = 0; state.reel = false; state.charging = false;
  say(state, `Day ${state.day}. Bring home ${state.goal} coins before the lamps come on.`);
}
