import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 56,
  name: 'Beit Zlocisti',
  architect: 'Lotte Cohn',
  year: 1922,
  style: 'Eclectic',
  styleNote: 'Eretz-Israeli transitional — Lotte Cohn',
  address: '30 Idelson Street',
  geo: '30 Idelson Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0734, lng: 34.77048 },
  image: IMG,
  whyItMatters:
    "It matters as a house built to hold a profession — the home and the private clinic drawn as a single act, in the reduced regional manner just before the International Style. A small, early demonstration that a Tel Aviv house could be shaped by the work done inside it.",
  materials:
    "A two-storey house whose façade is worked in silicate brick (documented in the architectural literature); load-bearing masonry is likely but unverified. The original design carried a rooftop tower that was never built; a third floor was added in 1950.",
  timeline: [
    { year: '1922', note: 'Lotte Cohn designs the house-and-clinic for Dr Theodor Zlocisti — physician, author and translator, a delegate to the First Zionist Congress who had reached Tel Aviv in 1921; a planned roof tower goes unbuilt.' },
    { year: '1920s', note: "Zlocisti runs his clinic here and sits on the Tel Aviv city council and its executive; already known as the first biographer of the socialist-Zionist thinker Moses Hess, and once chief medical officer of the Red Cross mission in Constantinople. He later moves his practice to Haifa (d. 1943)." },
    { year: '1950', note: 'A third floor is added.' },
    { year: 'Later', note: 'Passes into public/municipal-service use (reported).' },
  ],
  thread: 'A pioneering woman architect\'s house built around a clinic.',
};

export default record;
