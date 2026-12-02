/**
 * The architects' journeys — birthplaces, the cities where they studied and practised,
 * and how they reached Tel Aviv. The same data drives the interactive journeys map
 * (assets/web/architects-journeys.html) and "Ask the Atlas". It includes the wider
 * "Circle" — architects we know were part of the generation and crossed the same cities,
 * even where the Atlas holds no building by them yet. Mirror changes to the vault.
 */
export type JourneyStopType = 'birth' | 'study' | 'practice' | 'immigration' | 'return' | 'emigration';
export interface JourneyStop { city: string; type: JourneyStopType }
export interface JourneyArchitect {
  /** Has a full Atlas architect page / buildings (false = wider Circle). */
  inAtlas: boolean;
  name: string;
  dates: string;
  stops: JourneyStop[];
}

export const journeys: JourneyArchitect[] = [
  { inAtlas: false, name: 'Richard Kauffmann', dates: '1887–1920', stops: [['Frankfurt','birth'],['Munich','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: "Ze'ev Haller", dates: '1884–1933', stops: [['Gleiwitz','birth'],['Dresden','study'],['Zittau','study'],['Darmstadt','study'],['Leipzig','practice'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Erich Mendelsohn', dates: '1887–1941', stops: [['Allenstein','birth'],['Munich','study'],['Berlin','study'],['Berlin','practice'],['London','emigration'],['Jerusalem','practice'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Lotte Cohn', dates: '1893–1983', stops: [['Berlin','birth'],['Berlin','study'],['Jerusalem','immigration'],['Berlin','return'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Itzchak Rapoport', dates: '1901–?', stops: [['Berdichev','birth'],['Tel Aviv','immigration'],['Alexandria','study'],['Tel Aviv','return'],['Berlin','study'],['Paris','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Leo Adler', dates: '1891–?', stops: [['Kerch','birth'],['Berlin','study'],['Munich','study'],['Dresden','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Arieh Sharon', dates: '1900–1984', stops: [['Jarosław','birth'],['Tel Aviv','immigration'],['Dessau','study'],['Berlin','practice'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Genia Averbuch', dates: '1909–1977', stops: [['Smila','birth'],['Tel Aviv','immigration'],['Rome','study'],['Ghent','study'],['Brussels','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Dov Karmi', dates: '1905–1962', stops: [['Zhvanets','birth'],['Jerusalem','immigration'],['Ghent','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: "Ze'ev Rechter", dates: '1899–1960', stops: [['Kovalivka','birth'],['Tel Aviv','immigration'],['Rome','study'],['Paris','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Joseph Neufeld', dates: '1899–?', stops: [['Monastyryska','birth'],['Tel Aviv','immigration'],['Rome','study'],['Vienna','study'],['Berlin','practice'],['Moscow','practice'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Sam Barkai', dates: '1898–?', stops: [['Novorossiysk','birth'],['Tel Aviv','immigration'],['Venice','study'],['Paris','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Yaakov Ben Sira', dates: '1899–?', stops: [['Kyiv','birth'],['Tel Aviv','immigration'],['London','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Joseph Berlin', dates: '1877–1952', stops: [['Mogilev','birth'],['St. Petersburg','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Yehuda Magidovitch', dates: '1886–1961', stops: [['Uman','birth'],['Odessa','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Zaki Chelouche', dates: '1893–1973', stops: [['Jaffa','birth'],['Lausanne','study'],['Paris','study'],['Paris','practice'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: false, name: 'Robert Chelouche', dates: '1904–?', stops: [['Jaffa','birth'],['Paris','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Alexander Levy', dates: '1883–1942', stops: [['Berlin','birth'],['Berlin','study'],['Tel Aviv','immigration'],['Berlin','return'],['Paris','emigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Joseph Minor', dates: '1885–1966', stops: [['Moscow','study'],['Berlin','practice'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Moshe Cherner', dates: '1879–1962', stops: [['Chernivtsi','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Carl Rubin', dates: '1899–1955', stops: [['Vienna','study'],['Tel Aviv','immigration'],['Berlin','practice'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Benjamin Chaikin', dates: '1883–1950', stops: [['St. Petersburg','birth'],['London','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Ben-Ami Shulman', dates: '1907–1986', stops: [['Jaffa','birth'],['Brussels','study'],['Tel Aviv','return']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Dov Hershkovitz', dates: '1878–1935', stops: [['Kakhovka','birth'],['St. Petersburg','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Arpad Gut', dates: '1877–1948', stops: [['Kéthely','birth'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Pinhas Hütt', dates: '1888–1949', stops: [['Lwów','birth'],['Chernivtsi','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Yehoshua Tabachnik', dates: '', stops: [['Dubova','birth'],['Odessa','study'],['Jerusalem','study'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
  { inAtlas: true, name: 'Yehuda Zuckerman', dates: '', stops: [['Gedera','birth'],['Tel Aviv','immigration']].map(s => ({ city: s[0], type: s[1] as JourneyStopType })) },
];

function surname(name: string): string {
  return (name.toLowerCase().replace(/ \(attributed\)$/, '').split(/\s+/).pop()) || '';
}
export function journeyFor(name: string): JourneyArchitect | null {
  const sn = surname(name);
  return journeys.find((j) => surname(j.name) === sn) ?? null;
}
/** Cities where someone studied or practised (not merely born/passed through). */
export function trainingCities(j: JourneyArchitect): string[] {
  return Array.from(new Set(j.stops.filter((s) => s.type === 'study' || s.type === 'practice').map((s) => s.city)));
}
/** Architects who studied or practised in a given city. */
export function whoTrainedIn(city: string): JourneyArchitect[] {
  const c = city.toLowerCase();
  return journeys.filter((j) => j.stops.some((s) => (s.type === 'study' || s.type === 'practice') && s.city.toLowerCase() === c));
}
/** Other architects who shared a training city with this one — i.e. crossed paths. */
export function crossedPathsWith(name: string): { name: string; cities: string[] }[] {
  const me = journeyFor(name);
  if (!me) return [];
  const mine = new Set(trainingCities(me).map((c) => c.toLowerCase()));
  const out: { name: string; cities: string[] }[] = [];
  for (const j of journeys) {
    if (surname(j.name) === surname(me.name)) continue;
    const shared = trainingCities(j).filter((c) => mine.has(c.toLowerCase()));
    if (shared.length) out.push({ name: j.name, cities: shared });
  }
  return out;
}
