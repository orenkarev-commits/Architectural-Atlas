import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/77-Beit-Margalit.jpg');

const record: Building = {
  id: 77,
  name: 'Beit Margalit',
  architect: 'Unknown — see history',
  year: '1928 (second storey added 1930s)',
  style: 'Eclectic',
  styleNote: 'A Neve Tzedek corner villa, later the Margalit family house',
  address: 'Yehuda Halevi 11 / Heichal HaTalmud 6',
  geo: 'Yehuda Halevi 11, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.061413, lng: 34.768575 },
  image: IMG,
  whyItMatters:
    "It matters as the record of how one Neve Tzedek corner grew with its owners: a single-storey Eclectic house of 1928 that a merchant family raised to two floors in the 1930s, then let slide from home to office to pub to hotel — the whole arc of a central Tel Aviv plot read off one building.",
  materials:
    "A two-storey Eclectic corner villa over a partial basement, on a plot of about 618 sq m with two main façades. A hipped roof of red tiles sits behind a crenellated parapet whose centre rises into a balustraded segmental gable; tall arched windows light the ground floor, a first-floor balcony is carried on slender round columns over a recessed entrance loggia, and a looping wrought-iron railing and an ashlar garden wall complete the street front. Its architect is not documented: the house was built in 1928 for Reuven Raflovich as a single storey, and when the merchant Yisrael Margalit extended it and added a second floor in the 1930s he is reported to have engaged Moshe Cherner — though the same account notes that some of the renovation sheets are signed by the architects Yosef Kashdan and Elisha Shimshoni, so the attribution is unresolved (source: golden-lotus.co.il, research by Hagai Lahav; galitchenfriedman.com; REPORTED / CONFLICTING). The original permit file at the municipal archive would settle it.",
  timeline: [
    { year: '1928', note: "A single-storey Eclectic house is built on the corner plot (Yehuda Halevi 11 / Heichal HaTalmud 6, formerly Michael Street) for Reuven Raflovich, next door to Dr. Freud's maternity hospital (source: golden-lotus.co.il; REPORTED)." },
    { year: 'c. 1930', note: 'The merchant Yisrael Margalit (Margolis) — a Jaffa Road dealer in petrol, diesel, kerosene and machine oils — buys the house.' },
    { year: '1930s', note: 'Margalit extends the house and raises a second storey; the work is reported to have been given to the architect Moshe Cherner, but some renovation sheets carry the signatures of Yosef Kashdan and Elisha Shimshoni, so who designed it is unresolved. galitchenfriedman.com dates the building as designed and built in 1934 by an architect recorded only as "A." — an initial that matches none of the named candidates (REPORTED / CONFLICTING).' },
    { year: '1932', note: 'Yisrael and Sarah Margalit move in with their four children (Aryeh, Tzila, Chaya, Miriam). Other flats house Dr. Yitzhak Freud, who runs the neighbouring maternity hospital.' },
    { year: 'End of the 1940s', note: 'The building stays mainly family-occupied until the state is founded; through the 1950s tenants leave for the northern neighbourhoods and flats are let to lawyers and freelancers.' },
    { year: '1960s', note: 'The house turns wholly commercial — Tnuva takes two upper flats on the Yehuda Halevi side, a publisher and a tyre business the ground floor. In 1966 Tnuva warns of three dangerously dilapidated balconies; repairs begin in 1967.' },
    { year: '1990s', note: 'A pub, "Graffiti", runs on the Heichal HaTalmud front; neighbours complain of the noise.' },
    { year: 'From 2019', note: 'Conserved and partly restored under the strict restrictions of the municipal conservation plan (2650ב), keeping the original staircase and railing, windows, shutters, doors and façade ornament, with the public rooms\u2019 interior colours restored. It reopens as the boutique hotel "Rubi", its interiors by the architect Iris Berger.' },
  ],
  thread: 'One corner plot read across a century — house, offices, pub, hotel — with its Eclectic front kept.',
};

export default record;
