/**
 * Field guide: "Reading the front". Numbered pins on a building's photo, elevation or plan,
 * each naming one feature and what it shows. Written with the architectural-knowledge reading
 * method: what is drawn or visible, never inferred from style. Mirror every entry to the vault
 * (Buildings/<id> …, section "Reading the front").
 *
 * `on` picks the picture: 'photo' (the building's main image), or 'elevation' / 'plan' (the first
 * archive sheet of that kind in plans.ts). x and y are percentages of that picture.
 */
export type FieldGuidePin = { x: number; y: number; term: string; note: string };
/** `ratio` is the picture's width / height, so the pins land on the right spot at any screen width. */
export type FieldGuide = { on: 'photo' | 'elevation' | 'plan'; ratio: number; caption: string; pins: FieldGuidePin[] };

export const fieldGuides: Partial<Record<number, FieldGuide[]>> = {
  75: [
    {
      on: 'photo',
      ratio: 1211 / 908,
      caption: 'Reading the Degania Street side from the 2019 street photograph (visible fabric only; before the reconstruction)',
      pins: [
        { x: 40, y: 33, term: 'Pitched tile roof', note: 'A low pitched roof in red Marseille tiles over the single storey — early-neighbourhood vernacular, not a White City flat roof.' },
        { x: 62, y: 55, term: 'Plastered masonry wall', note: 'The plastered side wall on Degania Street. The 1934 file replaced the house\u2019s existing wooden service rooms with built water-closets.' },
        { x: 53, y: 60, term: 'Louvred vent', note: 'A louvred vent let into the wall (2019). Read as a later opening; the older timber multi-pane sash windows survive on the Pines frontage.' },
        { x: 14, y: 46, term: 'The quarter beyond', note: 'Low houses running down Degania Street — the fabric of Machaneh Yosef / Shabazi, beside Neve Tzedek.' },
      ],
    },
  ],
  47: [
    {
      on: 'elevation',
      ratio: 1855 / 1210,
      caption: 'The original elevation (Handasa 00061310) against the front today',
      pins: [
        { x: 49, y: 28, term: 'Stair column', note: 'Glazed full height in the drawing, under a stepped cap. Today it has one small shuttered window per landing (Street View, 2011–22).' },
        { x: 14, y: 45, term: 'Projecting bays', note: 'Balconied bays with finned fronts on every floor, as drawn and as built.' },
        { x: 49, y: 84, term: 'Entrance', note: 'A double door between finials in the drawing. Today the entrance sits about six steps up, behind a stone garden wall.' },
        { x: 86, y: 72, term: 'End bays', note: 'Windows in the drawing; shopfronts there today.' },
      ],
    },
  ],
  73: [
    {
      on: 'photo',
      ratio: 1152 / 1536,
      caption: 'Reading the front of HaHashmonaim 72 from the street photograph (visible fabric only)',
      pins: [
        { x: 50, y: 30, term: 'Glazed stairwell', note: 'A tall, narrow strip of glazing lighting the stair the full height of the front — a thermometer window, the signature move of the White City stairwell façade.' },
        { x: 50, y: 48, term: 'Rounded surrounds', note: 'The glazed strip is crossed by stacked, projecting rounded bands — a streamlined, nautical reading of the stairwell mullions. Read as plastered concrete; construction unconfirmed.' },
        { x: 50, y: 69, term: 'Streamlined canopy', note: 'A curved cantilevered canopy over the entrance, carrying the rounded language of the stairwell down to the door.' },
        { x: 50, y: 82, term: 'Raised entrance', note: 'The door sits a short flight of steps up, above a semi-basement, behind a low garden wall and hedge.' },
        { x: 16, y: 44, term: 'Window bands & shutters', note: 'Long horizontal windows with external metal roller shutters (trisim), set in raised plaster surrounds.' },
        { x: 72, y: 12, term: 'Flat roof & roof garden', note: 'A flat roof carrying a planted roof terrace — the top of the volume reads as an outdoor room.' },
      ],
    },
  ],
};

export function fieldGuideFor(id: number): FieldGuide[] {
  return fieldGuides[id] ?? [];
}
