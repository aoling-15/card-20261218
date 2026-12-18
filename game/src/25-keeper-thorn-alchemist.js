// Keeper 4 of 4: the Thorn Alchemist. Starts every battle already
// hedged in thorns and brews tonics cheaper than anyone alive.
'use strict';
U.reg('keepers', {
  id: 'thorn-alchemist', name: 'Thorn Alchemist', title: 'Gardener of the Umbral Hedge',
  hp: 72, energy: 3, flipTokens: 2, color: '#9fe08a', glyph: '✦',
  favoredSuits: ['moon', 'comet'],
  passiveId: 'hedged', passive: 'Start each battle with 3 thorns. Tonics cost 30% less.',
  starter: ['thorn-hedge', 'thorn-hedge', 'thorn-hedge', 'moon-siphon', 'moon-siphon',
            'quiet-mending', 'dawn-bulwark', 'dawn-bulwark', 'ember-brand', 'second-wind'],
  art: { robe: '#2e5c2a', trim: '#d2ffb8', skin: '#e0aa7c', hair: '#1c3316', crown: 'star' },
  blurb: 'Everything she grows is medicine. Some of it is also a fence.',
});
