[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/aoling-15/card-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/aoling-15/card-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# UMBRA

**Every card has a sun face and a moon face — the eclipse flips your whole hand each turn.**

The strike in your hand becomes a shield at nightfall. The shield becomes a
strike at dawn. On **eclipse turns** both faces wake at once and you choose,
card by card. Spend a **flip token** to argue with the sky. Enemies forecast
their next two moves (NEXT / THEN), so the real game is deciding what to hold
for the sky after this one. Plan two turns ahead — or die in the dark holding
the wrong half of your deck.

## Counts (measured from the registry at boot, never typed by hand)

- **288 cards / 576 faces** — 24 dual-faced archetypes × 4 suits (Sun ☀ / Moon ☾ /
  Star ✦ / Comet ☄, each with its own rider) × 3 tiers (plain / Greater / Sovereign)
- **4 keepers** — Dawn Warden, Tide Oracle, Ember Duelist, Thorn Alchemist,
  each with a passive, favoured suits and a 10-card starter deck
- **60 foes + 12 apex bosses** — 12 species × 5 courts; bosses enrage at half health
- **96 relics** — 24 cores × 4 suit attunements, triggered by flips, eclipses,
  kills, sun cards, moon cards and more
- **36 tonics** — 12 kinds × 3 strengths, free actions in battle
- **48 encounters** — 6 regions × 8 floors; a run climbs 3 regions (24 floors)
  through duels, elites, rest shrines, shops and eclipse caches
- **8 eclipse phases** — Dawn → First Dark → High Noon → ECLIPSE (both faces) →
  Dusk → Solar Flare → Midnight → UMBRA (both faces), each with its own bonus
- **10 enemy intents**, forecast two deep; **12 effect kinds**; **4 modes**
  (Campaign, Daily Eclipse, Endless Umbra, Eclipse Atlas codex)

## How to play

Open `game/index.html` in a desktop browser (or `play.html`, the same game as
one self-contained file with zero external references). Pick a keeper and a
mode, then climb. Click a foe to target it; play the woken face of each card;
on eclipse turns choose sun or moon per card. Keys: `1`–`9` play, `F` flip
token, `E` end turn, `M` mute, `C` atlas. Sound is synthesised plucks and
chimes only — no background drone.

## Architecture

81 small modules under `game/src/`, loaded in numbered order: registry and
eclipse wheel, suits and effect kinds, card archetypes and the 288-card forge,
keepers, species × courts and the 60-foe forge, regions, relic/tonic forges,
intents, modes, measured counts, painted sky/portraits (all art is procedural
canvas, no image assets), the battle engine with plan-preview advisor, and the
screens (cover, map, battle table, reward, shop, atlas, endings). A shot
director (`?shot=cover|battle|boss|map|reward|atlas|win|lose`) stages
deterministic scenes for screenshots. `node tools/test-engine.mjs` auto-plays
24 full runs headlessly; `node tools/build-play.mjs` rebuilds `play.html`.

## Screenshots

![UMBRA cover — 288 cards, 576 faces](screenshots/01-umbra-cover-288-cards-576-faces.jpg)
![The eclipse table — both faces wake](screenshots/02-umbra-eclipse-table-both-faces-wake.jpg)
![The eclipse breaks](screenshots/03-umbra-the-eclipse-breaks.jpg)
![Totality](screenshots/04-umbra-totality.jpg)

Built for the make.fun best-card-game bounty (2026-12-18). MIT licensed.
