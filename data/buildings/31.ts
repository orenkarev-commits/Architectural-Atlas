import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 31,
  name: 'Rubin Museum',
  architect: 'Pinchas Bijonski',
  year: 1930,
  style: 'International Style',
  styleNote: "Beit Reuven — the artist's house and studio",
  address: '14 Bialik Street',
  geo: '14 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.072087, lng: 34.770733 },
  image: IMG,
  whyItMatters:
    "It matters for a building its owner made diagrammatic — and, potentially, for a first: Rubin stacked the villa public → domestic → creative, the top floor a purpose-built painting studio perhaps among the first in the city. And its life runs artist → diplomat → artist — Rubin was also Israel's first envoy to Romania (1948–50).",
  materials:
    "Built 1930–31 by Pinchas Bijonski as a restrained urban-villa modernism — International Style marking Bialik Street's turn from Eclectic to modern. Rubin's 1954 top-floor painting studio is preserved as he left it; a basement workshop opens to a covered rear courtyard.",
  timeline: [
    { year: '1930–31', note: 'Built by the architect Pinchas Bijonski for the Taplitz family, from Switzerland.' },
    { year: 'by 1946', note: 'Sold to Shimon Yavetz of New York; the ground floor let to the Jewish Agency.' },
    { year: '1946', note: 'Reuven and Esther Rubin rent the upper floor, back from the United States after the war.' },
    { year: '1948–50', note: 'Rubin serves as the first Israeli envoy to Romania.' },
    { year: '1954', note: 'Rubin buys the whole building and adds the third-floor painting studio.' },
    { year: '1974', note: 'A month before his death he gives the house and 45 paintings to the city (mayor Shlomo Lahat).' },
    { year: '1983', note: 'Opens as the Rubin Museum, the studio preserved as he left it.' },
  ],
  thread: 'Artist → diplomat → artist: the house Rubin painted in, then gave to the city.',
};

export default record;
