import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 8,
  name: 'Mazeh 16',
  architect: 'David Tobia',
  year: 1933,
  style: 'International Style',
  styleNote: 'Transitional from Art Deco',
  address: '16 Mazeh Street',
  geo: '16 Mazeh Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066958, lng: 34.773338 },
  image: IMG,
  whyItMatters:
    "It matters as a transitional experiment, drawn at the seam between Art Deco detailing and modernist principle and held just short of ornament — a working architect breaking a habit on his own drawing board. (The vault keeps, but flags, an early 'climate-responsive' reading of its balconies.)",
  materials:
    "Reinforced-concrete frame under rendered plaster; balconies cantilevered clear of the wall in a continuous curve; windows originally steel-framed. The concrete is verified by test certificates filed with the Association of Engineers and Architects — records still bearing the hand of Solel Boneh's first chief engineer. Façade finish and fenestration await a site survey.",
  timeline: [
    { year: '1933', note: "Built as David Tobia's own house-and-office — permit 1261 names him designer, owner and occupant." },
  ],
  thread: 'What an architect builds for himself.',
};

export default record;
