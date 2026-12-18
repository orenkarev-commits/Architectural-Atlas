import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 50,
  name: 'Beit Klein',
  architect: 'Unknown',
  year: 1926,
  style: 'Eclectic',
  styleNote: 'Late Eclectic — the precast pioneer',
  address: "Karl Netter 9 / Ahad Ha'am 33",
  geo: "Karl Netter 9, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.064938, lng: 34.774124 },
  image: IMG,
  whyItMatters:
    "It matters as an early instance of a logic, not a first — a manufactured, precast component set into an otherwise hand-made plaster façade, factory-work entering the architectural language years before the modern turn made it the norm. (Precast was already made locally, so the Atlas is careful not to call it the city's first.)",
  materials:
    "Rendered façade with plaster relief and incised ornament; Greek-Doric entrance columns; decorated balcony railings; a zinc roof element at the polygonal corner; the 1926 date set into the first-floor balcony — and a documented octagonal precast-concrete column carrying the entrance cornice.",
  timeline: [
    { year: '1926', note: "Built for Yosef and Haya-Sarah Klein — Klein a prominent Tel Aviv land dealer; the family, with their grown children Abraham and Malka, lived in one flat and let the rest." },
    { year: 'late 1920s–30s', note: "A mixed house of tenants — the widower Tzvi Kroupen with his teenagers Mary and Moses, and the Epstein family — a cross-section of the young city under one roof." },
    { year: '1931', note: 'Benjamin Heller brings his German-method physical-culture practice — massage, therapeutic exercise, rhythmic gymnastics — into the building.' },
    { year: '1944', note: "Haya-Sarah Klein dies in the house on 12 June, still living where it began." },
    { year: '1990s', note: 'Elaborate painted ceiling decoration in the stairwell is photographed, then painted over — heritage lost beneath a new coat.' },
  ],
  thread: 'Industrialised ornament — a manufactured column planted in a hand-made city, its architect unknown.',
};

export default record;
