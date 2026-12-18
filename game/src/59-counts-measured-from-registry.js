// Counts are measured from the registry after forging — the strip,
// the cover, the codex and the README numbers all read from here.
// If a number ever disagrees with the data, the data wins and the
// boot check throws where a developer will see it.
'use strict';
U.measureCounts = function measureCounts() {
  U.forgeCards(); U.forgeFoes(); U.forgeRelics(); U.forgeTonics();
  U.counts = {
    cards: U.cards.length,
    faces: U.cards.length * 2,
    archetypes: U.archetypes.length,
    suits: U.suits.length,
    keepers: U.keepers.length,
    foes: U.foes.length,
    bosses: U.bosses.length,
    regions: U.regions.length,
    encounters: U.regions.reduce((n, r) => n + r.floors, 0),
    relics: U.relics.length,
    tonics: U.tonics.length,
    phases: U.phases.length,
    intents: U.intentKinds.length,
    modes: U.modes.length,
  };
  const c = U.counts;
  console.assert(c.cards === 288 && c.faces === 576, 'card forge drifted', c);
  console.assert(c.foes === 60 && c.bosses === 12, 'foe forge drifted', c);
  console.assert(c.relics === 96 && c.tonics === 36, 'relic/tonic forge drifted', c);
  console.assert(c.encounters === 48, 'region floors drifted', c);
  return c;
};
U.countsStripHTML = function countsStripHTML() {
  const c = U.counts;
  const item = (n, label) => `<span class="counts-item"><strong>${n}</strong> ${label}</span>`;
  return `<span class="counts-brand">UMBRA</span>` +
    item(c.cards, 'cards') + item(c.faces, 'faces') + item(c.keepers, 'keepers') +
    item(c.foes, 'foes') + item(c.bosses, 'bosses') + item(c.relics, 'relics') +
    item(c.tonics, 'tonics') + item(c.encounters, 'encounters') + item(c.phases, 'phases') +
    `<span class="counts-hook">${U.hook}</span>`;
};
