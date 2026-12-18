import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 70,
  name: 'Beit Dr. Alfes',
  architect: 'Alexander Levy',
  year: 1922,
  style: 'Eclectic',
  styleNote: 'The façade Levy fought the city to build',
  address: '4 Balfour Street',
  geo: '4 Balfour Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.068288, lng: 34.771408 },
  image: IMG,
  whyItMatters:
    "It matters as a building whose argument outlasted its drawings. No original plan of Beit Alfes was ever filed, yet its building file — correspondence in Russian, French, German and Hebrew — preserves an architect fighting the young city's by-laws for a façade he wanted purely for its beauty: the pointed-arch loggias and street balconies he called a 'delicate Oriental' front, allowed against the rules only because the owner would pay extra for the city's good looks. Here the Eclectic façade is not decoration but a documented position in an argument about what the Hebrew city should look like.",
  materials:
    "An Eclectic residence of two storeys over a partial basement — four flats, planned flexibly as an investment. Only the north face, to Balfour, is a designed front; the others are plain service elevations, so the architecture is concentrated in a single symmetrical composition whose strength is massing rather than ornament. Two pitched-roofed end pavilions frame a recessed centre: a ground-floor arched entrance under a radiating fanlight, a first-floor arcade behind a crenellated parapet, and tall pointed-arch windows set in deep recessed loggias that throw the front into shadow. The Eclectic vocabulary is spare and deliberate — pointed ('Oriental') arches, precast-concrete dressings, serrated parapets and characteristic timber joinery — the 'delicate Oriental' effect Levy argued the city should pay for. Above the entrance stair he set a projecting arched loggia (the contested 'arker'), flanked by the two cantilevered balconies added mid-build. Structurally it is a load-bearing-wall building stiffened with reinforced concrete at the floors and the cantilevered balconies: ground-floor bearing walls of 72 cm silicate brick, a ground-floor street face of precast concrete blocks, thinner concrete-block walls above, all in a lime-based yellow-brown plaster. Over the ground floor Levy laid a monolithic reinforced-concrete ceiling rather than the rail-and-filler (railsim) floors then common — a European method he took personal responsibility for, approved by the Central Association of Engineers in Palestine in June 1922; the first-floor ceiling is plastered timber beams, and a single external stair of two parallel terrazzo flights climbs the entrance front behind a cast-iron railing with a timber handrail. No original architectural plan was ever digitised; the drawing shown is the conservation team's reconstruction of the 1922 street elevation, read back from the standing building, a 1934 alteration permit and historic photographs. Handasa file 00160040 (Gush 6933 / Helka 114).",
  timeline: [
    { year: '1921', note: "Dr. Akiva Alfes (1879–1962) — a urologist and kidney surgeon trained in Paris who had practised in Cairo — is recorded as owner of the Balfour corner plot (21 October). It sits beside the new Camp Balfour, thrown up after the May 1921 riots, on ground where the municipal Hadassah Hospital would soon rise next door at Balfour 8." },
    { year: '1922', note: "Levy designs the house (built by the 'Bniya' cooperative building company). A dispute erupts over the arched structure above the stairwell and two street balconies, which the city architect Magidovitch rules against the by-laws; Levy argues for them on artistic grounds, to give the front a 'delicate Oriental' look, telling the Va'ad the building is, 'as far as aesthetic taste is concerned, exceptional'. Alfes has the builders raise the balconies while Levy is absent; the city weighs putting the architect on trial (July), and Levy resigns site management and sues for his fee. His reinforced-concrete ground-floor ceiling is approved in June." },
    { year: '1924–25', note: "Alfes's family follows him to the country; he and his wife Rachel (née Chabas) live in one flat, the others rented and a pharmacy or medical tenant advertised for. Their only son, Lev, dies of tuberculosis in London at eighteen (1925)." },
    { year: '1926', note: 'Levy resigns from the project entirely; some details — the entrance stair among them — are resolved on site without him.' },
    { year: '1932–34', note: "The pediatrician Dr. Grodski-Nasirovsky lives in the building (1932). In 1934 the architect Dr. Leo Adler proposes a third floor and an International-Style reface, demanded by the city engineer Ya'akov Ben-Sira — refused for exceeding the building limits, so the Eclectic front survives unchanged." },
    { year: '1940s–50s', note: "The ground floor fills with trades — an antiques shop, a cobbler, a textile works, a sock-and-linen shop, the tailor Nissel — while Dr. Ernst Gotthelf's eye clinic runs upstairs. In 1949 the neighbouring Agrobank sues over the deafening hammering from a workshop in the house." },
    { year: '1967', note: "The city engineer declares it a 'dangerous building'; the rickety cantilevered balconies are taken down and basic repairs made." },
    { year: '1960s–80s', note: "The A. Armoni book-and-pamphlet distribution agency holds the building for two decades; then, briefly in the late 1980s, 'Pub Balfour' opens on the upper floor (the waitress Dana Berger remembered with it). By the early 2000s the house is abandoned." },
    { year: '2024', note: "The Michakashvili family — owners of Balfour 4 since 1963 — see their landmark Tel Aviv portfolio, the Balfour Street lots among it, sold in a NIS 540 million court-ordered auction after a protracted family dispute. A conservation plan (Gal Peleg Architects) has been drawn but, as of 2025, has yet to begin." },
    { year: 'Today', note: 'Vacant and derelict, its roof leaking; listed for strict conservation under plan 2650B and in the UNESCO buffer zone.' },
  ],
  thread: 'The house the city knows from its quarrel file, not its plans.',
};

export default record;
