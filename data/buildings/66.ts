import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 66,
  name: 'Beit Ussishkin',
  architect: 'Alexander Levy',
  year: 1922,
  style: 'Eclectic',
  styleNote: 'Ussishkin\u2019s house — three generations of architects',
  address: '52 HaYarkon / 7 Allenby',
  geo: '52 HaYarkon Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07348, lng: 34.76624 },
  image: IMG,
  whyItMatters:
    "It matters as a house that is also a political biography — built in 1922 for Menachem Ussishkin, soon chairman of the Jewish National Fund, when the city's western edge was still sand; written over by three generations of architects; and saved from a 23-storey tower only because preservation moved the development value elsewhere.",
  materials:
    "Tel Aviv Eclecticism — pointed and arched windows and a large arched entrance carrying Eastern, Jaffa-derived references, set against classical cornices, columns and a formal composition — in stone, plaster and masonry. The sea air wore it hard. In 1999 Benjamin Moczewski restored the shell and set three new floors of steel, aluminium and glass above it, deliberately legible as a separate layer rather than imitation. Handasa file 00040070 (Gush 6909/21) \u2014 primary-confirmed; original specification still a Handasa question. Street View (March 2015) shows the HaYarkon front with a stone pointed-arch entrance under a polygonal oriel, triple pointed loggias on colonnettes in both wings and a zigzag parapet.",
  timeline: [
    { year: '1922', note: 'Alexander Levy builds the two-storey house for Menachem Ussishkin, on a plot bought from Hachsharat Hayishuv when the western edge of the city was still sand; one flat is kept for the family, the rest let.' },
    { year: '1925', note: "Leopold Pilichowski paints Ahad Ha'am and Ussishkin together on the balcony — a rare record of two founders of Hebrew intellectual life in the building itself." },
    { year: '1930s', note: 'Joseph Minor adds a third floor — a second architectural layer.' },
    { year: '1940s–80s', note: 'Ussishkin dies in 1941; the family keeps one apartment while most is rented and the ground floor turns to shops; the building slowly declines.' },
    { year: '1992–93', note: "Ussishkin's grandson sells to investors who plan a 23-storey tower; preservation rules block demolition." },
    { year: 'mid-1990s', note: 'A proposal to house Palestinian Authority representation here draws controversy and fails.' },
    { year: '1999', note: 'Benjamin Moczewski restores and extends the building — three contemporary floors in steel and glass, kept legibly apart from the historic shell.' },
  ],
  thread: "A Zionist leader's house that became a stage for the city's politics.",
};

export default record;
