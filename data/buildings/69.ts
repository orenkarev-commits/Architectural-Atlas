import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 69,
  name: 'Beit Mintz',
  architect: 'Chaim Kris',
  year: 1932,
  style: 'International Style',
  styleNote: 'A hundred years of cafés at Bialik 2',
  address: '2 Bialik Street / 39 Allenby',
  geo: '2 Bialik Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.07093, lng: 34.77012 },
  image: IMG,
  whyItMatters:
    "It matters as a building made for sociability — a modernist corner given over from the start to the café as the young city's public living room. Its rounded, ship's-prow corner and glazed shopfront turn to greet three streets, and its roof became an open-air social room; the International Style here is not austere but theatrical, an architecture of looking, meeting and being seen.",
  materials:
    "An International-Style commercial building — architect Shmuel Dov Chaim Kris, engineer David Tobia, 1932 — whose rounded 'ship's prow' corner addresses Bialik, Allenby and Tchernichovsky at once, with a horizontal balcony, a projecting canopy, a curved display window, and a roof terrace behind a tubular metal-pipe railing where the café itself sat. Behind the modernist corner block stood a separate, older arched structure with a garden — the café known as 'Three Monkeys' for a rooftop sign of three little waiter-figures. Handasa file 00040390 (Gush 7226 / Helka 94) holds only the 2016–2025 conservation-and-redevelopment paperwork; the original 1932 sheets are not digitised, and the modern drawings are CAD — so no measured plan or elevation could be pulled.",
  timeline: [
    { year: '1932', note: 'The building goes up at the acute Bialik / Allenby / Tchernichovsky corner (architect Shmuel Dov Chaim Kris, engineer David Tobia; some accounts credit Tobia/Tuvia as architect), and in September Jacob Courbelnik opens Café Sapir on its roof — a Haaretz notice calls it "an elegant café worthy of the great European capitals" and crowds press at the windows. Photographed the same year by Ze’ev Alexandrowicz.' },
    { year: '1930s', note: 'Café Sapir draws students and the neighbourhood’s intellectuals — Bialik and the mayor Meir Dizengoff among the regulars — and on Thursday nights the rooftop terrace becomes a dance floor for the tango, Charleston and foxtrot arriving from Europe and America.' },
    { year: '1934', note: 'Ben-Zion Mintz, a US-immigrant real-estate investor, acquires the building and gives it its lasting name; Café Gan Raveh takes the corner — its name suggested by Bialik — serving an English "Five o’clock tea".' },
    { year: '1930s–40s', note: 'The café passes through names — Sapir, Zamir, Gan Raveh, Par — a long-lived café node rather than one famous room.' },
    { year: '1996', note: 'Café Bialik reopens the corner as a music-and-nightlife venue.' },
    { year: '2002', note: 'On 30 March a suicide bombing on the corner — claimed by the Al-Aqsa Martyrs’ Brigades — kills one, Rachel Tzarchi, and wounds many: a scar in a building otherwise made for gathering.' },
    { year: '2007–11', note: 'The owner, Daniella Weiss, wins a permit to demolish the corner for a tower; a residents’ campaign — the architect Dan Levin among them — overturns it, and the building is kept and protected under conservation plan TA/2650/B.' },
    { year: '2011–19', note: "Street View captures (2011–19) show the corner block as a single storey with a curved shopfront and roof edge: a shop (JIN-G, October 2011) at no. 39 and a café on the Bialik side (February 2019)." },
    { year: '2021–25', note: "Gidi Bar Orian's practice keeps the historic corner and raises new residential floors above and behind it — preservation carried out while developing." },
  ],
  thread: 'One corner that has poured coffee for a hundred years.',
};

export default record;
