import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 33,
  name: 'Elishav House',
  architect: 'Joseph Berlin',
  year: 1931,
  style: 'International Style',
  styleNote: "With his son Ze'ev",
  address: '27 Mazeh Street',
  geo: '27 Mazeh Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066556, lng: 34.775575 },
  image: IMG,
  whyItMatters:
    "It matters as another test of the stairwell-as-façade — the same idea Berlin fronts Brown–Rabinsky with, run again here, so a building type accretes across the city instead of appearing once.",
  materials:
    'A full-height glazed stairwell runs up the centre of the front — the vertical circulation turned into the façade. It stands on a kurkar rise near the Mazeh water tower, one of the young city’s high points, which gave the early tenants a sea view. Structural fabric not separately documented.',
  timeline: [
    { year: '1931–32', note: "Berlin (with his son Ze'ev) builds it for Frida and Yitzhak Elishiv — clients he knew through his friend, the writer Yehoshua Hana Ravnitzki; completed mid-1932." },
    { year: '1930s', note: 'Its first tenants are largely middle- and upper-class professionals — several doctors among them. With Mazeh Street still half-empty, they could see the Mediterranean, over a kilometre off, from the second-floor balconies.' },
    { year: '2000', note: 'Renovated and extended.' },
  ],
  thread: 'The stairwell made the façade — again.',
};

export default record;
