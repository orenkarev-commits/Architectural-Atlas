import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 57,
  name: 'Beit Gross',
  architect: 'Pinhas Hütt',
  year: 1928,
  style: 'Eclectic',
  styleNote: 'Late Eclectic — the publishing-house ground floor',
  address: '9 Bialik Street',
  geo: '9 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07185, lng: 34.7712 },
  image: IMG,
  whyItMatters:
    "It matters as the Atlas's hardest question about conservation itself: what is actually preserved when a building's plaster is saved but the shared social life it was built to hold is dissolved in the very same act? The fabric, or only its ghost?",
  materials:
    "A densely ornamented Late-Eclectic apartment block in rendered, plastered masonry with corner balconies; its wood windows and doors were restored and reproduced in the conservation. A new basement was cut during the 2007 project; the original structural system is undocumented.",
  timeline: [
    { year: '1928', note: 'Pinhas Hütt builds the eclectic apartment house for the Gross family.' },
    { year: 'Mid-century', note: 'The Am HaSefer publishing house works from the ground floor — a node of Hebrew literary life.' },
    { year: '2007', note: 'Bought and comprehensively conserved (Bar Orian Architects) — the apartments merged into a single private townhouse, a new basement added.' },
  ],
  thread: 'Conservation saved the building and dissolved the apartment house.',
};

export default record;
