import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/65-strauss-health-center-restored.jpg');

const record: Building = {
  id: 65,
  name: 'Strauss Health Center',
  architect: 'Benjamin Chaikin',
  year: '1928–30',
  style: 'Eclectic',
  styleNote: "Nathan & Lina Strauss Health Center — Haganah Mak'l 6",
  address: '14 Balfour Street',
  geo: '14 Balfour Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0674, lng: 34.77399 },
  image: IMG,
  whyItMatters:
    "It matters as the city's first building for keeping people well rather than treating the sick — preventive health as architecture, in a city that had only ever built to cure. And it lived a rare double life, a civic clinic that was also a covert arm of the pre-state underground.",
  materials:
    "An H-shaped two-storey block — a central wing and two side wings — wrapped around a large therapeutic garden with a grove, a playground and a fish pond (landscape by Menachem Katz). An arched entrance with timber double-leaf doors, arched glazing and decorative plaster over masonry and render; interior art by Gor Arie and Ze'ev Raban. A third floor and rear wings were added in 1943; restored 2022–23 (Grill Oppenheim Architects), the late balconies removed and the auditorium returned to its documented original. Handasa file 00160141 (Gush 7431/23\u201324) \u2014 primary-confirmed; the file carries material back to 1932.",
  timeline: [
    { year: '1928', note: "Cornerstone laid on 31 January — Sir Alfred Mond, H.N. Bialik and Meir Dizengoff among the speakers — for a health centre given by the American philanthropists Nathan and Lina Strauss (of Macy's), on ~6 dunams from the municipality, at Henrietta Szold's urging." },
    { year: '1930', note: 'Opens beside Hadassah Hospital on Balfour 8 — Tipat Halav infant care, a school dental clinic, a hygiene station, food-testing and health laboratories, a lecture hall, an infant nursery and a school for deaf children, all set around the garden.' },
    { year: '1936–48', note: "Doubles as the Haganah's Mak'l 6 — training in small arms, fieldcraft, topography, first aid and communications, a headquarters, and a hidden weapons cache (slik) inside the working clinic." },
    { year: '1943', note: 'A third floor and rear wings are added.' },
    { year: '1944–45', note: 'A nursing school is commissioned and moves into the building.' },
    { year: '1950s', note: 'A long-running vaccination and preventive-health station — tuberculosis, and later the Salk polio campaigns.' },
    { year: '2022–23', note: 'Major conservation (Grill Oppenheim): exterior and auditorium restored to original documentation.' },
  ],
  thread: 'A house for keeping the city well — that also armed it in secret.',
};

export default record;
