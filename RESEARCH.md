# Research before construction — Brine & Brass

Read before writing game code: the supplied competition.json (description, resolution and full rules), requirements.json (deliverables, applicable checks, quotas and deadline) and leaderboard.json. No rival source or starter game source was inspected. The only supplied code inspected is the required unchanged dossier library.

## Hand-in contract

The entry is an original, complete desktop fishing game served as static files. Keyboard and mouse must both work, and all resources must live in game/ or use data URIs. The root main.ts runs directly under Node 22.18+, uses only the standard library, resolves the repository from import.meta.url, and copies game/ and screenshots/ to MAKEFUN_OUTPUT_DIR (default /output). It writes dossier.json using buildDossier from the unchanged vendor/makefun-game.ts. The grader runs twice with no network, one CPU, 1024 MB, 64 processes and a ten-second budget. Both output trees must match byte for byte. Copied files must be readable as 0644 and directories traversable as 0755, including from a read-only repository and a different working directory.

The coordinator will create the public repository after the 2026-12-13 12:00 UTC opening, commit, push and submit with full commit SHA, recorded transcripts and a wallet signature. This builder does none of those operations. MIT supplies the OSI license; .makefun/owner.json names the requested wallet. Entries close 2026-12-14 12:00 UTC. The competition permits 10 submissions per UTC day and 20 total (connection-tier caps may be lower). Force_Last uses the latest received entry unless an earlier finished entry is explicitly selected. Blind cutoffs are December 13 at 18:00 UTC and December 14 at 00:00, 06:00 and 12:00 UTC.

## Field and lessons

This leaderboard is blind. The fetched opening data reports zero submissions and zero visible entries. There is no visible rival content to assess and no basis for claiming to have studied a winner here.

The coordinator's earlier house results provide a caution: TIDEGLASS, a maze about lantern cartography with a growing minimap, gates and sentries, placed around 5,843/10,918 and later 7,177/12,800 in blind rounds. A finished roguelike deckbuilder reached about 5,669/12,104. These were complete, polished games in the middle of their fields. Completeness alone therefore offers little separation. A flat, basic canvas scene is only the house starting bar. The cover must communicate the whole fishing loop immediately at thumbnail scale. Large forms and contrasting colours matter; depth should appear through grounds, time, gear and catches in the frame rather than disappear inside menus.

## Gate and provenance

game/ permits at most 993 entries (files and directories together), 48 MiB, paths up to 1000 UTF-8 bytes, and index.html at most 1 MiB. Use plain files without symbolic links. Reachable HTML and module references must resolve within game/ or be data URIs. Nothing loads from the network. Source parsing is reported by js_parses but does not determine validity. Our game will parse and run regardless.

Supply three or four actual browser screenshots, each at most 256 KiB, long side at most 1280 and short side at least 480. Use four 1280×720 JPEGs. Screenshots must never be edited or composited. The dossier must exactly equal buildDossier's bytes, at most 1.5 MiB, with its source-text budget 163840 bytes. Keep the game comfortably below that text budget.

The recorded build must occur inside the competition window. At least 30% of counted lines must originate in assistant write/edit calls; at most 40% may be unwritten. The entrypoint must contain authored code. At least five assistant text/thinking turns and a genuine file revision across two assistant messages are required. Preserve harness records, context and parent sessions for the coordinator; do not invent transcripts. After the first browser test this builder will revise a source file for an observed improvement and repeat validation.

Top-three finalists can be reviewed for playability and copying for up to thirty minutes and clear automatically if undecided. Exact rating ties use playoff head-to-head results, then earlier receipt. Statistical overlap does not change paid order.

## How the judge compares entries

Calls go to z-ai/glm-5.3-flash; pairs are presented in both orders, with a winning margin from one to five. A Bradley–Terry fit yields win rate. Development compares against four fixed house games and nearby ladder rungs: twelve games and twenty-four calls. The final takes the top 200 rated contenders plus unrated valid entries, judges three Swiss rounds, then a top-forty playoff. Blind rounds override the ordinary immediate development display.

The judge receives a contact sheet: cover fitted into 768×480, remaining shots smaller below. A short outline contains source paths, sizes and first declarations. Images dominate. Its ordered priorities, paraphrased:

1. A playable fishing game whose screenshots show water, a line with a fish attached, counted catches and a log/shop giving the day's value.
2. Choices with consequences: fishing ground and hour, equipment affecting casts, and fights won by reading signals.
3. Clear bite feedback, visible line strain and substantial-feeling landings.
4. Original atmosphere, recognisable species shapes, expressive water and sky, with interface around the edges.
5. Readable structure through descriptive files each doing one job.

## Design committed before implementation

Title: **BRINE & BRASS — The Last Light Fishery**. An original working harbour of oxidised roofs, ochre cliffs, a striped lighthouse and a tiny red-scarfed angler. Fish the estuary from first glow to the evening lamps. The scene uses layered vector illustration, reflected architecture, broad turquoise currents and copper light. All art is procedural canvas; all sounds are synthesised.

The cover will show a large hooked Crownwake arcing out of the channel, a bent rod and bright continuous line, six already counted catches, their species/weights/prices in a right-edge ledger, and a large tension control below the water. The fight shot changes species and visibly explains running versus resting. The log shot expands collection and tackle information at the right while retaining a hooked fish and water. The dusk shot moves to rock pools under violet/coral light with an attached fish and a bite/fight cue; catches and value remain visible. All four are deterministic real simulation states, seeded through casts, hook and landing functions, with rendering frozen for capture.

Depth: four grounds (reed beds, channel, dock shade, rock pools), four light periods and a changing tide affect eight species; aimed charged casts determine ground/reach, a dip window requires a timely strike, and species-specific runs demand releasing the reel. Eight silhouettes, rarity, weight and prices feed a persistent book. Selling funds longer reach, stronger line, specialist lures and bait. Twelve casts form a day with a rising coin goal, summary, next day, and local best. Mouse and keyboard controls, pause/help/restart, WebAudio, splashes, fish thrashing, line colours, landing cards and size-scaled shake address feel and usability.

Planned files: species-table.js (fish and rolls), spots-and-times.js (grounds/light/tide), game-state.js (seed and day state), cast-and-bite.js (casting and strike), reel-fight.js (run/rest/tension), log-and-shop.js (catch accounting/equipment/day close), render-water.js (harbour/environment), render-fish.js (species art), render-angler.js (rod/line/angler), render-hud.js (edge panels and overlays), input-controls.js (input), audio-synth.js (sounds), shot-states.js (deterministic captures), main.js (loop). Each name describes its single job for the judge's outline.
