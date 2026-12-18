import type { Building } from '../types';

const record: Building = {
  id: 4,
  name: 'Beit Bialik',
  architect: 'Joseph Minor',
  year: '1924–25',
  style: 'Eclectic',
  address: '22 Bialik Street',
  geo: 'Beit Bialik, 22 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.072858, lng: 34.771146 },
  image: require('../../assets/images/buildings/bialik-house-first-built-1920s.jpg'),
  whyItMatters:
    "It matters as an experiment in inventing a national architecture: the commission itself is the idea — a house asked to give a new Hebrew city an identity, 'a new architecture for an old people.' Minor, a student of Alexander Baerwald, carries his teacher's comprehensive 'modern-oriental' approach into a private home.",
  materials:
    "Reinforced-concrete structure under decorative plaster and a ceramic-tiled roof, with timber detailing and an enclosed timber balcony; an oriental dome-topped tower for the poet's solitude — modeled on Alexander Baerwald's Hebrew Reali School in Haifa (1913) — and a twin-pointed-arch entrance carried on a slender column. Bezalel-school tiles run inside and out: Ze'ev Raban's designs at the entrance archway, and within, palm trees, the Israelite Spies, the twelve tribes and ancient Hebraic coins, with the living-room fireplace faced in Bezalel tiles.",
  timeline: [
    { year: '1924–25', note: "Built for the national poet Chaim Nachman Bialik — who chose Minor personally and took an active hand in the design — on a plot he financed from a special edition of his writings; the architect Shmuel Barkai supervised construction." },
    { year: '1925–34', note: "For its first decade the poet's home and, in effect, the cultural centre of the young city." },
    { year: '1934', note: "After Bialik's death the house passes to the Hebrew Writers' Association, the Hebrew Language Committee and the Bialik House society, later becoming a library and research centre." },
    { year: '2009', note: 'Reopens as a museum after a full municipal restoration to its original state.' },
    { year: '2023', note: 'Renovated again for the building’s centenary — one of the five culture houses of the renewed Bialik Square.' },
  ],
  thread: 'National identity expressed through architecture.',
};

export default record;
