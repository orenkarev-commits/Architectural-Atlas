import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 52,
  name: 'Balfour 42',
  architect: 'Moshe Cherner',
  year: 1931,
  style: 'Early Modernism',
  styleNote: 'Cherner at the turn — Rothschild 81 corner',
  address: '42 Balfour Street / 81 Rothschild Blvd',
  geo: '81 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0667, lng: 34.777289 },
  image: IMG,
  whyItMatters:
    "It matters as the hinge in one architect's development — the corner where Cherner's Eclectic decade lets the ornament go, three years before he arrives fully at the International Style at Beit Yerdani.",
  materials:
    'A rendered corner block with rounded concrete balconies and a full-height stairwell window. Permit received 27 August 1931 (archive file 00080810, Gush 7435/20; signed plans 6 September 1931). Cherner’s base is preserved beneath a later conservation-and-addition scheme by Bar Orian Architects.',
  timeline: [
    { year: '1931', note: "Cherner builds the corner block for the Ashkenazi family — Reizel (Shoshana) and Shvach Ashkenazi, who had already commissioned his neighbouring Beit Shevach Ashkenazi at Balfour 44 (1926) — letting the ornament go (permit 27 August; plans signed 6 September)." },
    { year: 'Later', note: "The base preserved beneath a conservation-and-addition scheme by Bar Orian Architects." },
  ],
  thread: 'Cherner letting the ornament go — the corner where his Eclectic decade turns modern.',
};

export default record;
