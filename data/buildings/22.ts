import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 22,
  name: 'Łodzia House',
  architect: 'Joseph Berlin',
  year: 1924,
  style: 'Eclectic',
  styleNote: 'The Red House',
  address: '43 Nachmani Street',
  geo: '43 Nachmani Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065049, lng: 34.778619 },
  image: IMG,
  whyItMatters:
    "It matters as a programmatic first: not a house but one of the young city's first real industrial buildings — proof that Tel Aviv was inventing its working landscape, its factories and its labour, not only its boulevards and villas.",
  materials:
    'The 1924 mill is a rare red brick laid as masonry infill within a reinforced-concrete frame; a second building of 1929 repeats the language in the more common white silicate brick within a similar frame.',
  timeline: [
    { year: '1924', note: 'Berlin (with Richard Pasovsky) builds the red-brick mill for a consortium of textile founders — Dantziger, Shinferber, Berlinsky, Guter, Brown and Yehuda Moses; the street names it the Red House.' },
    { year: '1929', note: 'A second building is added in the same idiom, in the more common white silicate brick.' },
    { year: '1935–1971', note: 'The Lodzia textile works run here — socks, knitwear, silk and baby clothes — proof the young city was building its industry, not only its boulevards.' },
    { year: '2010s', note: 'Conserved after years standing empty (Amnon Bar Or); the street still knows it only as the Red House.' },
  ],
  thread: 'A textile mill named for a Polish city, in the heart of Tel Aviv.',
};

export default record;
