import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 71,
  name: 'Fried House',
  architect: 'Alexander Olitzky',
  year: 1931,
  style: 'International Style',
  styleNote: 'A one-storey house of 1931 raised to three storeys in 1933, now conserved beneath new floors',
  address: 'Mazeh 49 / Yehuda Halevi 99',
  geo: 'Yehuda Halevi 99, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065899, lng: 34.778333 },
  image: IMG,
  whyItMatters:
    "It matters because one building file shows the White City being built in instalments. The committee would not even discuss the single storey of 1931 until its owners showed how it would grow across the whole plot; within eighteen months two storeys of four-room flats had been stacked on top, and by 1935 the engineer's drawings had given the block the long cantilevered balcony bands and tall stair window of the International Style. Here the densification of Lev Tel Aviv happens not by demolition and a new apartment house but plot by plot, permit by permit, on top of a family's own home.",
  materials:
    "Walls of silicate brick: the condition is written by hand on the 1931 permit (“the walls of the building to be built of silicate”) and repeated on both 1933 permits. Floors and beams were sized in Alexander Olitzky's own stability calculation, received by the municipality on 6 November 1931 and approved on the 19th; the 1933–35 sections show a pitched timber roof truss over part of the house, the tiled roof the 2022 permit takes down. The 1931 house stood on a plot of 432.26 m², with about 92.54 m² built. Handasa file 00060990 (old file no. 3666), Gush 6936 / Helka 101, re-registered today as 7434/26. The 1935 elevation gives the stair a full-height strip window; Street View captures of 2011 and 2015 show small square windows in the tower instead (whether the strip was never built or later filled is not documented).",
  timeline: [
    { year: '1930', note: 'Joseph Berlin submits two schemes for the plot’s first owner, Ephraim Arber — a four-room house (6 June) and a two-storey block of flats (11 August). The committee approves neither (letter of 25 November 1930).' },
    { year: '1931', note: 'In October the plot passes from Arber to Shaul and Hana Fried, then living on Ahad Ha’am. Permit 1004 (plan 1057), 19 November: a single storey of four rooms, a kitchen and a bathroom, drawn and signed by the engineer Alexander Olitzky.' },
    { year: '1932', note: 'Permit 569: a boundary wall around the corner plot.' },
    { year: '1933', note: 'Permit 326 (22 February) adds a second storey of four rooms with kitchen and bathroom; permit 1041 (June) a third. Both again in silicate brick, both signed by Olitzky.' },
    { year: '1934–35', note: 'Further signed additions (30 August 1934; permit 285, 1 March 1935). The 1935 elevation shows the finished three-storey block, its balconies wrapped round the corner.' },
    { year: '1952', note: 'The office of the Association of Wire and Nail Manufacturers is listed at Mazeh 49 (press report, April 1952).' },
    { year: '1957', note: 'Permit 138, still in Shaul and Hana Fried’s names: a library fitted out on the ground floor. A car dealer advertises from “Yehuda Halevi 99, corner of Mazeh” the same year.' },
    { year: '1966–76', note: 'A room becomes a barber’s (1966, after a public notice of the request). In 1970 two rooms become a shop for Mordechai Gutman, then gain a mezzanine: R. M. Gutman sells foam-rubber mattresses and metal and aluminium furniture there into the mid-1970s.' },
    { year: '2019–22', note: 'Approved as a corner building for conservation; permit 22-0192 (7 June 2022) restores the front façades and balconies, replaces the tiled roof with two new floors and a roof flat, and adds basements and a lift (developer Ofek Batan; architect Gidi Bar-Orian).' },
    { year: '2025–26', note: 'The 2022 permit is extended to 2028 (permit 25-0859) and amended (permit 26-0036, 2 November 2026).' },
  ],
  thread: 'What else did Alexander Olitzky build in the nine years between his first signature here and his death in Bucharest in 1940?',
};

export default record;
