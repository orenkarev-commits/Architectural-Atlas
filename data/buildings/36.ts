import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/36-beit-krol-restored.jpg');

const record: Building = {
  id: 36,
  name: 'Beit Krol',
  architect: 'Moshe Cherner',
  year: 1928,
  style: 'Eclectic',
  styleNote: 'Home of the painters who decorated the city',
  address: "92 Ahad Ha'am Street",
  geo: "92 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.067321, lng: 34.777104 },
  image: IMG,
  whyItMatters:
    "It matters for what it represents rather than how it looks — the invisible craft economy that made the Eclectic city, the painters and plasterers whose work is everywhere on the boulevards and whose names are almost nowhere. Here that trade is the subject, not the servant.",
  materials:
    "Eclectic: historicist symmetry over the painted, plastered surface that was the Krol family's own trade. Inside, the decorators decorated their own home — every room painted, with a ceiling painting since lifted and preserved by a special removal technique. Two floors added above the original three in 2010 sit visibly on the older base. The front seen in Street View in October 2011 has two balconied wings flanking a recessed centre with iron-railed balconies, white louvred shutters, pale render and a low garden wall of posts and rails.",
  timeline: [
    { year: '1928', note: "Cherner builds it for Menachem-Mendel Krol (1862–1938) and his sons — the decorative painters and plasterers of the Second Aliyah whose hands lie under the plaster of much of Eclectic Tel Aviv; his son Chaim Krol moves in with his wife Bella and their children. Raised over a single-storey 1926 house the family had to abandon in the economic crisis; drawn to the same plan as the Rozenblit house at Ahad Ha'am 32." },
    { year: 'mid-1930s', note: 'As the Krols move out to the new moshav of Avichayil, ownership passes to Meir Weidenboim — later his son Shlomo, then the Nelson heirs, who hold it into the 1980s.' },
    { year: '2010', note: 'Two floors added above the original three, sitting visibly on the older base.' },
  ],
  thread: 'The decorators of the city, in a house of their own.',
};

export default record;
