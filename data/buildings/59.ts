import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/59-beit-nathaniel.jpg');

const record: Building = {
  id: 59,
  name: 'Beit Nathaniel',
  architect: 'Yehuda Magidovitch',
  year: 1931,
  style: 'Art Deco',
  styleNote: 'Magidovitch at the turn — the Adenite developers',
  address: '26 Rambam Street / 82 Allenby',
  geo: '26 Rambam Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06752, lng: 34.77084 },
  image: IMG,
  whyItMatters:
    "It matters for who paid for it as much as who drew it — one of Magidovitch's corners caught mid-turn toward the International Style, and a reminder that the money building the Hebrew city came from an Adenite immigrant family, not only from its European founders.",
  materials:
    "A prominent corner block with a geometric, angular front and reduced chevron-relief ornament under the balcony fronts and a flat roof — Magidovitch between eclecticism and the International Style. The Allenby front has a faceted central bay with a canopy over the entrance, and stepped angular balconies project on both streets. Permit 895 (plan 955, 12 Oct 1931) shows three storeys with shops at ground level, signed by Magidovitch. Reinforced-concrete/masonry construction is likely but unverified in the permit record.",
  timeline: [
    { year: '1924', note: 'The Nathaniel family — wealthy merchants — arrive from Aden; a plot is bought for the young couple at the Rambam / Allenby corner, on land known as the "Kerem Mishraui".' },
    { year: '1931', note: 'Magidovitch designs their corner block at Rambam/Allenby (construction runs on; sources give 1931–34).' },
    { year: 'Later', note: 'The same family commissions Cinema Esther (1939) — the picture palace named for Esther Nathaniel; a conservation rights-transfer scheme now governs the building.' },
  ],
  thread: 'The Adenite developers\' corner — Magidovitch letting the ornament go.',
};

export default record;
