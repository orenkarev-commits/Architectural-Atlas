import type { Building } from '../types';

const IMG = require('../../assets/images/buildings/72-Hashmonaim-72.jpeg');

const record: Building = {
  id: 73,
  name: 'HaHashmonaim 72',
  architect: 'Not yet documented',
  year: 'Not yet documented',
  style: 'International Style',
  styleNote: 'Read from the façade only — record unresolved',
  address: 'HaHashmonaim 72',
  geo: 'HaHashmonaim 72, Tel Aviv-Yafo, Israel',
  // Approximate — placed from the neighbouring HaHashmonaim 85 (id 43); the front door
  // has not been surveyed or geocoded. See the vault note (coords_verified: false).
  resolved: { lat: 32.0696, lng: 34.7821 },
  image: IMG,
  whyItMatters:
    'It matters as a field record set down before the archive answers: an apartment house in the White City idiom whose boldest move — a full-height glazed stairwell crossed by stacked, rounded concrete bands, dropping to a streamlined curved canopy over the door — can be read clearly from the street, while its architect, its exact year and even its building file remain to be found. It enters the Atlas as what the eye can see, not as anything we can yet claim.',
  materials:
    'Appearance only, from three street photographs — no documentary source reviewed. A smooth, pale rendered (plastered) front; a tall glazed stairwell bay in metal frames; long horizontal window bands with external metal roller shutters (trisim) set in raised plaster surrounds; recessed balconies to one side; a flat roof carrying a planted roof garden. The rounded projecting surrounds on the stairwell and the cantilevered entrance canopy read as plastered concrete, but the structure, the wall construction and the composition of the projecting elements are all unconfirmed.',
  thread:
    'Three street photographs and an address; the architect, the year and the building file are still open — the Part M hunt is logged, every rung so far negative.',
};

export default record;
