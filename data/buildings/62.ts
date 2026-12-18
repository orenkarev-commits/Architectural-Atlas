import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 62,
  name: 'Beit Oplatka',
  architect: 'A. Tiner (attributed)',
  year: 1925,
  style: 'Eclectic',
  styleNote: "Later Hashomer Hatzair's headquarters",
  address: "7 Bezalel Yafe / 66 Ahad Ha'am",
  geo: "66 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.0646, lng: 34.77543 },
  image: IMG,
  whyItMatters:
    "It matters as domestic architecture turned into political infrastructure — a private family house that became, for decades, the working headquarters of a national movement. A home converted, room by room, into the face of a politics.",
  materials:
    "A rounded corner block in plastered masonry, its junction made inhabitable by a covered balcony carried on columns, with a precast-concrete balustrade of repeated openings — the corner given a public face while the rooms stayed domestic. Handasa file 00110660 (Gush 7455/8); architect attributed to A. Tiner (א. טינר) by the municipal conservation catalogue of typical details, Eclectic volume 1920–1930 (Conservation Dept, pp. 68, 96, 115, 118); permit not yet seen. Project TLV and golden-lotus also give Tiner; a Hebrew Wikipedia monuments list names Yosef Minor, which is unsourced and outweighed by the municipal catalogue but recorded until the permit settles it.",
  timeline: [
    { year: '1925', note: 'Built for Dr Raphael Oplatka — Jerusalem-born, trained in medicine in Paris and a former Ottoman military medical officer, by then chief physician of the government health office in Mandate Tel Aviv — and his wife Yocheved, who ran the building; the childless couple take one large flat and let the rest.' },
    { year: '1930s', note: 'Tenants include a Sorbonne-trained teacher giving French, English and German lessons.' },
    { year: '1948 / 1951', note: 'Dr Oplatka dies in his apartment (1948); Yocheved in 1951; the property passes to heirs.' },
    { year: '1950s onward', note: "Much of the building is let to Hashomer Hatzair / Kibbutz HaArtzi under protected tenancy, becoming the movement's central leadership address for decades — 'the leadership.'" },
    { year: '1958', note: "Hashomer Hatzair's technical department reports severe deterioration — falling balcony, cornice and railing pieces." },
    { year: '2015', note: 'Sold, with neighbouring Rothschild 55, for a reported ~₪100 million.' },
  ],
  thread: "The private corner that became a movement's address.",
};

export default record;
