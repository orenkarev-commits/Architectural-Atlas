import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 19,
  name: 'Liebling House',
  architect: 'Dov Karmi',
  year: 1936,
  style: 'International Style',
  styleNote: 'Now the White City Center',
  address: '29 Idelson Street',
  geo: '29 Idelson Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07335, lng: 34.77041 },
  image: IMG,
  whyItMatters:
    "It matters because a lineage starts here: Karmi's 1936 house is the first in the country to trade Le Corbusier's ribbon window for a deep recessed balcony — the section reworked to answer the Tel Aviv sun rather than a machine bolted on. Every climate-adapted White City façade that pushes its line inward is downstream of this move.",
  materials:
    'Reinforced-concrete frame rendered smooth — the structure that made the International Style possible. The documented moves are spatial: deep recessed balconies cut into the wall and a roof pergola, imported modernism reworked for the heat. Engineered with Zvi Barak.',
  timeline: [
    { year: '1936', note: "Built for Tony and Max Liebling to Karmi's design (engineer Zvi Barak) — the first house in the country to trade the ribbon window for a deep recessed balcony; an entrance set with a fishpond and a generous stairwell." },
    { year: '1970s', note: 'Tony Liebling donates the building to the city of Tel Aviv.' },
    { year: '2014–15', note: 'One of the first ten modernist buildings to win a Getty “Keeping It Modern” grant; the German government then funds its restoration as a conservation museum.' },
    { year: '2019', note: 'Reopens in September as Liebling Haus — the White City Center, a German–Israeli institution that researches and teaches Bauhaus conservation for the whole UNESCO quarter.' },
  ],
  thread: 'Where the ribbon window became a recessed balcony.',
};

export default record;
