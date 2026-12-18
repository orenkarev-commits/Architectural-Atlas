import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 54,
  name: 'Beit Peltzman',
  architect: 'Eliyahu & Emanuel Friedman',
  year: 1936,
  style: 'International Style',
  styleNote: "The Doctors' House",
  address: '18 Bialik Street',
  geo: '18 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07245, lng: 34.77085 },
  image: IMG,
  whyItMatters:
    "It matters as the moment Bialik Street turns modern — a mature International-Style apartment house set down among the street's eclectic 1920s neighbours, the new language arriving in the middle of the old.",
  materials:
    "A rendered apartment house in two sub-volumes — one to the street, one set back — with rounded balconies on one side and rectangular on the other over a garden entrance, under a flat roof carrying the shared laundry rooms customary in those years. A reinforced-concrete frame is likely (the rounded balcony forms are concrete) but unverified in the permit record.",
  timeline: [
    { year: '1934', note: 'The earlier Berlin villa on the plot is sold.' },
    { year: '1936', note: 'The Friedman brothers complete the International-Style apartment house.' },
    { year: 'From the 1930s', note: "Many tenants are physicians running clinics from their flats — the street calls it the Doctors' House." },
    { year: 'Later', note: 'Long associated with the artists Yossi Mar-Chaim and Michal Na\'aman.' },
  ],
  thread: "When the modern apartment plan took in the doctor's clinic.",
};

export default record;
