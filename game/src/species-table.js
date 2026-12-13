export const SPECIES = [
  { id: 0, name: 'Copperfin', colour: '#f4ab55', belly: '#ffe4a0', shape: 'round', rarity: 'COMMON', min: .5, max: 1.8, price: 14, strength: .78, rhythm: 2.8, group: 0 },
  { id: 1, name: 'Reedribbon', colour: '#a7cf70', belly: '#ecf6bd', shape: 'long', rarity: 'COMMON', min: .4, max: 1.4, price: 17, strength: .85, rhythm: 2.1, group: 0 },
  { id: 2, name: 'Glasskipper', colour: '#86e0df', belly: '#e1fff5', shape: 'dart', rarity: 'UNCOMMON', min: .6, max: 2.1, price: 24, strength: 1, rhythm: 1.9, group: 1 },
  { id: 3, name: 'Inkbelly', colour: '#9f9fe0', belly: '#dfd3ed', shape: 'round', rarity: 'UNCOMMON', min: 1, max: 2.8, price: 26, strength: 1.05, rhythm: 3.2, group: 2 },
  { id: 4, name: 'Crownwake', colour: '#f8c66c', belly: '#fff0b9', shape: 'crown', rarity: 'RARE', min: 2.5, max: 5.5, price: 36, strength: 1.28, rhythm: 3.7, group: 1 },
  { id: 5, name: 'Lanternray', colour: '#f2918c', belly: '#ffe2b9', shape: 'ray', rarity: 'RARE', min: 1.8, max: 4.2, price: 42, strength: 1.15, rhythm: 4.2, group: 2 },
  { id: 6, name: 'Slatejaw', colour: '#73aebd', belly: '#cce2da', shape: 'jaw', rarity: 'UNCOMMON', min: 1.4, max: 3.6, price: 29, strength: 1.18, rhythm: 2.7, group: 3 },
  { id: 7, name: 'Ember Comet', colour: '#ed7954', belly: '#ffd88f', shape: 'comet', rarity: 'LEGENDARY', min: 3.4, max: 7.2, price: 62, strength: 1.5, rhythm: 2.5, group: 3 }
];

export function rollFish(state, spot, time) {
  const weighted = spot.fish.flatMap(id => {
    const f = SPECIES[id];
    const affinity = f.group === state.lure ? 3 : 1;
    const light = (time === 3 && id >= 5) || (time === 0 && id < 3) ? 2 : 1;
    return Array(affinity * light).fill(f);
  });
  const species = weighted[Math.floor(state.random() * weighted.length)];
  const weight = Math.round((species.min + state.random() * (species.max - species.min)) * 100) / 100;
  return { species, weight, value: Math.round(weight * species.price), spot: spot.name, sold: false };
}
