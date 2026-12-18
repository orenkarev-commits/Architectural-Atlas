import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 61,
  name: 'Beit Ravnitzki',
  architect: 'Joseph Berlin',
  year: 1929,
  style: 'Art Deco',
  styleNote: 'Late Berlin — exposed silicate brick',
  address: "80 Ahad Ha'am / 40 Mazeh",
  geo: "80 Ahad Ha'am Street, Tel Aviv-Yafo, Israel",
  resolved: { lat: 32.066, lng: 34.7769 },
  image: IMG,
  whyItMatters:
    "It matters because the building's meaning is inseparable from the man who lived in it — the Atlas's clearest case of a house that reads as a portrait of its owner, one of the two editors who together assembled the canon of modern Hebrew literature.",
  materials:
    "Exposed silicate brick worked as a sculptural, geometric front — the material left to decorate itself, as at Berlin's Beit Mann — over a compact villa on a trapezoidal plot, flat-roofed, with an upper verandah; the wood windows, shutters and doors were reconstructed in the 2017–19 restoration (conservation sign: plan 2575/B).",
  timeline: [
    { year: '1929', note: 'Joseph Berlin builds the corner villa for his friend, the writer and publisher Yehoshua Hana Ravnitzki (completed 1929–30).' },
    { year: '1930s–40s', note: "Ravnitzki's home becomes a gathering point for writers and scholars; much of the work of the Dvir publishing house — which he ran with Bialik and Shmaryahu Levin — is done here at Ahad Ha'am 80." },
    { year: '2009', note: 'A memorial plaque to Ravnitzki is unveiled at the house on the 150th anniversary of his birth.' },
    { year: '2017–19', note: 'Conserved and extended (Kimmel Eshkolot Architects / Hadas Ricks), the wood joinery reconstructed.' },
  ],
  thread: 'Berlin\'s bare brick, turned Art Deco, for Bialik\'s collaborator.',
};

export default record;
