// Villas page content. The full, up-to-date villa list (photos, plans, availability) lives in the
// external Indore Villa Album; this page introduces it and links out via "Explore villas".

export const VILLA_ALBUM_URL = 'https://indore-villa-album.gentlebeech15.chatgpt.site'

export const VILLAS = {
  path: '/villas',
  name: 'Villas in Indore',
  status: 'Ready & upcoming',
  location: 'Omaxe City 1, Mayakhedi · Godrej Estates, Indore',
  hero: 'godrej/greenview-villa.jpg',
  intro: 'Independent villas in gated townships — ready-to-move homes in Omaxe City 1, villas in their finishing stage, and plot-plus-construction homes we plan with you in Godrej’s estates.',
  offerings: ['Ready villas', 'Finishing stage', 'Plot + construction', '3 BHK', '4 BHK'],
  facts: [['Townships', 'Omaxe City 1 · Godrej Estates'], ['Homes', '3 & 4 BHK villas']],
  gallery: [
    { src: 'life/omaxe-city-villas.jpg', cap: 'Villas in Omaxe City' },
    { src: 'omaxe/hills-villa-bungalow.jpg', cap: 'Bungalow' },
    { src: 'omaxe/hills-villa-paramount.jpg', cap: 'Paramount villas' },
    { src: 'omaxe/hills-villa-duplex.jpg', cap: 'Duplex villa' },
    { src: 'godrej/verdania-villa-sandstone.jpg', cap: 'Proposed villa · illustrative' },
    { src: 'omaxe/hills-villa-rowhouse.jpg', cap: 'Row houses' },
  ],
  groups: [
    { title: 'Ready to move', where: 'Omaxe City 1, Mayakhedi', items: ['Villa 2222 — 807 sq ft · 3 BHK · East-facing', 'Mayakhedi Corner Villa — 1,500 sq ft · Furnished 3 BHK · Garden-facing'] },
    { title: 'Finishing stage', where: 'Omaxe City 1, Mayakhedi', items: ['Pratham Villa Premium Elite — 4 BHK · Four attached bathrooms', 'Garden Homes 2 — 1,000 sq ft · 4 bedrooms · Garden-facing'] },
    { title: 'Plot + construction', where: 'Omaxe City 1 · Godrej Estates', items: ['Rooftop Pool House — 1,000 sq ft plot · 3 bedrooms', 'Greenview Estate — 1,000 sq ft plot · 3 bedrooms', 'Verdania Estate — 1,250 sq ft plot · 25 ft frontage'] },
  ],
  wa: 'I’m interested in a villa in Indore. Could you share the available villas, prices and a time for a site visit?',
}
