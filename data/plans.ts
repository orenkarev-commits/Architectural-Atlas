import type { ImageSourcePropType } from 'react-native';

/**
 * Archival drawings, keyed by building id — the earliest plans and elevations held
 * for each building, pulled from the municipal Handasa engineering archive at full
 * resolution (see the vault's `Plans/` folder for provenance).
 *
 * These live on the BUILDING side of the Atlas, never in an architect's biography
 * (see the atlas-generator skill). Metro needs static `require()`s, so each sheet is
 * listed explicitly. Files are named address-first and numbered per project
 * (e.g. `Mazeh-16-01-elevation-1932`), matching the vault.
 *
 * Curation rule: **plans and elevations only — no sections.** Where both a plan and an
 * elevation survive, both are listed. Where a building's own original drawings were
 * never digitised, the oldest available sheet is shown instead, and `caption` says so
 * and places it in the building's chronology. `year` is the drawing's own date, which
 * is not always the build year — that gap is the point of the note.
 */

export type PlanKind = 'plan' | 'elevation' | 'section' | 'site';

export interface Plan {
  src: ImageSourcePropType;
  kind: PlanKind;
  /** The drawing's own year (may differ from the build year — see caption). */
  year: number;
  /** Full date as read off the sheet / archive row. */
  date: string;
  /** Where this sheet sits in the building's timeline, and why it is the one shown. */
  caption: string;
  /** Provenance. */
  source: string;
}

const HANDASA = 'Tel Aviv Handasa engineering archive';
const EXHIBITION = 'Tel Aviv "Modern Architecture" exhibition (photographed print)';
const CONSERVATION = 'Tel Aviv municipal conservation documentation (2009), via the Handasa building file';

