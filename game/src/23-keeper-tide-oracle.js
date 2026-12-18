// Keeper 2 of 4: the Tide Oracle. Moon-leaning card-draw engine;
// she starts every battle with an extra flip token because she saw
// the eclipse coming and packed accordingly.
'use strict';
U.reg('keepers', {
  id: 'tide-oracle', name: 'Tide Oracle', title: 'Reader of the Drowned Sky',
  hp: 66, energy: 3, flipTokens: 3, color: '#8fb7ff', glyph: '☾',
  favoredSuits: ['moon', 'star'],
  passiveId: 'moon-draw', passive: 'First moon card each turn draws 1. +1 flip token.',
  starter: ['moon-siphon', 'moon-siphon', 'frost-veil', 'frost-veil', 'eclipse-edge',
            'eclipse-edge', 'star-chart', 'quiet-mending', 'second-wind', 'solar-lunge'],
  art: { robe: '#2c4a7c', trim: '#bcd6ff', skin: '#d9a37e', hair: '#10182e', crown: 'moon' },
  blurb: 'She reads tomorrow in the tide pools and underlines the bad parts.',
});
