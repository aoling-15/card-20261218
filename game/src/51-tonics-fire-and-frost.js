// Tonic kinds 1-4 of 12: bottled weather. Each kind is forged in
// three strengths; tonics are free actions in battle, three slots.
'use strict';
U.reg('tonicKinds', { id: 'firebomb', name: 'Firebomb', kind: 'rally', base: 8, price: 45,
  text: 'Deal damage to ALL foes.' });
U.reg('tonicKinds', { id: 'frost-vial', name: 'Frost Vial', kind: 'chill', base: 2, price: 35,
  text: 'Apply chill to ALL foes.' });
U.reg('tonicKinds', { id: 'ember-oil', name: 'Ember Oil', kind: 'burn', base: 4, price: 35,
  text: 'Apply burn to a random foe.' });
U.reg('tonicKinds', { id: 'hex-ink', name: 'Hex Ink', kind: 'vulnerable', base: 2, price: 40,
  text: 'Apply vulnerable to ALL foes.' });
