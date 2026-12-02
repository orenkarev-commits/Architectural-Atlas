/**
 * City-context knowledge for "Ask the Atlas" — the images on the Changing City page and
 * the themes of Tel Aviv's growth. Plain, sourced prose kept in step with
 * app/context/gallery.tsx. Lets the chat describe the pictures (Niemeyer's Kikar
 * HaMedina, the 1930s aerial, Nordiya/Dizengoff) and answer on the city's development.
 */
export interface ContextImage { key: string; title: string; description: string; keywords: string[] }
export interface ContextTopic { key: string; title: string; body: string; keywords: string[] }

export const contextImages: ContextImage[] = [
  {
    key: 'aerial',
    title: 'Herbert Samuel Square — the seafront, early 1930s',
    description:
      'An aerial photograph of Herbert Samuel Square and the seafront, showing the city at the peak of its Eclectic building boom — villas with their domes and arcades crowding the shoreline, the sea on one side and open sand still on the other — just before the International Style took over as the primary language of the next, far larger expansion. From the Library of Congress “Air Views of Palestine” series.',
    keywords: ['aerial', 'seafront', 'beach', 'dunes', 'herbert samuel', 'library of congress', 'air views', 'san remo', '1930s', 'old photo', 'eclectic boom'],
  },
  {
    key: 'niemeyer',
    title: 'Oscar Niemeyer · Kikar HaMedina, 1960s',
    description:
      'A sketch by the Brazilian modernist Oscar Niemeyer for the great circular plaza of Kikar HaMedina — part of the international pull that drew architects from around the world to shape Tel Aviv. Niemeyer crossed an ocean to propose a scheme for the city.',
    keywords: ['niemeyer', 'oscar', 'kikar hamedina', 'kikar medina', 'brazilian', 'circular plaza', 'state square'],
  },
  {
    key: 'nordiya',
    title: 'Nordiya from the air, 1959',
    description:
      'The dense Nordiya quarter on the diagonal of Dizengoff in 1959 — a working neighbourhood of small houses, photographed shortly before it was cleared.',
    keywords: ['nordiya', '1959', 'quarter', 'cleared', 'working neighbourhood'],
  },
  {
    key: 'dizengoff-centre',
    title: 'Dizengoff Centre over the former Nordiya, 1986',
    description:
      'Dizengoff Centre — one of Israel’s first shopping malls — built over the ground of the cleared Nordiya quarter: the city rebuilding itself on top of itself, a mall where a neighbourhood had been.',
    keywords: ['dizengoff centre', 'dizengoff center', 'mall', '1986', 'shopping'],
  },
];

export const contextTopics: ContextTopic[] = [
  {
    key: 'founding',
    title: 'From the dunes — Ahuzat Bayit, 1909',
    body:
      'Sixty-six families gathered on the sand north of Jaffa and divided the first plots by a lottery of grey and white seashells. They called the neighbourhood Ahuzat Bayit — “homestead” — and soon renamed it Tel Aviv, the “hill of spring” from Herzl’s novel. It began as a garden suburb of Jaffa and grew into the first Hebrew city.',
    keywords: ['ahuzat bayit', 'founded', 'founding', '1909', 'seashell', 'lottery', 'first hebrew city', 'dunes', 'jaffa'],
  },
  {
    key: 'eclectic',
    title: 'The Eclectic city — Herzl and Rothschild',
    body:
      'The young city’s first grand streets — Herzl, closed by the Herzliya Gymnasium, and the planted spine of Rothschild Boulevard — were built in the Eclectic manner: European, Oriental and local motifs mixed in search of a style for a national revival. Arches, domes and turrets, Stars of David and Hebrew lettering set into stucco.',
    keywords: ['eclectic', 'herzl', 'rothschild', 'gymnasium', 'herzliya', 'ornament', 'red city'],
  },
  {
    key: 'geddes',
    title: 'The grid reaches the Yarkon — Geddes, 1925',
    body:
      'The Scottish planner Patrick Geddes laid out the quarters north of the centre as a humane grid of main avenues and quiet inner “home blocks” of shared gardens, running to the Yarkon river. It is the map Tel Aviv still lives on.',
    keywords: ['geddes', 'patrick geddes', 'grid', 'plan', '1925', 'yarkon', 'home blocks'],
  },
  {
    key: 'white-city',
    title: 'The White City — the International Style',
    body:
      'Through the 1930s, architects trained in Europe — many Bauhaus alumni — rebuilt the centre in the International Style, strongly shaped by the Bauhaus: flat roofs as terraces, smooth white walls, long ribbon windows, shading balconies and the slender vertical “thermometer” of the stairwell. Together these thousands of buildings make the White City, recognised by UNESCO in 2003 as the largest concentration of the style in the world.',
    keywords: ['white city', 'international style', 'bauhaus', 'unesco', 'modernis', 'ribbon window', 'thermometer', '1930s'],
  },
  {
    key: 'clearances',
    title: 'The city clears itself — Manshiya and Nordiya',
    body:
      'Growth also meant erasure. Manshiya, the mixed seafront quarter between Tel Aviv and Jaffa, was largely cleared in the decades after 1948; much of its ground became Charles Clore Park along the shore. Nordiya, a dense working neighbourhood on the diagonal of Dizengoff, was swept away in the 1970s–80s for Dizengoff Centre. The city that rose from sand rebuilt on top of itself.',
    keywords: ['manshiya', 'manshiyya', 'nordiya', 'cleared', 'demolished', 'charles clore', 'clore park', 'dizengoff centre', 'erasure'],
  },
];
