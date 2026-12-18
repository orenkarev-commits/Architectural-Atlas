import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 45,
  name: 'Hemphel House',
  architect: 'Moshe Cherner',
  year: '1932–33',
  style: 'International Style',
  styleNote: 'Early International / transitional',
  address: 'Yehuda Halevi 97 / Mazeh 50',
  geo: 'Yehuda Halevi 97, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065582, lng: 34.778163 },
  image: IMG,
  whyItMatters:
    "It matters for a single device pushed to the point of identity — Cherner makes the stair, not the apartment, the building's public face, the way up turned into the whole front on the street.",
  materials:
    "An original two-storey base with a triangular corner stairwell lit by a full-height 'thermometer' window — circulation, daylight and street identity fused in one shaft; three conserved-over floors added in 2019 (six today).",
  timeline: [
    { year: '1932', note: 'Gitel and Abraham-Yehiel HaMafel — a wholesale food merchant newly arrived from Będzin, Poland — buy the plot; they move into the finished house in April 1933.' },
    { year: '1932–33', note: "Cherner's two-storey block, the first at the Yehuda Halevi–Mazeh junction, its triangular corner stairwell lit by a 'thermometer' window." },
    { year: '1934 on', note: 'The ground floor runs a storage company, sewing courses, later shops; a flower shop stands in the courtyard for decades, to 2023.' },
    { year: 'The Shoah', note: "Of the HaMafels' four children only Mordechai reached the country; Dora, Aaron and Sima, with four grandchildren, were murdered in Poland." },
    { year: '2019', note: 'Three conserved-over floors added (six today), the triangular stairwell kept.' },
  ],
  thread: "The stairwell made the corner's face — a thermometer window on the junction.",
};

export default record;
