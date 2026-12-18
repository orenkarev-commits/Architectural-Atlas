import type { Building } from '../types';

const IMG = require('../../assets/images/placeholder-building.png');

const record: Building = {
  id: 3,
  name: 'Pagoda House',
  architect: 'Alexander Levy',
  year: '1924–25',
  style: 'Eclectic',
  address: 'King Albert Square',
  geo: 'Pagoda House, King Albert Square, Tel Aviv-Yafo, Israel',
  resolved: { lat: 32.065983, lng: 34.774364 },
  image: IMG,
  whyItMatters:
    "It matters as an experiment in what the young city could imagine itself to be — American patronage, European-trained design and imagined 'Oriental' motifs reaching for identity rather than economy, an eclecticism made to be looked at.",
  materials:
    "Reinforced-concrete structure faced in richly modelled ornamental plaster — twenty-one arches, Doric columns and folded Islamic, Greek and Far-Eastern motifs under the pagoda roof; decorative wrought ironwork; timber roof framing. A passenger lift — among the city's earliest — served the private house.",
  timeline: [
    { year: '1925', note: 'Built for Maurice Bloch, a widower newly arrived from the United States; named for its pagoda roof.' },
    { year: '1930s', note: 'The Polish consulate occupies the third floor.' },
    { year: '1935', note: "Pinhas Giesontheit installs what's described as Tel Aviv's first elevator in a private home — children queue for a ride." },
    { year: '1997', note: 'Bought for $5.2 million by the Swedish businessman Robert Weil, who sets out to make it his home.' },
    { year: '2000', note: 'Conservation works begin — the eclectic house restored to last, in Weil’s words, five hundred years.' },
  ],
  thread: 'Early elevator technology; Orientalism in Tel Aviv architecture.',
};

export default record;
