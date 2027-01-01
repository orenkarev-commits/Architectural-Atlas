import type { ImageSourcePropType } from 'react-native';

/**
 * Picture depth, keyed by building id — the period photographs, etchings, engravings,
 * historic maps and aerials, postcards, and modern Street View / Google 3D reference
 * that give a building's page a sense of how it has been seen over time.
 *
 * This mirrors the London Atlas `pictures[]` pattern (see
 * `~/Claude/london-atlas/data/buildings/*.json`). It lives on the BUILDING side of the
 * Atlas, alongside — never instead of — the archival drawings in `data/plans.ts`
 * (plans and elevations), which keep their own viewer. Pictures are the *imagery*;
 * plans are the *drawings*.
 *
 * Metro needs static `require()`s, so every file is listed explicitly. Assets live
 * under `assets/images/pictures/`, named address-first and dated, matching the vault's
 * `App/Photo Credits` register.
 *
 * Curation rule: each picture is sourced and dated, or marked unknown — never inferred
 * (standing rule: never assume building facts). `rights` records the licence/credit the
 * image carries; `checked` is the ISO date a human last verified the file and its
 * provenance. Street View and AI/model reference are shown as reference, never as a
 * period record, and their captions say so.
 *
 * SEEDING NOTE (2027-01-01): this file is seeded with the straightened Street View
 * captures that already exist in the repo, for three corner buildings whose pages
 * currently fall back to the placeholder hero. They prove the gallery renders. Real
 * period imagery — 1930s photographs, postcards of the cafés and corners, municipal
 * aerials, press cuttings — is still to be backfilled per building; each seeded entry
 * is followed by a `// BACKFILL:` note listing what to hunt.
 */

export type PictureKind =
  | 'photo'
  | 'etching'
  | 'engraving'
  | 'drawing'
  | 'map'
  | 'aerial'
  | 'postcard'
  | 'streetview'
  | 'model3d';

export interface Picture {
  src: ImageSourcePropType;
  kind: PictureKind;
  /** One line: what the image shows, and (for reference imagery) that it is not a period record. */
  caption: string;
  /** The image's own date, as read off it or its source (e.g. 'October 2011', 'c. 1935'). */
  date: string;
  /** Provenance — archive, collection, publication, or capture. */
  source: string;
  /** Licence / credit the image carries (see the vault's `App/Photo Credits`). */
  rights: string;
  /** ISO date a human last verified the file and its provenance. */
  checked: string;
}

const STREETVIEW_RIGHTS = '© Google — reference use, personal project (see App/Photo Credits)';

