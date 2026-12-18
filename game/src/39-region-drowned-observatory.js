// Region 2 of 6: the Drowned Observatory. Telescopes full of
// seawater, still tracking a moon that sank.
'use strict';
U.reg('regions', { id: 'drowned-observatory', name: 'Drowned Observatory', courtId: 'tides',
  floors: 8, sky: ['#06121f', '#14405e', '#7ad0ff'], ground: '#0c2233',
  speciesPool: ['tide-serpent', 'frost-revenant', 'gloom-moth'],
  bossSpecies: 'moon-hag',
  blurb: 'The charts are wet. The predictions are worse.' });
