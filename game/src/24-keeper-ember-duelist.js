// Keeper 3 of 4: the Ember Duelist. Glass cannon of the comet
// court; his burn always bites one deeper.
'use strict';
U.reg('keepers', {
  id: 'ember-duelist', name: 'Ember Duelist', title: 'Last Student of the Comet Court',
  hp: 62, energy: 3, flipTokens: 2, color: '#ff9d7a', glyph: '☄',
  favoredSuits: ['comet', 'sun'],
  passiveId: 'deep-burn', passive: 'Your burn applies +1 stack. Kills heal you 2.',
  starter: ['ember-brand', 'ember-brand', 'ember-brand', 'solar-lunge', 'solar-lunge',
            'comet-spear', 'frost-veil', 'second-wind', 'eclipse-edge', 'dawn-bulwark'],
  art: { robe: '#7c2e1e', trim: '#ffb59a', skin: '#c98a5e', hair: '#2e1208', crown: 'comet' },
  blurb: 'He duels at sunset so the sky itself looks like a warning.',
});
