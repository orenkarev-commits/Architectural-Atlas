import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 47,
  name: 'Nastissin House / “The Common House”',
  architect: 'Yehuda Zuckerman',
  year: '1925–26',
  style: 'Art Deco',
  styleNote: 'Pre-International apartment house',
  address: 'Yehuda Halevi 131',
  geo: 'Yehuda Halevi 131, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.069278, lng: 34.780598 },
  image: IMG,
  whyItMatters:
    "It matters as an idea about urbanity arriving ahead of the city itself — speculative apartment housing given a composed, symmetrical Art Deco face at the edge of the built city: the city's front, drawn before the city reached it.",
  timeline: [
    { year: '1913', note: 'Michael Nastissin — a merchant and public man — buys some twelve dunam here through his company "HaBayit HaMeshutaf," the Common House.' },
    { year: '1925–26', note: "Zuckerman gives the speculative apartment house a composed, symmetrical Art Deco front at the city's then-eastern edge, Sarona's fields beyond." },
    { year: '1931', note: 'Nastissin dies; Dizengoff eulogises him — a hand also in founding the Electric and Potash companies.' },
    { year: 'Late 1940s', note: 'The poet Uri Zvi Greenberg lives here with Dr Yehoshua Yeivin, both of the Brit HaBirionim.' },
    { year: '1950s on', note: 'The gardener Yosef West takes the building; the ground floor runs an atelier, a grocery, a printing press, now a music company.' },
  ],
  thread: "A composed Art Deco front at the city's edge, the poet Greenberg upstairs.",
};

export default record;
