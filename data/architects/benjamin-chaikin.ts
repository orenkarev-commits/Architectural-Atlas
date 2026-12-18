import type { Architect } from '../types';

const record: Architect = {
  name: 'Benjamin Chaikin',
  active: 'Jerusalem practice from 1920; British Army major (Royal Engineers) in both World Wars',
  education: 'Architectural School, London; Fellow of the RIBA and member of the Institute of Structural Engineers',
  styleArc: 'Restrained classical modernism',
  signature: { work: 'Strauss Health Center', note: 'Dignified civic architecture — an H-shaped preventive-health centre wrapped around a therapeutic garden, meticulous and modestly monumental.' },
  years: '1883–1950',
  school: 'Eclectic',
  quote: '',
  innovation:
    "Born in St Petersburg in 1883, son of Rabbi Avigdor Chaikin (Chief Minister of London's Federation of Synagogues), he trained in architecture in London and qualified as a district surveyor before the First World War. He came to Palestine with the British Army under Allenby, and after demobilisation in 1920 built a Jerusalem practice — a Fellow of the RIBA who, though he never signed up to the International Style, worked in a restrained, meticulous manner of modest monumental proportions for wealthy and official clients. His best-known work is the King David Hotel in Jerusalem (with Emil Vogt); in Tel Aviv, the Strauss Health Center is his mark on the Atlas.",
  works: [
    { name: 'King David Hotel, Jerusalem — with Emil Vogt', year: '1929–31' },
    { name: 'Open-air theatre, Hebrew University, Mount Scopus', year: '' },
    { name: 'Nathan & Lina Strauss Health Center, 14 Balfour Street — with engineer Arpad Gut', year: '1928–30' },
  ],
};

export default record;
