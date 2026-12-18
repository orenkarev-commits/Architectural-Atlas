import type { Architect } from '../types';

const record: Architect = {
  name: 'Yehuda Magidovitch',
  active: "Tel Aviv's first chief engineer, 1920; own firm from 1923 (until a 1954 stroke)",
  education: 'Studied in Odessa',
  styleArc: 'Eclectic → Art Deco → International Style',
  signature: { work: "The Great Synagogue", note: "The city's most prolific hand — civic theatre carried from Eclectic through Art Deco into the International Style." },
  years: '1886–1961',
  school: 'Eclectic → Art Deco',
  quote: '',
  innovation:
    "Tel Aviv's first city engineer, appointed in 1920, and then — from 1923, working through his own firm — its most prolific architect, with several hundred buildings to his hand. He began in the eclectic manner of the 1920s and moved through Art Deco toward the International Style, without ever quite letting go of a personal, ornamental signature. In that eclectic decade he was among the first to set Bezalel ceramic tiles into his façades — the Moorish Kavalkin House on Rothschild, named in Boris Schatz's letter to the mayor — and his orientalism ran Spanish-Moorish rather than local-Arab. The Great Synagogue on Allenby is his most public gesture.",
  works: [
    { name: 'Kavalkin House, 44 Rothschild Boulevard — Moorish, with Bezalel tiles', year: '1924' },
    { name: 'Ismaylov House, 93 Allenby Street', year: '1925' },
    { name: 'Moshav Zekenim Synagogue, 89 Allenby Street — twelve-tribes Bezalel tiles', year: '1928' },
  ],
};

export default record;
