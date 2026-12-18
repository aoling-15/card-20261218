// The relic forge: 24 cores x 4 suit attunements = 96 relics.
// Attunement scales the core's amount and tags it with a suit, so a
// Sun-attuned Corona Ring is a genuinely stronger, rarer find.
'use strict';
U.attunements.push(
  { id: 'sun', label: 'Sun-attuned', bonus: 1, glyph: '☀' },
  { id: 'moon', label: 'Moon-attuned', bonus: 1, glyph: '☾' },
  { id: 'star', label: 'Star-attuned', bonus: 2, glyph: '✦' },
  { id: 'comet', label: 'Comet-attuned', bonus: 2, glyph: '☄' },
);
U.forgeRelics = function forgeRelics() {
  U.relics.length = 0;
  for (const core of U.relicCores) {
    for (const att of U.attunements) {
      U.relics.push({
        id: `${core.id}-${att.id}`, coreId: core.id, suitId: att.id,
        name: `${att.label} ${core.name}`, glyph: att.glyph,
        trigger: core.trigger, kind: core.kind, amt: core.amt + att.bonus,
        text: core.text.replace(/\d+/, String(core.amt + att.bonus)),
      });
    }
  }
  return U.relics;
};
