import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 16,
  name: 'Beit Brown',
  architect: 'Zaki Chelouche',
  year: 1933,
  style: 'International Style',
  styleNote: 'The Fan House',
  address: '38 Mazeh / 49 Ahad Ha’am',
  geo: '38 Mazeh Street, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.066121, lng: 34.776225 },
  image: IMG,
  whyItMatters:
    "It matters as an experiment in turning a corner without a right angle — the curve tested as a way to hold a junction, the device that gave the building its name, the Fan House.",
  materials:
    "Two cylindrical volumes, their balconies fanning open, set against two stepped rectangular blocks — the curved corner carrying the composition. Three storeys over a plinth in rusticated plaster, flat-roofed, with the stair tower rising to a roof room (permit sheets of 1932–33, Handasa file 00110490). The two street fronts speak different languages: curved on Mazeh, broken at right angles on Ahad Ha'am. The 2002 municipal conservation form records a cornice set into the top parapet and the front painted in three colours to stress the horizontals; the colours themselves are not documented. Structural fabric not separately documented.",
  timeline: [
    { year: '1932–33', note: "A permit for two storeys (permit 1043, December 1932) grows by a floor: permit 1103, stamped 25 June 1933 alongside permit 1045's two-storey Mazeh elevation, carries the third storey. The owner on the sheets is Eliyahu Brown." },
    { year: '1933', note: 'Built for the engineer Eliyahu Brown — who ran a petrol station and citrus groves, his wife Batya a pianist; construction spilled onto the Water Tower plot, dogging him with lawsuits for years.' },
    { year: '1934', note: 'Leon Roccanati — soon the founder of Discount Bank — arrives from Salonica and takes rooms here; the Rabinowitzes buy in by the mid-1940s.' },
    { year: 'The children', note: "Margalit Brown became a musician, Ami a major art collector and Coca-Cola's Israel maker, Ika a sculptor lost in a car crash at twenty-seven." },
    { year: 'Late 1980s', note: "A 1989 plan to turn it into offices; the revival of Lev Ha'ir keeps it a home." },
    { year: '1994', note: "Renovated. The city's 2002 conservation form, which lists the house for preservation (grade א), says it has since held offices. That conflicts with the account that it stayed a home, and the 1990s permits, still unread, should settle it." },
    { year: '2015–19', note: 'Street View shows the change: the ground-floor strip windows go behind slatted shutters, and the sand-coloured walls are repainted cream.' },
  ],
  thread: 'The corner turned with a cylinder, not a right angle.',
};

export default record;
