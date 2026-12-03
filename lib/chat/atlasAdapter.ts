// The Atlas's adapter for the atlas-chat engine: which things exist, what they are called
// (English, Hebrew, nicknames, streets) and where they stand. Names only. Every fact the
// chat states still comes from data/*.ts through lib/localAssistant.ts.
import { buildings } from '../../data/buildings';
import { architects } from '../../data/architects';
import { terms } from '../../data/terms';
import { styleEntries } from '../../data/styles';
import type { ChatAdapter, ChatEntity } from './engine';

// ── Hebrew names (lexical aliases of names already in the data, not facts) ──
// Architect surnames → Hebrew spellings.
const HEB_PEOPLE_SRC: Record<string, string[]> = {
  berlin: ['יוסף ברלין', 'ברלין'],
  magidovitch: ['יהודה מגידוביץ', "מגידוביץ'", 'מגידוביץ', 'Magidovich', 'Megidovitch'],
  rechter: ['זאב רכטר', 'רכטר', 'Rekhter'],
  karmi: ['דב כרמי', 'כרמי', 'Carmi'],
  levy: ['אלכסנדר לוי', 'Levi'],
  minor: ['יוסף מינור', 'מינור'],
  cherner: ["משה צ'רנר", 'צרנר', "צ'רנר", 'Tcherner', 'Czerner'],
  chelouche: ['זכי שלוש', 'שלוש', 'Shlush', 'Chlouche'],
  averbuch: ['גניה אוורבוך', 'אוורבוך', 'Auerbuch', 'Averbukh'],
  tobia: ['דוד טוביה', 'טוביה', 'Tuvia'],
  rubin: ['קרל רובין'],
  tiner: ['טינר', 'א. טינר'],
  balder: ['שמואל בלדר', 'בלדר'],
  cohn: ['לוטה כהן', 'Lotte Kohn'],
  hütt: ['פנחס היט', 'Hutt', 'Huett'],
  tabachnik: ['טבצ\'ניק', 'טבצניק'],
  chaikin: ['בנימין חייקין', 'חייקין'],
  shulman: ['בן עמי שולמן', 'שולמן'],
  hershkovitz: ['דב הרשקוביץ', 'הרשקוביץ'],
  gut: ['ארפד גוט'],
  nadler: ['נדלר', 'שולמית נדלר', 'מיכאל נדלר'],
  zuckerman: ['יהודה צוקרמן', 'צוקרמן'],
  bijonski: ['ביז\'ונסקי', 'Bizhonski'],
  steller: ['פריץ שטלר'],
  wennagel: ['ונגל'],
  blaks: ['זברודסקי', 'בלקס', 'Zabrodski'],
  klein: ['אייל קליין'],
  kris: ['חיים קריס', 'קריס'],
};
const HEB_PEOPLE: Record<string, string[]> = HEB_PEOPLE_SRC;

// Building id → Hebrew names / common nicknames.
const HEB_BUILDINGS: Record<number, string[]> = {
  3: ['בית הפגודה', 'הפגודה', 'Pagoda'],
  4: ['בית ביאליק'],
  5: ['מגדל המים', 'Water Tower'],
  9: ['בית מן'],
  10: ['בית ברלין'],
  11: ['בית התאומים', 'Twins House'],
  12: ['תחנת הכוח', 'תחנת הכח', 'Power Station'],
  13: ['אוהל מועד'],
  17: ['בית הכנסת הגדול', 'Great Synagogue'],
  18: ['כיכר דיזנגוף', 'ככר דיזנגוף'],
  19: ['בית ליבלינג'],
  20: ['קולנוע אסתר', 'Esther Cinema'],
  21: ['בית הכדים', 'House of Jugs'],
  23: ['אוהל שם'],
  26: ['בית לוין'],
  27: ['בית בן גוריון', 'בית בן-גוריון'],
  29: ['היכל העצמאות', 'בית דיזנגוף', 'Dizengoff House'],
  30: ['מוזיאון ההגנה', 'בית ההגנה'],
  31: ['מוזיאון רובין', 'בית ראובן'],
  32: ["בית העיר", 'Beit Hair'],
  36: ['בית קרול'],
  44: ['בריכת הטמפלרים'],
  48: ['בית הצריחים', 'Pensionnat'],
  70: ["בית הספר אחד העם"],
};


const clean = (s: string) => s.replace(/\s*\(attributed\)$/, '').trim();
const surname = (n: string) => clean(n).split(/\s+/).pop()!.toLowerCase();

