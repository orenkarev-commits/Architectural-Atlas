import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 10,
  name: 'Berlin House',
  architect: 'Joseph Berlin',
  year: 1929,
  style: 'Eclectic',
  styleNote: 'Built for himself',
  address: '83 Rothschild Blvd / 59 Balfour',
  geo: '83 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066836, lng: 34.777374 },
  image: IMG,
  whyItMatters:
    "It matters as the private test run behind a public idiom: before pressing bare silicate brick on any client, Berlin proved it on his own walls — the experiment that becomes a Tel Aviv idiom a year later at Beit Mann.",
  materials:
    'Exposed silicate brick, coursed so the masonry carries the ornament in place of applied plaster. Permit approved February 1929; building signed off June 1930; a third floor added 1935.',
  timeline: [
    { year: '1929', note: 'Permit approved — titled only for his wife, Mrs. M. Berlin.' },
    { year: '1930', note: 'The house is signed off, bare silicate brick left to carry the ornament.' },
    { year: '1935', note: "A third floor added, drawn by his son Ze'ev — who gave the practice its second name." },
  ],
  thread: 'What an architect proves on his own house first.',
};

export default record;
