import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 20,
  name: 'Cinema Esther',
  architect: 'Yehuda Magidovitch',
  year: 1939,
  style: 'International Style',
  styleNote: 'Broke the Dizengoff Square rules — now the Cinema Hotel',
  address: '1 Zamenhof Street / Dizengoff Square',
  geo: '1 Zamenhof Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.078025, lng: 34.77477 },
  image: IMG,
  whyItMatters:
    "It matters because it tested a limit: could one building defy the rule of the square? Alone on Averbuch's ring, this picture palace refused the shared curving face the plan imposed on every other plot — an architectural rule-break matched by a mechanical first inside it.",
  materials:
    "Rendered concrete raised on pilotis with a concave street front; balconies wrapping from the Zamenhof corner as applied relief. A 1,000-seat auditorium serviced by the country's first central air-conditioning (a Carrier system).",
  timeline: [
    { year: '1938–39', note: "Magidovitch and his son build the picture palace for Moshe and Esther Netanel — Moshe a merchant and leader of the Jewish community of Aden, who named the cinema for the wife he had married against her family's wishes." },
    { year: '1939', note: "Opens with 'Snow White' and Israel's first central air-conditioning — a 1,000-seat hall that becomes MGM's central house in the country." },
    { year: '1948–1993', note: "Run for over half a century by the Netanel–Goldschmid family (Tikva Netanel manages it from 1948 to 1987); later leased to Israel Theatres, it closes as a cinema in 1993." },
    { year: '1998', note: 'Reopens as the Cinema Hotel — a boutique hotel keeping the old projector, seats and posters as its story.' },
  ],
  thread: "The picture palace that refused the square's uniform — and cooled its air first.",
};

export default record;
