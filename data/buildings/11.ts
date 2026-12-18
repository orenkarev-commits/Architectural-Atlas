import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 11,
  name: "Beit HaTe'omim",
  architect: 'Joseph Berlin',
  year: '1922–27',
  style: 'Eclectic',
  styleNote: 'The Twins House',
  address: '7–9 Mazeh Street',
  geo: '9 Mazeh Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.067303, lng: 34.77236 },
  image: IMG,
  whyItMatters:
    "It matters as the origin of Berlin's brick idiom — the first outing of the bare silicate brick he would later leave fully exposed, here still wearing classical clothes. The experiment before Beit Mann.",
  materials:
    "Exposed silicate brick — the material Berlin would later leave bare at Beit Mann — here dressed as a Greek temple: an arched colonnade with carved capitals running across two mirrored wings. Engineered with Richard Pasovsky, his partner until 1929.",
  timeline: [
    { year: '1922–27', note: "Berlin and the engineer Richard Pasovsky build the first twin house in the city — two identical neo-classical wings, registered to Berlin's relative Moshe Saltzovsky; Berlin himself, his sculptor wife Miriam and their three children live at Mazeh 7, the Saltzovskys at Mazeh 9." },
    { year: '1999', note: "Restored (Amnon Bar-Or) and the twins separated — Mazeh 7 becomes an art gallery, Mazeh 9 the city's youth house (Mazeh 9)." },
  ],
  thread: 'The same brick as Beit Mann, eight years earlier — wearing classical clothes.',
};

export default record;
