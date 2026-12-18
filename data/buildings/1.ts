import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 1,
  name: 'Brown–Rabinsky House',
  architect: 'Joseph Berlin',
  year: 1932,
  style: 'International Style',
  address: '82 Rothschild Blvd / 44 Mazeh',
  geo: '82 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065777, lng: 34.777493 },
  image: IMG,
  whyItMatters:
    "It matters for what its corner stairwell window does: it opens the building's private vertical circulation — the stair climbing the corner — to the public life of Rothschild and Mazeh below, so the routes inside and the streets outside read as one intertwined system. The city's density shown continuing upward as much as outward, in the crossing of lives and routines.",
  materials:
    'Reinforced-concrete frame with rendered masonry infill; steel-framed windows; reinforced-concrete balconies cantilevered clear of the wall.',
  timeline: [
    { year: '1932', note: 'Built for the developers Pinhas Brown and Yosef Rubinsky — a corner apartment house where the glazed stairwell becomes the front, the apartment plan legible from the street.' },
    { year: 'late 1930s', note: 'The Krasik family moves in. Rabbi Eliezer Krasik — appointed rabbi of Tel Aviv\u2019s Chabad community in 1936 — runs much of the movement\u2019s life from his flat, which becomes a Chabad centre for nearly seventy years; he also operated a parcel-shipping service to Poland and Russia, advertised through 1946.' },
    { year: '1960', note: 'Rabbi Krasik dies of a heart attack at home in April; his funeral leaves from the Rothschild address.' },
    { year: '2002–06', note: 'Conservation photographs and completion paperwork as the building is restored.' },
  ],
  thread: 'How a façade can reveal the apartment plan behind it.',
};

export default record;
