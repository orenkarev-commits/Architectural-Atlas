import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 43,
  name: 'Agricultural Bank of Israel — Head Office',
  architect: 'Shulamit & Michael Nadler',
  year: '1953–55',
  style: 'Early Brutalist',
  styleNote: 'Postwar modern → emerging Brutalist',
  address: 'HaHashmonaim 85 / Karlibach 37',
  geo: 'HaHashmonaim 85, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06979, lng: 34.782552 },
  image: IMG,
  whyItMatters:
    "It matters as a hinge in the country's modernism — the moment the light White City gives way to something heavier and more muscular, the architecture of the young state leaning toward the Brutalist.",
  materials:
    'A monumental, materially expressive front, heavier and more tectonic than the light White City, with wheat-stalk reliefs run as integral iconography — 1950s modernism turning toward the Brutalist.',
  timeline: [
    { year: '1953–55', note: 'The Nadlers design the bank opposite the old wholesale market, its façade carrying wheat-stalk reliefs.' },
    { year: '2012', note: 'A demolition permit is issued — but the building is saved; a district-approved plan preserves it with 46 flats built around it.' },
    { year: '2016', note: 'The Toyota/Lexus importer George Horesh adds two floors and opens a Lexus showroom in the ground floor.' },
    { year: 'Later', note: 'HQ Architects take the building for a time as their own offices.' },
    { year: 'Today', note: 'It stands empty and deteriorating — a monumental building left behind as the city grows around it and over it.' },
  ],
  thread: 'A monumental bank left behind as the city grows around it and over it.',
};

export default record;