export const picturesFor: Partial<Record<number, Picture[]>> = {
  // 75 — Degania 19 / Pines 9, Neve Tzedek (Machaneh Yosef). No period photographs were found
  // (NLI, municipal conservation file and press searched, none located — the plot has no famous
  // name). Depth here is the 1934 archival drawing and a 2019 street capture made before the
  // reconstruction, when the low original house still stood.
  75: [
    {
      src: require('../assets/images/pictures/degania-19-plan-1934.jpg'),
      kind: 'drawing',
      caption:
        'The 1934 sanitary plan — a site plan of the corner plot and sections of the new water-closets, replacing the house\u2019s existing wooden service rooms. The oldest surviving drawing of the building; it names no architect.',
      date: '20 June 1934',
      source: 'Tel Aviv Handasa engineering archive (file 01390190)',
      rights: 'Tel Aviv-Yafo municipal archive — reference use, personal project (see App/Photo Credits)',
      checked: '2027-01-01',
    },
    {
      src: require('../assets/images/pictures/degania-19-streetview-2019.jpg'),
      kind: 'streetview',
      caption:
        'The Degania Street side in February 2019, before the reconstruction: a low, single-storey house with plastered walls, a pitched Marseille-tile roof and timber multi-pane sash windows. Modern reference, not a period record; the wall is seen at an angle, not straightened.',
      date: 'February 2019',
      source: 'Google Street View, February 2019',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
  ],
  79: [
    {
      src: require('../assets/images/pictures/Pines-10-streetview-2019.jpg'),
      kind: 'streetview',
      caption:
        'The Degania 22 / Pines 10 corner in February 2019 — a two-storey Eclectic house on the chamfered corner, its twin red-tiled gables and round-arched first-floor window above the "she-ra" shopfront at no. 10, balconies to both streets and a later rooftop addition behind. Reference for the building as it stands, not a period record.',
      date: 'February 2019',
      source: 'Google Street View, Feb 2019 (capture cropped, no AI)',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
    // BACKFILL (period depth): a 1930s–40s photograph of the Degania–Pines corner; a Survey
    // of Palestine sheet / 1918–1945 air view cropped to Gush 6926; any municipal
    // conservation-file photo; family/owner photos. The original Handasa permit (pre-1989,
    // not digitised) would also date and name the house — see data/plans.ts.
  ],
  78: [
    {
      src: require('../assets/images/pictures/pines-2-streetview-2019.jpg'),
      kind: 'streetview',
      caption:
        'Beit Levi on the Pines / Metula corner, February 2019 — the surviving single-storey house under its red clay-tiled hipped roof, the blue "פינס 2" street sign at the gate. Reference for the building as it stands, not a period record.',
      date: 'February 2019',
      source: 'Google Street View, Feb 2019 (capture cropped, no AI)',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
    // BACKFILL: 1930s/40s photograph of the Shchunat Aharon corner; Survey of Palestine
    // aerial over Gush 6926; any municipal conservation-file photo; family/owner photos.
  ],
  // 77 — Beit Margalit, Yehuda Halevi 11 / Heichal HaTalmud 6, Neve Tzedek. Two verified
  // modern photographs of this exact corner villa (file-named for the address by the
  // source). A genuine PERIOD record (1930s–40s) is still to be backfilled.
  77: [
    {
      src: require('../assets/images/pictures/Yehuda-Halevi-11-01-photo-2022-top.jpg'),
      kind: 'photo',
      caption:
        'The Yehuda Halevi front in 2022 — tall arched ground-floor windows, a first-floor balcony on slender round columns over a recessed entrance loggia, a looping wrought-iron railing and a crenellated parapet. A modern photograph of the building as it stands, not a period record.',
      date: 'June 2022',
      source: 'Hagai Lahav / golden-lotus.co.il',
      rights: 'golden-lotus.co.il — credited reference use, personal project (see App/Photo Credits)',
      checked: '2027-01-01',
    },
    {
      src: require('../assets/images/pictures/Yehuda-Halevi-11-02-photo-2022-side.jpg'),
      kind: 'photo',
      caption:
        'The corner from above in 2022 — the red-tiled hipped roof behind the balustraded parapet with its raised segmental gable, and the ashlar garden wall wrapping the Heichal HaTalmud side. Modern reference, not a period record.',
      date: 'June 2022',
      source: 'Hagai Lahav / golden-lotus.co.il',
      rights: 'golden-lotus.co.il — credited reference use, personal project (see App/Photo Credits)',
      checked: '2027-01-01',
    },
    // BACKFILL (period depth): a 1930s–40s photograph of the house in family use (NLI photo
    //   collection; Tel Aviv-Yafo municipal conservation file; the Margalit/Freud families);
    //   press cuttings of the 1960s Tnuva offices or the 1990s "Graffiti" pub; the 1918/1930s
    //   air views and a Survey of Palestine sheet cropped to the Neve Tzedek edge; the signed
    //   Handasa permit/plan sheets once the building file is pulled (see data/plans.ts).
    //   None beyond the two 2022 photographs was found with verified rights in this session.
  ],

  // 76 — Rokach House, 36 Shimon Rokach St, Neve Tzedek (built 1887; dome 1891). The
  // Neve Tzedek founder's house, now a museum. Real CC BY 2.5 photographs of the
  // building as it stands today; a genuine PERIOD record is still to be backfilled.
  76: [
    {
      src: require('../assets/images/pictures/shimon-rokach-36-beit-rokach-exterior-2025.jpg'),
      kind: 'photo',
      caption:
        "The restored house from the street in 2025 — the 1887 lower storey and the 1891 upper floor with its gilded copper dome. A modern photograph of the building as it stands, not a period record.",
      date: '9 December 2025',
      source: 'Israel Parker / PikiWiki Israel, via Wikimedia Commons',
      rights: 'CC BY 2.5 — Israel Parker (PikiWiki Israel)',
      checked: '2027-01-01',
    },
    {
      src: require('../assets/images/pictures/shimon-rokach-36-beit-rokach-dome-2025.jpg'),
      kind: 'photo',
      caption:
        "The gilded copper dome of 1891 close up — the one flourish of fashion on the founder's otherwise plain house. Modern reference, not a period record.",
      date: '9 December 2025',
      source: 'Israel Parker / PikiWiki Israel, via Wikimedia Commons',
      rights: 'CC BY 2.5 — Israel Parker (PikiWiki Israel)',
      checked: '2027-01-01',
    },
    {
      src: require('../assets/images/pictures/shimon-rokach-36-beit-rokach-courtyard-2025.jpg'),
      kind: 'photo',
      caption:
        "The courtyard in 2025, now set with Lea Majaro-Mintz's sculpture — the yard where, in the 1887 house, the kitchen and privies stood outside the walls. Modern reference.",
      date: '9 December 2025',
      source: 'Israel Parker / PikiWiki Israel, via Wikimedia Commons',
      rights: 'CC BY 2.5 — Israel Parker (PikiWiki Israel)',
      checked: '2027-01-01',
    },
    // BACKFILL (period depth — strong record expected for a pre-1909 founder's house):
    //  · a genuine 1890s–1930s photograph showing the copper dome (NLI photo collection;
    //    Tel Aviv-Yafo municipal archive; the "Tziyonei Derech" / national photo collection);
    //  · postcards of Neve Tzedek's early streets and the house;
    //  · the B'nai B'rith nursery/library period (1920s–30s) press photos;
    //  · Survey of Palestine sheet / 1918 & 1930s air views cropped to the Neve Tzedek edge;
    //  · a pre-1982 "before restoration" photograph of the derelict house.
    // None was found freely downloadable with verified rights in this session; add on sighting.
  ],

  // 69 — Beit Mintz, 2 Bialik / 39 Allenby (Chaim Kris, 1932). The ship's-prow café corner.
  69: [
    {
      src: require('../assets/images/pictures/bialik-2-streetview-2011.jpg'),
      kind: 'streetview',
      caption:
        'The rounded corner in October 2011 — a single storey with its curved shopfront, high ribbon windows and dark curved roof edge, partly behind a street tree. Modern reference, not a period record; the curved front is unrectified.',
      date: 'October 2011',
      source: 'Google Street View, October 2011',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
    // BACKFILL: 1930s photographs of the café in use (Café Kassit / the corner as public room);
    // postcards of Allenby × Bialik; the roof-terrace as open-air social room; press cuttings.
  ],

  // 61 — Beit Ravnitzki, 80 Ahad Ha'am / 40 Mazeh. Placeholder hero today.
  61: [
    {
      src: require('../assets/images/pictures/ahad-haam-80-streetview-2011.jpg'),
      kind: 'streetview',
      caption:
        'The Ahad Ha\'am front in 2011, straightened to the façade plane — reference for the building as it stands, not a period record.',
      date: '2011',
      source: 'Google Street View, 2011 (straightened with rectify.py, no AI)',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
    // BACKFILL: original 1930s photograph; any municipal conservation photography; aerial of the Mazeh corner.
  ],

  // 62 — Beit Oplatka, 7 Bezalel Yafe / 66 Ahad Ha'am. Placeholder hero today.
  62: [
    {
      src: require('../assets/images/pictures/bezalel-yafe-7-streetview-2011.jpg'),
      kind: 'streetview',
      caption:
        'The Bezalel Yafe front in 2011, straightened to the façade plane — reference for the building as it stands, not a period record.',
      date: '2011',
      source: 'Google Street View, 2011 (straightened with rectify.py, no AI)',
      rights: STREETVIEW_RIGHTS,
      checked: '2027-01-01',
    },
    // BACKFILL: original photograph; postcard of the corner; municipal aerial.
  ],
};

const KIND_ORDER: Record<PictureKind, number> = {
  // Earliest ways of seeing first; modern reference last.
  engraving: 0,
  etching: 1,
  drawing: 2,
  map: 3,
  photo: 4,
  postcard: 5,
  aerial: 6,
  streetview: 7,
  model3d: 8,
};

/** Pictures for this building, oldest way-of-seeing first (empty if none held). */
export function picturesForBuilding(id: number): Picture[] {
  const list = picturesFor[id];
  if (!list) return [];
  return [...list].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
}
