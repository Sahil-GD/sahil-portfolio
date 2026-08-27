import vatoShopCover from '../assets/projects/vato-shop/Vato.webp'
import namastePoster from '../assets/projects/namaste-cafe/01-poster-bigbites.webp'
import namasteBanner from '../assets/projects/namaste-cafe/02-banner-wide.webp'
import namasteMenu from '../assets/projects/namaste-cafe/03-menu-spread.webp'
import nordvaleLifestyle from '../assets/projects/nordvale-magnesium/01-lifestyle-winddown.webp'
import nordvaleBenefits from '../assets/projects/nordvale-magnesium/02-benefits-infographic.webp'
import nordvaleFacts from '../assets/projects/nordvale-magnesium/03-supplement-facts.webp'
import nordvaleStudio from '../assets/projects/nordvale-magnesium/04-studio-shot.webp'
import streetwearArrival from '../assets/projects/streetwear-drop/01-new-arrival.webp'
import streetwearDetails from '../assets/projects/streetwear-drop/02-street-style-details.webp'

// Each image entry is { src, fit }.
// fit: 'cover'   -> full-bleed ad compositions, crops to fill the frame
// fit: 'contain' -> logos / marks with negative space, never cropped or stretched
const img = (src, fit = 'cover') => ({ src, fit })

// `ratio` is the cover image's true width/height, applied as CSS aspect-ratio
// on the grid tile so `cover` never has to crop — the box shape already
// matches the artwork's real proportions.
export const projects = [
  {
    slug: 'vato-shop',
    number: '01',
    name: 'Vato Shop',
    category: 'Fashion & Brand Identity',
    description:
      "A complete brand identity for Vato Shop — logo, color system, packaging, and retail signage built around a natural, earth-toned palette for a modern clothing label.",
    gridSpan: 7,
    ratio: '1 / 1',
    cover: img(vatoShopCover),
    images: [img(vatoShopCover)],
  },
  {
    slug: 'namaste-cafe',
    number: '02',
    name: 'Namaste Cafe',
    category: 'Restaurant Branding & Advertising',
    description:
      'A full campaign for Namaste Cafe — a tri-fold menu system and promotional ad set built around a warm charcoal-and-orange palette that puts the food front and center.',
    gridSpan: 5,
    ratio: '1122 / 1402',
    cover: img(namastePoster),
    images: [img(namastePoster), img(namasteBanner), img(namasteMenu)],
  },
  {
    slug: 'streetwear-drop',
    number: '03',
    name: 'Streetwear Drop Campaign',
    category: 'Fashion & Product Advertising',
    description:
      'A two-piece product campaign for a premium streetwear drop — a sleek hero ad paired with a detailed feature breakdown covering fabric, fit, and finish.',
    gridSpan: 5,
    ratio: '1123 / 1400',
    cover: img(streetwearArrival),
    images: [img(streetwearArrival), img(streetwearDetails)],
  },
  {
    slug: 'nordvale-magnesium',
    number: '04',
    name: 'Nordvale Magnesium',
    category: 'Product Photography & E-commerce Design',
    description:
      "A full e-commerce listing suite for Nordvale's Magnesium Glycinate — lifestyle photography, benefit call-outs, and supplement-facts infographics built to convert browsers into buyers on the product page.",
    gridSpan: 7,
    ratio: '1 / 1',
    cover: img(nordvaleLifestyle),
    images: [
      img(nordvaleLifestyle),
      img(nordvaleBenefits),
      img(nordvaleFacts),
      img(nordvaleStudio),
    ],
  },
]
