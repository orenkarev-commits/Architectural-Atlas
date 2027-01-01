import type { Building } from '../types';

// Hero is a real, CC BY 2.5 photograph of this building (Israel Parker / PikiWiki
// Israel, 2025), not the shared placeholder — the façade with its gilded copper dome.
const IMG = require('../../assets/images/pictures/shimon-rokach-36-beit-rokach-exterior-2025.jpg');

const record: Building = {
  id: 76,
  name: 'Rokach House',
  // No architect is documented for the original 1887 house: it was raised for Shimon
  // Rokach, the neighbourhood's initiator, in the owner-built manner of the first Neve
  // Tzedek plots, and no source names a designer. The only attributed hand is for the
  // 1891 upper storey and copper dome, which secondary accounts credit to an unnamed
  // foreign architect — "Czech" in one source, "Austrian" in another (conflicting, no
  // name). Architect therefore stands as Unknown; see materials & timeline.
  architect: 'Unknown',
  year: 1887,
  style: 'Ottoman Era',
  styleNote: "Neve Tzedek founder's house; copper dome added 1891",
  address: '36 Shimon Rokach Street, Neve Tzedek',
  geo: '36 Shimon Rokach Street, Neve Tzedek, Tel Aviv-Yafo, Israel',
  // From the he.wikipedia infobox coordinate 32°03′40″N 34°46′01″E, decimalised.
  resolved: { lat: 32.06111, lng: 34.7669 },
  image: IMG,
  whyItMatters:
    "This is, by a common telling, the house the city grew out of. Shimon Rokach (1863–1922), a merchant and community leader in Jaffa and a driving force behind the founding of Neve Tzedek, raised it in 1887 on the sandy edge of the new quarter — one of the first ten houses of the first Jewish neighbourhood outside Jaffa's walls, twenty-two years before Ahuzat Bayit became Tel Aviv. What makes it legible today is less the original low house than what happened to it: in 1891 a second storey and a dome of gilded copper were added, the one flourish of fashion on a plot of pioneering plainness, and the upper floor became the neighbourhood's committee room — the nearest thing the young quarter had to a town hall. After Rokach's death in 1922 his children gave the house away as a public institution; it served B'nai B'rith as a day nursery and then a library, fell empty, decayed, and was marked for demolition before his granddaughter, the sculptor Lea Majaro-Mintz, bought it in 1982 and opened it in 1984 as a museum of the neighbourhood's beginnings. It matters as the surviving fabric of the city's own origin story, and as one of the first conservation rescues that turned Neve Tzedek from a slum-in-waiting into a protected quarter.",
  materials:
    "Read from period-source descriptions and from modern photographs of the building as it stands; the original drawings were not available to this session, so the structure and original wall material are not documented here. Sources agree the house began as a single low storey with its kitchen and privies built outside the house, in the manner of the first Neve Tzedek plots; a rendered (plastered) masonry body is what the photographs show, but no sheet confirms the wall construction. The building's signature is an added upper storey of 1891 carrying a dome of golden (gilded) copper — the material named by the Hebrew sources — which still dominates the roofline. Arched openings and a low parapet are visible in the 2025 photographs. Which fabric is 1887, which 1891, and what the 1982–84 restoration renewed are not separated in the sources reviewed; the restoration is described as done 'while preserving its original character'.",
  timeline: [
    { year: '1887', note: "House built at the edge of Neve Tzedek for Shimon Rokach, an initiator and founder of the neighbourhood — one of its first ten houses. A single storey, with kitchen and privies outside (he.wikipedia; Council for the Preservation of Heritage Sites; batim-il)." },
    { year: '1891', note: 'A second storey and a dome of gilded copper added, attributed to an unnamed foreign architect — "Czech" in the Hebrew Wikipedia account, "Austrian" in other secondary sources (conflicting; no name). The upper floor served as the neighbourhood committee room (בית הוועד).' },
    { year: '1922', note: "Shimon Rokach dies. His children donate the house as a public institution; it is given to B'nai B'rith, which runs a day nursery and later a library there (he.wikipedia)." },
    { year: 'mid-20th c.', note: 'The house falls out of use, decays, and is at one point slated for demolition (REPORTED; exact dates not established).' },
    { year: '1982', note: "Bought by Rokach's granddaughter, the sculptor Lea Majaro-Mintz, who restores it 'while preserving its original character' (he.wikipedia; Tal Bashan, Maariv, 13 Jan 1984)." },
    { year: '1984', note: 'Opened to the public as a museum of Neve Tzedek\'s history and a gallery of Majaro-Mintz\'s sculpture. The restoration is later recognised by the Ford Foundation and the Council for the Preservation of Buildings and Settlement Sites.' },
  ],
  thread:
    "The year is firm — 1887, one of Neve Tzedek's first ten houses — but the designer is not: no source names an architect for the house itself, and the 1891 dome is credited only to an unnamed 'Czech' or 'Austrian' hand (conflicting). Open items: the Handasa/municipal file, the original plans, and a firm name or 'unknown' for the 1891 addition; a genuine period photograph for the gallery (see pictures BACKFILL).",
};

export default record;
