import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 28,
  name: 'Gottgold House',
  architect: 'Yehuda Magidovitch',
  year: 1935,
  style: 'International Style',
  styleNote: 'Drawn with his son Raphael',
  address: '51 Allenby Street',
  geo: '51 Allenby Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.069715, lng: 34.770701 },
  image: IMG,
  whyItMatters:
    "It matters because a whole style turns at this corner — the exact moment the eclectic decade gives way to the flat-roofed International Style, a few doors from Berlin's brick Beit Mann.",
  materials:
    "Magidovitch's turn to modernism read under Erich Mendelsohn's influence — a concrete roof pergola over stacked curved balconies; the balconies once carried the building's signature decorative lamps set in glass-fronted wooden boxes, a night-lighting scheme long since gone. The corner overlooks Beit Mangel, Beit Gershon Levin and Beit Polishuk.",
  timeline: [
    { year: 'Before 1935', note: "A two-storey building on the corner holds Israel Cohen's dairy." },
    { year: '1935', note: "The Gottgold brothers, Tzvi and Yaakov, replace it with Magidovitch and his son Raphael's block — a concrete roof pergola, curved balconies, terrace lamps." },
    { year: 'Decades on', note: "Gershon Ben's publishing house, the Meltours travel agency, and the Plotnitsky family's beloved “Pinta” corner — soups and stuffed fish, then the falafel that made its name." },
  ],
  thread: 'Father and son, and a whole style changing under their pens.',
};

export default record;