export const plansFor: Partial<Record<number, Plan[]>> = {
  // 79 Degania 22 / Pines 10, Neve Tzedek. Handasa file 01390220 (Gush 6926/88, plot 2277).
  // No original permit survives in the digitised file — nothing predates 1989. The sheets
  // shown are the 1992 refurbishment's measured survey of the existing Eclectic house; they
  // are NOT the original permit and name no original architect (the sanitary/plumbing sheet
  // is kept, as it doubles as the floor-plan record).
  79: [
    {
      src: require('../assets/images/plans/Pines-10-01-elevation-1992.jpg'),
      kind: 'elevation',
      year: 1992,
      date: '1992 (permit 3-920630, approved 18 Aug 1992)',
      caption:
        "The two street elevations, measured for the 1992 refurbishment permit: the north front to Degania Street (top) and the east front to Pines Street (below), each a symmetrical two-storey Eclectic face under a hipped tile roof with a central gable — round-arched and rectangular windows with timber shutters (תריסי עץ), smooth render (טיח חלק), a projecting cornice (קורה בולטת) and balconies with decorative iron railings. The earliest drawing in the file and a faithful survey of the existing house, but not the original permit, which was never digitised; it names no original architect.",
      source: HANDASA + ' (file 01390220, Gush 6926/88; 1992 refurbishment survey)',
    },
    {
      src: require('../assets/images/plans/Pines-10-02-plan-1992.jpg'),
      kind: 'plan',
      year: 1992,
      date: '1992 (permit 3-920630)',
      caption:
        'The ground-floor and first-floor plans from the same 1992 survey (drawn as sanitary/plumbing sheets, 1:100) — they record the footprint of the existing house, including the chamfered corner turned to the Degania–Pines junction and the internal stair. A measured record of the standing building, not an original design sheet.',
      source: HANDASA + ' (file 01390220, Gush 6926/88; 1992 refurbishment survey)',
    },
  ],
  // 75 Degania 19 / Pines 9, Neve Tzedek (Machaneh Yosef). Handasa file 01390190 (Gush 7420/35;
  // Mandate Gush 22 / Helka 149). No original building permit survives in the digitised file —
  // the earliest sheet is a 1934 sanitary plan. Shown here as the oldest archival drawing of the
  // house; it is NOT the original permit and names no architect.
  75: [
    {
      src: require('../assets/images/plans/degania-19-01-site-plan-wc-1934.jpg'),
      kind: 'site',
      year: 1934,
      date: '20 June 1934',
      caption:
        'The earliest surviving sheet in the file: a sanitary plan "to add service rooms in place of the existing wooden ones" for the house of Esther Hakis and a family named Hayat at Degania 19, Machaneh Yosef (plot 81). A 1:250 site plan of the corner plot and 1:50 sections of the new water-closets, stamped by the Mandate Department of Health, Tel Aviv branch, 20 June 1934 (No. 1356). It proves the house already stood by 1934 but names no architect — the "author of the plan" signature is a sanitary draughtsman, not the original designer.',
      source: HANDASA + ' (file 01390190, Gush 7420/35)',
    },
  ],
  // 72 Beit Levi, 2 Pines / 10 Metula. Handasa file 01410020 (Gush 6926/68). The original
  // sheets are undated in the archive (scanned as 1/1/1900); the addition is municipally
  // stamped 4 Feb 1930. No architect appears on any sheet — owner-signed (Nahum & Yosef Levi).
  78: [
    {
      src: require('../assets/images/plans/pines-2-01-plan-original-permit357.jpg'),
      kind: 'elevation',
      year: 1929,
      date: 'undated in archive (permit 357; before the 1930 addition)',
      caption:
        "The original permit sheet, no. 357 — a front elevation (חזית), a section over the footings, a small floor plan and a 1:2500 site plan of 'all Tel Aviv'. Titled a plan for a \"temporary shed of 25-centimetre blocks\" for Messrs. Nahum Levi and Yosef Levi, Pines Street, Shchunat Aharon (parcel 69א), and signed by the owners themselves — no architect or engineer named. The archive scan carries no date; it precedes the dated 1930 addition. (`year` is a placeholder for sort order, not a documented build year — see the caption and the building's timeline.)",
      source: HANDASA + ' (file 01410020, Gush 6926/68; permit 357)',
    },
    {
      src: require('../assets/images/plans/pines-2-02-plan-addition-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '4 February 1930',
      caption:
        'The 1930 addition plan — a new room, sanitary rooms (חדרי השמוש) and a terrace for Nahum and Yosef Levi, Pines / Shchunat Aharon 69. Municipal licence stamp "granted on 4 Feb 1930," approved by the chairman of the Building Committee. Still owner-signed; no designer named. The firmest date in the file.',
      source: HANDASA + ' (file 01410020, Gush 6926/68)',
    },
  ],
  // 74 Beit Yosef Eliyahu Shlush, 9 Rothschild / 5 Herzl. Two Handasa files: 00080091 (Gush 7245/11)
  // holds the historic drawings 1915–1933; 00020050 (7245/13) is the modern conservation/permit file.
  // Shown: the original dated sheets, then the 2009 measured conservation survey. (Section and side
  // elevation are kept in the vault, not here, per the plans/elevations-only rule.)
  74: [
    {
      src: require('../assets/images/plans/Rothschild-9-02-principal-elevation-1924.jpg'),
      kind: 'elevation',
      year: 1924,
      date: '7 July 1924',
      caption:
        "The principal elevation and first-floor plan, bilingual (Hebrew/French), marking the existing and new parts of the family house. Signed in the title block \"Dressé par l'Ingénieur-Architecte soussigné — Jaffa le 7.7.1924, Zaky Chelouche\" — the documented hand behind the house's public face, from the same Chelouche/Shlush family. The earliest signed professional sheet in the file.",
      source: HANDASA + ' (file 00080091, Gush 7245/11)',
    },
    {
      src: require('../assets/images/plans/Rothschild-9-01-extension-plan-1915.jpg'),
      kind: 'plan',
      year: 1915,
      date: '8 February 1915',
      caption:
        'The earliest surviving sheet in the building file — a pencil extension plan inscribed "Beit Yosef Shlush," in the family\'s own hand. It proves the single-storey house already stood by early 1915 and was being enlarged, nine years before Chelouche\'s signed addition.',
      source: HANDASA + ' (file 00080091, Gush 7245/11)',
    },
    {
      src: require('../assets/images/plans/Rothschild-9-03-permit-site-plan-1933.jpg'),
      kind: 'site',
      year: 1933,
      date: '30 April 1933',
      caption:
        'The 1933 permit site plan (no. 713), titled "a building for Mr. Yosef Shlush, Rothschild 9," showing the existing footprint on the boulevard. The application was received 30 March 1933 and the permit granted a month later — the firmest municipal date in the file.',
      source: HANDASA + ' (file 00080091; permit 713)',
    },
    {
      src: require('../assets/images/plans/Rothschild-9-04-west-elevation-survey-2009.jpg'),
      kind: 'elevation',
      year: 2009,
      date: 'conservation survey, 2009',
      caption:
        "A measured elevation of the west front, to Herzl Street, from the 2009 municipal conservation documentation — the clearest full record of the building as it stands: giant-order pilasters, ornate cast-metal balcony railings, a carved central cartouche, a hipped tiled roof, and a rusticated commercial ground floor. A survey of today's building, not an original drawing.",
      source: CONSERVATION,
    },
    {
      src: require('../assets/images/plans/Rothschild-9-05-ground-plan-survey-2009.jpg'),
      kind: 'plan',
      year: 2009,
      date: 'conservation survey, 2009',
      caption:
        'The measured ground-floor plan from the 2009 conservation survey, the corner set between Rothschild Boulevard and Herzl Street — the level that, by the 1930s, held Café Carlton and the other shops. A survey of the existing building.',
      source: CONSERVATION,
    },
  ],
  // 41 Albrecht Aberle House: Steller's own sheets are not in the app. The Handasa folder 12290080 holds a 2005
  // conservation documentation file with them (viewer only, per Oren). Shown here: Oren's photograph,
  // perspective corrected (evidence of today's front), and an AI restoration of it (illustration only).
  41: [
    {
      src: require('../assets/images/plans/Oswaldo-Aranha-8-01-east-front-photo-2026-straightened.jpg'),
      kind: 'elevation',
      // year 0: a photograph, not a drawing, so it must not show as the building's "Earliest drawing".
      year: 0,
      date: 'photographed 5/12/2026',
      caption:
        "The east front as it stands today, photographed on 5 December 2026 and perspective corrected. It is scaled from the window openings measured in the 2005 conservation survey (5.39 × 4.65 m), so it reads at about 1:100 on the wall plane. The balconies, the rounded balcony and the roof pergola stand forward of that plane and keep some parallax. A record of the restored house, not of the 1930s original.",
      source: "Oren Karev's own photograph (all rights his); straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Oswaldo-Aranha-8-02-east-front-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made 5/12/2026',
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the photograph above and told to follow the 1930s photographs: it took off the planters, signs and tenant lettering and drew thin bar railings, a small-paned stair window and a low garden wall with white rail panels. It also invented things: the entrance door, the render and railing colours, the exact glazing pattern, and the towers behind. It left the modern sculpture in, and cannot show Steller's garage, which stood to the right, out of frame.",
      source: "AI illustration, Google Labs Flow (Nano Banana 2.1), from Oren Karev's photograph",
    },
  ],
  18: [
    {
      src: require('../assets/images/plans/dizengoff-square-01-averbuch-sketch-1934.jpg'),
      kind: 'plan',
      year: 1934,
      date: '1934',
      caption:
        "Genia Averbuch's winning entry in the 1934 competition for the square — the round plaza ringed by a continuous band of International-Style buildings that was actually built. The sketch she submitted.",
      source: EXHIBITION,
    },
  ],
  56: [
    {
      src: require('../assets/images/plans/Idelson-30-02-plan.jpg'),
      kind: 'plan',
      year: 0,
      date: 'undated (archive 1/1/1900)',
      caption:
        'Undated floor plan from the same building file (archive placeholder 1/1/1900); not dated on the sheet, so it may record a later state of the 1922 house.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Idelson-30-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'undated (archive 1/1/1900)',
      caption:
        'Undated elevation (archive placeholder 1/1/1900): a symmetric two-storey front with pointed-arch ground-floor windows under shuttered upper windows, the same arches the house still shows on Idelson Street.',
      source: HANDASA,
    },
  ],
  7: [
    {
      src: require('../assets/images/plans/Balfour-38-01-plan-1941.jpg'),
      kind: 'plan',
      year: 1941,
      date: '8/12/1941',
      caption:
        "Signed alteration plan of 8 Dec 1941, from the Pittman School's conversion of the villa. The original early-1920s drawings are lost, and these alteration sheets are the best surviving evidence of the plan.",
      source: HANDASA,
    },
  ],
  32: [
    {
      src: require('../assets/images/plans/Bialik-27-01-plan.jpg'),
      kind: 'plan',
      year: 0,
      date: 'undated (archive 1/1/1900)',
      caption:
        "Undated sheet (archive placeholder 1/1/1900) for adding two storeys: its plan draws the canted, rounded front bay that still fronts Bialik Square, with an earlier elevation crossed out beneath. No dated original of the 1925 building is digitised.",
      source: HANDASA,
    },
  ],
  13: [
    {
      src: require('../assets/images/plans/Shadal-5-01-plan-1958.jpg'),
      kind: 'plan',
      year: 1958,
      date: '3/3/1958',
      caption:
        "Berlin's original drawings aren't digitised; this signed 1958 sheet is the earliest clear one — a floor plan of the synagogue (the prayer hall, entrance and courtyard). A later chapter, shown for want of the first.",
      source:
        HANDASA + ' — file 00510050 (Shadal 3–5); signed plan, 3 Mar 1958.',
    },
  ],
  11: [
    {
      src: require('../assets/images/plans/Mazeh-9-01-elevation-BarOr.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'undated (conservation)',
      caption:
        "No Handasa file is digitised for the Twins House; this measured/rendered front elevation — the two mirrored wings, their colonnade and the twin towers over the central arch — is from the conservation architect's record of the 2002–03 restoration.",
      source:
        'Amnon Bar Or – Tal Gazit Architects (conservation architect), amnon-baror.co.il',
    },
  ],
  55: [
    {
      src: require('../assets/images/plans/Bialik-19-01-plan-2018.jpg'),
      kind: 'plan',
      year: 2018,
      date: '28/2/2018',
      caption:
        "Berlin's 1922 originals aren't digitised; this floor plan is from the 2018 signed conservation set (Amnon Bar Or) — the symmetric neo-classical villa with its central stair. A record of the surviving plan, not the original permit.",
      source:
        HANDASA + ' — file 00230190 (Bialik 19); signed conservation plans, 28 Feb 2018.',
    },
  ],
  65: [
    {
      src: require('../assets/images/plans/Balfour-14-01-site-historic.jpg'),
      kind: 'site',
      year: 0,
      date: 'undated (historic)',
      caption:
        "No signed drawing is digitised; the file's only historic sheets are two faint, undated \u2018unsigned plans\u2019 (the archive marks them low-quality). This one is a parcel plan on Balfour titled \u2018the Strauss Health House\u2019 — contrast-enhanced here to read at all.",
      source:
        HANDASA + ' — file 00160141 (Balfour 14); undated unsigned plan (\u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05DC\u05D0 \u05D7\u05EA\u05D5\u05DE\u05D5\u05EA), 1/1/1900 placeholder.',
    },
    {
      src: require('../assets/images/plans/Balfour-14-02-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured October 2011",
      caption:
        "The Balfour Street front in October 2011, perspective corrected: three storeys around a taller entrance bay, arched doors up a flight of steps, two arched windows on the left wing. Street trees hide parts of it. Scale unknown.",
      source: "Google Street View, October 2011, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Balfour-14-03-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "made 26/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It shows the third floor added in 1943. It invented the wall surfaces and windows hidden behind the trees, vines and air conditioners, the timber joinery and doors, the plaster colour, the planting, paving edges and sky. The sign lettering was redrawn from wording we supplied; only its last words can be read in the 2011 view.",
      source: "AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)",
    },
  ],
  52: [
    {
      src: require('../assets/images/plans/Balfour-42-02-plan-1931.jpg'),
      kind: 'plan',
      year: 1931,
      date: '6/9/1931',
      caption:
        "Signed permit-plan of 6 Sept 1931 — the building's own year, from the original permit set.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Balfour-42-01-elevation-2006.jpg'),
      kind: 'elevation',
      year: 2006,
      date: '14/8/2006',
      caption:
        "Cherner's 1931 originals aren't digitised; this elevation from the 2006 conservation-and-addition set shows his rounded-balconied base (marked \u2018no change\u2019) beneath the later Bar Orian upper floors. A record of the preserved front, not the original permit.",
      source:
        HANDASA + ' — file 00080810 (Balfour 42 / Rothschild 81); conservation elevations, 14 Aug 2006.',
    },
  ],
  62: [
    {
      src: require('../assets/images/plans/Bezalel-Yafe-7-01-site-1939.jpg'),
      kind: 'site',
      year: 1939,
      date: '10/12/1939',
      caption:
        "The original 1925 drawings aren't digitised; the oldest historic sheet is this 1939 site plan (1:250) for a soakaway pit — its title names the owner, \u2018the house of Mrs. Yocheved Oplatka, Ahad Ha\u2019am 66 corner Bezalel Yafe,\u2019 and draws the rounded-corner block on its trapezoidal plot.",
      source:
        HANDASA + ' — file 00110660 (Ahad Ha\u2019am 66 / Bezalel Yafe 7); historic site plan approved 10 Dec 1939.',
    },
    {
      src: require('../assets/images/plans/Bezalel-Yafe-7-02-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured October 2011",
      caption:
        "The Bezalel Yafe front in October 2011, perspective corrected: three storeys, polygonal bays with stepped cornices, patterned metal balcony railings below, solid box balconies above, and the arched entrance. A street tree and shrubs hide the middle. Scale unknown.",
      source: "Google Street View, October 2011, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Bezalel-Yafe-7-03-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "made 27/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It invented the wall surfaces and windows hidden behind the tree and shrubs, a louvred shutter at the windows on every floor, the timber joinery and entrance door, the plaster colour and finish, the steps, garden wall, basement openings, planting, paving and sky.",
      source: "AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)",
    },
  ],
  61: [
    {
      src: require('../assets/images/plans/Ahad-Haam-80-02-plan-1929.jpg'),
      kind: 'plan',
      year: 1929,
      date: '13/12/1929',
      caption:
        "Signed permit-plan of 13 Dec 1929 — the building's own year; the scan is a poor photocopy, but it is the earliest dated sheet on file.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-80-01-elevation-2016.jpg'),
      kind: 'elevation',
      year: 2016,
      date: '23/6/2016',
      caption:
        "Berlin's 1929 originals aren't digitised; this measured façade elevation is from the 2016–19 conservation set — the flat-roofed silicate-brick front (the sheet notes the 1933 brickwork and a 1954 addition). A record of the façade, not the original permit. Its dimension chain matches the faceted bay front on the 1929 plan, so it is not the Ahad Ha\u2019am entrance front (Atlas reading).",
      source:
        HANDASA + ' — file 00110800 (Ahad Ha\u2019am 80 / Mazeh 40); conservation elevations, 23 Jun 2016.',
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-80-03-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: 'captured October 2011',
      caption:
        "The Ahad Ha'am front in October 2011, before conservation, perspective corrected: a recessed entrance up a flight of steps between brick piers, panels of patterned brickwork over the ground-floor windows, louvred shutters, and a brick garden wall with an iron gate. Palms, trees and a sign hide much of it. Scale unknown.",
      source: 'Google Street View, October 2011, \u00a9 Google; straightened with rectify.py, no AI',
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-80-04-facade-restored-2026.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'December 2026',
      caption:
        "AI restoration (illustration only): the Ahad Ha\u2019am front with trees, signs and vegetation removed, showing the full two-storey silicate-brick composition — patterned brick piers flanking the recessed entrance, white timber louvred shutters and a low brick garden wall with iron gate. Based on the October 2011 Street View capture; details invented by the model are listed in Photo Credits.",
      source: 'Google Flow (Nano Banana 2.1), December 2026; source: Google Street View Oct 2011. AI restoration \u2014 illustration, not evidence.',
    },
  ],
  57: [
    {
      src: require('../assets/images/plans/Bialik-9-01-plan-2013.jpg'),
      kind: 'plan',
      year: 2013,
      date: '28/8/2013',
      caption:
        "Pinhas Hütt's 1928 originals aren't digitised; this upper-floor plan is from the 2013 signed conservation set — the T-shaped plan with its stair and balconies. A later chapter, shown for want of the first.",
      source:
        HANDASA + ' — file 00230090 (Gush 6913/35); signed conservation plans, 28 Aug 2013.',
    },
  ],
  67: [
    {
      src: require('../assets/images/plans/Mapu-3-01-plan-2012.jpg'),
      kind: 'plan',
      year: 2012,
      date: '24/10/2012',
      caption:
        "Shulman's original 1937 drawings aren't digitised; this upper/roof-level plan from the 2012 conservation permit is the earliest signed sheet on file — the two masses and their recessed-balcony seam legible in plan. A later chapter, shown for want of the first.",
      source:
        HANDASA + ' — file 00970030 (Gush 6968/141); signed conservation plans, 24 Oct 2012.',
    },
  ],
  66: [
    {
      src: require('../assets/images/plans/HaYarkon-52-02-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '12/11/1933',
      caption:
        'Signed permit-plan stamped 12 Nov 1933 — a later permit, about a decade after the 1922 house; the original drawings are not digitised.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/HaYarkon-52-01-elevation-2008.jpg'),
      kind: 'elevation',
      year: 2008,
      date: '29/10/2008',
      caption:
        "Beit Ussishkin's own 1922 drawings aren't digitised; this is the Allenby-Street elevation (1:100) from the conservation set — the historic two-storey masonry base and its arched windows drawn beneath the later steel-and-glass addition. A measured record of the façade, not the original permit.",
      source:
        HANDASA + ' — file 00040070 (Gush 6909/21); historic-preservation drawings, 29 Oct 2008.',
    },
    {
      src: require('../assets/images/plans/HaYarkon-52-03-street-view-2015-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: 'captured March 2015',
      caption:
        'The HaYarkon front in March 2015, perspective corrected: the stone pointed-arch entrance, the central oriel, triple pointed loggias on both wings and, behind the parapet, the 1999 glass floors. Scale unknown.',
      source: 'Google Street View, March 2015 (© Google); perspective corrected',
    },
    {
      src: require('../assets/images/plans/HaYarkon-52-04-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made 27/12/2026',
      caption:
        'AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the 2015 view. It removed the 1999 floors and invented the shopfronts, shutters, door, render colour, the zigzag parapet across the wings and the surroundings.',
      source: 'AI illustration, Google Labs Flow, from Google Street View, March 2015 (© Google)',
    },
  ],
  27: [
    {
      src: require('../assets/images/plans/Ben-Gurion-17-02-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'undated (archive 1/1/1900)',
      caption:
        "Undated permit sheet (archive placeholder 1/1/1900): a two-storey flat-roofed block with paired shuttered windows, the same window rhythm as the street face today, drawn with its ground-floor plan and a section.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Ben-Gurion-17-01-plan-1946.jpg'),
      kind: 'plan',
      year: 1946,
      date: '13/3/1946',
      caption:
        "Original not digitised. David Tobia's 1931 permit (no. 723) for the modest one-family house isn't on file; the oldest signed sheet is this 1946 expansion — a later chapter, shown for want of the first.",
      source: HANDASA,
    },
  ],
  21: [
    {
      src: require('../assets/images/plans/Nachalat-Binyamin-16-02-elevation-1935.jpg'),
      kind: 'elevation',
      year: 1935,
      date: '14/2/1935',
      caption:
        'Signed permit-elevation of 14 Feb 1935 — a later permit sheet, about a decade after the 1924 house; the original drawings are not digitised.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Nachalat-Binyamin-16-01-plan-1935.jpg'),
      kind: 'plan',
      year: 1935,
      date: '14/2/1935',
      caption:
        "Original not digitised. Ze'ev Rechter's 1924 drawings for his very first building aren't on file; the oldest signed sheet is this 1935 alteration — eleven years on, shown for want of the first.",
      source: HANDASA,
    },
  ],
  30: [
    {
      src: require('../assets/images/plans/Rothschild-23-01-plan-1978.jpg'),
      kind: 'plan',
      year: 1978,
      date: '13/4/1978',
      caption:
        "Original not digitised. Joseph Berlin's early-1920s drawings for Beit Golomb aren't on file; the oldest signed sheet is this 1978 museum-era permit — a later chapter, shown for want of the first.",
      source: HANDASA,
    },
  ],
  31: [
    {
      src: require('../assets/images/plans/Bialik-14-01-plan-1931.jpg'),
      kind: 'plan',
      year: 1931,
      date: '19/7/1931',
      caption:
        "Signed permit-plan, 19 Jul 1931 — Pinchas Bijonski's drawing for the Bialik Street house the painter Reuven Rubin would make his home and studio from 1946 (the permit dates it to 1931, a year after the usually-cited 1930).",
      source: HANDASA,
    },
  ],
  49: [
    {
      src: require('../assets/images/plans/Balfour-57-01-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '20/6/1933',
      caption:
        "Signed permit-plan, 20 Jun 1933 — the earliest of eighteen signed sheets, and the drawing that dates Karmi's building to 1933 where the municipal catalogue gave only a 1930–40 range.",
      source: HANDASA,
    },
  ],
  50: [
    {
      src: require('../assets/images/plans/Karl-Netter-9-02-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'undated (1937 or later)',
      caption:
        "Undated sheet (archive placeholder 1/1/1900; its committee stamp cites the 1937 by-law, so it is 1937 or later) for a flat on the roof, with the street elevation of the building's long front. Its title block names the architect of this addition as \u2018Eng. Y. A[?]gstein\u2019 (reading unclear: Arnstein / Ornstein / Argstein), of 42 Ahad Ha\u2019am. That is a later hand, not the unknown designer of the 1926 house.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Karl-Netter-9-01-plan-1927.jpg'),
      kind: 'plan',
      year: 1927,
      date: '1/12/1927',
      caption:
        "Signed permit-plan stamped 1 Dec 1927 — the documented entrance-stair alteration, a year after the 1926 house. Titled 'Beit Yosef Klein' and signed by the owner, not an architect: the designer stays unknown. The chamfered polygonal corner is already drawn in.",
      source: HANDASA,
    },
  ],
  1: [
    {
      src: require('../assets/images/plans/Rothschild-82-01-survey-1987.jpg'),
      kind: 'site',
      year: 1987,
      date: '1/11/1987',
      caption:
        "Original not digitised. Joseph & Ze'ev Berlin's 1932 permit drawings are not in the archive, and the secondary record (golden-lotus, project-tlv) holds photographs, not drawings — so this 1987 survey sheet is the oldest the archive keeps.",
      source: HANDASA,
    },
  ],
  2: [
    {
      src: require('../assets/images/plans/Rothschild-84-02-elevation-1933.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '30/6/1933',
      caption:
        'Signed permit-elevation of 30 June 1933 — the same permit set as the 1933 plan, so it records the house as Rechter first drew it.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Rothschild-84-01-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '30/6/1933',
      caption:
        'Floor plans from the original building permit, 1933 — the year Ze’ev Rechter lifted the block onto its pilotis.',
      source: HANDASA,
    },
  ],
  3: [
    {
      src: require('../assets/images/plans/Nachmani-20-01-plan-1940.jpg'),
      kind: 'plan',
      year: 1940,
      date: '28/6/1940',
      caption:
        "Original not digitised. Alexander Levy's 1924–25 drawings aren't on file; the oldest sheet is this 1940 wartime plan reinforcing the basement into a shelter — a later chapter, shown for want of the first.",
      source: HANDASA,
    },
  ],
  25: [
    {
      src: require('../assets/images/plans/HaCarmel-58-01-plan.jpg'),
      kind: 'site',
      year: 0,
      date: 'undated',
      caption:
        "Original not digitised. Alexander Levy's 1922 drawings aren't on file (Handasa 00030020, Gush 6918/1); the only digitised signed sheet is this undated later plan — an added mezzanine (יציע) in Mangel's butcher shop by the engineer Yaakov Shapira — which still shows the corner's site and shop layout.",
      source: HANDASA,
    },
  ],
  33: [
    {
      src: require('../assets/images/plans/Mazeh-27-02-plan-1932.jpg'),
      kind: 'plan',
      year: 1932,
      date: '28/1/1932',
      caption:
        'Signed permit-plan of 28 Jan 1932, from the same permit set as the 1932 elevation.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-27-01-elevation-1932.jpg'),
      kind: 'elevation',
      year: 1932,
      date: '28/1/1932',
      caption:
        "The front elevation from the original permit, signed 28 January 1932 — Joseph Berlin and his son Ze'ev's modern façade, its full-height glazed stairwell running up the centre (Handasa 00140270, Gush 7435/6).",
      source: HANDASA,
    },
  ],
  29: [
    {
      src: require('../assets/images/plans/Rothschild-16-03-elevation-1930.jpg'),
      kind: 'elevation',
      year: 1930,
      date: '27/3/1930',
      caption:
        "Signed permit-elevation of 27 March 1930 — Dizengoff's house at the start of its 1930s remaking, two decades after the 1910 house.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Rothschild-16-01-section-1933.jpg'),
      kind: 'section',
      year: 1933,
      date: '10/9/1933',
      caption:
        "The cross-section for the rooms added on the roof of 'the house of Mr. M. Dizengoff', signed 10 September 1933 (permit 806) — the two original floors in pencil below, the new roof room drawn in colour with its timber truss (yellow) and new columns (red). The 1933 extension made visible (Handasa 00080160).",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Rothschild-16-02-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '10/9/1933',
      caption:
        "The companion room-plan from the same 1933 permit — the new rooms inked in red over the existing house, dimensioned, the building's 76 m² footprint and block walls noted (Handasa 00080160).",
      source: HANDASA,
    },
  ],
  43: [
    {
      src: require('../assets/images/plans/HaHashmonaim-85-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: '',
      caption:
        "The south elevation to HaHashmonaim Street from the conservation survey (Mester-Gal Architects) — the wheat-stalk reliefs running in vertical bands beneath each window of the Nadlers' bank, the mission carved into the front (Handasa 00690830).",
      source: HANDASA,
    },
  ],
  47: [
    {
      src: require('../assets/images/plans/Yehuda-Halevi-131-02-plan-1925.jpg'),
      kind: 'plan',
      year: 1925,
      date: '24/11/1925',
      caption:
        "Approved plan of 24 Nov 1925, the only signed sheet on file and from the house's own 1925–26 build.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Yehuda-Halevi-131-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: '',
      caption:
        "The original Yehuda Halevi façade of the 'Common House', drawn in ink and wash at 1:100 for Ḥevrat HaBinyan HaMeshutaf — a symmetrical Art Deco front with a full-height glazed stair bay under a stepped cap, projecting balconied bays and a rusticated base (Handasa 00061310, preserved conservation copy).",
      source: HANDASA,
    },
  ],
  46: [
    {
      src: require('../assets/images/plans/Yehuda-Halevi-123-02-plan-1936.jpg'),
      kind: 'plan',
      year: 1936,
      date: '6/2/1936',
      caption:
        "Signed permit-plan of 6 Feb 1936, during the house's 1935–37 construction.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Yehuda-Halevi-123-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: '',
      caption:
        "The west elevation (חזית מערבית, 1:100), a conservation measured drawing — the curved external stair tower, the glazed central stairwell and the stacked balcony bays of Zabrodsky & Blaks's White City block (Handasa 00061230).",
      source: HANDASA,
    },
  ],
  20: [
    {
      src: require('../assets/images/plans/Zamenhof-1-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: '',
      caption:
        "The Dizengoff Square elevation (חזית כיכר דיזנגוף), scale 1:100 — a conservation measured drawing of Magidovitch's curved International-Style front, its continuous balcony bands wrapping the circle above the shopfront line (Handasa 01890010).",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Zamenhof-1-02-plan.jpg'),
      kind: 'plan',
      year: 0,
      date: '',
      caption:
        "A typical upper-floor plan (תבנית קומה א, 1:100) — the wedge-shaped hotel floor with rooms fanning around the curved square frontage, a central hall and the round stair drum (Handasa 01890010).",
      source: HANDASA,
    },
  ],
  19: [
    {
      src: require('../assets/images/plans/Idelson-29-01-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: '',
      caption:
        "The south elevation to Idelson Street (חזית דרומית — רחוב אידלסון), a measured conservation drawing of Dov Karmi's 1936 façade — the taut three-storey International-Style front with its banded windows and level datums (Handasa 01090290).",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/liebling-house-01-plan-1937.jpg'),
      kind: 'plan',
      year: 1937,
      date: '1937',
      caption:
        "The Liebling House typical floor plan, 1937 — the apartment layout of Dov Karmi's building, titled on the sheet 'Apartment building of Mr. L., Tel-Aviv'.",
      source: EXHIBITION,
    },
  ],
  38: [
    {
      src: require('../assets/images/plans/Geula-44-01-elevation-1924.jpg'),
      kind: 'elevation',
      year: 1924,
      date: '1924',
      caption:
        "The original Geula Street elevation, signed by Alexander Levy and titled 'Beit Lifshitz', scale 1:100 — the symmetric eclectic front with its crenellated parapet, corner turrets and carved frieze band (Handasa 01120440, preserved conservation copy).",
      source: HANDASA,
    },
  ],
  45: [
    {
      src: require('../assets/images/plans/Yehuda-Halevi-97-02-plan-1932.jpg'),
      kind: 'plan',
      year: 1932,
      date: '20/10/1932',
      caption:
        'Signed permit-plan stamped 20 Oct 1932, from the original permit set for the corner house on Yehuda Halevi and Mazeh, alongside the 1932 elevation.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Yehuda-Halevi-97-01-elevation-1932.jpg'),
      kind: 'elevation',
      year: 1932,
      date: '20/10/1932',
      caption:
        "The corner elevation from the original permit, stamped 20 October 1932 — Cherner's triangular stairwell rising to its full-height 'thermometer' window at the Yehuda Halevi–Mazeh junction (Handasa 00060970, Gush 7455/26).",
      source: HANDASA,
    },
  ],
  51: [
    {
      src: require('../assets/images/plans/Yehuda-Halevi-58-01-elevation-1934.jpg'),
      kind: 'elevation',
      year: 1934,
      date: '30/6/1934',
      caption:
        "The street elevation from the original permit, 1934 — Cherner's slim, ship-like modernist volume with its wrapping balconies on the three-street corner (Handasa 00060580, Gush 6936/189).",
      source: HANDASA,
    },
  ],
  22: [
    {
      src: require('../assets/images/plans/Nachmani-43-01-plan.jpg'),
      kind: 'plan',
      year: 0,
      date: 'undated',
      caption:
        "Original not digitised. Joseph Berlin's 1924 drawings for the Łódź textile works aren't on file (Handasa 00560430, Gush 6941/117); the fuller sheet is this later floor plan of the long factory hall, by the architects Barzilai & Haussmann — the earlier 1930 sheet on file is only a site plan of the plots.",
      source: HANDASA,
    },
  ],
  26: [
    {
      src: require('../assets/images/plans/Rothschild-46-01-plan-1994.jpg'),
      kind: 'plan',
      year: 1994,
      date: '14/6/1994',
      caption:
        "Original not digitised. Magidovitch's 1924 drawings aren't on file; the oldest sheet is this 1994 conservation measured-drawing set, made when the mansion was restored and tied into the Alrov Tower behind it (Handasa 00080460, Gush 7456/15).",
      source: HANDASA,
    },
  ],
  8: [
    {
      src: require('../assets/images/plans/Mazeh-16-01-elevation-1932.jpg'),
      kind: 'elevation',
      year: 1932,
      date: '9/2/1932',
      caption:
        'Front elevation, 9 Feb 1932 — David Tobia’s permit drawing for the house he built as his own home and office, a year before completion.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-16-02-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '31/3/1933',
      caption: 'Floor plan from the same permit, 1933 — the layout behind that elevation.',
      source: HANDASA,
    },
  ],
  9: [
    {
      src: require('../assets/images/plans/Allenby-46-01-plan-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '21/3/1930',
      caption:
        'Floor plan from permit 153, 21 Mar 1930 — the original drawing, matching the build year exactly.',
      source: HANDASA,
    },
  ],
  10: [
    {
      src: require('../assets/images/plans/Rothschild-83-01-plan-1929.jpg'),
      kind: 'plan',
      year: 1929,
      date: '28/2/1929',
      caption:
        "Ground-floor plan from the original permit 68, 28 Feb 1929 — the house Joseph Berlin drew for himself. The third floor came six years later, on a separate 1935 permit by his son Ze'ev.",
      source: HANDASA,
    },
  ],
  14: [
    {
      src: require('../assets/images/plans/Rothschild-64-01-plan-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '4/7/1930',
      caption:
        'Floor plan, 4 Jul 1930 — the earliest digitised sheet. The building is recorded as 1926, so this is likely a slightly later addition, or the recorded year needs rechecking (open question).',
      source: HANDASA,
    },
  ],
  15: [
    {
      src: require('../assets/images/plans/Nachmani-23-01-plan-1925.jpg'),
      kind: 'plan',
      year: 1925,
      date: '15/10/1925',
      caption:
        'Floor plan, 15 Oct 1925 — Moshe Cherner’s original, drawn the build year. The building lives on today as the Norman Hotel.',
      source: HANDASA,
    },
  ],
  34: [
    {
      src: require('../assets/images/plans/Ahad-Haam-57-01-elevation-1931.jpg'),
      kind: 'elevation',
      year: 1931,
      date: '12/2/1931',
      caption:
        "Front elevation stamped 12 February 1931, headed for Shilman at 57 Ahad Ha'am. It shows a lower house than the one standing today, with a roof room and two balconies, so it is not a drawing of the present front. The signature has not been read.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-57-02-street-view-2015-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: 'captured March 2015',
      caption:
        "The Ahad Ha'am front in March 2015, perspective corrected: a single shop window and the recessed entrance on the raised ground floor, a shuttered window band under a thin concrete shade, and a solid white upper level. Scale unknown.",
      source: 'Google Street View, March 2015, © Google; straightened with rectify.py, no AI',
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-57-03-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made 26/12/2026',
      caption:
        "AI restoration (Google Flow), an illustration, not a record. It redrew all the upper shutters as one closed pale type (in 2015 they differ in colour and the middle bay is half open), and invented the plaster surface, the wall right of the drainpipe that the road sign and neighbour hid, paving, steps, planting and sky. The glass rail on the roof is as photographed and is probably modern.",
      source: 'AI illustration, Google Labs Flow, from Google Street View, March 2015 (© Google)',
    },
  ],
  28: [
    {
      src: require('../assets/images/plans/Allenby-51-02-elevation.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'undated (archive 1/1/1900)',
      caption:
        "Undated elevation (archive placeholder 1/1/1900), titled on the sheet 'Beit HaAhim Gottgold, Allenby Street corner Sheinkin Street, Tel Aviv': the Sheinkin-side face drawn flat, with the shop ground floor, stacked balcony bands and the roof frame that the curved corner wraps today.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Allenby-51-01-plan-1931.jpg'),
      kind: 'plan',
      year: 1931,
      date: '20/2/1931',
      caption:
        "Signed permit-plan, 20 Feb 1931 — the earliest of eleven signed sheets. It sits a few years before the building's recorded 1935 date, so either the recorded year needs revisiting or this permit belongs to an earlier phase on the plot (open question).",
      source: HANDASA,
    },
  ],
  17: [
    {
      src: require('../assets/images/plans/Allenby-110-01-plan-1934.jpg'),
      kind: 'plan',
      year: 1934,
      date: '13/2/1934',
      caption:
        "The only signed sheet on file — a permit-plan of 13 Feb 1934, a few years after the Great Synagogue's 1922–26 construction, so a later alteration rather than Magidovitch's original drawing.",
      source: HANDASA,
    },
  ],
  60: [
    {
      src: require('../assets/images/plans/Raziel-15-01-street-view-2012-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured January 2012",
      caption:
        "The front in January 2012, perspective corrected: the carved stone curtain over the left doorway, a pointed-arch entrance beside it, two floors with half-round windows and a balcony glazed in later, and an attic floor under the cornice. Scale unknown. The low ruined wall to the right is not identified.",
      source: "Google Street View, January 2012, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Raziel-15-02-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "made 26/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the January 2012 view. It invented the three arched windows behind the balcony, the top-floor joinery, the railing, the timber doors, the cornice and stone trim, the rebuilt right wing and left wall, the street and the sky. It dropped the blind arches under the cornice and shows no inscription.",
      source: "AI illustration, Google Labs Flow, from Google Street View, January 2012 (© Google)",
    },
  ],
  39: [
    {
      src: require('../assets/images/plans/Sheinkin-55-01-plan-1932.jpg'),
      kind: 'plan',
      year: 1932,
      date: '28/1/1932',
      caption:
        'Signed permit-plan, 28 Jan 1932 (permit 90, plan 66) — the original \'building of the house of Mr M. A. Kahana and his wife\', which finally dates this once-undated corner. The plan author signs in Latin script; the signature is not yet legible, so the architect stays unattributed.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Sheinkin-55-01-elevation-1932.jpg'),
      kind: 'elevation',
      year: 1932,
      date: '27/12/1932',
      caption:
        "The Sheinkin-Street elevation (with section and plan) from the December 1932 sheet — the 'addition of a building to the house of Mrs. Rivka Kahana,' municipal permit 134, plan 4104.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Sheinkin-55-03-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured November 2011",
      caption:
        "The front in November 2011, perspective corrected: shops at street level, two floors of flats above them and a set-back roof level. Scale unknown. The blank corner is where the captured view ended.",
      source: "Google Street View, November 2011, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Sheinkin-55-04-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "made 24/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the 2011 view and told to follow the December 1932 elevation: two storeys, no shops, a central door up three steps. It invented the joinery and door panels, the ground-floor rolling blinds (matched to the upper ones in the 2011 view), the deep roof slab over the balconies, the shape of the roof room, the thin balcony rails, the gate, the street and the neighbouring buildings.",
      source: "AI illustration, Google Labs Flow, from Google Street View, November 2011 (© Google) and the 1932 Handasa elevation",
    },
  ],
  36: [
    {
      src: require('../assets/images/plans/Ahad-Haam-92-02-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured October 2011",
      caption:
        "The front in October 2011, perspective corrected: two balconied wings either side of a recessed centre with iron-railed balconies, white louvred shutters and a low garden wall. The top two floors are the 2010 addition. Scale unknown.",
      source: "Google Street View, October 2011, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-92-03-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made December 2026',
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the 2011 view and told to show three storeys, as before the 2010 addition. It invented the parapets, the cream colour, the door and the path. No original elevation has been seen.",
      source: 'AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)',
    },
    {
      src: require('../assets/images/plans/Ahad-Haam-92-01-plan-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '17/3/1930',
      caption:
        "Signed permit-plan, 17 Mar 1930 — the earliest sheet on file, close on the heels of Moshe Cherner's ~1928 house at 92 Ahad Ha'am.",
      source: HANDASA,
    },
  ],
  35: [
    {
      src: require('../assets/images/plans/Ahad-Haam-84-01-plan-1934.jpg'),
      kind: 'plan',
      year: 1934,
      date: '3/3/1934',
      caption:
        "Original not digitised. The earliest dated signed sheet on file is this permit-plan of 3 Mar 1934 — a decade after Joseph Berlin's 1924 house, so a later alteration. Three undated scans in the file may hold the original drawings.",
      source: HANDASA,
    },
  ],
  37: [
    {
      src: require('../assets/images/plans/Allenby-48-01-plan-1937.jpg'),
      kind: 'plan',
      year: 1937,
      date: '8/8/1937',
      caption:
        "Original not digitised. The earliest signed sheet on file is this alteration permit (no. 754, 8 Aug 1937), which draws the plot, the *existing* building (marked בנין קיים) and a small street elevation — placing the house well before it, consistent with the ~1925 date and the unsettled attribution.",
      source: HANDASA,
    },
  ],
  16: [
    {
      src: require('../assets/images/plans/Mazeh-38-01-plan-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '25/6/1933',
      caption:
        "The foundations plan (תכנית היסודות) from the June 1933 permit set: the fan-shaped footprint, its two corners turned in quarter circles, that earns the name Beit HaMenifa, 'the Fan House'. A later 1940 permit once muddied the dating; this 1933 set confirms the build.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-02-elevation-1933.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '25/6/1933',
      caption:
        "The Mazeh Street elevation from permit 1045 in the 1933 set: two storeys over a rusticated base, with a roof room. The house was built three storeys high. The third storey is in permit 1103's sheets, stamped the same day, so read this sheet as the earlier, lower scheme, not the front as built. In elevation the two cylinders read as flat blocks.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-04-section-1932.jpg'),
      kind: 'section',
      year: 1932,
      date: '22/12/1932',
      caption:
        "The first section in the file, permit 1043, stamped 22 December 1932: the stair turning up beside two storeys of flats on strip footings. It's the lower scheme. Six months later the house went up a floor higher.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-05-plan-ground-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '25/6/1933',
      caption:
        'The ground floor (קומה א), permit 1043, signed and stamped 25 June 1933, with the walls coloured in red.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-06-plan-first-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '25/6/1933',
      caption: 'The first floor (קומה ב), permit 1043, stamped 25 June 1933.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-07-plan-second-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '25/6/1933',
      caption:
        "The second floor (קומה ג), permit 1103, stamped 25 June 1933 at 1:100. This is the storey the earlier scheme didn't have. The title block names the owner as Eliyahu Brown.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-08-plan-roof-1933.jpg'),
      kind: 'plan',
      year: 1933,
      date: '25/6/1933',
      caption:
        'The roof plan with the laundry room (תכנית חדר כביסה), permit 1103, 25 June 1933. The small room on the roof is the head of the stair tower.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-09-section-1933.jpg'),
      kind: 'section',
      year: 1933,
      date: '25/6/1933',
      caption:
        "Section A–B, permit 1103, 25 June 1933: three storeys over a plinth, with the stair rising to the roof room. Floor-to-floor heights are pencilled at about 3.50 m and the roof room at 2.30 m. Those figures are read from a faint scan, so check them before modelling. The engineer's line carries a signature read as Zaki Chelouche [unclear].",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-10-elevation-ahad-haam-1933.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '25/6/1933',
      caption:
        "The Ahad Ha'am Street elevation, permit 1103, 25 June 1933, at 1:100: three storeys, balconies stacked in a strict rhythm, and the tall slot of the stair window rising to the roof room. This is the right-angled front of the house, the counterpart of the curved one on Mazeh.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-38-11-historic-photo.jpg'),
      kind: 'elevation',
      // year 0: a photograph, not a drawing, so it must not show as the building's "Earliest drawing".
      year: 0,
      date: 'undated historic photograph',
      caption:
        "The Mazeh front in an undated black-and-white photograph, reproduced in the municipality's 2002 conservation form; the street is still unpaved. Strip windows of many small panes wrap both cylinders on all three floors, ground floor included. The curved parapets are solid, a wire fence stands on a low wall, and there's nothing on the roof. Photographer unknown.",
      source: 'Historic photograph via the Tel Aviv Handasa archive, conservation form 31/01/2002 (file 00110490); photographer and date unknown',
    },
    {
      src: require('../assets/images/plans/Mazeh-38-03-mazeh-front-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: an illustration, not a drawing, so it must not show as the building's "Earliest drawing".
      year: 0,
      date: 'made 5/12/2026',
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It was made from Oren Karev's photograph of the Mazeh front, shown as the main picture, and told to follow an undated historic photograph from the municipal conservation file. It took away the roof awnings, the glazed penthouse at the corner, the parked car and most of the trees, and it kept three storeys, both cylinders and the low garden wall. It also invented things. The window frames and their colour are invented. Slatted shutters stay on the ground floor, where the historic photograph shows glazed strip windows. The left cylinder is drawn too large, the view was redrawn rather than measured, and the walls are all cream, though the conservation file records the front in three colours.",
      source: "AI illustration, Google Labs Flow (Nano Banana 2.1), from Oren Karev's photograph",
    },
  ],
  53: [
    {
      src: require('../assets/images/plans/Bialik-23-02-plan-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '18/3/1930',
      caption:
        'Signed permit-plan stamped 18 March 1930 — a later permit, some four years after the 1925–26 house; the original drawings are not digitised.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Bialik-23-01-section-1930.jpg'),
      kind: 'section',
      year: 1930,
      date: '18/3/1930',
      caption:
        "Original plan not digitised. The oldest sheet on file is this 1930 staircase section (municipal stamp 18 Mar 1930, permit 145), titled for 'the building of Mr. Shmuel Balder, Bialik 23' — apt for the house that grew: the stair of the floors added a few years after the one-storey villa. (The archive index mis-dates it 1939.)",
      source: HANDASA,
    },
  ],
  59: [
    {
      src: require('../assets/images/plans/Rambam-26-02-elevation-1931.jpg'),
      kind: 'elevation',
      year: 1931,
      date: '12/10/1931',
      caption:
        'Signed permit-elevation of 12 Oct 1931 — from the original permit set, alongside the 1931 plan.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Rambam-26-01-plan-1931.jpg'),
      kind: 'plan',
      year: 1931,
      date: '12/10/1931',
      caption:
        "The original signed permit drawing — Magidovitch's 1931 floor plan for the Nathaniel corner, its title block naming Allenby 82 / Rambam 26 and the municipal stamp reading 12 Oct 1931 (permit 895). The angular corner and the stair core read straight off the sheet.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Rambam-26-03-allenby-front-street-view-2015-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured March 2015",
      caption:
        "The Allenby front in March 2015, perspective corrected: shops below, two floors of chevron-relief balconies either side of a faceted central bay. A tree, poles and a bus hide parts of it. Scale unknown.",
      source: "Google Street View, March 2015, © Google; straightened with rectify.py, no AI",
    },
    {
      src: require('../assets/images/plans/Rambam-26-04-allenby-front-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: "made 27/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It was made from the 2015 view with the 1931 elevation as reference. It invented the shopfronts, the shutters, the plaster colour, the surfaces hidden by the tree and bus, the pavement and the sky, and it removed signs, wires, air conditioners and roof antennas.",
      source: "AI illustration, Google Labs Flow, from Google Street View, March 2015 (© Google)",
    },
  ],
  63: [
    {
      src: require('../assets/images/plans/Allenby-79-02-plan-1930.jpg'),
      kind: 'plan',
      year: 1930,
      date: '23/3/1930',
      caption:
        "Signed permit-plan of 23 March 1930 — the closing stage of the building's 1922–30 construction.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Allenby-79-01-elevation-1925.jpg'),
      kind: 'elevation',
      year: 1925,
      date: '16/12/1925',
      caption:
        "The original 1925 façade — titled 'the house of Mr. S. David,' signed off under permit 1059. Tabachnik's Jewish-Jugendstil front: a crenellated parapet, arched windows on twisted colonettes, an Art-Nouveau entrance.",
      source: HANDASA,
    },
  ],
  70: [
    {
      src: require('../assets/images/plans/70-balfour-4-elevation-reconstructed-1922.jpg'),
      kind: 'elevation',
      year: 1922,
      date: '1922 (reconstructed 2021)',
      caption:
        "No original drawing of Beit Alfes was ever filed. This is the conservation team's reconstruction of the 1922 street elevation — the symmetrical Eclectic front with its pointed-arch loggias, central arched entrance and crenellated parapet — read back from the standing building, a 1934 alteration permit and historic photographs (Shifman / RixArc documentation file, 2021).",
      source: 'Tel Aviv municipal conservation documentation file (Anna Shifman / Hadas Riks, RixArc, June 2021); building file, Handasa engineering archive',
    },
  ],
  64: [
    {
      src: require('../assets/images/plans/Melchett-3-02-elevation-1932.jpg'),
      kind: 'elevation',
      year: 1932,
      date: '31/7/1932',
      caption:
        "Signed permit-elevation (with plan) of 31 July 1932, titled as the Mazeh Street front: two storeys, hooded windows and solid balcony parapets — the north wing's original permit set.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Melchett-3-01-plan-1932.jpg'),
      kind: 'plan',
      year: 1932,
      date: '31/7/1932',
      caption:
        "The 1932 permit sheet for 'the house of Mr. Israel Kimball' at the Mazeh–Melchett corner — floor plan, section and site plan (plan 1929, approved 31 July 1932).",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Melchett-3-03-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: 'captured October 2011',
      caption:
        "The Mazeh front in October 2011, before conservation, perspective corrected: three storeys, the corner porches glazed in, hooded windows in the middle bay and pipe rails on the balconies. Shrubs hide part of the ground floor. Scale unknown.",
      source: 'Google Street View, October 2011 (© Google); perspective corrected',
    },
    {
      src: require('../assets/images/plans/Melchett-3-04-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made 27/12/2026',
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the 2011 view. It opened the glazed porches and invented the shutters, doors, plaster colour, rails, hidden surfaces, garden wall, pavement and sky. The 1932 permit drawing shows two storeys with solid parapets and no rails.",
      source: 'AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)',
    },
  ],
  73: [
    {
      src: require('../assets/images/plans/Hashmonaim-72-03-elevation-1933.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '26/12/1933',
      caption:
        "The front as first permitted: two storeys, window bands either side of a stair window of small square panes, and balconies with pipe rails to the right. Signed for the owners by Miriam Knoll (Handasa 00690720, permit 571). The scan is very faint; contrast raised.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Hashmonaim-72-04-elevation-1935.jpg'),
      kind: 'elevation',
      year: 1935,
      date: '23/9/1935',
      caption:
        "The addition of a third floor, 1:100, for Menahem and Miriam Knoll, signed by the designer Zvi Sapozhnikov. The sheet itself is dated 11 November 1933; it is filed with permit 1599 of 1935 (Handasa 00690720, Gush 7440/10). The stair window is drawn flat, not as the bowed glass bay standing today.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Hashmonaim-72-01-street-view-2015-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured March 2015",
      caption:
        "The front before conservation, March 2015: enclosed balconies on the right, window bars and cracked render. Perspective corrected without AI; parts of the sky and a patch of garden wall at the edge are filled in. Scale unknown.",
      source: "Google Street View, March 2015, © Google",
    },
    {
      src: require('../assets/images/plans/Hashmonaim-72-02-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: "made 27/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It invented the render colour, one matching shutter type, the door, the repaired garden wall, the pavement, sky, trees and neighbouring buildings, and took the open balconies with solid fronts from the conserved building (the 1930s drawing shows pipe rails). Removed: road sign, trees, wires, pipes, window bars and notice.",
      source: "AI illustration, Google Labs Flow, from Google Street View, March 2015 (© Google)",
    },
  ],
  71: [
    {
      src: require('../assets/images/plans/Mazeh-49-01-elevation-1931.jpg'),
      kind: 'elevation',
      year: 1931,
      date: '19/11/1931',
      caption:
        "The two elevations from the original permit, approved 19 November 1931 — a single flat-roofed storey with horizontal windows and an outside stair, for Shaul and Hana Fried on plot 6 of Lev Tel Aviv. Signed as author of the plans by the engineer Alexander Olitzky (Handasa 00060990, Gush 6936/101, permit 1004, plan 1057).",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-49-02-plan-1931.jpg'),
      kind: 'plan',
      year: 1931,
      date: '19/11/1931',
      caption:
        'The floor plan from the same permit set: four rooms, a kitchen and a bathroom on one floor, with the outline of the house set on its corner plot below. Approved 19 November 1931.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-49-03-elevation-1933-feb.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '22/2/1933',
      caption:
        "Fifteen months on, the house doubles: Olitzky's elevation for permit 326 (22 February 1933) sets a second storey of four rooms on the first, its horizontal windows running past a vertical stair window. Signed by Shaul and Hana Fried as owners.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-49-04-elevation-1933-jun.jpg'),
      kind: 'elevation',
      year: 1933,
      date: '16/6/1933',
      caption:
        'Permit 1041 (June 1933) adds the third storey: the elevation now reads as a small apartment house, three floors of windows either side of the stair. Engineer A. Olitzky.',
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-49-05-elevation-1935.jpg'),
      kind: 'elevation',
      year: 1935,
      date: '1/3/1935',
      caption:
        "The finished block as drawn for permit 285, stamped 1 March 1935: cantilevered balconies banded across each floor and curving round the corner, the stair marked by a full-height strip window. Title: “House of Mr Shaul and Mrs Hana Fried, Mazeh corner Yehuda Halevi, Lev Tel Aviv B, plot 6”; engineer A. Olitzky.",
      source: HANDASA,
    },
    {
      src: require('../assets/images/plans/Mazeh-49-06-street-view-2011-straightened.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: 'captured October 2011',
      caption:
        "The Mazeh front in October 2011, before conservation, perspective corrected: shops below, two floors of balconies with green louvred shutters, and the stair tower with small square windows where the 1935 drawing shows one tall strip window. A street tree hides part of it. Scale unknown.",
      source: 'Google Street View, October 2011, © Google; straightened with rectify.py, no AI',
    },
    {
      src: require('../assets/images/plans/Mazeh-49-07-ai-restoration.jpg'),
      kind: 'elevation',
      year: 0,
      date: 'made 27/12/2026',
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. Made from the 2011 view; the tall stair window follows the 1935 permit elevation. It invented the shopfronts, awnings, the separate door at the foot of the tower, the plaster colour, hidden surfaces, the pavement and the sky, and removed the tree, vehicles, wires and roof fencing.",
      source: 'AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)',
    },
  ],
  69: [
    {
      src: require('../assets/images/plans/Allenby-39-01-street-view-2011.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "captured October 2011",
      caption:
        "The rounded corner in October 2011: a single storey with curved shopfront, high ribbon windows and a dark curved roof edge, partly behind a tree. Not rectified (curved front). Scale unknown.",
      source: "Google Street View, October 2011, © Google",
    },
    {
      src: require('../assets/images/plans/Allenby-39-02-ai-restoration.jpg'),
      kind: 'elevation',
      // year 0: not a period drawing, so it must not show as the building's earliest drawing.
      year: 0,
      date: "made 27/12/2026",
      caption:
        "AI restoration (Google Flow), an illustration of how the front may have looked, not a record. It invented the cream roof slab and canopy, the roof-terrace pipe railing, white blinds in the windows, black render, the surfaces and glazing hidden behind the tree and signs, the neighbouring buildings, pavement and sky. Removed: tree, poles, traffic light, signs, bollards, people, vehicles, awning and shop lettering.",
      source: "AI illustration, Google Labs Flow, from Google Street View, October 2011 (© Google)",
    },
  ],
};

/** Archival drawings for this building, in chronological order (empty if none held). */
export function plansForBuilding(id: number): Plan[] {
  return plansFor[id] ?? [];
}
