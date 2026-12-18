import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 55,
  name: 'Hava Shapira House',
  architect: 'Joseph Berlin',
  year: 1922,
  style: 'Eclectic',
  styleNote: 'Later the Husiatyn House',
  address: '19 Bialik Street',
  geo: '19 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07265, lng: 34.77065 },
  image: IMG,
  whyItMatters:
    "It matters as a building remade by each new use — few Atlas entries show so plainly that a building's identity can be made by a chain of reuses rather than by a single original program.",
  materials:
    "A large single-storey neo-classical villa in plastered historic masonry, formal at the entrance and roofline, with a conservation-era upper floor, basement and lift added under permit; the original structural system awaits the conservation file. Conservation by Prof. Amnon Bar Or.",
  timeline: [
    { year: '1922', note: 'Joseph Berlin builds the low neo-classical villa (associated early with Hava Shapira).' },
    { year: '1920s', note: 'Converted to a sanatorium/clinic under Dr Gerhard Schreiber (Reinman).' },
    { year: '1931', note: 'Bought by the Ismailoff (Shamellov) family; back to domestic use.' },
    { year: '1936', note: 'The Husiatyn Rebbe and community take the house, remaining for decades.' },
    { year: '2018', note: 'A strict-conservation permit — restoration with an added floor, basement and lift; development rights transferred off the plot (plan 2650/B).' },
  ],
  thread: 'A house whose identity was written by each new tenant.',
};

export default record;
