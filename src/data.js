// Everything you need to rebrand the site lives in this file.
// Images are in src/assets/img — replace them with real project photos (same file names).
const files = import.meta.glob('./assets/img/*.jpg', { eager: true, import: 'default' })
export const img = (name) => files[`./assets/img/${name}.jpg`]

export const brand = {
  name: 'O+N The Design Studio',
  tagline: 'Interiors composed in light',
  // Placeholders — replace with real details before going live
  phone: '+91 00000 00000',
  email: 'hello@example.com',
  instagram: '@oplusndesignstudio',
  address: ['Studio address, line one', 'Area, City 000000', 'India'],
}

export const tour = [
  { image: 'living', title: ['The Living', 'Space'], meta: 'Amaltas House', side: 'left' },
  { image: 'dining', title: ['The Dining', 'Room'], meta: 'Amaltas House', side: 'right' },
  { image: 'lounge', title: ['The Family', 'Lounge'], meta: 'Kesar Residence', side: 'left' },
  { image: 'media', title: ['The Media', 'Wall'], meta: 'Amaltas House', side: 'right' },
  { image: 'bedroom', title: ['The Primary', 'Suite'], meta: 'Sky Court', side: 'left' },
]

export const projects = [
  {
    slug: 'amaltas-house', no: '01', name: 'Amaltas House', type: 'Private bungalow', cover: 'living',
    blurb: 'Long, low seating and a single terracotta note, set against a wall of textured panels.',
    intro: 'A sun-washed family home where veined stone, bouclé curves and one terracotta chair hold every room together.',
    facts: [['Scope', 'Full interiors'], ['Area', '4,200 sq ft'], ['Duration', '9 months']],
    gallery: ['media', 'living_wide', 'living_detail', 'detail_stone', 'detail_art', 'living_sofa', 'dining', 'dining_side', 'detail_bloom', 'media_side', 'media_close', 'detail_boucle'],
  },
  {
    slug: 'sky-court', no: '02', name: 'Sky Court', type: 'City apartment', cover: 'story',
    blurb: 'An oak arch turns a plain television wall into the calmest corner of the flat.',
    intro: 'A compact apartment opened up with arched joinery, warm oak and a bedroom that glows like early evening.',
    facts: [['Scope', 'Design and build'], ['Area', '2,100 sq ft'], ['Duration', '6 months']],
    gallery: ['nook', 'detail_cane', 'detail_leaf', 'bedroom', 'bedroom_side', 'bedroom_detail', 'detail_linen', 'detail_wood', 'story'],
  },
  {
    slug: 'kesar-residence', no: '03', name: 'Kesar Residence', type: 'Family residence', cover: 'lounge',
    blurb: 'A botanical canvas sets the palette; everything else stays soft so it can speak.',
    intro: 'Three generations, one lounge. We planned generous seating around a painting the family wanted to live with.',
    facts: [['Scope', 'Interiors and styling'], ['Area', '3,400 sq ft'], ['Duration', '7 months']],
    gallery: ['lounge_side', 'detail_botanic', 'detail_bloom', 'lounge', 'living_detail', 'detail_art'],
  },
]

export const details = [
  { image: 'detail_leaf', label: 'Greenery that softens a corner' },
  { image: 'detail_wood', label: 'Walnut panelling and wall light' },
  { image: 'detail_cane', label: 'Terracotta, scalloped by hand' },
  { image: 'detail_art', label: 'Plaster relief panels' },
  { image: 'detail_boucle', label: 'Bouclé, curved' },
  { image: 'detail_bloom', label: 'Stone table, dried bloom' },
  { image: 'detail_greenstone', label: 'Green stone, walnut drum' },
  { image: 'detail_linen', label: 'Layered linen' },
  { image: 'detail_botanic', label: 'Colour, used once' },
  { image: 'detail_fluting', label: 'Brass and timber fluting' },
]

export const principles = [
  ['01', 'Light first', 'We map how daylight and lamps move through a room before we choose a single finish.'],
  ['02', 'Honest materials', 'Real timber, stone and linen that age well and feel right under your hand.'],
  ['03', 'Made for living', 'Storage where you reach for it, seats where you actually sit, surfaces that forgive.'],
]

export const steps = [
  ['Listen', 'A site visit and a long conversation about how your days run.'],
  ['Design', 'Layouts, mood and materials, refined with you until it fits.'],
  ['Visualise', '3D views of every key room before any work begins.'],
  ['Build', 'Our team runs carpentry, civil work and vendors on schedule.'],
  ['Style', 'Furniture, art and lamps placed. You walk in and live.'],
]

export const services = [
  ['Residential Interiors', 'Complete homes, from the first layout to the last cushion.', 'media'],
  ['Turnkey Execution', 'One team for civil work, carpentry, electrical and finishing.', 'nook'],
  ['Bespoke Furniture & Joinery', 'Pieces drawn for your rooms and built to their measure.', 'lounge_side'],
  ['Lighting & Styling', 'Layered light, art and objects that finish the story.', 'detail_wood'],
]

export const upcoming = [
  { image: 'arches', name: 'The Arched Suite', meta: 'In design' },
  { image: 'bedroom_side', name: 'Walnut Retreat', meta: 'On site' },
  { image: 'dining_side', name: 'The Long Table', meta: 'Styling' },
]
