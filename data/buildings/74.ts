import type { Building } from '../types';

// Image is resolved by id from photos.ts (the measured 2009 west/Herzl conservation
// elevation — a survey drawing, not a photograph; see photoNotes). IMG is the shared
// placeholder fallback.
const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 74,
  name: 'Beit Yosef Eliyahu Shlush',
  // Primary: the 1924 first-floor addition and principal elevation are signed by the
  // engineer-architect Zaki Chelouche (Handasa file 7245/11). The single-storey origin
  // (pre-1915) and the later roof phase are family/owner work; other names in secondary
  // accounts belong to separate additions. Phased authorship — see timeline & materials.
  architect: 'Zaki Chelouche',
  year: 'c.1911 · enlarged 1924–1933',
  style: 'Eclectic',
  styleNote: 'Phased, family-built; Chelouche signed the 1924 addition',
  address: '9 Rothschild Boulevard / 5 Herzl Street',
  geo: '9 Rothschild Boulevard, corner Herzl 5, Tel Aviv-Yafo, Israel',
  // Converted from the municipal ITM grid coordinate for the Rothschild 9 entrance
  // (Handasa metadata service, EPSG:2039 → WGS84). Gush 7245, Helka 11 & 13.
  resolved: { lat: 32.0629, lng: 34.76958 },
  image: IMG,
  whyItMatters:
    "Few Tel Aviv houses carry the city's building history in their own walls as plainly as this corner. It was raised, around 1911, for Yosef Eliyahu Shlush — of the Shlush brothers, the builder-merchants whose yards supplied the young city with floor tiles, cast-concrete ornament and prefabricated parts — and then, as Rothschild and Herzl hardened into a commercial crossing, it grew upward in stages rather than all at once. That phased growth long muddied the question of who designed it; the names attached to it in later accounts belong to different additions, not to a single architect. The building file settles part of it: the principal elevation and the first-floor addition were drawn and signed in 1924 by the engineer-architect Zaki Chelouche — of the same Chelouche/Shlush family that founded Neve Tzedek — so the house's public face is, for once, a documented hand. It matters as a layered Eclectic survivor whose giant-order front and tiled roof sit on a commercial base, and as a reminder that a 'single' façade can be the work of a family, a trade and a decade.",
  materials:
    "Read from the 2009 municipal conservation survey (measured elevations, a ground-floor plan and a section) and the historic sheets in the Handasa building file. A rendered (plastered) masonry front articulated with giant-order pilasters across the two upper residential storeys; pairs of windows with ornate cast-metal balcony railings; a carved central cartouche with a wreath over the entrance bay; a banded cornice dividing the upper house from a heavier, rusticated commercial ground floor with wide shopfronts; and a hipped, clay-tiled roof with an attic — the pitched roof belonging to a later-1920s phase (a tiled roof is reported added c.1928). Precast decorative concrete elements are discussed in the conservation material, and the Shlush family's own yards made exactly such tiles and cast ornament for the Eclectic city; which pieces here are theirs is not established by the drawings. The structural system and the original wall material are not documented in the sheets reviewed.",
  timeline: [
    { year: 'c.1910–1911', note: 'Single-storey family house raised for Yosef Eliyahu Shlush (1870–1934) of the Shlush brothers. Reported in local-history accounts; original permit not located.' },
    { year: '8 Feb 1915', note: 'Earliest surviving sheet in the building file: an extension plan inscribed "Beit Yosef Shlush," in the family\'s own hand (Handasa, Gush 7245/11).' },
    { year: '7 Jul 1924', note: 'First-floor addition and principal elevation drawn and signed by the engineer-architect Zaki Chelouche, Jaffa — a documented attribution for this phase (Handasa).' },
    { year: '1925–1928', note: 'Further signed sheets in the file (1 Nov 1925; 1 and 7 Jun 1928). A pitched tiled roof is reported added c.1928.' },
    { year: '30 Apr 1933', note: 'Municipal permit no. 713, "a building for Mr. Yosef Shlush, Rothschild 9"; application received 30 Mar 1933 (Handasa).' },
    { year: '1934', note: 'Yosef Eliyahu Shlush dies.' },
    { year: 'c.1930–mid-1940s', note: 'Café Carlton occupies the ground floor (see the building\'s Story); other tenants over time include a photographic shop (Yona Deuel) and a barber.' },
    { year: '2009–2010', note: 'Conservation documentation prepared — measured survey; historic drawings digitised into the file.' },
    { year: '2018', note: 'Conservation/alteration application 18-0083 (S.B.A. Rothschild 9 Ltd.; Gidi Bar Orian editor; Yuval Avnert structural): external lift, strengthening, basement, roof-space, restoration. Reported from the committee protocol — a proposal, not proof of what was built.' },
  ],
  thread:
    'The architect was a phased puzzle: the family names in secondary accounts cover different additions, but the 1924 principal elevation is signed — Zaki Chelouche — read straight off the building file; the single-storey origin and the later roof phase remain owner-work, graded and logged.',
};

export default record;
