import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 17,
  name: 'The Great Synagogue',
  architect: 'Yehuda Magidovitch',
  year: 1926,
  style: 'Eclectic',
  styleNote: 'Refaced in arches, 1970',
  address: '110 Allenby Street',
  geo: '110 Allenby Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06434, lng: 34.77237 },
  image: IMG,
  whyItMatters:
    "It matters as a building twice refaced — an argument about conservation itself. For fifty years its significance lay in a collision of eras: a 1920s eclectic hall reread inside a 1970 modernist colonnade. Now that colonnade is being taken down to return the original to view — so the question the building poses, which one are you looking at, is being answered in real time.",
  materials:
    '1920s core: an Eclectic masonry hall under a dome — the dome engineered by Arpad Gut, the shell built by the contractor Shmuel Natan Wilson. 1969–70 refacing (Aryeh Elhanani): a free-standing screen of tall reinforced-concrete arches set clear of the older walls — the screen now being removed in the current conservation.',
  timeline: [
    { year: '1924', note: 'Cornerstone laid to Magidovitch’s design; the work stalls for lack of funds until a gift from Baron Edmond de Rothschild carries it over the line.' },
    { year: 'c. 1926', note: 'Completed by the contractor Shmuel Natan Wilson, its dome engineered by Arpad Gut; opens as an eclectic hall and a focus of the Yishuv’s national life.' },
    { year: '1969–70', note: 'Refaced by the architect Aryeh Elhanani in a ring of tall concrete arches — the synagogue now reads as two buildings, a 1920s core inside a modernist colonnade.' },
    { year: '2020s', note: "Under a major conservation — documentation file by Uri Padan's office, some NIS 107m of work seeded by a NIS 20m gift from Patrick Drahi with the municipality: the stone cleaned, the dome and stained glass restored, the structure strengthened, and the 1969–70 arch-screen removed to return the eclectic hall to view and open a public square on a pedestrianising Allenby." },
  ],
  thread: 'A building refaced, then unfaced — which one are you looking at?',
};

export default record;
