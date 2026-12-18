import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 38,
  name: 'Beit Lifshitz',
  architect: 'Alexander Levy',
  year: 1924,
  style: 'Eclectic',
  styleNote: 'The corner Levy sculpted',
  address: '44 Geula / Allenby corner',
  geo: '44 Geula Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.071001, lng: 34.769566 },
  image: IMG,
  whyItMatters:
    "It matters as an experiment in making an irregular corner deliberate — Levy takes a triangular plot and turns the awkward site itself into the whole argument, the point of the wedge made a monument.",
  materials:
    'Local materials under a European historicist skin: a rusticated ground floor, stone-like plaster above, sculptural reliefs and pomegranate motifs, and deep balconies carried on shaped brackets.',
  timeline: [
    { year: '1922', note: "Yeshayahu ‘Sha'iya’ Lifshitz, a contractor evicted under Ottoman-era tenant law, wins the city's permission to build." },
    { year: '1924', note: 'The municipality sells him the triangular plot (£E200); after first engaging Magidovitch, he hires Levy, who turns the awkward corner into a deliberate object.' },
    { year: 'Decades on', note: "The ground floor runs through Bogard's barbershop (~35 years), a grocery-turned-café, the ‘Naharia’ restaurant and ‘Micro’ electricals; upstairs, Meshania's lending-library bookshop ‘Bibliophile.’" },
    { year: '1947', note: "The Lifshitzes' daughter Batya inherits the building." },
  ],
  thread: 'An irregular corner turned into a deliberate object.',
};

export default record;
