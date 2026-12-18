import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 49,
  name: 'Balfour 57',
  architect: 'Dov Karmi',
  year: 1933,
  style: 'Early Modernism',
  styleNote: 'Early Modernism — Karmi at the turn',
  address: '57 Balfour Street',
  geo: '57 Balfour Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066902, lng: 34.777132 },
  image: IMG,
  whyItMatters:
    "It matters as a first exploration of modernist principles adapted to the Tel Aviv climate — the façade worked in depth, projection and recess to answer the sun rather than import a ready-made abstraction. The argument Karmi would resolve three years later at Liebling House, already here in draft.",
  materials:
    "Rendered wall planes with regular openings and external shutters; strong horizontal slab and balcony lines; a deep recessed entrance framed by vertical supports; a metal stair railing carried through the circulation, singled out in the municipal conservation catalogue as the building's characteristic early-Modernist detail.",
  timeline: [
    { year: '1933', note: 'Built — Karmi at the turn to modernism; the earliest signed permit-plan is dated 20 June 1933. The original commissioner is not documented — an open question in the record.' },
    { year: '1951', note: 'Manfred Geis — a Berlin-born theatre critic, Hebrew reciter and publisher (Moadim, with Margot Klausner), and a correspondent of Max Brod — is documented living at Balfour 57.' },
    { year: 'Since', note: 'Remains residential.' },
  ],
  thread: 'The moment Tel Aviv housing left façade-decoration for modernist massing — read in a single stair.',
};

export default record;
