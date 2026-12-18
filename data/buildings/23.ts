import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 23,
  name: 'Ohel Shem',
  architect: 'Moshe Cherner',
  year: 1928,
  style: 'Eclectic',
  styleNote: "The Philharmonic's first home",
  address: '30 Balfour Street',
  geo: '30 Balfour Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.067019, lng: 34.77578 },
  image: IMG,
  whyItMatters:
    "It matters as a cultural first — architecture built to give the young city's musical life a room of its own: the concert hall as civic institution, in a city that did not yet have a concert hall.",
  materials:
    'Built as an auditorium — a 1,000-seat hall beside Bialik Square. It is remembered for what happened inside it more than for its fabric; the construction is not documented in the Atlas.',
  timeline: [
    { year: '1928', note: "Cornerstone laid on a Balfour Street plot given by the philanthropist Shmuel Blum — a culture house honouring the poet Bialik and permanent home for his 'Oneg Shabbat' Saturday gatherings (begun 1926)." },
    { year: '1929', note: "The 1,000-seat hall opens on 9 May, beside Bialik's square." },
    { year: 'late 1930s–1957', note: "Home of the Palestine (later Israel) Philharmonic — Rubinstein, Menuhin, Huberman and Heifetz all play here; in April 1948 the orchestra records 'Hatikvah' in the hall." },
    { year: '1957', note: 'The Philharmonic departs north for Heichal HaTarbut, a hall of its own.' },
    { year: '2010–2021', note: 'Home to the Orna Porat children’s theatre until a court ruling; the hall is now “HaMakom”, a centre for culture and spirit.' },
  ],
  thread: 'Where the Philharmonic played before it had a hall of its own.',
};

export default record;
