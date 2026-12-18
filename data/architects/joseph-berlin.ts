import type { Architect } from '../types';

const record: Architect = {
  name: 'Joseph Berlin',
  active: 'In Palestine from 1921; ~70 documented Tel Aviv works, 1922–1937',
  education: 'Imperial Academy of Arts, St. Petersburg',
  styleArc: 'Eclectic → International Style',
  signature: { work: "Beit HaTe'omim", note: "Exposed silicate brick — taking early Tel Aviv's hidden building blocks and showing the material as honest structure and as ornament." },
  years: '1877–1952',
  school: 'Eclectic',
  quote: '',
  innovation:
    "Born in Mogilev in 1877, he trained at the Imperial Academy of Arts in St. Petersburg and reached Palestine in 1921, where he became chief architect of the Histadrut's Public Works Office, later Solel Boneh, and built some seventy to eighty documented works in Tel Aviv between 1922 and 1937. He practised with the engineer Richard Passovsky until 1929; his son Ze'ev Berlin later joined him. The father began in the Eclectic manner and moved toward the International Style — flat roofs, ribbon windows, ornament let go — arriving where the son's generation had started. Stairwell glazing and volumetric restraint became the shared signature.",
  works: [
    // Beit HaTe'omim (id 11), The First Power Station (id 12), Ohel Moed
    // Synagogue (id 13) and Beit Awad (id 14) are now Atlas buildings and
    // link automatically, so they are no longer listed here.
    { name: 'Zissman House', year: '1924' },
    { name: 'Anglo-Palestine Bank, 1 Jerusalem Blvd, Jaffa', year: '1925' },
    { name: 'Mograbi Cinema', year: '1928' },
    { name: 'Herzl–Lilienblum Museum, 13 Herzl Street', year: '' },
    { name: "Haaretz print works, 56 Mazeh Street — with Ze'ev Berlin", year: '1934' },
    { name: 'Arza sanatorium, Motza', year: '1923' },
  ],
};

export default record;
