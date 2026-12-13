export const SPOTS = [
  { name: 'Reed beds', x: 375, y: 435, fish: [0, 1, 2], depth: '1.2 m', hint: 'Small mouths · dawn favoured', lure: 'Seed float', reach: .2 },
  { name: 'Deep channel', x: 690, y: 402, fish: [2, 4, 6], depth: '8.4 m', hint: 'Heavy runners · moving tide', lure: 'Brass spoon', reach: .62 },
  { name: 'Dock shade', x: 490, y: 555, fish: [0, 3, 5], depth: '3.1 m', hint: 'Slow rests · noon shelter', lure: 'Glow jig', reach: .35 },
  { name: 'Rock pools', x: 865, y: 492, fish: [5, 6, 7], depth: '4.6 m', hint: 'Rare hunters · last light', lure: 'Feather fly', reach: .84 }
];
export const TIMES = [
  { name: 'DAWN', clock: '05:40', sky: ['#597e8e', '#f2c7a0'], water: ['#4a9f9d', '#124f62'], sun: '#ffe0a0' },
  { name: 'MORNING', clock: '09:20', sky: ['#649da7', '#f4d6ad'], water: ['#409e9b', '#125264'], sun: '#ffe0a4' },
  { name: 'NOON', clock: '13:10', sky: ['#729eae', '#f4e2bb'], water: ['#4caaa1', '#14576b'], sun: '#fff0ba' },
  { name: 'DUSK', clock: '18:35', sky: ['#383955', '#e7957e'], water: ['#686a85', '#243f5e'], sun: '#ffc383' }
];
export const LURES = ['Seed float', 'Brass spoon', 'Glow jig', 'Feather fly'];
export function timeIndex(state) { return Math.min(3, Math.floor(state.casts / 3)); }
export function nearestSpot(x, y) {
  let best = 0;
  for (let i = 1; i < SPOTS.length; i++) if (Math.hypot(x-SPOTS[i].x, y-SPOTS[i].y) < Math.hypot(x-SPOTS[best].x, y-SPOTS[best].y)) best = i;
  return best;
}
