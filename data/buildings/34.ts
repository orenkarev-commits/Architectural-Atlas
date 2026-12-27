import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 34,
  name: 'Shilman House',
  architect: 'Genia Averbuch',
  year: '1933–34',
  style: 'International Style',
  styleNote: 'Urban villa with a pharmacy — Averbuch before Dizengoff Square',
  address: "57 Ahad Ha'am Street",
  geo: "57 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.067249, lng: 34.77672 },
  image: IMG,
  whyItMatters:
    "It matters as an early answer to a question the growing city kept asking — how to house several families without surrendering the individuality of a villa. Its dwellings keep their own expressed volumes instead of dissolving into a uniform block.",
  materials:
    'A rendered front of plain cubic and rectangular volumes, the massing set by the building’s own subdivision — the outside reading the inside.',
  timeline: [
    { year: '1931', note: "A front elevation for Shilman at Ahad Ha'am 57 is stamped 12 February. It shows a lower house with a roof room and two balconies, unlike the front standing today." },
    { year: '1933–34', note: 'Genia Averbuch — with Shlomo Ginzburg, her husband and partner — builds the house as a hybrid urban villa: several apartments over a street-facing pharmacy, the stepped volumes expressing the flats within.' },
    { year: '1930s–40s', note: 'Apartments and the pharmacy share one modern block — domestic and commercial life together, the year before Averbuch won Dizengoff Square.' },
    { year: '1960', note: "A 'Shilman' is still listed at Ahad Ha'am 57 in the city telephone directory; a second-floor balcony is added under permit 465." },
    { year: '1991', note: 'The building is architecturally documented — a record of its surviving façade and massing.' },
    { year: '2004', note: 'A conservation-and-renovation permit is filed.' },
    { year: '2011–15', note: "Street View shows the front renovated between October 2011 and March 2015: repainted white and the garden wall rebuilt with planting beds." },
  ],
  thread: 'The plan made visible, in plain volumes.',
};

export default record;
