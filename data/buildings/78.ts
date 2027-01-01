import type { Building } from '../types';

// Image is resolved by id from photos.ts (a Google Street View capture, Feb 2019, of
// the surviving single-storey tiled-roof house — reference, not a period record; see
// photoNotes). IMG is the shared placeholder fallback.
const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 78,
  name: 'Beit Levi',
  // No architect is named on any sheet in the building file (Handasa 01410020). The
  // original permit (no. 357) is a vernacular "temporary blockwork shed" signed by the
  // owners themselves — Nahum Levi and Yosef Levi — and the 1930 addition sheets carry
  // the same owner names and a municipal approval stamp, but no designer or engineer.
  // This is owner-built fabric; the architect is UNKNOWN, graded E (searched, none
  // found), not attributed. See timeline and thread.
  architect: 'Unattributed',
  // The one firmly dated municipal act in the file is the 4 February 1930 addition
  // (room, sanitary rooms and a terrace). The original house (permit 357) predates it,
  // but its own sheet is undated in the archive scan, so the build year is given as the
  // 1920s, REPORTED, not a documented figure. The hunt for the permit-357 registration
  // date stays open.
  year: '1920s · addition 1930',
  style: 'Eclectic',
  styleNote: 'Owner-built vernacular, not a designed villa',
  address: '2 Pines Street / 10 Metula Street',
  geo: '2 Pines Street, corner Metula 10, Neve Tzedek / Shabazi edge, Tel Aviv-Yafo, Israel',
  // From the Google Maps place pin for Pines 2 (WGS84). Gush 6926, Helka 68 (the
  // historic sheets give the old parcel as "69א, Shchunat Aharon").
  resolved: { lat: 32.06383, lng: 34.76584 },
  image: IMG,
  whyItMatters:
    "Most of the Atlas is about architects; this corner is about the people who built without one. Beit Levi is a low, single-storey house on the Neve Tzedek–Shabazi edge, raised in the 1920s for Nahum and Yosef Levi, and it is exactly what its own building file calls it: a 'temporary shed of 25-centimetre blocks,' signed not by a draughtsman but by the owners' own hands (Handasa file 01410020, permit 357). It was never meant to last, and it has — a rendered box under a red clay-tiled hipped roof, grown in 1930 by a room, a pair of sanitary rooms and a terrace, and still standing on the corner of Pines and Metula while taller Neve Tzedek is restored and rebuilt around it. The historic sheets place it in 'Shchunat Aharon,' the old quarter-name that most likely recalls Aharon Chelouche, whose land on the Jaffa border gave rise to Neve Tzedek itself. It matters as a documented survivor of the modest, owner-built grain of the early city — the ordinary housing that the famous-architect story usually leaves out — and as a reminder that the building file can name an owner and a year without ever naming an architect.",
  materials:
    "Read from the Google Street View frontage (Feb 2019) and the historic sheets in the Handasa building file; no conservation survey or measured drawing was located. A single storey in rendered (plastered) masonry — the original permit specifies walls of 25-centimetre blocks (בלוקים של 25 ס\"מ) — under a hipped roof of red clay (Marseille-type) tiles with a broad eaves overhang; a plain street elevation with small square windows protected by simple metal grilles, and a gated yard to the Pines Street side. The original sheet shows a front elevation (חזית), a section (חתוך א-ב) over footings, a small floor plan and a site plan of 'all Tel Aviv' at 1:2500. The 1930 sheets add a room, two sanitary rooms and a terrace. The structural system beyond the blockwork walls, the floor and the original wall finish are not documented in the sheets reviewed.",
  timeline: [
    { year: '1920s', note: 'A single-storey house is raised on the corner for Nahum Levi and Yosef Levi, in the quarter the sheets call "Shchunat Aharon" (old parcel 69א). The earliest surviving sheet — permit no. 357, a "temporary shed of 25 cm blocks," owner-signed — is undated in the archive scan; year REPORTED, not documented.' },
    { year: '4 Feb 1930', note: 'Municipal licence granted for an addition — a room, sanitary rooms (חדרי השמוש) and a terrace/dressing room — for Nahum Levi and Yosef Levi, Pines Street / Shchunat Aharon 69. Stamped and approved by the chairman of the Building Committee (Handasa 01410020). The firmest date in the file.' },
    { year: '1954–1969', note: 'Correspondence and licensing items in the building file (17 Mar 1954; 1960; 1962; 1967; 1969) — the house stays in ordinary residential use. Details not yet read.' },
    { year: '1990', note: 'A "dangerous-structures" sub-file (תיק מבנים מסוכנים) is opened (several items, Jan 1990) — a sign of deferred maintenance, not of demolition; the house survives.' },
    { year: '1993', note: 'Building request 19930139 / permit 4-930781, signed permit-plan and a verbal permit dated 18 Oct 1993 — a later alteration/repair phase (Handasa).' },
    { year: '2017', note: 'A planning-committee decision is filed (27 Apr 2017, against request 19930139). Reported from the file index; the decision itself not yet read.' },
  ],
  thread:
    'The file names an owner and a corner but never an architect: permit 357 is a "temporary blockwork shed" signed by Nahum and Yosef Levi themselves, the 1930 addition is owner-signed under a municipal stamp dated 4 Feb 1930 — so the architect is graded E (searched, none found) and the original year stays REPORTED (1920s) until the permit-357 registration date is read.',
};

export default record;
