// Keeper 1 of 4: the Dawn Warden. Sun-leaning, sturdy, and her
// first sun card each turn lands like a gate slamming.
'use strict';
U.reg('keepers', {
  id: 'dawn-warden', name: 'Dawn Warden', title: 'Keeper of the First Gate',
  hp: 78, energy: 3, flipTokens: 2, color: '#f5b942', glyph: '☀',
  favoredSuits: ['sun', 'star'],
  passiveId: 'first-sun', passive: 'First sun card each turn deals +3 damage.',
  starter: ['solar-lunge', 'solar-lunge', 'solar-lunge', 'dawn-bulwark', 'dawn-bulwark',
            'eclipse-edge', 'eclipse-edge', 'ember-brand', 'second-wind', 'thorn-hedge'],
  art: { robe: '#b97a1e', trim: '#ffe3a3', skin: '#e8b98a', hair: '#5a3a14', crown: 'sun' },
  blurb: 'She holds the gate at dawn and dares the dark to invoice her.',
});
