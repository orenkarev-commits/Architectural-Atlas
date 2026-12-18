import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 58,
  name: 'Beit Hazin',
  architect: 'Yehuda Magidovitch',
  year: '1921–25',
  style: 'Eclectic',
  styleNote: "Beit HaLords — the Jekkes' house",
  address: '15 Rambam Street',
  geo: '15 Rambam Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0677, lng: 34.77058 },
  image: IMG,
  whyItMatters:
    "It matters for a small industrial detail and a very long afterlife — a manufactured precast component set into a hand-made eclectic front (fittingly, for a cement importer's house), on a building that then spent three-quarters of a century as everything but a private home. The same precast idea surfaces at Beit Klein.",
  materials:
    "Rendered historic masonry with a projecting balcony whose railing is precast concrete — a manufactured component (with ventilation slots) set into an otherwise hand-made eclectic front, and fittingly so, for a cement importer's house. The main structural system awaits the building file.",
  timeline: [
    { year: '1921–25', note: "Magidovitch builds the house for the cement importer Ze'ev Wolf Hazin (sources split between 1921–22 and 1925)." },
    { year: '1920s', note: "Ze'ev and Esther Hazin live here with their children (Yaakov, Yitzhak, Aharon, Pola, Sarah); so do the Zelikovich family — the parents of the painter Reuven Rubin — and Reuven and Esther Rubin hold their own wedding on the building's roof. Café Rafael, the address's best-known tenant, takes rooms below, alongside the Gymnasia." },
    { year: '1939', note: "The Organization of Central European Jews — the 'Jekkes' — moves in, and stays about seventy-five years." },
  ],
  thread: "A cement importer's house, its balcony railing cast in the new material.",
};

export default record;
