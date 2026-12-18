// UMBRA — the eclipse hand.
// Hook: every card has a sun face and a moon face, and the eclipse
// flips your whole hand each turn. The strike you are holding becomes
// a shield at nightfall; the shield becomes a strike at dawn. On
// eclipse turns both faces wake at once and you choose. Plan two
// turns ahead, or die in the dark holding the wrong half of your deck.
//
// This file is the registry every other module registers into. Counts
// shown anywhere in the game are measured from these arrays at boot,
// never typed by hand, so the numbers on the strip cannot lie.
'use strict';
const U = (window.UMBRA = {
  hook: 'Every card has a sun face and a moon face — the eclipse flips your whole hand each turn.',
  suits: [],        // 4 suits, each with a rider that fires when played
  keepers: [],      // 4 playable keepers with passives and starter decks
  archetypes: [],   // 24 dual-faced card archetypes
  cards: [],        // forged: 24 archetypes x 4 suits x 3 tiers = 288
  species: [],      // 12 foe species with intent patterns and art genes
  courts: [],       // 5 courts that re-skin and re-arm every species
  foes: [],         // forged: 12 species x 5 courts = 60 foes
  bosses: [],       // forged: 12 apex bosses, one per species
  regions: [],      // 6 regions x 8 floors = 48 encounters on the atlas
  relicCores: [],   // 24 relic cores with triggers
  attunements: [],  // 4 suit attunements
  relics: [],       // forged: 24 cores x 4 attunements = 96 relics
  tonicKinds: [],   // 12 tonic kinds
  tonics: [],       // forged: 12 kinds x 3 strengths = 36 tonics
  phases: [],       // 8 steps of the eclipse wheel
  intentKinds: [],  // 10 enemy intent kinds, forecast two deep
  effectKinds: [],  // 12 card effect kinds
  modes: [],        // 4 modes: campaign, daily, endless, atlas
  counts: null,     // filled by the forge check at boot
});
U.reg = (list, item) => { U[list].push(item); return item; };
U.byId = (list, id) => U[list].find((x) => x.id === id);