function nameVariants(name: string): string[] {
  const parts = name.split(/\s*\/\s*|\s*[()“”]\s*|\s+—\s+/).map((p) => p.replace(/^the\s+/i, '').trim()).filter((p) => p.length > 2);
  const out = new Set<string>(parts);
  for (const p of parts) {
    const beit = p.match(/^Beit\s+(.+)$/i);
    if (beit) { out.add(`${beit[1]} House`); out.add(`Bait ${beit[1]}`); out.add(`Beth ${beit[1]}`); }
    const house = p.match(/^(.+?)\s+House$/i);
    if (house) out.add(`Beit ${house[1]}`);
  }
  out.delete(name);
  return Array.from(out);
}

/** "16 Rothschild Boulevard" → ["16 Rothschild", "Rothschild 16"]: an address with its number names one building. */
function numberedOf(address: string): string[] {
  const out: string[] = [];
  for (const seg of address.split(/\s*\/\s*/)) {
    const s = seg.replace(/\(.*?\)/g, '').replace(/\b(Street|Blvd|Boulevard|St\.?|Square)\b/gi, '').replace(/\s+/g, ' ').trim();
    const a = s.match(/^(\d+)[–-]?\d*\s+(.+)$/), b = s.match(/^(.+?)\s+(\d+)$/);
    const [num, street] = a ? [a[1], a[2]] : b ? [b[2], b[1]] : [null, null];
    if (num && street) out.push(`${num} ${street}`, `${street} ${num}`);
  }
  return out;
}

function streetsOf(address: string): string[] {
  return address
    .split(/\s*\/\s*/)
    .map((s) => s.replace(/\(.*?\)/g, '').replace(/\d+[–-]?\d*/g, '').replace(/\b(Street|Blvd|Boulevard|St\.?|corner|Square)\b/gi, '').trim())
    .filter((s) => s.length >= 4);
}

const archEntities: ChatEntity[] = (architects as any[]).map((a) => ({
  key: `a:${a.name}`,
  kind: 'architect',
  name: a.name,
  // A bare surname ("Berlin") names the person too; the composer decides person vs city by the question.
  aliases: [...(surname(a.name).length >= 4 && !a.name.includes('&') ? [clean(a.name).split(/\s+/).pop()!] : []), ...(HEB_PEOPLE[surname(a.name)] ?? [])],
  person: true,
}));

const buildingEntities: ChatEntity[] = (buildings as any[]).map((b) => {
  const arch = (architects as any[]).find((a) => surname(a.name) === surname(String(b.architect)));
  return {
    key: `b:${b.id}`,
    kind: 'building',
    name: b.name,
    aliases: [...nameVariants(b.name), ...numberedOf(String(b.address ?? '')), ...(HEB_BUILDINGS[b.id] ?? [])],
    streets: streetsOf(String(b.address ?? '')),
    geo: b.resolved,
    related: arch ? [`a:${arch.name}`] : [],
  };
});

const styleEntities: ChatEntity[] = styleEntries.filter((s) => s.kind === 'style').map((s) => ({ key: `s:${s.name}`, kind: 'style', name: s.name }));
const termEntities: ChatEntity[] = (terms as any[]).map((t) => ({ key: `t:${t.term}`, kind: 'term', name: String(t.term).replace(/\s*\(.*\)$/, '') }));

export const atlasAdapter: ChatAdapter = {
  entities: [...buildingEntities, ...archEntities, ...styleEntities, ...termEntities],
  phrases: PHRASES(),
  vocabulary: ['international', 'eclectic', 'bauhaus', 'modernism', 'brutalist', 'ottoman', 'pilotis', 'balcony', 'balconies', 'thermometer', 'window', 'windows', 'concrete', 'silicate', 'brick', 'kurkar', 'plaster', 'synagogue', 'cinema', 'museum', 'tower', 'school', 'hotel', 'jaffa', 'sarona', 'templer', 'rothschild', 'allenby', 'dizengoff', 'designed', 'architect'],
};

