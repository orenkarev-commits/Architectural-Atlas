import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/72-Hashmonaim-72.jpeg');

const record: Building = {
  id: 73,
  name: 'HaHashmonaim 72',
  architect: 'Zvi Sapozhnikov',
  year: 1933,
  style: 'International Style',
  styleNote: 'Designed in 1933 for two floors, raised to three in 1935, conserved in 2018',
  address: 'HaHashmonaim 72',
  geo: 'HaHashmonaim 72, Tel Aviv-Yafo, Israel',
  // From the Google Maps placement of the address (2026-12-27), checked against the Street View position opposite.
  resolved: { lat: 32.06989, lng: 34.78085 },
  image: IMG,
  whyItMatters: "It matters because the building can be followed from the owners' own drawing to the house restored today. Menahem and Miriam Knoll's engineer drew a flat-fronted modern block for two floors, the family raised it to three within two years, and the narrow stair window on paper became the bowed glass shaft with stacked concrete bands that now identifies the address. After decades of glazed-in balconies it was conserved in 2018, a small, private-plot case of how the White City was built in stages and is being recovered.",
  materials: "Built as a two-storey apartment house and raised to three; the structure and wall construction are not documented in anything read so far. The front is smooth rendered plaster with long window bands in raised surrounds and external roller shutters; the stair is lit by a bowed, full-height glazed bay crossed by projecting rounded bands, above a curved entrance canopy. The signed front elevation filed with permit 1599 shows a narrow flat stair strip of small square panes and balconies with pipe rails on the right, so the bowed glazing differs from that sheet (when or why is not documented). By 2015 the right-hand balconies were enclosed; the 2018 conservation by Gal Peleg Architects reopened them with solid fronts. Handasa file 00690720, Gush 7440 / Helka 10; permits read or listed: 571 (26 December 1933), 511 (27 March 1934), 1599 (23 September 1935), 390 (27 March 1936), completion certificate August 2018.",
  timeline: [
    { year: "1933", note: "Menahem and Miriam Knoll commission the engineer Zvi Sapozhnikov. Permit 571 (26 December) covers a two-storey block of flats with a central stair and balconies to the right." },
    { year: "1935", note: "Permit 1599 (23 September): a third floor. The signed front elevation, headed as an addition of storey C and dated on the sheet 11 November 1933, names the house as Knoll’s on HaHashmonaim Street, numbered 74." },
    { year: "late 1930s", note: "The Knolls sell the house to Eliza and Alfred Weisler, later murdered in Poland; it passes to the custodian of enemy property and then to other owners (research by Hagai Lahav)." },
    { year: "2015", note: "Street View shows cracked render, enclosed balconies and window bars." },
    { year: "2017–18", note: "Conservation and renovation under permit 17-0196 by Gal Peleg Architects, developer sign of URBAN on the scaffold; completion certificate August 2018." },
  ],
  thread: "The permit 511 and 390 sheets and the undated scans are still unread: do they show when the stair window became a bowed glass bay?",
};

export default record;
