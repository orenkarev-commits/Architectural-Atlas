import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 9,
  name: 'Beit Mann',
  architect: 'Joseph Berlin',
  year: 1930,
  style: 'Eclectic',
  styleNote: 'The Zipper House',
  address: '46 Allenby Street',
  geo: '46 Allenby Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.071703, lng: 34.76924 },
  image: IMG,
  whyItMatters:
    "It matters as the public statement of a Tel Aviv idea — ornament out of bare construction, not applied to it. The argument Berlin first tried on his own house, now made in the open on Allenby.",
  materials:
    'Load-bearing buff silicate brick, laid in projecting and recessed courses and left unrendered, so the masonry itself carries the ornament — brick from the great Tel Aviv works that once stood on the Beit Klal site, not applied plaster.',
  timeline: [
    { year: '1930', note: "Built — Berlin's exposed silicate-brick ‘Zipper House’; locals called it ‘Beit HaRichartz’, the zipper, for the chain-laid brick." },
    { year: '1930s–40s', note: "Mann's own dairy fills the ground floor — cut prices, home delivery, milk from the Har-Tov settlement; beside it the Warsaw émigré Baruch Fenigstein's café, later a beer cellar of roast goose and sausage that the family kept running into the 1970s." },
    { year: '1931', note: "The dairy owner defends his milk's kosher standing in the newspapers." },
    { year: 'Since', note: 'The shopfront turns over endlessly — beer cellar, currency exchange, hat salon, lingerie shop, wig centre, ice-cream parlour — while the brick above never moves.' },
  ],
  thread: 'When ornament comes out of the construction, not onto it.',
};

export default record;
