import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 32,
  name: "Beit Ha'ir",
  architect: 'Moshe Cherner',
  year: 1925,
  style: 'Eclectic',
  styleNote: "Tel Aviv's first City Hall",
  address: '27 Bialik Street / Bialik Square',
  geo: '27 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.073492, lng: 34.77107 },
  image: IMG,
  whyItMatters:
    "It matters as a lesson in adaptive reuse at the scale of an institution — one building that tracked the city's own growth, from private hotel to the seat of its government to the museum of its history.",
  materials:
    "Eclectic, built to a hotel's standard; the keynote is the symmetrical twin staircase rising on both sides of the central hall. Restored and extended in the Beit Ha'ir conversion (conservation architects Meira Kovalsky and Zvi Efrat).",
  timeline: [
    { year: '1925', note: 'Cherner builds it as Hotel Skura, closing the head of Bialik Square.' },
    { year: 'soon after', note: 'The young municipality, outgrowing the water tower it used for offices, takes it as its temporary City Hall — and stays for decades.' },
    { year: '1971', note: "Becomes the city's Museum of Urban History." },
    { year: '2009', note: "Reopens, restored, as Beit Ha'ir." },
  ],
  thread: 'The hotel that became the seat of the city, then its museum.',
};

export default record;
