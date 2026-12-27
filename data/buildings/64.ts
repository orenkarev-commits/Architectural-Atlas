import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 64,
  name: 'Israel Kimball House',
  architect: 'Moshe Cherner',
  year: '1932–34',
  style: 'International Style',
  styleNote: "Transitional — Mania Bialik's home",
  address: '3 Melchett / 28 Mazeh',
  geo: '3 Melchett Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.06639, lng: 34.77485 },
  image: IMG,
  whyItMatters:
    "It matters for who lived in it and what it became — a plain modern apartment house that turned, through one tenant and one museum, into a keeper of the city's cultural memory. Significance carried by use, not by design.",
  materials:
    "Cubic, rendered volumes with a strong corner and broad balconies read as outdoor rooms; a central stairwell lit by a vertical 'thermometer' window. Built in stages — a two-storey north wing (1932, permit approved 31 July; plan 1929), a three-storey south wing (1934), a later third floor (1950s). Handasa file 00140280 (Gush 7451/12). Conserved and extended by Bar Orian Architects, 2019–22. The 1932 permit elevation of the Mazeh front shows two storeys with hooded windows and solid balcony parapets; by October 2011 (Google Street View) the front stood three storeys, with the corner porches glazed in.",
  timeline: [
    { year: '1932', note: 'The two-storey north wing goes up for Israel Kimball (permit approved 31 July).' },
    { year: '1934', note: 'A three-storey south wing is added.' },
    { year: '1937–1972', note: 'Mania Bialik makes it her home for some thirty-five years — a literary meeting place, drawing Tchernichovsky and the Fichmanns.' },
    { year: '1976', note: "Her former apartment opens as the first home of the Tel Aviv Municipal Theatre Museum, built around Yehuda Gabay's collection." },
    { year: '2004', note: 'The theatre archive moves to Beit Ariela; the building returns to residential and heritage life.' },
    { year: '2019–22', note: 'Conserved and extended by Bar Orian Architects as a five-storey, nine-apartment residential project.' },
  ],
  thread: "The modern house that kept the city's theatre memory.",
};

export default record;
