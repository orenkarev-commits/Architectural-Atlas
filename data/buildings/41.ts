import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 41,
  name: 'Albrecht Aberle House',
  architect: 'Fritz Steller',
  year: 'Late 1930s',
  style: 'International Style',
  styleNote: 'Late Sarona → International',
  address: 'Oswaldo Aranha 8 (Sarona)',
  geo: 'Oswaldo Aranha 8, Sarona, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07235, lng: 34.78635 },
  image: IMG,
  whyItMatters:
    "It matters because here the construction is the architecture — the structural frame, not applied ornament, carries the entire statement. The clearest of the Sarona houses at showing modern structure doing the design work.",
  materials:
    "A reinforced-concrete frame (per the municipal plaque) carrying a single long horizontal balconied front. As built, the east front ran 14.43 m, with a 2.89 m garage beside it. It rose two storeys to a roof terrace at +7.65 m under a concrete pergola frame. On the left were stacked corner balconies with light bar railings, and four shuttered timber windows sat in a plain rendered wall (openings 1.99 m wide, 1.29 m high; sills at +0.82 and +4.18). A rounded balcony stood over the entrance, and a full-height stair window was glazed in a fine grid of small panes (east elevation, original state, 1:100, sheet 74 = p. 78; existing state, sheet 64 = p. 67, which marks the four windows as original timber windows). A low garden wall of piers with rail panels ran along the street (1939 photographs, pp. 5–6). A third floor under a hipped tile roof, rising to +10.57 m, was added later and has since been removed. Source: the 2005 conservation documentation file in Handasa building file 12290080.",
  timeline: [
    { year: '1871 on', note: 'Part of the Sarona Templer colony (founded 1871).' },
    { year: 'Late 1930s', note: "Built to a design by the Templer architect Fritz Steller (attributed in the study Templer Settlement in Palestine, an Architectural Investigation, and in the 2005 conservation survey, Handasa file 12290080, pp. 2 and 29) on a reinforced-concrete frame carrying one long horizontal balconied front — among the last German houses raised in Sarona before the 1941 deportation. Steller's perspective of it is titled \"Wohnhaus Konsul 'Aberle'\" (reproduced in the same file, p. 32, with his ground-floor plan, p. 35: living and dining rooms, kitchen, winter garden, garage and terrace)." },
    { year: '1939', note: 'Photographed complete: two storeys under a roof terrace with a concrete pergola frame, a rounded balcony, a tall small-paned stair window, and a low garden wall with rail panels between piers (photographs from the north-east and south-east in the 2005 conservation survey, Handasa file 12290080, pp. 5–6; earlier 1930s views of the east front, p. 33).' },
    { year: 'WWII → post-1948', note: 'With the Templers interned and gone, the house becomes a state office in the Kirya precinct.' },
    { year: 'by 2001', note: 'A third floor under a hipped tile roof has been added (2001 photographs, file 12290080, pp. 5–6; measured in the 2005 survey to +10.57 m, p. 67). Google Street View still shows it in October 2011.' },
    { year: '2005', note: 'A conservation documentation file records the house (Handasa building file 12290080, 128 pp.): its history, its architect, photographs from 1939 and 2001, and measured 1:100 drawings of the existing state (sheets 56–67) and the original state (sheets 68–79).' },
    { year: 'after 2011', note: 'Since restored, with glass towers now rising around it. The added floor is gone, and the house shows its two storeys and pergola roof terrace again. The year of the removal has not yet been read off a permit.' },
  ],
  thread: 'The concrete frame that turned a colony home into one long horizontal front.',
};

export default record;
