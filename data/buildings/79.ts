import type { Building } from '../types';

const IMG = require('../../assets/images/pictures/Pines-10-streetview-2019.jpg');

const record: Building = {
  id: 79,
  name: 'Degania 22 / Pines 10',
  // No architect is recorded for the original house. The Handasa building file (01390220)
  // holds nothing before 1989; the only signed plan is the 1992 refurbishment, whose
  // plan-author (Yoram S., Yavne 7 St) and structural engineer (Avraham Atzilya, reg.
  // no. 5958) are the renovation's hands, not the original designer. The original permit
  // was never digitised and no secondary source names a designer — UNKNOWN, searched,
  // none found. See timeline and thread.
  architect: 'Unknown',
  // The firmest dates in the file are the 1990 dangerous-structures file and the 1992
  // refurbishment of an already-existing building — so the house was long-standing by then.
  // The construction date itself is undocumented in the digitised archive; the street's
  // other corners are recorded "by 1934" (Pines 9) and "1920s" (Pines 2), and the fabric
  // is a designed two-storey Eclectic house. The year is therefore REPORTED as the 1920s,
  // not a documented figure, and the hunt for the original permit stays open.
  year: '1920s',
  style: 'Eclectic',
  styleNote: 'Neve Tzedek–edge corner house',
  address: 'Degania 22 / Pines 10',
  geo: 'Degania Street 22 (corner Pines 10), Neve Tzedek, Tel Aviv-Yafo, Israel',
  // The Pines 10 door node (WGS84). Gush 6926, Helka 88 (plot 2277); the same Mandate-era
  // block as Beit Levi at Pines 2 (6926/68).
  resolved: { lat: 32.063315, lng: 34.766124 },
  image: IMG,
  whyItMatters:
    "It matters as the designed exception among its owner-built neighbours — and as a reminder that even a considered house can lose its architect's name. Where Beit Levi at Pines 2 is a self-signed \"temporary blockwork shed\" and the corner at Pines 9 a plain Yemenite-quarter house, this is a composed two-storey Eclectic villa: a rounded, chamfered corner turned to the Degania–Pines junction, a hipped roof of red Marseille tiles broken by twin street-facing gables, round-arched openings and balconied fronts to both streets. It was drawn by someone who knew the Eclectic grammar of the 1920s city — yet the building file keeps no original permit and no designer's name, and the record opens only when the house is already old and failing, condemned as dangerous around 1990 and refurbished in 1992. It stands for the layered south-east edge of Neve Tzedek, where a street of modest early houses carries one quietly ambitious corner whose author the archive forgot.",
  materials:
    "Read from the 1992 measured survey in the building file and a 2019 street photograph (fabric as seen, not sourced to an original drawing): plastered (smooth-render, טיח חלק) masonry walls to both street fronts, a hipped roof of red Marseille-type tiles with twin gables, round-arched and rectangular windows with timber louvered shutters (תריסי עץ), a projecting cornice (קורה בולטת), and open balconies — the 1992 sheet draws decorative iron railings, since replaced by the solid balustrades seen in 2019. The 1992 permit form records reinforced-concrete ceilings (בטון מזוין) and a tiled roof, but these describe the refurbished building, not the original construction, which is not documented (UNKNOWN). Ground floor about 122 m², first floor about 135 m².",
  timeline: [
    { year: '1920s', note: 'A two-storey Eclectic corner house is raised on the Degania 22 / Pines 10 plot (Gush 6926 / Helka 88, plot 2277), on the south-east edge of Neve Tzedek. No original permit survives in the digitised building file and no designer is named; the build year is REPORTED from the fabric and the dated neighbours (Pines 9 "by 1934"; Pines 2 "1920s"), not documented. [context + Handasa file 01390220]' },
    { year: 'By 1990', note: 'The house is already old and deteriorated: a municipal dangerous-structures file (תיק מבנים מסוכנים) is opened, with items through 1989–1990. [Handasa 01390220]' },
    { year: '1992', note: 'A refurbishment permit — request 19920566, permit 3-920630, approved 18 August 1992 — "to refurbish the existing building and adapt it to residential use." Owners on the form: Melnik, Rozenkovich and Fisher; plan-author Yoram S. (סגרון, reading uncertain) of Yavne 7 St, Tel Aviv; structural engineer Avraham Atzilya, registered engineer no. 5958. Its measured sheets (the earliest drawings in the file) survey the existing Eclectic house — street elevations to Degania and Pines and the two floor plans. [Handasa 01390220]' },
    { year: 'Recent years', note: 'The ground floor runs a shopfront (the "she-ra" unit at the chamfered corner, no. 10, seen February 2019); a rooftop addition and new balcony balustrades have altered the fabric drawn in 1992. [Google Street View, Feb 2019]' },
  ],
  thread:
    'A composed Eclectic corner the archive forgot to sign: the designer of Pines 10 is unrecorded, and the original permit never reached the digitised file — so the architect is UNKNOWN (searched, none found) and the 1920s date stays REPORTED until the original permit is read.',
};

export default record;
