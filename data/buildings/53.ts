import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 53,
  name: 'Beit Balder',
  architect: 'Shmuel Balder',
  year: '1925–26',
  style: 'Eclectic',
  styleNote: "The engineer's own villa, on Bialik Square",
  address: '23 Bialik Street / 31 Idelson',
  geo: '23 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07352, lng: 34.7705 },
  image: IMG,
  whyItMatters:
    "It matters as a study in incremental architecture — a house never built to a finished plan but grown floor by floor and use by use with its family's fortunes, the slow opposite of the designed-all-at-once modernism rising around it.",
  materials:
    "A picturesque Eclectic villa in plastered masonry, crowned by a turret-like roof element and turning the corner on a light-railed rounded balcony — the detail the municipal catalogue singles out. Built as a single storey and raised to three within roughly five years; the structural system is undocumented.",
  timeline: [
    { year: '1919', note: 'The Balder family arrives from Vienna; Shmuel Balder, an engineer, is a friend of the poet Bialik.' },
    { year: '1925–26', note: 'Balder builds the corner villa for his family — one storey (Emil Tyner assisting the plan). Handasa file 00230230.' },
    { year: '1930', note: "The second-floor addition is approved — permit #145, stamped 18 March 1930; the signed sheet titles it the second floor of Mr. Shmuel Balder's house. A partial third follows — the villa grew upward within about five years." },
    { year: '1937', note: 'Balder dies; Regina Balder turns much of the house over to rented rooms and offices.' },
    { year: '1970s–80s', note: 'A haunt of artists.' },
    { year: 'Later', note: 'Home to the Camera Obscura photography school.' },
  ],
  thread: 'The engineer\'s own villa that kept turning into something else.',
};

export default record;
