import type { Building } from '../types';

const IMG = require('../../assets/images/pictures/degania-19-streetview-2019.jpg');

const record: Building = {
  id: 75,
  name: 'Degania 19 / Pines 9',
  architect: 'Unknown',
  year: 'By 1934',
  style: 'Ottoman Era',
  styleNote: 'Early neighbourhood house, Machaneh Yosef',
  address: 'Degania 19 / Pines 9',
  geo: 'Degania Street 19 (corner Pines 9), Neve Tzedek, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06354, lng: 34.76628 },
  image: IMG,
  whyItMatters:
    "It matters as a witness to the layered south of the city rather than as a named design: a plain corner house of Machaneh Yosef — the 1904 Yemenite neighbourhood that later merged into the Shabazi quarter beside Neve Tzedek — whose hundred years run from wooden backyard privies, ordered replaced in 1934, through a condemned ruin, to a single reconstructed home. No architect is recorded for it in the building file, and no original permit survives there; what survives is the arc of the whole quarter read off one small plot.",
  materials:
    "Read from the 1934 sanitary sheet and a 2019 street photograph (fabric as seen, not sourced to an original drawing): plastered masonry walls, a low pitched roof in Marseille tiles, and tall timber multi-pane sash windows on stone sills. The 20 June 1934 plan replaced the building's existing wooden (מעץ) service rooms with built water-closets — so the original WCs, and the house, were timber-and-masonry vernacular. The construction of the original walls is not documented (UNKNOWN); the structure was logged as dangerous in 2011–13 and largely reconstructed by 2026.",
  timeline: [
    { year: '1904', note: 'Machaneh Yosef is founded by Yemenite immigrants beside Neve Tzedek; it later merges with Machaneh Yehuda into the Shabazi neighbourhood (neighbourhood history — context, not a build date).' },
    { year: 'By 1934', note: "The house already stands on the Degania 19 / Pines 9 corner (plot 81; Mandate Gush 22 / Helka 149, today 7420/35). On 20 June 1934 a sanitary plan replaces its existing wooden service rooms with built WCs, stamped by the Mandate Department of Health (No. 1356). Owners named on the sheet: Esther Hakis (אסתר הקיס) and a second family, חיט (Hayat, reading uncertain). [Handasa file 01390190]" },
    { year: '1935 · 1947 · 1950 · 1966', note: 'Further sanitary and sewer-connection plans are filed for the house across three decades. [Handasa]' },
    { year: '2011–2013', note: 'The building is logged repeatedly in the municipal dangerous-structures file (תיק מבנים מסוכנים) — condemned and derelict. [Handasa]' },
    { year: '2016–2023', note: 'Permits are taken out to reconstruct it as a single dwelling — design by Yolanda Ben David, structural engineer Eran Shiler, developer Lenox Investments Ltd. [Handasa / Project TLV]' },
    { year: '2026', note: 'Completion: a Form 4 of 8 January 2026 records the works as "construction of a residential building for one dwelling unit." [Handasa]' },
  ],
  thread: 'A plain Yemenite-quarter corner house, left for dead and rebuilt as one home.',
};

export default record;
