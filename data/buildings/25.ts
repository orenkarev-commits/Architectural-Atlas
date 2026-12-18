import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 25,
  name: 'Beit Mangel',
  architect: 'Alexander Levy',
  year: 1922,
  style: 'Eclectic',
  styleNote: 'At the mouth of the Carmel Market',
  address: '58 HaCarmel / 2 Nachalat Binyamin',
  geo: '58 HaCarmel Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.069439, lng: 34.77013 },
  image: IMG,
  whyItMatters:
    "It matters as an early experiment by a hand still learning: one of Levy's first Tel Aviv buildings, the corner-turning idea in rehearsal two years before he would crown the Pagoda House.",
  materials:
    'An Eclectic, ornamental corner block turning the junction at the mouth of the Carmel Market — doubled for the family by Magidovitch in 1925. The structural system is not documented in the Atlas.',
  timeline: [
    { year: '1921', note: 'Peyga and Alter-Moshe Mangel arrive from Warsaw and buy the corner plot, pledging to build within two months.' },
    { year: '1922', note: "Alexander Levy builds a three-storey house — one of his first in the city, at the mouth of the future Carmel Market." },
    { year: '1925', note: 'Magidovitch doubles it for the family; the café-bakery “Maadonim” opens below and, under Mordechai Izbitski, becomes a known meeting place — by the mid-1930s the poets Bialik and Ravnitzki sit here, drawing the curious and the notable after them.' },
    { year: 'Since', note: 'A Berlitz school, a travel agency and clothing shops pass through the ground floor — now a burger bar; the building is still held by Reuven Ziv, a grandson of the builders.' },
  ],
  thread: 'Levy two years before the Pagoda, at the gate of the market.',
};

export default record;
