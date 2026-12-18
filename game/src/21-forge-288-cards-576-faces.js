// The card forge: 24 archetypes x 4 suits x 3 tiers = 288 cards,
// each with a sun face and a moon face = 576 faces. Tier scales the
// numbers (draw/energy scale gently, damage scales hard); tier III
// costs +1. The forge runs a self-check so the counts strip and the
// title can quote real registry sizes.
'use strict';
U.TIERS = [
  { n: 1, prefix: '',        mul: 1,   costAdd: 0 },
  { n: 2, prefix: 'Greater ', mul: 1.6, costAdd: 0 },
  { n: 3, prefix: 'Sovereign ', mul: 2.4, costAdd: 1 },
];
const GENTLE = new Set(['draw', 'energy', 'strength']);
function scaleFace(face, tier) {
  return face.map(([kind, amt]) => {
    if (GENTLE.has(kind)) return [kind, amt + (tier.n - 1) * (kind === 'strength' ? 1 : (amt >= 2 ? 1 : 0))];
    return [kind, Math.max(1, Math.round(amt * tier.mul))];
  });
}
U.forgeCards = function forgeCards() {
  U.cards.length = 0;
  for (const arch of U.archetypes) {
    for (const suit of U.suits) {
      for (const tier of U.TIERS) {
        U.cards.push({
          id: `${arch.id}-${suit.id}-${tier.n}`,
          archId: arch.id, suitId: suit.id, tier: tier.n,
          name: `${tier.prefix}${arch.name} ${suit.suffix}`,
          cost: arch.cost + tier.costAdd,
          rarity: arch.rarity,
          sun: scaleFace(arch.sun, tier),
          moon: scaleFace(arch.moon, tier),
          flavor: arch.flavor,
        });
      }
    }
  }
  const ids = new Set(U.cards.map((c) => c.id));
  if (ids.size !== U.cards.length) throw new Error('duplicate card ids in forge');
  return U.cards;
};
U.faceText = function faceText(face) {
  return face.map(([kind, amt]) => {
    const k = U.byId('effectKinds', kind);
    return `${k.verb} ${amt} ${k.noun}`;
  }).join('. ') + '.';
};
U.cardNeedsTarget = (card, face) =>
  card[face].some(([kind]) => U.byId('effectKinds', kind).targeted);
