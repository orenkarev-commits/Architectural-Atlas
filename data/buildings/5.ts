import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 5,
  name: 'Haganah Water Tower',
  architect: 'Arpad Gut',
  year: 1924,
  style: 'Eclectic',
  styleNote: 'Water tower — the Haganah’s signal mast',
  address: '36 Mazeh Street',
  geo: '36 Mazeh Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066181, lng: 34.775913 },
  image: IMG,
  whyItMatters:
    "It matters as infrastructure turned covert network — and as the one Atlas entry credited to an engineer, not an architect. Pure utility, put to hidden military use while the city passed beneath it unaware.",
  materials:
    'A reinforced-concrete tower carrying a steel water tank, crowned by a menorah — the tallest structure in 1920s Tel Aviv.',
  timeline: [
    { year: '1924', note: "Built to the engineer Arpad Guth's design as the city water tower — about 16 m, the tallest structure in 1920s Tel Aviv, crowned by a menorah." },
    { year: 'Pre-State', note: "Doubles as the Haganah's Signal Station No. 1 — flashing Morse to immigration ships and outlying settlements, and semaphore flags to nearer ones." },
    { year: '2013', note: 'Declared a heritage site and restored.' },
  ],
  thread: 'Architecture as infrastructure; hidden military history.',
};

export default record;
