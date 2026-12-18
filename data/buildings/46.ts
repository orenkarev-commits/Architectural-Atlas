import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 46,
  name: 'Fruma Gourevitz House',
  architect: 'Mordechai Zabrodsky & Yitzhak Blaks',
  year: '1935–37',
  style: 'International Style',
  styleNote: 'White City',
  address: 'Yehuda Halevi 123',
  geo: 'Yehuda Halevi 123, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.068601, lng: 34.780214 },
  image: IMG,
  whyItMatters:
    "It matters as proof that the White City's ordinary rental blocks were designed, not merely built — an everyday apartment house held to the standard of a considered work, where most of its kind were run up to a formula.",
  materials:
    'A four-storey block whose finish palette is part of the design — ceramic tiles, zinc gutters, wrought-iron railings and a raised ornamental fishpond at the entrance (from earlier research).',
  timeline: [
    { year: '1935–37', note: 'Built by Zabrodsky and Blaks — about 1,200 sq m of residential block made to read as designed, with varied finishing materials and a care for tenant comfort, down to a fishpond at the door. Named for Fruma Gourevitz (of whom little else is recorded).' },
    { year: 'Through the decades', note: "It keeps its form and its residential purpose, inside what becomes the UNESCO White City and the Lev Ha'ir preservation plan." },
    { year: '2018', note: 'Alon Ben-Nun conserves the building and adds about 380 sq m — a floor and a half set back on the roof.' },
    { year: '28 Feb 2026', note: 'Damaged by an Iranian missile strike on the White City; the historian Ilan Schori calls it the most significant of the two Bauhaus buildings hit.' },
  ],
  thread: 'Making rental housing feel considered — down to a fishpond at the door.',
};

export default record;
