import type { Architect } from '../types';

const record: Architect = {
  name: 'Pinhas Hütt',
  active: 'In Tel Aviv from the early 1920s',
  education: 'Architecture at the Polytechnic in Czernowitz (Bukovina); opened his own practice in his native Lwów before emigrating',
  styleArc: 'Eclectic → Art Deco → International Style',
  signature: { work: 'Beit Gross', note: "Bialik Street's densest eclectic ornament, a late flourish before the modern turn." },
  years: '1888–1949',
  school: 'Eclectic',
  quote: '',
  innovation:
    "Born in Lwów (Lviv) in Galicia in 1888, Hütt studied architecture at the Polytechnic in Czernowitz and practised in his home city before coming to Tel Aviv, where much of the picture we carry of the city's founding years is his — a prolific hand behind residential houses along Rothschild Boulevard and a series of synagogues, worked in a dense, confident eclecticism. His Bialik Street houses read as the last, most ornamented phase before the modernist turn: the Gross House (Bialik 9, 1928) in full eclectic dress, and the Dina Shoshana Goldberg House (Bialik 15, 1929) already sliding toward Art Deco. He died in Tel Aviv in 1949.",
  works: [
    { name: 'Gross House, 9 Bialik Street', year: '1928' },
    { name: 'Dina Shoshana Goldberg House, 15 Bialik Street (Art Deco)', year: '1929' },
    { name: '48 Rothschild Boulevard (International Style)', year: '1933' },
    { name: 'Yitzhaki House, 89–91 Rothschild Boulevard (International Style)', year: '1935' },
    { name: '65 Hovevei Zion Street (International Style)', year: '1935' },
    { name: 'Residential houses along Rothschild Boulevard, and several synagogues', year: '1920s' },
  ],
};

export default record;
