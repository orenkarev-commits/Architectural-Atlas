import type { Building } from '../types';

const record: Building = {
  id: 18,
  name: 'Dizengoff Square',
  architect: 'Genia Averbuch',
  year: 1934,
  style: 'International Style',
  styleNote: 'Bauhaus-planned · restored 2016',
  address: 'Zina Dizengoff Square',
  geo: 'Dizengoff Square, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.077994, lng: 34.774349 },
  image: require('../../assets/images/buildings/dizengoff-square-completed-1930s.jpg'),
  whyItMatters:
    "It matters at the scale of the city, not the building: Averbuch's 1934 plan gave a whole circular plaza a single shared face, so a ring of houses by different architects would read as one room — likely the only plaza in the world laid out on Bauhaus principles. Raised onto a deck in the 1970s, returned to her street level in 2016.",
  materials:
    'One shared envelope language around the ring: rendered concrete, flat roofs, and continuous horizontal parapet bands carrying the eye around the circle. Behind the common face, each building is its own architect’s.',
  timeline: [
    { year: '1934', note: 'Averbuch wins the competition for the master plan — the shared rule, not the buildings.' },
    { year: '1938', note: 'The circular plaza is inaugurated.' },
    { year: '1970s', note: 'Raised onto a deck, with the traffic sent underneath.' },
    { year: '2016', note: "Dropped back to Averbuch's original street level." },
  ],
  thread: 'A square that went up into the air and came back down.',
};

export default record;
