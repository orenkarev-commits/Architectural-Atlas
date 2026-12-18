import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 2,
  name: 'Engel House',
  architect: "Ze'ev Rechter",
  year: 1933,
  style: 'International Style',
  address: '84 Rothschild Blvd',
  geo: '84 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066125, lng: 34.777667 },
  image: IMG,
  whyItMatters:
    "It matters because the pilotis are an argument, not an import: Rechter takes Le Corbusier's device and justifies it on local, climatic and civic grounds. The instinct Liebling House would later push from the column into the wall — modernism reasoned for Tel Aviv rather than copied.",
  materials:
    'Reinforced-concrete frame carried on pilotis, freeing the ground plane; plaster render over the frame; horizontal ribbon windows.',
  timeline: [
    { year: '1933', note: 'Built for Sarah and Abraham Engel — Abraham a Łódź-born Revisionist and associate of Jabotinsky; Rechter liked it so well he bought a flat here for his own family.' },
    { year: '1930s–40s', note: 'Its central flats draw a remarkable cast — the Shamir brothers, who designed the State of Israel emblem, worked on the first floor; later residents include the future US ambassador Shmuel Dinitz and the Israeli Opera founder Anis de-Philippe.' },
    { year: 'WWII', note: 'British forces wall the pilotis behind a concrete blast barrier.' },
    { year: '2019', note: "A comprehensive restoration uncovers Rechter's original pilotis and lines." },
  ],
  thread: "Pilotis and Le Corbusier's influence on Tel Aviv.",
};

export default record;
