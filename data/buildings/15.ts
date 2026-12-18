import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 15,
  name: 'Beit Shafran',
  architect: 'Moshe Cherner',
  year: 1925,
  style: 'Eclectic',
  styleNote: 'Now part of the Norman Hotel',
  address: '2 Melchett / King Albert Square',
  geo: '2 Melchett Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066008, lng: 34.775003 },
  image: IMG,
  whyItMatters:
    "It matters as conservation done at the scale of a city block — a whole preserved compound, not a single rescued façade, absorbed intact into a working luxury hotel. The Atlas's largest case of a historic ensemble kept alive by being put back to use.",
  timeline: [
    { year: '1925', note: 'Cherner builds the Italian-Renaissance house for Chava Friedman, beside the Pagoda House on King Albert Square.' },
    { year: '1930s', note: "The Shafran family acquires it, giving the building its lasting name; its flats fill with doctors, a French tutor, an agronomist, and Maxim Geniger — founder of the city's first cosmetics factory, 'Thea.'" },
    { year: '1945', note: "Rabbi Moshe Avigdor Amiel, Tel Aviv's Chief Rabbi, dies in his apartment here." },
    { year: '1960s', note: 'The building turns to offices.' },
    { year: '2005', note: 'Sold and joined with the neighbouring Beit Romanov (by Leo Adler); together, after eight years of work, they become the Norman Hotel.' },
  ],
  thread: 'When the conservation project and the luxury hotel are the same building.',
};

export default record;
