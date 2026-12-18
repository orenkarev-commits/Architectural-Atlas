import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 27,
  name: 'Ben-Gurion House',
  architect: 'David Tobia',
  year: 1931,
  style: 'International Style',
  styleNote: "Ben-Gurion's modest home",
  address: '17 Ben-Gurion Boulevard',
  geo: '17 Ben-Gurion Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.085321, lng: 34.771662 },
  image: IMG,
  whyItMatters:
    "It matters as an idea about restraint: the plainest house in the Atlas, on purpose — one more one-family house in the first workers' neighbourhood. Its modesty is the argument; the man who led the country chose to live no differently from those he led.",
  timeline: [
    { year: '1930–31', note: 'Tobia draws the one-family house on Keren Kayemet land in the first workers’ neighbourhood — a single apartment costing 350 Palestine pounds; Paula Ben-Gurion submits the plan (permit 723).' },
    { year: '1931–1973', note: 'The Ben-Gurion family’s Tel Aviv home for forty-odd years, its upstairs library growing to over 20,000 books in many languages.' },
    { year: '13 May 1948', note: 'Ben-Gurion hosts members of the People’s Administration in the library to settle the final wording of the Declaration of Independence; the next day the state is declared at Dizengoff House on Rothschild.' },
    { year: 'Today', note: 'Left to the state and kept as his house-museum, the library preserved.' },
  ],
  thread: 'The man who led a country — and drafted its declaration — in the smallest house on the street.',
};

export default record;
