# BRINE & BRASS

[![make.fun fishing bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/katsumitasachiko-afk/fishing-game-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/katsumitasachiko-afk/fishing-game-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

### The Last Light Fishery

Copper roofs catch the sunrise. A brass spoon turns in the channel. Somewhere beneath it, a Crownwake is deciding whether to run.

Spend twelve casts in a small working estuary, reading the float and giving each fish room to fight. The light changes with every few casts; reed dwellers give way to deep-water runners and, at dusk, the long-tailed Ember Comet. Bring your creel to Brass & Bait, improve your tackle, and return tomorrow with a harder target.

![A Crownwake on the line above the harbour water](screenshots/1-cover.jpg)

## Play

Requires Node 22.18 or later and desktop Chrome. No install or build step.

```sh
node serve.ts
```

Open **http://localhost:8080**. The game starts at the water. Everything the browser uses is inside `game/`: original canvas illustration, system typography, and synthesised WebAudio. No remote assets or libraries are used.

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Choose fishing ground | Aim over water / ground buttons | Arrow keys |
| Charge and throw | Hold, then release | Hold Space, then release |
| Strike on the bright dip | Click | Space |
| Reel during rests | Hold; let go during runs | Hold Space; release during runs |
| Select an owned lure | — | 1–4 |
| Species book / tackle shop | Top and ledger buttons | L / B |
| Pause / return | Pause button | P / Esc |
| Help / mute | Help button | H / M |
| Restart the current day | Pause menu | R |
| Start the next day | Summary button | Enter |

Match cast power to the brass marker for a good presentation. A tentative nibble is too early: wait for **STRIKE**. During a fight, the fish alternates between running and resting. Reeling into a run quickly raises tension; a full red meter snaps the line. Reel in the rests to bring the fish home.

## A working fishery

- Four grounds with distinct species tables, depths and preferred tackle.
- Dawn, morning, noon and dusk palettes; light changes the species odds.
- Eight original species with individual silhouettes, weights, prices and fight rhythms.
- A daily catch ledger, collection book, best specimens and a coin goal that rises each day.
- Sell your catch for longer cast reach, stronger line, specialist lures and faster-biting bait.
- Curved tension-coloured line, surface thrashing, splashes, weighted catch cards, subtle impact shake and synthesised sound.
- Twelve-cast days, evening summaries, next-day progression and local best-day storage.

| Water | Species |
| --- | --- |
| Reed beds | Copperfin, Reedribbon, Glasskipper |
| Deep channel | Glasskipper, Crownwake, Slatejaw |
| Dock shade | Copperfin, Inkbelly, Lanternray |
| Rock pools | Lanternray, Slatejaw, Ember Comet |

Seed float attracts the reed species; Brass spoon attracts channel fish; Glow jig draws shaded-water fish; Feather fly favours the rock hunters. The first two lures are in your tackle box at the start.

## Reproduce the hand-in

```sh
MAKEFUN_OUTPUT_DIR=/absolute/path/to/output node main.ts
```

The standard-library entrypoint copies `game/` and four browser screenshots, normalises permissions, and writes the exact dossier produced by the unchanged vendor library. Its input paths come from its own location, so it can run from another working directory. `shots.json` lists the deterministic `?shot=…&seed=…` states. These use actual cast, hook and catch accounting functions and freeze rendering for capture. `window.__fishing` exposes simulation stepping and actions for browser tests.

MIT licensed. Research and the design recorded before construction are in [RESEARCH.md](RESEARCH.md).
