import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 14,
  name: 'Beit Awad',
  architect: 'Joseph Berlin',
  year: 1926,
  style: 'Art Deco',
  styleNote: 'Berlin’s prism-pilaster corner',
  address: '64 Rothschild Boulevard',
  geo: '64 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.064571, lng: 34.776283 },
  image: IMG,
  whyItMatters:
    "It matters as social history built in plaster: a boulevard status-villa for an affluent Adenite Jewish family — immigrants from Aden, in Yemen — raised on what was then Tel Aviv's grandest address. And it matters as an architectural hinge, one of the clearest surviving cases of Berlin's symmetrical Eclecticism abstracting its ornament into sharp geometry — the bridge between the city's 1920s historicism and the modernism that followed.",
  materials:
    "A plastered masonry villa. From the conservation record: prism pilasters at the corners, flat pediments over the openings, and the arch on the central axis that became Berlin's signature. In the 2015–19 restoration the house was kept as a whole three-dimensional building — not a retained façade — its entrance gateway, windows and railings restored, and painted decoration uncovered in the stairwell conserved in place. Original wall, floor and roof structure remain undocumented.",
  timeline: [
    { year: '1926', note: "Joseph Berlin builds the villa for the Awad family — an affluent Jewish family from Aden — as a statement of their standing on Rothschild Boulevard." },
    { year: 'Mid–late 20th c.', note: 'The family villa passes into commercial use and slides into disrepair.' },
    { year: '1980s–2006', note: "Home of Yin Yang, chef Yisrael Aharoni and partner Moudi Ben-Shach's Cantonese-and-Sichuan restaurant — one of Israel's first serious Chinese kitchens and a Tel Aviv landmark; through these years the family of Rabbi Lopovitz, of the Bucharest Hasidic community, is reported to have lived on in the same building." },
    { year: '2007–08', note: 'The Italian restaurant Fabiana takes the premises.' },
    { year: '2008', note: "Sold for about USD 4.8m by the Erlich and Peter families, who had inherited it, to a development group (Brack Capital with Dan and Ronit Lehat); the rear housed a kindergarten and cultural centre." },
    { year: '2008–09', note: 'Runs as "The House on Rothschild" — a neighbourhood cultural centre with classes, music and social and artistic events.' },
    { year: '2015–19', note: 'Bar Orian Architects carry out a strict restoration; to sink three levels of parking (~13 m deep) the historic house is temporarily borne on piles while two new residential buildings rise on either side as "Villa Rothschild".' },
    { year: '2022', note: 'A diplomatic lease — a reported Gulf-state representation — is negotiated but not concluded.' },
    { year: '2023', note: 'The restored villa sells for NIS 77.2 million to a private couple and returns to use as a private home — an immigrant family villa, having been restaurant, cultural venue and endangered landmark, becomes a residence again.' },
  ],
  thread: 'The whole life of a boulevard house — immigrant family villa, Chinese restaurant, cultural centre, then a NIS 77-million home again.',
};

export default record;
