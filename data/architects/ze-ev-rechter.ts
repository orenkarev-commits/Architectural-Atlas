import type { Architect } from '../types';

const record: Architect = {
  name: "Ze'ev Rechter",
  active: 'Practising 1919–1960; own Tel Aviv office from 1932',
  education: 'Nikolayev Polytechnic; an engineering school in Rome (1927); a state engineering school in Paris (1929–32)',
  styleArc: 'International Style',
  signature: { work: "Engel House", note: "Pilotis — lifting the building off the ground to give the street back as shaded public space." },
  years: '1899–1960',
  school: 'International Style',
  quote: '',
  innovation:
    "One of the founders of Israeli modernism. Trained as an engineer at Nikolayev, then in Rome and Paris, Rechter brought the International Style to Tel Aviv and, at Engel House (1933), introduced pilotis to the city's housing — lifting the block off the ground to give the street back as shaded public space, a civic argument as much as a stylistic import. A founding member of the 'Chug' (Circle) group of modernists, he later partnered with Dov Karmi on the young state's landmark public buildings — Heichal HaTarbut (the Mann Auditorium) and the Helena Rubinstein Pavilion among them — and his son Yaacov Rechter carried the practice into the next generation.",
  works: [
    // Tel Aviv
    { name: 'Beit Suskin, Yehuda HaLevi Street', year: '1933–35' },
    { name: 'Beit Deboileitzky, 70 Hayarkon Street', year: '1934' },
    { name: 'Habima apartments, Chen / Gordon / Frug', year: '1934–36' },
    { name: 'Beit Friedman, 15 Zamenhof Street', year: '1936' },
    { name: 'Apartment building, 53 Frishman Street', year: '' },
    { name: 'Beit Fried, 93 Ahad Ha’am / Hashmonaim', year: '1937' },
    { name: 'Ma’oz Aviv housing', year: '1952' },
    { name: 'Helena Rubinstein Pavilion — with Dov Karmi', year: '1952–59' },
    { name: 'Heichal HaTarbut — with Dov Karmi', year: '1951–57' },
    { name: 'Court Building, Shaul HaMelech / Weizmann', year: '1959–60' },
    // Elsewhere in Israel
    { name: 'Hanna Orloff House, Paris', year: '1931' },
    { name: 'Kalia Hotel, Dead Sea', year: '1934' },
    { name: 'Convalescent home, Ma’ale HaHamisha', year: '1947' },
    { name: 'Elisha Hospital, Haifa', year: '1948' },
    { name: 'Meir Hospital, Kfar Saba', year: '1953' },
    { name: 'Kaplan Hospital, Rehovot', year: '1953' },
    { name: 'School of Archaeology, Givat Ram', year: '1956' },
    { name: 'Binyanei HaUma, Jerusalem', year: '1960' },
  ],
};

export default record;
