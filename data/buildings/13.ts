import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 13,
  name: 'Ohel Moed Synagogue',
  architect: 'Joseph Berlin',
  year: '1923–31',
  style: 'Eclectic',
  address: '5 Shadal Street',
  geo: '5 Shadal Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.063238, lng: 34.774869 },
  image: IMG,
  whyItMatters:
    "It matters as one of the Atlas's purest cases of architecture-as-liturgy — a synagogue whose meaning is not decoration on the building but the building's own geometry, every proportion made to carry a religious count.",
  materials:
    'Load-bearing masonry and concrete, the roof carrying a stepped central dome; the number-symbolism is structural, not applied — four quarters of seven arches for the menorah’s branches, the dome raised in fifteen steps. The arches and the steps are the building, not decoration on it.',
  timeline: [
    { year: 'Early 1900s', note: 'The land is bought by Cohen and Levy, Yemenite immigrants.' },
    { year: '1923', note: 'Cornerstone laid; the building rises slowly over six years.' },
    { year: '1931', note: 'Inaugurated as the central Sephardi synagogue — one of the first in the city.' },
    { year: '1968–75', note: 'Rabbi Ovadia Yosef prays here as chief rabbi of Tel Aviv-Jaffa, and into his first years as Chief Rabbi of Israel.' },
    { year: 'Today', note: 'Weddings, bar mitzvahs and daily prayer; tourist visits and military-chaplaincy study.' },
  ],
  thread: 'When the count of the arches is the meaning.',
};

export default record;
