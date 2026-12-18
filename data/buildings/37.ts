import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 37,
  name: 'Beit Tzemach Shkanovsky',
  architect: 'Eyal Klein',
  year: 1926,
  style: 'Eclectic',
  styleNote: 'Now the Assemblage hotel',
  address: '48 Allenby Street',
  geo: '48 Allenby Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.071496, lng: 34.769364 },
  image: IMG,
  whyItMatters:
    "It matters less for its plaster than for its tenant: for one decade an utterly ordinary block of flats over shops was a working node in the national project of buying the land — the Atlas's clearest case that history hides in its most anonymous buildings. The municipal Eclectic catalogue names its architect as Eyal Klein.",
  materials:
    'From the municipal Eclectic-detail catalogue: decorative plaster with a two-leaf timber casement under a tilting upper light, and a circular window set in a patterned concrete surround the catalogue reads as Japanese-influenced — a sign of how freely 1920s Eclecticism borrowed. Wrought-iron balcony railings complete the set.',
  timeline: [
    { year: '1926', note: 'Built as an Eclectic block of apartments over shops on Allenby, to the design of Eyal Klein.' },
    { year: '1930s', note: 'Houses the Tel Aviv offices of Keren Kayemet LeYisrael — the Jewish National Fund.' },
    { year: 'Later', note: 'Offices, then apartments.' },
    { year: 'Today', note: 'The Assemblage hotel.' },
  ],
  thread: 'Apartments over shops, then a hotel — the Allenby building that keeps turning over.',
};

export default record;
