import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 35,
  name: 'Guter House',
  architect: 'Joseph Berlin',
  year: 1924,
  style: 'Eclectic',
  styleNote: "The Haganah's rooftop signal station",
  address: "84 Ahad Ha'am Street",
  geo: "84 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.066407, lng: 34.776738 },
  image: IMG,
  whyItMatters:
    "It matters as a covert first: a private family villa conscripted, by nothing more than its height, into the underground's communications network — pre-state military infrastructure improvised out of a home.",
  materials:
    'A strongly symmetrical Eclectic front — classical columns and pilasters, cornices, decorative plaster — retained and restored while the 2013 work rose behind it.',
  timeline: [
    { year: '1924', note: "Berlin builds the Eclectic house for Sarah and Benjamin Guter and their son Shlomo-Zalman — Polish Zionist leaders and Tel Aviv pioneers who founded the Łodzia textile works a few hundred metres away; construction was managed by Akiva Aryeh Weiss, founder of Ahuzat Bayit." },
    { year: '1930s', note: "Though the Guters later sold the business, they settled permanently in the house." },
    { year: '1936–1939', note: "Its roof — then the highest point in Tel Aviv — serves as the Haganah's main signal station, lanterns by night and heliograph by day." },
    { year: '2013', note: 'The historic front kept as new building is added behind it.' },
  ],
  thread: 'A family villa whose roof spoke to the whole country.',
};

export default record;
