import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 42,
  name: 'Eugene Steller House',
  architect: 'Fritz Steller',
  year: 'Late 1930s',
  style: 'International Style',
  styleNote: 'Late Sarona → International',
  address: 'Oswaldo Aranha 18 (Sarona)',
  geo: 'Oswaldo Aranha 18, Sarona, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.0728, lng: 34.7867 },
  image: IMG,
  whyItMatters:
    "It matters as the International Style at its most domestic in Sarona — not a statement building but a family's own house taking up the new language, the colony's modern turn measured at the scale of a single household.",
  timeline: [
    { year: '1871 on', note: 'Part of the Sarona Templer colony (founded 1871), built in the Württemberg tradition the settlers brought from home.' },
    { year: 'Late 1930s', note: "Built to a design by the Templer architect Fritz Steller (attributed in the study Templer Settlement in Palestine, an Architectural Investigation) at domestic scale as Sarona takes up the International Style house by house — among the colony's last German houses before 1941." },
    { year: '1942', note: 'The Steller family is interned during the war — the house a record of displacement.' },
    { year: '2003–2014', note: 'The colony precinct, used for decades as government offices, is restored as the Sarona quarter.' },
  ],
  thread: "The International Style at house scale — and a family's 1942 displacement.",
};

export default record;
