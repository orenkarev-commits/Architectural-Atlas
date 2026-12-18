import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 44,
  name: 'Templer Storage Reservoir',
  architect: 'Unknown',
  year: 'Late 19th c.',
  style: 'Ottoman Era',
  styleNote: 'Templer colony',
  address: 'Yehuda Halevi 135',
  geo: 'Yehuda Halevi 135, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.069715, lng: 34.780928 },
  image: IMG,
  whyItMatters:
    "It matters as a fossil in the city's fabric — a piece of farm infrastructure left standing where the fields it served did not, so a whole pre-urban agricultural world stays physically legible at one of Tel Aviv's densest modern junctions. No architect or date on record.",
  materials:
    "Rough exposed stone at the rear and sides, rendered on the show faces, under red clay roof tiles — the waterworks of the Templer farming landscape.",
  timeline: [
    { year: '1871', note: 'Sarona — the German Templer colony — is founded, importing European farming to late-Ottoman Palestine.' },
    { year: 'Late 19th c.', note: "The colony's storage reservoir is built as the waterworks of that productive landscape." },
    { year: 'Today', note: "A surviving fragment left standing where Sarona's fields once reached, at a dense modern junction." },
  ],
  thread: 'The farm waterworks the city grew up around.',
};

export default record;
