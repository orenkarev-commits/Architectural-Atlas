import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 26,
  name: 'Levin House',
  architect: 'Yehuda Magidovitch',
  year: 1924,
  style: 'Eclectic',
  styleNote: 'The pagoda house that became the Soviet embassy',
  address: '46 Rothschild Boulevard',
  geo: '46 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.063755, lng: 34.774745 },
  image: IMG,
  whyItMatters:
    "It matters for a device hidden in the ornament — a working mechanism disguised as decoration, engineering smuggled into a Romantic silhouette on one of Rothschild's most flamboyant Eclectic houses.",
  materials:
    "Eclectic in the flamboyant Lev-Tel-Aviv manner: ornamental plaster and Romantic symbolism beneath a three-part pagoda that opens over the stairwell. Restored 1991 and tied structurally into the Alrov Tower behind it.",
  timeline: [
    { year: '1924', note: 'Magidovitch draws the pagoda-crowned mansion for the wealthy Levin family.' },
    { year: '1948', note: "Becomes the Soviet Union's embassy." },
    { year: '1953', note: 'A bomb by former Lehi men gives Moscow its pretext to sever ties with Israel.' },
    { year: '1990', note: 'Conserved behind the new Alrov Tower; later holds Sotheby\'s Israeli sales.' },
    { year: 'Today', note: 'Home to a foundation for lone soldiers.' },
  ],
  thread: 'A pagoda-topped mansion that became an embassy, a bomb site, and the model for trading preservation for height.',
};

export default record;
