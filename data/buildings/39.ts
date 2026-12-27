import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 39,
  name: 'Sheinkin 55',
  architect: 'Unattributed',
  year: 1932,
  style: 'International Style',
  styleNote: 'The everyday street, above the shops',
  address: '55 Sheinkin Street',
  geo: '55 Sheinkin Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06857, lng: 34.776858 },
  image: IMG,
  whyItMatters:
    "It matters precisely because it isn't a monument — the development of the ordinary mixed-use block that gave Sheinkin its lived-in grain, the everyday building doing the real work of making a street feel like a street.",
  materials:
    'A rendered façade organised almost entirely by its balconies — horizontal slabs and parapets stepping in and out above an altered, much-used commercial ground floor.',
  timeline: [
    { year: '1932', note: "Built for M. A. Kahana and his wife Rivka — building permit no. 90 (plan 66), issued 28 January 1932, finally dating this once-undated corner; that December a second permit (no. 134, plan 4104) approves an addition to 'the house of Mrs. Rivka Kahana'. Both sheets draw a two-storey house of flats with no shops, so the shopfronts and the further storey standing today are later work, date not yet found." },
    { year: 'Since the 1960s', note: 'The ground floor holds a fruit shop, alongside — over the years — a laundry, a barber and a rotisserie: the everyday street, above the shops.' },
  ],
  thread: 'The building that made the street feel lived-in.',
};

export default record;
