import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 7,
  name: 'Moshe Greidinger House / Pittman School',
  architect: 'Unverified — municipal sign names none',
  year: 'Early 1920s',
  style: 'Eclectic',
  styleNote: 'The Greidinger villa, then Pittman School',
  address: '38 Balfour Street',
  geo: '38 Balfour Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066657, lng: 34.776479 },
  image: IMG,
  whyItMatters:
    "It matters for a spatial idea, proposed rather than proven: 38 Balfour may be among the first Tel Aviv houses composed with a formal French garden as part of the design — and among the last to keep it. The corner reads street → garden → curved stair → villa → balcony rather than street → façade: a set-back relationship to the junction found almost nowhere else in the city.",
  materials:
    'An Eclectic two-storey villa (architect unknown, c. early 1920s). An elevated balcony rides on six mosaic-clad concrete columns; stylized concrete balusters and a curved concrete entrance stair front a symmetrical French garden. A domestic structure later adapted to institutional use; the original drawings are lost, so the 1941 alteration plans are the best surviving evidence.',
  timeline: [
    { year: 'c. 1920s', note: 'Two-storey Eclectic villa built — architect and exact date unknown.' },
    { year: '1925–28', note: 'Owned by Nahum Winerski, a butcher; his family documented living here in 1928.' },
    { year: '1929', note: 'Winerski sells to Moshe Greidinger, newly arrived from London.' },
    { year: '1939', note: 'The Greidingers hold a silver-wedding celebration in the house.' },
    { year: '1937 / 1941', note: 'The Pittman School — founded by the Shapira family in 1937 — relocates and expands into 38 Balfour by 1941, filing the alteration plans that survive.' },
    { year: '1946', note: 'Moshe Greidinger dies; the family had moved to Haifa, where they built the cinema empire behind Yes Planet and Rav-Hen.' },
    { year: '1948', note: 'Reportedly used for wartime training — typing and communications (oral history).' },
    { year: '2003', note: 'Pittman closes after ~six decades; students absorbed by Ankori.' },
    { year: '2014–15', note: 'Conserved (Amnon Bar Or; Bar Orian) and kept as a villa within a new residential development.' },
  ],
  thread: 'The set-back garden villa that seeded a cinema empire and taught the city to type.',
};

export default record;
