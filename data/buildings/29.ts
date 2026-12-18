import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 29,
  name: 'Independence Hall',
  architect: 'Carl Rubin',
  year: '1930s · house 1910',
  style: 'International Style',
  styleNote: 'Beit Dizengoff — where the state was declared, 1948',
  address: '16 Rothschild Boulevard',
  geo: '16 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.062784, lng: 34.770925 },
  image: IMG,
  whyItMatters:
    "It matters as the idea of a public art institution born inside a private house — Dizengoff gave the city his own home, and the first art museum in Tel Aviv opened in it. That the same house then held the Declaration of the State is exactly the double life the Atlas is built to catch.",
  materials:
    "A layered fabric, not one design: the 1910 house, a 1920s added floor, Dov Hershkovich's 1933 extension, and Carl Rubin's International-Style refacing. Its drama is one room — the thick-walled, high-windowed back hall, kept as on 14 May 1948.",
  timeline: [
    { year: '1909', note: 'Plot 43 drawn in the seashell lottery that carved Ahuzat Bayit out of the dunes.' },
    { year: '1910', note: "Built as Meir and Zina Dizengoff's home, the year the town named itself Tel Aviv." },
    { year: '1924', note: "Boris Schatz's Bezalel ceramic 'Rothschild Boulevard' street sign is set on the mayor's house — the first of the city's Bezalel street signs." },
    { year: '1930', note: 'The widowed first mayor gives the house to the city as its first art museum.' },
    { year: '1932', note: 'Opens as a museum; extended in 1933 and recast in the International Style by Carl Rubin.' },
    { year: '1936', note: 'Reopens as the Tel Aviv Museum of Art.' },
    { year: '14 May 1948', note: 'Its thick-walled back hall is chosen as the safest room in the city for Ben-Gurion to declare the State of Israel.' },
  ],
  thread: 'The house that was three buildings, and a nation\'s birthplace — Rubin renovated it, he did not design it.',
};

export default record;
