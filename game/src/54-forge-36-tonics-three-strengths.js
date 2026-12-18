// The tonic forge: 12 kinds x 3 strengths = 36 tonics. Strength
// scales amount and price; the shop stocks all three shelves.
'use strict';
U.TONIC_STRENGTHS = [
  { n: 1, label: 'Lesser', mul: 1, priceMul: 1 },
  { n: 2, label: '', mul: 1.6, priceMul: 1.7 },
  { n: 3, label: 'Grand', mul: 2.4, priceMul: 2.6 },
];
U.forgeTonics = function forgeTonics() {
  U.tonics.length = 0;
  for (const kind of U.tonicKinds) {
    for (const s of U.TONIC_STRENGTHS) {
      U.tonics.push({
        id: `${kind.id}-${s.n}`, kindId: kind.id, strength: s.n,
        name: `${s.label ? s.label + ' ' : ''}${kind.name}`,
        kind: kind.kind, amt: Math.max(1, Math.round(kind.base * s.mul)),
        price: Math.round(kind.price * s.priceMul), text: kind.text,
      });
    }
  }
  return U.tonics;
};
