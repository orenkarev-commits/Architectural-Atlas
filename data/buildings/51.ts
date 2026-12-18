import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 51,
  name: 'Beit Yerdani',
  architect: 'Moshe Cherner',
  year: '1934–35',
  style: 'International Style',
  styleNote: "Cherner's ship on the corner",
  address: 'Yehuda Halevi 58 / Mazeh 52 / Goldberg 13',
  geo: 'Yehuda Halevi 58, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065539, lng: 34.778541 },
  image: IMG,
  whyItMatters:
    "It matters because the structure is the idea — this is Cherner fully arrived at the International Style, the corner where load-bearing masonry gives way to the frame that frees the façade. The same architect of the 1920s Eclectic corners, now working in a wholly different logic.",
  materials:
    "Reinforced-concrete frame with silicate-brick infill — load-bearing masonry giving way to frame-and-infill; concrete floors and projecting balconies; flat roof on a lightweight-block parapet; rendered finish. A coal-fired basement boiler supplied central hot water — advanced domestic services for the 1930s. Mixed-use from the start: shop and flats over a service basement.",
  timeline: [
    { year: 'Oct 1932', note: 'David Yerdani — an assistant to a train driver, on 20 grush a day until dismissed for ill health — buys the corner plot as an income investment, not a family home.' },
    { year: '1933', note: 'Yehuda Halevi is widened, tightening the three-street corner; Yerdani commissions Cherner (two storeys, a third approved mid-build).' },
    { year: '1934–35', note: 'Cherner builds the ship-like modernist block, a coal-fired basement boiler feeding central hot water to the flats.' },
    { year: '1936–37', note: "Yerdani wins approval for a ground-floor grocery he'd run himself — but his finances fail, and by 1937 the family is living in the rooftop laundry." },
    { year: '1940', note: 'Yerdani loses the building; it passes to buyers (Tzarkov and Lebanon), then others, its ground floor becoming a parade of shops.' },
    { year: '1951', note: 'The newspaper Maariv moves its administrative departments in.' },
  ],
  thread: 'The plot made the building, and Cherner changed with the city.',
};

export default record;
