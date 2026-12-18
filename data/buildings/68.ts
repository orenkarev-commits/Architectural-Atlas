import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 68,
  name: "Ahad Ha'am School",
  architect: 'Dov Hershkovitz',
  year: 1924,
  style: 'Eclectic',
  styleNote: 'Bezalel ceramic façade — now Beit Yaakov',
  address: "37 Ahad Ha'am Street",
  geo: "37 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.06497, lng: 34.77485 },
  image: IMG,
  whyItMatters:
    "It matters as the city's first municipal school, and for the plainest kind of continuity in the Atlas — it has done one thing, taught children, for a century, through every change of language, gender and regime that has passed over it.",
  materials:
    "A two-storey, long rectangular institutional block, its principal Ahad Ha'am façade rising to a raised central entrance under a double-arched composition. The front carries a major glazed-ceramic programme by Ze'ev Raban and Yaakov Eisenberg of the Bezalel workshops (1924) — landscapes of the Land, menorahs, winged figures and the Twelve Tribes, with verses from Isaiah and Psalms. Eleven classrooms, a workshop and administrative rooms behind; structural system awaits the Handasa file.",
  timeline: [
    { year: '1913', note: "The Hebrew boys' school is founded in Jaffa by Alexander Ziskind Rabinowitz amid the 'War of the Languages'." },
    { year: '1924', note: "Dov Hershkovitz's permanent two-storey school opens at Ahad Ha'am 37 — the city's first municipal school building — its façade set with Bezalel ceramics; the site is still half sand, and the school helps anchor the growth of Lev Tel Aviv." },
    { year: '1924–1945', note: 'Pinchas Auerbach directs a secular Hebrew boys\u2019 school; the writer Yehuda Burla teaches here (1933–44).' },
    { year: '1936–1947', note: 'The building doubles as a Haganah communications-training site, with a concealed weapons cache (slik) inside the working school.' },
    { year: 'mid-1940s', note: "The school turns coeducational, then joins the state's secondary system (Municipal High School A)." },
    { year: '1980s', note: 'A demolition threat is beaten back by public protest, and the building is preserved.' },
    { year: '2010s–now', note: 'Now the Beit Yaakov girls\u2019 school; the ceramic façade documented, conserved and restored (Studio Techelet; Ezra & Bitzaron).' },
  ],
  thread: 'A hundred years of teaching — the language, the pupils and the politics all changed; the schooling did not.',
};

export default record;
