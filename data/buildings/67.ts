import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 67,
  name: 'Beit Victor Nagi',
  architect: 'Ben-Ami Shulman',
  year: 1937,
  style: 'International Style',
  styleNote: "Shulman's sculptural modernism — the Taussig salon",
  address: "3 Mapu / 1 Yeho'ash",
  geo: '3 Mapu Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.08076, lng: 34.76882 },
  image: IMG,
  whyItMatters:
    "It matters twice over — as architecture and as a room. As architecture, Shulman's experimental open ground floor drew a 1937 municipal demolition order that the city's architects collectively fought and overturned — one of the first times the profession defended a modern building against the regulator. As a room, one apartment held a fifty-year literary salon.",
  materials:
    "Two primary masses composed to read almost as separate volumes, their seam emphasised by deeply recessed balconies, over a partly open columned ground floor; three residential floors above, horizontal strip windows, strong horizontal balconies, an original rooftop pergola (since gone), and a free-standing wall carried past the volume as an independent plane. Sculptural International Style, not applied Bauhaus motif. Handasa file 00970030 (Gush 6968/141) \u2014 primary-confirmed; original drawings a Handasa question.",
  timeline: [
    { year: '1937', note: 'Ben-Ami Shulman builds the apartment house for Victor Nagi, a senior figure of the Alliance / Mikve Israel educational world; the open columned ground floor draws a municipal demolition order.' },
    { year: '1937', note: "Tel Aviv's architects, led by Joseph Neufeld through the Engineers' Association, rally to Shulman's defence — the order is annulled and the experimental ground floor survives." },
    { year: '1941', note: 'Nadja and Ernst F. Taussig take an apartment; on 3 May the first lecture of what becomes a fifty-year German-language salon — a cultural island for Central-European émigrés — is given.' },
    { year: '1943', note: "On 6 May the salon stages a mock trial on immigration and the language question — Sammy Gronemann judging, Moshe Sharett prosecuting." },
    { year: '1940s–80s', note: "Regulars include Max Brod (Kafka's literary executor), Arnold Zweig, Sammy Gronemann and Margot Klausner; the apartment is at once home, the REKTA/Aufbau office, and a cultural institution." },
    { year: '~1991', note: 'The salon ends after some fifty years; in 2018 its surviving papers — ~230 letters, ~70 of them from Max Brod — are bought by the National Library of Israel.' },
  ],
  thread: "A modern apartment that held a fifty-year salon — and Kafka's memory.",
};

export default record;
