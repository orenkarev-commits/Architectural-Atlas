import type { Architect } from '../types';

const record: Architect = {
  name: 'Dov Hershkovitz',
  active: 'Second city engineer of Tel Aviv, 1924–1927',
  education: 'The State Institute for Civil Engineers, St Petersburg — academic training in engineering and architecture; schooled in Kherson',
  styleArc: 'Eclectic → Art Deco → International Modern',
  signature: { work: "Ahad Ha'am School", note: 'Civic architecture as visual curriculum — a Bezalel ceramic façade fused into a public school entrance.' },
  years: '1878–1935',
  school: 'Eclectic',
  quote: '',
  innovation:
    "Born Boris Hershkovitz in Kakhovka, Ukraine, in 1878, he trained at the State Institute for Civil Engineers in St Petersburg and built a full career in the Russian Empire before Zionism — seven years as city engineer of Taganrog, then architect-engineer in Kharkiv, and after the Revolution chief engineer of the Don region. In 1923 he came to Tel Aviv at the personal invitation of his friend Mayor Meir Dizengoff and became the city's second municipal engineer (1924–27), a post from which he shaped the young town's civic fabric — its first schools, its hospital, its memorials — moving fluently from eclecticism through Art Deco to the International Modern. His Ahad Ha'am School (1924), the city's first municipal school, wears a Bezalel-made ceramic façade as a public argument for Hebrew education. He died in Jerusalem in 1935 and is buried at Trumpeldor.",
  works: [
    { name: "Ahad Ha'am (Municipal) School, 37 Ahad Ha'am Street", year: '1924' },
    { name: 'Commercial High School, 30 Geula Street', year: '1925' },
    { name: 'Hadassah Hospital, Balfour Street', year: '1925–29' },
    { name: 'The Red House, HaYarkon Street (Histadrut headquarters)', year: '1923–26' },
    { name: 'Renovation of Beit Dizengoff, 16 Rothschild Boulevard', year: 'late 1920s' },
    { name: 'Talpiot Girls’ School', year: '1926' },
  ],
};

export default record;
