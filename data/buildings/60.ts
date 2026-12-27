import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 60,
  name: "Howard's Hotel",
  architect: 'Unknown',
  year: 1892,
  style: 'Ottoman Era',
  styleNote: "Jaffa's hotel of arrival",
  address: '15 Raziel Street (Jaffa)',
  geo: '15 David Raziel Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.05578, lng: 34.75737 },
  image: IMG,
  whyItMatters:
    "It matters as the architecture of arrival — a building whose whole purpose was the threshold, the first impression the country made on a traveller stepping off the Jaffa quay — and now as one of the sharpest tests in the city of whether endangered late-Ottoman heritage is saved at all.",
  materials:
    "Load-bearing stone masonry in the late-Ottoman Jaffa manner. Over the ceremonial entrance a carved-stone 'parochet' (curtain) carries three inscriptions — 'Chevalier A Howard', the Hebrew 'Shalom al Yisrael' (Peace to Israel) and the Arabic 'Salaam al Ibrahim' — a trilingual welcome from a Christian hotelier. The architect is unrecorded, Howard being the hotelier rather than the designer. Severely deteriorated, it partially collapsed in 2003 and has since been stabilised under conservation controls (plan TA/2572). Photographed in January 2012, the tall front shows the carved curtain over the left doorway, a pointed-arch doorway beside it, half-round windows and a central balcony on stone brackets, later glazed in. Sources differ on the inscriptions and on which number on the 15–17 plot housed the hotel itself.",
  timeline: [
    { year: 'Before 1888', note: 'Iskander Awad — a Malta-born Maronite Christian, and a Freemason — becomes Thomas Cook’s agent in Jaffa and anglicises his name to Alexander Howard. His friend Scheinberg’s memoir claims (versions vary) a past as a Garibaldi volunteer knighted by the Italian Crown, a fighter in the 1870 Franco-Prussian War, who turned to the Bible and to a lifelong friendship with the Jews.' },
    { year: '1888', note: 'Howard publishes a "Guide to Jerusalem and Vicinity", runs a carriage line up from the port, and keeps a hotel in Jerusalem; his first Jaffa hotel stands at 13 Raziel.' },
    { year: '1892', note: 'He builds the luxurious new hotel-and-residence at 15 Raziel and lives there — first-class rooms, hot and cold baths, and the trilingual "Peace to Israel / Peace to Ibrahim" curtain over the door.' },
    { year: '1904', note: 'Howard dies and is buried in the garden behind the house; after his wife Helen’s death his body is moved to the Maronite church he had helped establish, where a plaque marks it.' },
    { year: '1912', note: 'Helen funds a bell tower in his memory and bequeaths the houses to the church — still registered as the "Alexander Howard Endowment" (reported, per Kesari).' },
    { year: '2003', note: 'The long-deteriorated building partially collapses, setting off a demolition-versus-preservation fight that runs to this day.' },
  ],
  thread: 'The hotel that carried pilgrims from the port — and nearly fell.',
};

export default record;
