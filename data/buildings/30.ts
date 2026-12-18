import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 30,
  name: 'Haganah Museum',
  architect: 'Joseph Berlin',
  year: 'Early 1920s',
  style: 'Eclectic',
  styleNote: "Beit Golomb — the Haganah's secret HQ",
  address: '23 Rothschild Boulevard',
  geo: '23 Rothschild Boulevard, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.063418, lng: 34.772058 },
  image: IMG,
  whyItMatters:
    "It matters as operational architecture hidden in the open — a secret command that concealed itself by not hiding at all, on a boulevard in plain sight. A museum since 1961, after Golda Meir's campaign saved it from demolition.",
  materials:
    "Eclectic, prized for its interiors: painted cement floor tiles, 'stone-carpet' borders and ornamented walls, two rooms kept as period rooms. Berlin's early-1920s drawings are undigitised; the oldest sheet on file is a 1978 museum-era permit.",
  timeline: [
    { year: 'early 1920s', note: "Berlin's Eclectic house built for the Sharett family." },
    { year: 'late 1920s', note: "Home of Eliyahu Golomb, the Haganah's 'uncrowned commander'; the underground runs itself from here." },
    { year: '1954', note: 'A developer moves to demolish it; Golda Meir leads the campaign to save it.' },
    { year: '1961', note: 'Opens as the Haganah Museum.' },
  ],
  thread: 'A Berlin-designed house whose open balcony hid the command of an underground army.',
};

export default record;
