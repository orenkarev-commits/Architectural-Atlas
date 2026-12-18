import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 63,
  name: 'Beit Shmuel David',
  architect: 'Yehoshua Tzvi Tabachnik',
  year: '1922–30',
  style: 'Eclectic',
  styleNote: "Tabachnik's Jewish Jugendstil — the David Strike",
  address: '79 Allenby / 2 Mazeh',
  geo: '79 Allenby Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06689, lng: 34.77165 },
  image: IMG,
  whyItMatters:
    "It matters as the one Atlas building whose making mattered more than its design — where the act of construction itself, not the finished façade, became a political event the young country would remember.",
  materials:
    "A prominent Eclectic corner in plastered masonry, dressed in Tabachnik's Jewish-Jugendstil vocabulary — a crenellated parapet, arched upper windows on twisted colonettes, an Art-Nouveau entrance — over a commercial ground floor. The 1925 façade signed off that December under permit 1059 (engineer Grinberg); Handasa file 00040790 (Gush 6937/4). The original permit specified four shops beneath a residential floor, on Allenby at the corner of Gruzenberg — the street renamed Mazeh in 1924 after Rabbi Yaakov Mazeh; the contractor was Mizrahi.",
  timeline: [
    { year: '1921', note: 'The corner plot is fenced for building.' },
    { year: '1922–23', note: 'Construction begins for the David family — Shmuel and Menachem David, textile merchants from Salonica.' },
    { year: 'July 1923', note: "The 'David Strike' — a wage dispute on the site turns to blows, drawing in unemployed workers and the labour movement; police intervene and prosecutions follow. Ben-Gurion would recall it in later years." },
    { year: '1925', note: 'The façade is signed off (permit 1059).' },
    { year: '1930', note: 'The upper floor is completed.' },
    { year: '1930s', note: 'David-Shmuel asks to enclose balconies — extra enclosed room for the poor families he rents to.' },
    { year: '1940s', note: "Two eateries share the ground floor — Moshe Wald's coffee house, famous for its sought-after 'Balsam' ice cream, and Abraham Padlossov's restaurant." },
    { year: 'Since', note: 'The four ground-floor shops run through a cosmetics shop, a bookshop-and-theatre-ticket agency, a grocery, the Bigdei Ofir / ATA clothing store (1960), and the Israeli Gallery of Medals and Coins (1970s).' },
  ],
  thread: 'A merchant\'s house that became a labour battleground.',
};

export default record;
