import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 12,
  name: 'The First Power Station',
  architect: 'Joseph Berlin',
  year: 1923,
  style: 'Art Deco',
  styleNote: 'Electricity Street’s namesake',
  address: '16 HaHashmal Street',
  geo: '16 HaHashmal Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.062469, lng: 34.777435 },
  image: IMG,
  whyItMatters:
    "It matters as a civic first: Tel Aviv's first power station, where Rutenberg's diesel generators lit the young city from 1923 — and Berlin dressed the machinery in Art Deco, infrastructure made to be looked at. The street it named, HaHashmal ('Electricity'), still carries the fact.",
  materials:
    "Reinforced concrete given an Art Deco face — stepped massing and geometric relief over a hall built for diesel generators, counted in Joseph Berlin's hands among the first works of modern architecture in the country. Today the Israel Electric Corporation's own directorate, and a conserved heritage site.",
  timeline: [
    { year: '10 June 1923', note: "Pinhas Rutenberg's Jaffa Electric Company inaugurates the first power station in Eretz Israel here, before Rutenberg and the townsfolk — its diesel generators the young city's first electricity." },
    { year: '1957', note: 'The generators fall silent after thirty-four years.' },
    { year: 'Today', note: "The Israel Electric Corporation's directorate — a conserved landmark where the company born from these machines still keeps its seat." },
  ],
  thread: 'When the machine shed is the monument.',
};

export default record;
