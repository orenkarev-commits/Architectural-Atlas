import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 21,
  name: 'Beit HaKadim (House of Jugs)',
  architect: "Ze'ev Rechter",
  year: 1924,
  style: 'Eclectic',
  styleNote: "Rechter's first building",
  address: 'Nachalat Binyamin / Rambam',
  geo: 'Nachalat Binyamin / Rambam, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06781, lng: 34.77002 },
  image: IMG,
  whyItMatters:
    "It matters as an origin point — the earliest work of the architect who would go on to lift Tel Aviv's housing off the ground. Utterly conventional, it measures the distance a major imagination travelled: everything that makes Rechter Rechter is still ahead of it.",
  materials:
    'Eclectic masonry; the ornament literal — a row of oversized urns ranged along the cornice that names the house.',
  timeline: [
    { year: '1924', note: "Ze'ev Rechter's first building, at twenty-five, for the Łódź merchant Dov Rosenberg — who asked for 'a bourgeois house in the spirit of the period' and ran it from Poland through an agent; Middle-Eastern ceramic jugs set along the cornice give it its name." },
    { year: '1925–1980s', note: "The ground floor runs through decades of trade — the 'Kadima' clothing shop, the 'Chorev' bookshop, a neurology clinic, a textile works, boutiques, an evening high school, and Lubliński's famous knife shop." },
    { year: 'The Shoah', note: 'Dov Rosenberg and most of the family are murdered in the camps; only his son Shmuel survives as heir.' },
    { year: '1960s', note: 'The Georgian-born textile industrialist Rafael Eluashvili buys the building; his widow and son inherit it.' },
  ],
  thread: 'Rechter before Rechter — urns on the cornice, years before the pilotis.',
};

export default record;