function PHRASES(): [string, string][] {
  return [
    // questions
    ['מי תכנן את', 'who designed'], ['מי תכנן', 'who designed'], ['מי בנה את', 'who built'], ['מי בנה', 'who built'],
    ['מי האדריכל של', 'who was the architect of'], ['מי האדריכל', 'who was the architect'], ['מי היה', 'who was'],
    ['מתי נבנה', 'when was it built'], ['מתי נבנתה', 'when was it built'], ['באיזו שנה', 'what year'], ['מתי', 'when'],
    ['איפה', 'where'], ['למדה', 'study'], ['למד', 'study'], ['הוסמך', 'qualified'], ['השתלם', 'trained'], ['נולדה', 'born'], ['נולד', 'born'], ['היכן', 'where'], ['ממה עשוי', 'what is it made of'], ['ממה בנוי', 'what is it made of'], ['חומרים', 'materials'],
    ['למה זה חשוב', 'why does it matter'], ['למה', 'why'], ['מה הסיפור של', 'what is the story of'], ['מה הסיפור', 'what is the story'], ['סיפור', 'story'],
    ['מה זה', 'what is'], ['מה זאת', 'what is'], ['ספר לי על', 'tell me about'], ['תספר לי על', 'tell me about'], ['ספרי לי על', 'tell me about'],
    ['אילו בניינים', 'which buildings'], ['איזה בניינים', 'which buildings'], ['כל הבניינים', 'all buildings'], ['בניינים של', 'buildings by'],
    ['השוואה בין', 'compare'], ['לעומת', 'versus'], ['ההבדל בין', 'difference between'],
    ['הבניין שליד', 'the one next to'], ['הבית שליד', 'the one next to'], ['שליד', 'next to'], ['ליד', 'next to'], ['בסמוך ל', 'next to'], ['סמוך ל', 'next to'], ['השכן של', 'next to'],
    ['הוא', 'he'], ['היא', 'she'], ['שלו', 'his'], ['שלה', 'her'], ['אותו', 'it'], ['הבניין הזה', 'this building'], ['הבית הזה', 'this building'], ['הזה', 'it'], ['זה', 'it'],
    ['בניין', 'building'], ['בית', 'house'], ['אדריכל', 'architect'], ['סגנון', 'style'],
    // styles and words
    ['באוהאוס', 'Bauhaus'], ['הסגנון הבינלאומי', 'International Style'], ['בינלאומי', 'International Style'], ['העיר הלבנה', 'White City'],
    ['אקלקטי', 'Eclectic'], ['אקלקטיות', 'Eclectic'], ['ארט דקו', 'Art Deco'], ['ברוטליזם', 'Brutalist'], ['ברוטליסטי', 'Brutalist'], ["עות'מאני", 'Ottoman'], ['עותמאני', 'Ottoman'],
    ['פילוטיס', 'pilotis'], ['עמודים', 'pilotis'], ['חלון תרמומטר', 'thermometer window'], ['מרפסות', 'balconies'], ['מרפסת', 'balcony'],
    ['כורכר', 'kurkar'], ['בטון מזוין', 'reinforced concrete'], ['בטון', 'concrete'], ['לבני סיליקט', 'silicate brick'], ['סיליקט', 'silicate'], ['טיח', 'plaster'],
    // streets and places
    ['שדרות רוטשילד', 'Rothschild'], ['רוטשילד', 'Rothschild'], ['בלפור', 'Balfour'], ['אלנבי', 'Allenby'], ['ביאליק', 'Bialik'],
    ['מזא"ה', 'Mazeh'], ['מזאה', 'Mazeh'], ['אחד העם', "Ahad Ha'am"], ['שיינקין', 'Sheinkin'], ['שינקין', 'Sheinkin'], ['יהודה הלוי', 'Yehuda Halevi'],
    ['הירקון', 'HaYarkon'], ['רמב"ם', 'Rambam'], ['רמבם', 'Rambam'], ['נחלת בנימין', 'Nachalat Binyamin'], ['אידלסון', 'Idelson'], ['יפת', 'Yefet'],
    ['יפו', 'Jaffa'], ['שרונה', 'Sarona'], ['דיזנגוף', 'Dizengoff'], ['בן גוריון', 'Ben-Gurion'], ['מלצ\'ט', 'Melchett'], ['גאולה', 'Geula'], ['הכרמל', 'HaCarmel'], ['קרל נטר', 'Karl Netter'],
    // common English slips the spelling pass would not catch
    ['bauhaus', 'International Style'], ['white city', 'International Style'], ['brutalism', 'Early Brutalist'], ['art-deco', 'Art Deco'],
    ['whos', 'who is'], ['who’s', 'who is'], ['wat', 'what'], ['wen', 'when'], ['wich', 'which'], ['desinged', 'designed'], ['disigned', 'designed'],
  ];
}
