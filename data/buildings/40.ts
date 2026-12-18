import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 40,
  name: 'Roland Neef House',
  architect: 'Hugo Wennagel',
  year: '1930s',
  style: 'International Style',
  styleNote: 'Late Sarona → International',
  address: 'Oswaldo Aranha 14 (Sarona)',
  geo: 'Oswaldo Aranha 14, Sarona, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0726, lng: 34.78655 },
  image: IMG,
  whyItMatters:
    "It matters as the International Style reaching a Templer colony — modernism arriving in Sarona not as a clean break but as the colony's own late transformation. Development, not rupture.",
  timeline: [
    { year: '1871 on', note: 'Part of Sarona, the German Templer colony founded north of Jaffa in 1871.' },
    { year: '1930s', note: "Built as Sarona's late turn to the International Style, before the 1941 deportation. Credited to the Templer architect Hugo Wennagel — son of the Sarona builder Joseph Wennagel, and trained at the Bauhochschule in Lemgo alongside Fritz Steller. One tour-history source ties the house instead to the older Wennagel/Vennagel building dynasty, so the individual and the exact year are still being corroborated." },
    { year: 'WWII', note: 'The Templers, as enemy nationals, are interned and later deported; the colony empties.' },
    { year: 'post-1948', note: 'The colony house passes to the Israeli state as part of the government/military “Kirya” precinct, before Sarona’s 2003–2014 restoration into a public quarter.' },
  ],
  thread: 'When the International Style reached a Templer colony — and a colony house became a state office.',
};

export default record;
