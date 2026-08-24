import helloMobileCover from '../assets/projects/hello-mobile/31221.png'
import apexHomeDecorCover from '../assets/projects/apex-home-decor/decore.png'
import himalayanInteriorCover from '../assets/projects/himalayan-interior/Cover.png'
import dulalConstructionCover from '../assets/projects/dulal-construction/Dulal Cantonese.png'
import vatoShopDark from '../assets/projects/vato-shop/vato2.png'
import vatoShopGreen from '../assets/projects/vato-shop/Vato.png'
import quBanner from '../assets/projects/qu-hongkong-furniture/1 (1).png'
import quPoster from '../assets/projects/qu-hongkong-furniture/1 (2).png'
import namasteCafeCover from '../assets/projects/namaste-cafe/1 (1).jpg'

// Each image entry is { src, fit }.
// fit: 'cover'   -> full-bleed ad compositions, crops to fill the frame
// fit: 'contain' -> logos / marks with negative space, never cropped or stretched
const img = (src, fit = 'cover') => ({ src, fit })

// `ratio` is the cover image's true width/height, applied as CSS aspect-ratio
// on the grid tile so `cover` never has to crop — the box shape already
// matches the artwork's real proportions.
export const projects = [
  {
    slug: 'himalayan-interior',
    name: 'Himalayan Interior',
    category: 'Interior & Brand Visuals',
    gridSpan: 12,
    ratio: '1942 / 809',
    cover: img(himalayanInteriorCover),
    images: [img(himalayanInteriorCover)],
  },
  {
    slug: 'hello-mobile',
    name: 'Hello Mobile',
    category: 'Product Advertising',
    gridSpan: 6,
    ratio: '1054 / 1492',
    cover: img(helloMobileCover),
    images: [img(helloMobileCover)],
  },
  {
    slug: 'apex-home-decor',
    name: 'Apex Home Decor',
    category: 'Advertising & Promotional Design',
    gridSpan: 6,
    ratio: '1024 / 1536',
    cover: img(apexHomeDecorCover),
    images: [img(apexHomeDecorCover)],
  },
  {
    slug: 'qu-hongkong-furniture',
    name: 'Q&U Hongkong Furniture',
    category: 'Seasonal Campaign Design',
    gridSpan: 12,
    ratio: '2025 / 777',
    cover: img(quBanner),
    images: [img(quBanner), img(quPoster)],
  },
  {
    slug: 'vato-shop',
    name: 'Vato Shop',
    category: 'Fashion & Brand Identity',
    gridSpan: 7,
    ratio: '1 / 1',
    cover: img(vatoShopDark),
    images: [img(vatoShopDark), img(vatoShopGreen)],
  },
  {
    slug: 'dulal-construction',
    name: 'Dulal Construction',
    category: 'Brand Identity',
    gridSpan: 5,
    ratio: '5 / 7',
    cover: img(dulalConstructionCover, 'contain'),
    images: [img(dulalConstructionCover, 'contain')],
  },
  {
    slug: 'namaste-cafe',
    name: 'Namaste Cafe',
    category: 'Food & Beverage Advertising',
    gridSpan: 6,
    ratio: '921 / 1152',
    cover: img(namasteCafeCover),
    images: [img(namasteCafeCover)],
  },
]
