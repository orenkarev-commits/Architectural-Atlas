import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 48,
  name: 'Turret Building / Pensionnat Saint Joseph',
  architect: 'Unknown',
  year: '1880s',
  style: 'Ottoman Era',
  styleNote: 'Late Ottoman historicism / castellated',
  address: 'Yefet 27 (Jaffa)',
  geo: 'Yefet 27, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.051779, lng: 34.753185 },
  image: IMG,
  whyItMatters:
    "It matters as architecture wielded as a claim — stone turrets raised to project a foreign institution's permanence at the very moment the walled old city broke open, authority made visible before the neighbourhood around it even existed.",
  materials:
    'A symmetrical, twin-turreted Yefet-Street front over high-ceilinged halls with decorated tile floors and broad marble staircases; exposed kurkar-like masonry at the base is a strong field observation, not proof of the whole structure.',
  timeline: [
    { year: '1883–1917', note: "Built by the Sisters of Saint Joseph of the Apparition, newly arrived from Jerusalem's Old City, as the Pensionnat Saint Joseph — a French Catholic boarding school for girls, its twin turrets giving it the authority of a French palace as Jaffa pushed beyond its walls." },
    { year: '20th century', note: 'Serves for decades as a girls’ school; later protected under the Yehuda Margoza conservation plan (2530).' },
    { year: '2007–18', note: "Reworked by John Pawson (with Ramy Gill) as part of the W Hotel, set in the former French Hospital at 36 Yefet; salvage digs place it inside a Crusader-and-Ottoman palimpsest." },
  ],
  thread: "Twin towers that made a girls' school look like a fortress.",
};

export default record;
